// Lecture des jeux pour le site public (mise en cache + invalidation par tag).
import "server-only";
import { unstable_cache } from "next/cache";
import { readAllOrSeed } from "./store";
import { sortGames } from "./utils";
import type { Game } from "./types";

export const GAMES_TAG = "games";

const cachedAll = unstable_cache(
  async () => sortGames((await readAllOrSeed()).games),
  ["games:all"],
  { tags: [GAMES_TAG], revalidate: 3600 },
);

export async function getPublishedGames(): Promise<Game[]> {
  return (await cachedAll()).filter((g) => g.published);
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
