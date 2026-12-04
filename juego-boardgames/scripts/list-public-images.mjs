// Liste les images du dossier /public pour la bibliothèque de l'admin.
import { existsSync, readdirSync, writeFileSync, mkdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const publicDir = join(root, "public");
const out = join(root, "lib", "public-images.json");

if (!existsSync(publicDir)) {
  console.warn("public-images : dossier /public introuvable, liste existante conservée.");
  process.exit(0);
}

const files = readdirSync(publicDir)
  .filter((f) => /\.(png|jpe?g|webp|gif)$/i.test(f))
  .sort((a, b) => a.localeCompare(b, "fr"))
  .map((f) => `/${f}`);

mkdirSync(join(root, "lib"), { recursive: true });
writeFileSync(out, JSON.stringify(files, null, 2) + "\n");
console.log(`public-images.json : ${files.length} images`);
