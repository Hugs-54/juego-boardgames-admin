import type { Block, BlockType, Game, Tone } from "./types";
import { uid } from "./utils";

export function newBlock(type: BlockType, tone: Tone = "green"): Block {
  const id = uid();
  switch (type) {
    case "info":
      return { id, type };
    case "bubbles":
      return { id, type, tone, main: "", bubbles: ["", "", ""] };
    case "textImage":
      return {
        id,
        type,
        tone,
        title: "",
        text: "",
        image: "",
        imageAlt: "",
        imageSide: "left",
      };
    case "video":
      return { id, type, tone, title: "Présentation vidéo", url: "" };
    case "reviews":
      return {
        id,
        type,
        tone,
        title: "Avis",
        items: [{ name: "", date: "", text: "" }],
      };
    case "gallery":
      return { id, type, tone, title: "Galerie", images: [] };
    case "stats":
      return {
        id,
        type,
        tone,
        title: "Statistiques",
        items: [{ value: "", label: "" }],
      };
    case "timeline":
      return {
        id,
        type,
        tone,
        title: "Chronologie",
        steps: [{ label: "", date: "" }],
      };
    case "playtesters":
      return { id, type, tone, names: "" };
    case "contact":
      return { id, type, title: "Nous contacter" };
  }
}

export function newGame(name: string, slug: string): Game {
  const year = new Date().getFullYear();
  const parts = name.trim().split(/\s+/);
  const half = Math.ceil(parts.length / 2);
  return {
    id: uid() + uid(),
    slug,
    published: false,
    featured: false,
    status: "prototype",
    name,
    titleLine1: parts.slice(0, half).join(" "),
    titleLine2: parts.slice(half).join(" "),
    titleSize: "auto",
    logo: "",
    description: "",
    authors: ["Hugo", "Julien"],
    dates: `${year} – 20XX`,
    players: "2-4",
    age: "8+",
    time: "30'",
    updatedAt: new Date().toISOString(),
    blocks: [
      newBlock("info"),
      {
        ...(newBlock("textImage", "white") as Extract<Block, { type: "textImage" }>),
        title: "Présentation",
      },
      newBlock("contact"),
    ],
  };
}
