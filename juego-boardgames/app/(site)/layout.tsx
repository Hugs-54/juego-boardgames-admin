import Navbar from "../navbar/navbar";
import Footer from "../components/footer";
import { getPublishedGames } from "@/lib/games";

export default async function SiteLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const games = await getPublishedGames();

  return (
    <>
      <header>
        <Navbar
          games={games.map((g) => ({ id: g.id, name: g.name, slug: g.slug }))}
        />
      </header>
      <main>{children}</main>
      <Footer />
    </>
  );
}
