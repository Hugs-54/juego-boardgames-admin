// Stockage des jeux.
//  - Production (Vercel) : Upstash Redis (hash "juego:games", un champ par jeu)
//  - Local sans Redis     : fichier .data/games.json
//  - Vercel sans Redis    : lecture seule (contenu initial de lib/seed.ts)
import "server-only";
import { Redis } from "@upstash/redis";
import { promises as fs } from "fs";
import path from "path";
import type { Game } from "./types";
import { seedGames } from "./seed";

const HASH_KEY = "juego:games";

export type Backend = "redis" | "file" | "none";

function redisConfig() {
  const url = process.env.KV_REST_API_URL ?? process.env.UPSTASH_REDIS_REST_URL;
  const token =
    process.env.KV_REST_API_TOKEN ?? process.env.UPSTASH_REDIS_REST_TOKEN;
  return url && token ? { url, token } : null;
}

let redisClient: Redis | null = null;
export function getRedis(): Redis | null {
  const cfg = redisConfig();
  if (!cfg) return null;
  if (!redisClient) redisClient = new Redis({ ...cfg, cache: "no-store" });
  return redisClient;
}

export function backend(): Backend {
  if (redisConfig()) return "redis";
  if (!process.env.VERCEL) return "file";
  return "none";
}

const FILE_PATH = path.join(process.cwd(), ".data", "games.json");

async function readFileStore(): Promise<Record<string, Game> | null> {
  try {
    const raw = await fs.readFile(FILE_PATH, "utf8");
    const data = JSON.parse(raw) as Record<string, Game>;
    return Object.keys(data).length ? data : null;
  } catch {
    return null;
  }
}

async function writeFileStore(data: Record<string, Game>) {
  await fs.mkdir(path.dirname(FILE_PATH), { recursive: true });
  await fs.writeFile(FILE_PATH, JSON.stringify(data, null, 2), "utf8");
}

/** Jeux enregistrés, ou null si rien n'a encore été enregistré. */
export async function readStored(): Promise<Game[] | null> {
  const b = backend();
  if (b === "redis") {
    const data = await getRedis()!.hgetall<Record<string, Game>>(HASH_KEY);
    if (!data || !Object.keys(data).length) return null;
    return Object.values(data);
  }
  if (b === "file") {
    const data = await readFileStore();
    return data ? Object.values(data) : null;
  }
  return null;
}

/** Jeux stockés si présents, sinon contenu initial. */
export async function readAllOrSeed(): Promise<{ games: Game[]; seeded: boolean }> {
  const stored = await readStored();
  return stored
    ? { games: stored, seeded: false }
    : { games: seedGames, seeded: true };
}

export class StorageUnavailableError extends Error {
  constructor() {
    super(
      "Aucune base de données n'est configurée : impossible d'enregistrer. Consulte ADMIN.md (étape « Base de données »).",
    );
  }
}

/** Copie le contenu initial en base si celle-ci est vide. */
async function ensureSeeded() {
  const b = backend();
  if (b === "none") throw new StorageUnavailableError();
  if (b === "redis") {
    const redis = getRedis()!;
    const count = await redis.hlen(HASH_KEY);
    if (count === 0) {
      await redis.hset(
        HASH_KEY,
        Object.fromEntries(seedGames.map((g) => [g.id, g])),
      );
    }
  } else {
    const data = await readFileStore();
    if (!data) {
      await writeFileStore(Object.fromEntries(seedGames.map((g) => [g.id, g])));
    }
  }
}

export async function writeGame(game: Game): Promise<void> {
  await ensureSeeded();
  if (backend() === "redis") {
    await getRedis()!.hset(HASH_KEY, { [game.id]: game });
  } else {
    const data = (await readFileStore()) ?? {};
    data[game.id] = game;
    await writeFileStore(data);
  }
}

export async function removeGame(id: string): Promise<void> {
  await ensureSeeded();
  if (backend() === "redis") {
    await getRedis()!.hdel(HASH_KEY, id);
  } else {
    const data = (await readFileStore()) ?? {};
    delete data[id];
    await writeFileStore(data);
  }
}

/** Retire le drapeau « à la une » de tous les jeux sauf `exceptId`. */
export async function clearFeaturedExcept(exceptId: string): Promise<void> {
  const stored = await readStored();
  if (!stored) return;
  for (const g of stored) {
    if (g.id !== exceptId && g.featured) {
      await writeGame({ ...g, featured: false });
    }
  }
}
