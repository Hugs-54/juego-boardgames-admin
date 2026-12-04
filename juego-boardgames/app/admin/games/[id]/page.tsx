import { notFound } from "next/navigation";
import { getAllGamesFresh } from "@/lib/games";
import Editor from "./editor";

export default async function EditGamePage({ params }: { params: { id: string } }) {
  const { games } = await getAllGamesFresh();
  const game = games.find((g) => g.id === params.id);
  if (!game) notFound();
  return <Editor initial={game} />;
}
