import { FaFacebook, FaInstagram, FaYoutube } from "react-icons/fa";
import Link from "next/link";
import { getPublishedGames } from "@/lib/games";

export default async function Footer() {
  const games = await getPublishedGames();

  return (
    <footer className="bg-[#58937E] text-white font-bree py-4 flex flex-col items-center space-y-2 text-sm sm:text-base shadow-bloc-top-phone sm:shadow-bloc-top">
      <nav className="flex flex-wrap justify-center gap-x-4 gap-y-1 sm:gap-x-6 px-4">
        <Link href="/" className="hover:underline">
          Accueil
        </Link>
        {games.map((game) => (
          <Link
            key={game.id}
            className="hover:underline"
            href={`/${game.slug}`}
          >
            {game.name}
          </Link>
        ))}
        <Link href="/contact" className="hover:underline">
          Contact
        </Link>
      </nav>

      <div className="flex gap-4 text-xl sm:text-2xl">
        <Link
          href="https://www.instagram.com/juego_boardgames/?hl=fr"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Instagram"
          className="hover:scale-110 transition-transform"
        >
          <FaInstagram />
        </Link>

        <Link
          href="https://www.facebook.com/profile.php?id=61590285694604"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Facebook"
          className="hover:scale-110 transition-transform"
        >
          <FaFacebook />
        </Link>

        <Link
          href="https://www.youtube.com/@JueGoBoardgames"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="YouTube"
          className="hover:scale-110 transition-transform"
        >
          <FaYoutube />
        </Link>
      </div>

      <div className="text-white text-xs sm:text-sm font-medium">
        © {new Date().getFullYear()} Ju&Go
      </div>
    </footer>
  );
}
