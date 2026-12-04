import { notFound } from "next/navigation";
import { getAllGamesFresh, getPublishedGames } from "@/lib/games";
import Navbar from "../../../../navbar/navbar";
import Footer from "../../../../components/footer";
import PreviewClient from "./preview-client";

export default async function PreviewPage({
  params,
}: {
  params: { id: string };
}) {
  const { games } = await getAllGamesFresh();
  const game = games.find((g) => g.id === params.id);
  if (!game) notFound();
  const published = await getPublishedGames();

  return (
    <PreviewClient
      initial={game}
      header={
        <Navbar
          games={published.map((g) => ({
            id: g.id,
            name: g.name,
            slug: g.slug,
          }))}
        />
      }
      footer={<Footer />}
    />
  );
}
