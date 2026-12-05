"use client";

import { useEffect, useState } from "react";
import GameView from "../../../../components/game-view";
import type { Game } from "@/lib/types";

export default function PreviewClient({
  initial,
  header,
  footer,
}: {
  initial: Game;
  header: React.ReactNode;
  footer: React.ReactNode;
}) {
  const key = `jg-preview-${initial.id}`;
  const [game, setGame] = useState<Game>(initial);

  useEffect(() => {
    const load = () => {
      try {
        const raw = localStorage.getItem(key);
        if (raw) setGame(JSON.parse(raw) as Game);
      } catch {}
    };
    load();
    const onStorage = (e: StorageEvent) => e.key === key && load();
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, [key]);

  return (
    <div className="bg-white">
      <header className="relative z-50">{header}</header>
      <main>
        <GameView game={game} />
      </main>
      {footer}
      <div className="pointer-events-none fixed bottom-3 left-1/2 z-[60] -translate-x-1/2 rounded-full bg-amber-100 px-4 py-1.5 text-xs text-amber-900 shadow">
        Aperçu du brouillon — se met à jour pendant que tu modifies
      </div>
    </div>
  );
}
