// Validation / nettoyage d'un jeu reçu depuis l'admin (ne jamais faire confiance au client).
import {
  AUTHORS,
  BLOCK_TYPES,
  type Author,
  type Block,
  type Game,
  type GameStatus,
  type Tone,
  type TitleSize,
} from "./types";
import { RESERVED_SLUGS, uid } from "./utils";

export class ValidationError extends Error {}

type Obj = Record<string, unknown>;
const isObj = (v: unknown): v is Obj =>
  typeof v === "object" && v !== null && !Array.isArray(v);

function str(v: unknown, max: number): string {
  return typeof v === "string" ? v.replace(/\r\n/g, "\n").slice(0, max) : "";
}
function line(v: unknown, max: number): string {
  return str(v, max).replace(/\n+/g, " ").trim();
}
function bool(v: unknown): boolean {
  return v === true;
}
function oneOf<T extends string>(v: unknown, allowed: readonly T[], fallback: T): T {
  return typeof v === "string" && (allowed as readonly string[]).includes(v)
    ? (v as T)
    : fallback;
}
function arr(v: unknown, max: number): unknown[] {
  return Array.isArray(v) ? v.slice(0, max) : [];
}

/** Accepte un chemin du site ("/logo.png") ou une URL https. */
function imageSrc(v: unknown): string {
  const s = line(v, 600);
  if (!s) return "";
  if (s.startsWith("/") && !s.startsWith("//")) return s;
  if (s.startsWith("https://")) return s;
  return "";
}

function normalizeBlock(raw: unknown): Block | null {
  if (!isObj(raw)) return null;
  const type = raw.type;
  if (typeof type !== "string" || !(BLOCK_TYPES as string[]).includes(type)) {
    return null;
  }
  const id = line(raw.id, 40) || uid();
  const tone: Tone = oneOf(raw.tone, ["green", "white"] as const, "green");

  switch (type) {
    case "info":
      return { id, type };
    case "contact":
      return { id, type, title: line(raw.title, 120) };
    case "bubbles": {
      const b = arr(raw.bubbles, 3).map((x) => line(x, 60));
      while (b.length < 3) b.push("");
      return { id, type, tone, main: line(raw.main, 60), bubbles: b };
    }
    case "textImage":
      return {
        id,
        type,
        tone,
        title: line(raw.title, 160),
        text: str(raw.text, 8000),
        image: imageSrc(raw.image),
        imageAlt: line(raw.imageAlt, 200),
        imageSide: oneOf(raw.imageSide, ["left", "right"] as const, "left"),
      };
    case "video":
      return { id, type, tone, title: line(raw.title, 160), url: line(raw.url, 400) };
    case "reviews":
      return {
        id,
        type,
        tone,
        title: line(raw.title, 120),
        items: arr(raw.items, 60)
          .filter(isObj)
          .map((r) => ({
            name: line(r.name, 80),
            date: line(r.date, 60),
            text: str(r.text, 2000),
          })),
      };
    case "gallery":
      return {
        id,
        type,
        tone,
        title: line(raw.title, 120),
        images: arr(raw.images, 40).map(imageSrc).filter(Boolean),
      };
    case "stats":
      return {
        id,
        type,
        tone,
        title: line(raw.title, 120),
        items: arr(raw.items, 12)
          .filter(isObj)
          .map((s) => ({ value: line(s.value, 20), label: line(s.label, 80) })),
      };
    case "timeline":
      return {
        id,
        type,
        tone,
        title: line(raw.title, 120),
        steps: arr(raw.steps, 30)
          .filter(isObj)
          .map((s) => ({ label: line(s.label, 120), date: line(s.date, 60) })),
      };
    case "playtesters":
      return { id, type, tone, names: str(raw.names, 6000) };
  }
  return null;
}

export function normalizeGame(raw: unknown): Game {
  if (!isObj(raw)) throw new ValidationError("Données invalides.");

  const slug = line(raw.slug, 80).toLowerCase();
  const name = line(raw.name, 120);
  if (!name) throw new ValidationError("Le nom du jeu est obligatoire.");
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug)) {
    throw new ValidationError(
      "L'adresse (slug) ne peut contenir que des lettres minuscules, chiffres et tirets.",
    );
  }
  if (RESERVED_SLUGS.includes(slug)) {
    throw new ValidationError(`L'adresse « ${slug} » est réservée.`);
  }

  const authors = arr(raw.authors, 2).filter(
    (a): a is Author => typeof a === "string" && (AUTHORS as string[]).includes(a),
  );

  const seen = new Set<string>();
  const blocks = arr(raw.blocks, 80)
    .map(normalizeBlock)
    .filter((b): b is Block => b !== null)
    .map((b) => {
      // ids uniques
      if (seen.has(b.id)) b = { ...b, id: uid() };
      seen.add(b.id);
      return b;
    });

  const published = bool(raw.published);
  return {
    id: line(raw.id, 60),
    slug,
    published,
    featured: published && bool(raw.featured),
    status: oneOf<GameStatus>(raw.status, ["prototype", "finished"], "prototype"),
    name,
    titleLine1: line(raw.titleLine1, 60),
    titleLine2: line(raw.titleLine2, 60),
    titleSize: oneOf<TitleSize>(raw.titleSize, ["auto", "normal", "small"], "auto"),
    logo: imageSrc(raw.logo),
    description: str(raw.description, 3000),
    authors: Array.from(new Set(authors)),
    dates: line(raw.dates, 40),
    players: line(raw.players, 20),
    age: line(raw.age, 20),
    time: line(raw.time, 20),
    blocks,
    updatedAt: new Date().toISOString(),
  };
}
