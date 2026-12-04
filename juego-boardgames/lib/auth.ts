import "server-only";
import { createHash, scryptSync, timingSafeEqual } from "crypto";
import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import {
  COOKIE_NAME,
  SESSION_SECONDS,
  createSessionToken,
  verifySessionToken,
} from "./session";
import { getRedis } from "./store";

function sha(value: string) {
  return createHash("sha256").update(value).digest();
}

function safeEqual(a: string, b: string) {
  return timingSafeEqual(new Uint8Array(sha(a)), new Uint8Array(sha(b)));
}

export function authConfigured(): boolean {
  return Boolean(
    process.env.ADMIN_USERNAME &&
      process.env.ADMIN_PASSWORD_HASH &&
      process.env.AUTH_SECRET &&
      process.env.AUTH_SECRET.length >= 16,
  );
}

function verifyPassword(password: string): boolean {
  const [scheme, salt, hash] = (process.env.ADMIN_PASSWORD_HASH ?? "").split(":");
  if (scheme !== "scrypt" || !salt || !hash) return false;
  const expected = Buffer.from(hash, "hex");
  const actual = scryptSync(password, salt, expected.length);
  return timingSafeEqual(new Uint8Array(actual), new Uint8Array(expected));
}

export async function isAdmin(): Promise<boolean> {
  return verifySessionToken(cookies().get(COOKIE_NAME)?.value);
}

/** À appeler au début de chaque action / route réservée à l'admin. */
export async function requireAdmin(): Promise<void> {
  if (!(await isAdmin())) redirect("/admin/login");
}

// --- Limitation des tentatives de connexion (par IP) ---------------------
const MAX_ATTEMPTS = 5;
const WINDOW_SECONDS = 15 * 60;
const memory = new Map<string, { count: number; reset: number }>();

function clientIp(): string {
  const h = headers();
  return (
    h.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    h.get("x-real-ip") ||
    "unknown"
  );
}

async function getAttempts(ip: string): Promise<number> {
  const redis = getRedis();
  if (redis) {
    return Number((await redis.get(`juego:login:${ip}`)) ?? 0);
  }
  const entry = memory.get(ip);
  if (!entry || entry.reset < Date.now()) return 0;
  return entry.count;
}

async function addAttempt(ip: string) {
  const redis = getRedis();
  if (redis) {
    const key = `juego:login:${ip}`;
    const n = await redis.incr(key);
    if (n === 1) await redis.expire(key, WINDOW_SECONDS);
    return;
  }
  const entry = memory.get(ip);
  if (!entry || entry.reset < Date.now()) {
    memory.set(ip, { count: 1, reset: Date.now() + WINDOW_SECONDS * 1000 });
  } else {
    entry.count += 1;
  }
}

async function clearAttempts(ip: string) {
  const redis = getRedis();
  if (redis) await redis.del(`juego:login:${ip}`);
  else memory.delete(ip);
}

export type LoginResult = { ok: true } | { ok: false; error: string };

export async function login(username: string, password: string): Promise<LoginResult> {
  if (!authConfigured()) {
    return {
      ok: false,
      error:
        "L'authentification n'est pas configurée (ADMIN_USERNAME, ADMIN_PASSWORD_HASH, AUTH_SECRET).",
    };
  }
  const ip = clientIp();
  if ((await getAttempts(ip)) >= MAX_ATTEMPTS) {
    return {
      ok: false,
      error: "Trop de tentatives. Réessaie dans une quinzaine de minutes.",
    };
  }

  const okUser = safeEqual(username.trim(), process.env.ADMIN_USERNAME!);
  const okPass = verifyPassword(password);  if (!(okUser && okPass)) {
    await addAttempt(ip);
    await new Promise((r) => setTimeout(r, 600));
    return { ok: false, error: "Identifiant ou mot de passe incorrect." };
  }

  await clearAttempts(ip);
  cookies().set(COOKIE_NAME, await createSessionToken(), {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: SESSION_SECONDS,
  });
  return { ok: true };
}

export function logout() {
  cookies().delete(COOKIE_NAME);
}
