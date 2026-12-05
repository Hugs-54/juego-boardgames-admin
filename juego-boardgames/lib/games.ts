// Lecture des jeux pour le site public (une seule lecture par requête).
import "server-only";
import { cache } from "react";
import { readAllOrSeed } from "./store";
import { sortGames } from "./utils";
import type { Game } from "./types";

export const GAMES_TAG = "games";

const loadAll = cache(async () => sortGames((await readAllOrSeed()).games));

export async function getPublishedGames(): Promise<Game[]> {
  return (await loadAll()).filter((g) => g.published);
}

export async function getPublishedGameBySlug(
  slug: string,
): Promise<Game | undefined> {
  return (await getPublishedGames()).find((g) => g.slug === slug);
}

/** Lecture fraîche (admin) : jamais de cache, brouillons inclus. */
export async function getAllGamesFresh(): Promise<{
  games: Game[];
  seeded: boolean;
}> {
  const { games, seeded } = await readAllOrSeed();
  return { games: sortGames(games), seeded };
}