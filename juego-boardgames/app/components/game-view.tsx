import React from "react";
import type { Block, Game } from "@/lib/types";
import { toYoutubeEmbed } from "@/lib/utils";
import TitlePage from "./title-page";
import GameInfo from "./game-info";
import TextImageBloc from "./text-image-bloc";
import BubbleCloud from "./bubble-cloud";
import VideoBloc from "./video-bloc";
import Review from "./review";
import Gallery from "./gallery";
import Statistics from "./statistics";
import Timeline from "./timeline";
import Playtesters from "./playtesters";
import ContactForm from "./contact-form";
import RichText from "./rich-text";

function BlockView({ block, game }: { block: Block; game: Game }) {
  switch (block.type) {
    case "info":
      if (!game.players && !game.time && !game.age) return null;
      return (
        <GameInfo time={game.time} age={game.age} nbPlayer={game.players} />
      );

    case "bubbles": {
      if (!block.main) return null;
      const [b1 = "", b2 = "", b3 = ""] = block.bubbles;
      return (
        <BubbleCloud
          isWhite={block.tone === "white"}
          main={block.main}
          bubble1={b1}
          bubble2={b2}
          bubble3={b3}
        />
      );
    }

    case "textImage":
      if (!block.title && !block.text.trim() && !block.image) return null;
      return (
        <TextImageBloc
          isWhite={block.tone === "white"}
          title={block.title || undefined}
          text={<RichText text={block.text} />}
          image={
            block.image
              ? {
                  source: block.image,
                  isLeft: block.imageSide === "left",
                  alt: block.imageAlt || block.title,
                }
              : undefined
          }
        />
      );

    case "video": {
      const embed = toYoutubeEmbed(block.url);
      if (!embed) return null;
      return (
        <VideoBloc
          isWhite={block.tone === "white"}
          title={block.title || undefined}
          ytbLink={embed}
        />
      );
    }

    case "reviews": {
      const items = block.items.filter((r) => r.text.trim());
      if (!items.length) return null;
      return (
        <Review
          isWhite={block.tone === "white"}
          title={block.title}
          reviews={items}
        />
      );
    }

    case "gallery":
      if (!block.images.length) return null;
      return (
        <Gallery
          isWhite={block.tone === "white"}
          title={block.title}
          images={block.images}
        />
      );

    case "stats": {
      const stats = block.items.filter((s) => s.value || s.label);
      if (!stats.length) return null;
      return (
        <Statistics
          isWhite={block.tone === "white"}
          title={block.title}
          stats={stats}
        />
      );
    }

    case "timeline": {
      const steps = block.steps.filter((s) => s.label || s.date);
      if (!steps.length) return null;
      return (
        <Timeline
          isWhite={block.tone === "white"}
          title={block.title}
          steps={steps}
        />
      );
    }

    case "playtesters": {
      const names = block.names
        .split(/[\n,;]+/)
        .map((n) => n.trim())
        .filter(Boolean);
      if (!names.length) return null;
      return (
        <Playtesters isWhite={block.tone === "white"} playtesters={names} />
      );
    }

    case "contact":
      return <ContactForm withTitle withTopShadow title={block.title} />;
  }
}

/** Petit titre automatique si une ligne est longue (ex. « PASSIONNÉMENT »). */
function isBigTitle(game: Game): boolean {
  if (game.titleSize === "small") return true;
  if (game.titleSize === "normal") return false;
  const longest = Math.max(game.titleLine1.length, game.titleLine2.length);
  return longest > 11;
}

export default function GameView({ game }: { game: Game }) {
  return (
    <>
      <TitlePage
        hasBigTitle={isBigTitle(game)}
        title1={game.titleLine1.toUpperCase()}
        title2={game.titleLine2.toUpperCase()}
        imgSrc={game.logo || "/Logo_JueGo.png"}
        imgAlt={`Logo ${game.name}`}
        text={
          game.description.trim() ? (
            <RichText text={game.description} />
          ) : undefined
        }
        authors={game.authors}
        dates={game.dates}
      />
      {game.blocks.map((block) => (
        <BlockView key={block.id} block={block} game={game} />
      ))}
    </>
  );
}
