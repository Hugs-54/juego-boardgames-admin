"use server";

import { revalidatePath, revalidateTag } from "next/cache";
import { redirect } from "next/navigation";
import { list } from "@vercel/blob";
import publicImages from "@/lib/public-images.json";
import { login, logout, requireAdmin } from "@/lib/auth";
import { newGame } from "@/lib/defaults";
import { GAMES_TAG, getAllGamesFresh } from "@/lib/games";
import { normalizeGame, ValidationError } from "@/lib/normalize";
import {
  StorageUnavailableError,
  clearFeaturedExcept,
  removeGame,
  writeGame,
} from "@/lib/store";
import type { Game } from "@/lib/types";
import { RESERVED_SLUGS, slugify } from "@/lib/utils";

function revalidateSite() {
  revalidateTag(GAMES_TAG);
  revalidatePath("/", "layout");
}

// --- Connexion ----------------------------------------------------------------

export type FormState = { error?: string };

export async function loginAction(
  _prev: FormState,
  formData: FormData,
): Promise<FormState> {
  const result = await login(
    String(formData.get("username") ?? ""),
    String(formData.get("password") ?? ""),
  );
  if (!result.ok) return { error: result.error };
  redirect("/admin");
}

export async function logoutAction() {
  logout();
  redirect("/admin/login");
}

// --- Jeux ---------------------------------------------------------------------

export async function createGameAction(
  _prev: FormState,
  formData: FormData,
): Promise<FormState> {
  await requireAdmin();
  const name = String(formData.get("name") ?? "").trim().slice(0, 120);
  if (!name) return { error: "Donne un nom au jeu." };

  const { games } = await getAllGamesFresh();
  const base = slugify(name) || "nouveau-jeu";
  let slug = base;
  for (let i = 2; games.some((g) => g.slug === slug) || RESERVED_SLUGS.includes(slug); i++) {
    slug = `${base}-${i}`;
  }

  const game = newGame(name, slug);
  try {
    await writeGame(game);
  } catch (e) {
    if (e instanceof StorageUnavailableError) return { error: e.message };
    console.error(e);
    return { error: "Impossible de créer le jeu." };
  }
  revalidateSite();
  redirect(`/admin/games/${game.id}`);
}

export type SaveResult =
  | { ok: true; game: Game }
  | { ok: false; error: string; conflict?: boolean };

export async function saveGameAction(
  input: unknown,
  baseUpdatedAt: string,
  force = false,
): Promise<SaveResult> {
  await requireAdmin();
  try {
    const game = normalizeGame(input);
    if (!game.id) throw new ValidationError("Jeu inconnu.");

    const { games } = await getAllGamesFresh();
    const existing = games.find((g) => g.id === game.id);
    if (!existing) throw new ValidationError("Ce jeu n'existe plus (supprimé ?).");
    if (!force && existing.updatedAt !== baseUpdatedAt) {
      return {
        ok: false,
        conflict: true,
        error:
          "Ce jeu a été modifié ailleurs (par toi dans un autre onglet, ou par l'autre personne) depuis que tu l'as ouvert.",
      };
    }
    if (games.some((g) => g.id !== game.id && g.slug === game.slug)) {
      throw new ValidationError(`L'adresse « ${game.slug} » est déjà utilisée par un autre jeu.`);
    }

    await writeGame(game);
    if (game.featured) await clearFeaturedExcept(game.id);
    revalidateSite();
    return { ok: true, game };
  } catch (e) {
    if (e instanceof ValidationError || e instanceof StorageUnavailableError) {
      return { ok: false, error: e.message };
    }
    console.error(e);
    return { ok: false, error: "Erreur lors de l'enregistrement. Réessaie." };
  }
}

export async function deleteGameAction(id: string) {
  await requireAdmin();
  await removeGame(id);
  revalidateSite();
  redirect("/admin");
}

// --- Bibliothèque d'images ----------------------------------------------------

export type Library = {
  site: string[];
  uploads: { url: string; name: string }[];
  blobConfigured: boolean;
};

export async function listLibraryAction(): Promise<Library> {
  await requireAdmin();
  const blobConfigured = Boolean(process.env.BLOB_READ_WRITE_TOKEN);
  let uploads: Library["uploads"] = [];
  if (blobConfigured) {
    try {
      const { blobs } = await list({ limit: 500 });
      uploads = blobs
        .filter((b) => /\.(png|jpe?g|webp|gif)$/i.test(b.pathname))
        .sort((a, b) => +new Date(b.uploadedAt) - +new Date(a.uploadedAt))
        .map((b) => ({ url: b.url, name: b.pathname }));
    } catch (e) {
      console.error(e);
    }
  }
  return { site: publicImages as string[], uploads, blobConfigured };
}
