import type { Game } from "./types";

export const RESERVED_SLUGS = [
  "admin",
  "api",
  "games",
  "contact",
  "discover-us",
  "_next",
  "favicon.ico",
  "robots.txt",
  "sitemap.xml",
];

export function slugify(input: string): string {
  return input
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/&/g, " et ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function uid(): string {
  return Math.random().toString(36).slice(2, 10);
}

/** Premier nombre à 4 chiffres trouvé dans "2020 – 2022" (sert au tri). */
export function startYear(dates: string): number {
  const m = dates.match(/\d{4}/);
  return m ? parseInt(m[0], 10) : 0;
}

export function sortGames(games: Game[]): Game[] {
  return [...games].sort(
    (a, b) =>
      startYear(b.dates) - startYear(a.dates) || a.name.localeCompare(b.name),
  );
}

export function gamePath(game: Pick<Game, "slug">): string {
  return `/${game.slug}`;
}

export function truncate(text: string, max: number): string {
  const clean = text.replace(/\s+/g, " ").trim();
  return clean.length > max ? clean.slice(0, max).trimEnd() + "…" : clean;
}

/** Convertit un lien YouTube (watch, youtu.be, shorts, embed) en URL d'intégration. */
export function toYoutubeEmbed(url: string): string | null {
  const value = url.trim();
  if (!value) return null;
  let u: URL;
  try {
    u = new URL(value);
  } catch {
    return null;
  }
  const host = u.hostname.replace(/^www\./, "").replace(/^m\./, "");
  let id: string | null = null;
  if (host === "youtu.be") {
    id = u.pathname.slice(1).split("/")[0] || null;
  } else if (host === "youtube.com" || host === "youtube-nocookie.com") {
    if (u.pathname === "/watch") id = u.searchParams.get("v");
    else {
      const m = u.pathname.match(/^\/(?:embed|shorts|live)\/([\w-]{6,})/);
      id = m ? m[1] : null;
    }
  }
  if (!id || !/^[\w-]{6,}$/.test(id)) return null;
  return `https://www.youtube.com/embed/${id}`;
}
