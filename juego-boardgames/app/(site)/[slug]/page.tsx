import type { Metadata } from "next";
import { notFound } from "next/navigation";
import GameView from "../../components/game-view";
import { getPublishedGameBySlug } from "@/lib/games";
import { truncate } from "@/lib/utils";
export const dynamic = "force-dynamic";

type Props = { params: { slug: string } };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const game = await getPublishedGameBySlug(params.slug);
  if (!game) return {};
  return {
    title: `${game.name} – Ju&Go`,
    description:
      truncate(
        game.description
          .replace(/\*\*/g, "")
          .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1"),
        160,
      ) || undefined,
    openGraph: game.logo ? { images: [game.logo] } : undefined,
  };
}

export default async function GamePage({ params }: Props) {
  const game = await getPublishedGameBySlug(params.slug);
  if (!game) notFound();
  return <GameView game={game} />;
}
