// Modèle de données d'une page de jeu.
// Tout le contenu éditable depuis l'admin est décrit ici.

export type Tone = "green" | "white";
export type Author = "Hugo" | "Julien";
export type GameStatus = "prototype" | "finished";
export type TitleSize = "auto" | "normal" | "small";

export const AUTHORS: Author[] = ["Hugo", "Julien"];

type WithTone = { tone: Tone };

export type InfoBlock = { id: string; type: "info" };

export type BubblesBlock = WithTone & {
  id: string;
  type: "bubbles";
  main: string;
  bubbles: string[]; // 3 bulles
};

export type TextImageBlock = WithTone & {
  id: string;
  type: "textImage";
  title: string;
  text: string;
  image: string; // "" = pas d'image
  imageAlt: string;
  imageSide: "left" | "right";
};

export type VideoBlock = WithTone & {
  id: string;
  type: "video";
  title: string;
  url: string;
};

export type Review = { name: string; date: string; text: string };
export type ReviewsBlock = WithTone & {
  id: string;
  type: "reviews";
  title: string;
  items: Review[];
};

export type GalleryBlock = WithTone & {
  id: string;
  type: "gallery";
  title: string;
  images: string[];
};

export type Stat = { value: string; label: string };
export type StatsBlock = WithTone & {
  id: string;
  type: "stats";
  title: string;
  items: Stat[];
};

export type Step = { label: string; date: string };
export type TimelineBlock = WithTone & {
  id: string;
  type: "timeline";
  title: string;
  steps: Step[];
};

export type PlaytestersBlock = WithTone & {
  id: string;
  type: "playtesters";
  names: string; // un nom par ligne (ou séparés par des virgules)
};

export type ContactBlock = { id: string; type: "contact"; title: string };

export type Block =
  | InfoBlock
  | BubblesBlock
  | TextImageBlock
  | VideoBlock
  | ReviewsBlock
  | GalleryBlock
  | StatsBlock
  | TimelineBlock
  | PlaytestersBlock
  | ContactBlock;

export type BlockType = Block["type"];

export const BLOCK_LABELS: Record<BlockType, string> = {
  info: "Infos pratiques (joueurs, durée, âge)",
  bubbles: "Nuage de bulles (mots-clés)",
  textImage: "Texte + image",
  video: "Vidéo YouTube",
  reviews: "Avis",
  gallery: "Galerie photos",
  stats: "Statistiques",
  timeline: "Chronologie",
  playtesters: "Testeurs",
  contact: "Formulaire de contact",
};

export const BLOCK_TYPES = Object.keys(BLOCK_LABELS) as BlockType[];

export function hasTone(block: Block): block is Block & WithTone {
  return block.type !== "info" && block.type !== "contact";
}

export type Game = {
  id: string;
  slug: string;
  published: boolean;
  featured: boolean; // "À la une" sur l'accueil (un seul jeu à la fois)
  status: GameStatus;

  name: string; // nom affiché dans les listes, le menu et le pied de page
  titleLine1: string; // grand titre, ligne 1 (vert)
  titleLine2: string; // grand titre, ligne 2 (blanc)
  titleSize: TitleSize;
  logo: string;
  description: string;
  authors: Author[];
  dates: string; // ex. "2020 – 2022" ou "2026 – 20XX"

  players: string;
  age: string;
  time: string;

  blocks: Block[];
  updatedAt: string;
};
