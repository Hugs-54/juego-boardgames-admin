import Link from "next/link";
import TextImageBloc from "../components/text-image-bloc";
import TitlePage from "../components/title-page";
import GameGrid from "../components/game-grid";
import { getPublishedGames } from "@/lib/games";
import { truncate } from "@/lib/utils";
export const dynamic = "force-dynamic";

export default async function Home() {
  const games = await getPublishedGames();
  const featuredGame = games.find((g) => g.featured);

  return (
    <div>
      <TitlePage title1="ACCUEIL" title2="JU&GO" imgSrc="/Logo_JueGo.png" />
      <div className="bg-[#58937E] flow-root">
        {featuredGame && (
          <Link href={`/${featuredGame.slug}`} className="block">
            <TextImageBloc
              title="A la une"
              text={
                <>
                  <h2 className="text-xl sm:text-2xl md:text-3xl xl:text-5xl text-[#305B68] pb-4">
                    {featuredGame.name}
                  </h2>
                  <p>{truncate(featuredGame.description, 150)}</p>
                </>
              }
              image={
                featuredGame.logo
                  ? {
                      source: featuredGame.logo,
                      isLeft: false,
                      alt: featuredGame.name,
                    }
                  : undefined
              }
              hideShadowBloc
            />
          </Link>
        )}

        <Link href="/discover-us" className="block">
          <TextImageBloc
            text={
              <>
                <h2 className="text-xl sm:text-2xl md:text-3xl xl:text-5xl text-[#305B68] pb-2 sm:pb-3">
                  Nous découvrir
                </h2>
                <p>
                  Ju&Go est l&apos;association de deux frères, Hugo et Julien,
                  dont le but est de créer et de développer des jeux de...
                </p>
              </>
            }
            image={{
              source: "/LesDeuxFreres_rond.png",
              isLeft: true,
              alt: "Hugo et Julien",
            }}
            hideShadowBloc
          />
        </Link>

        <GameGrid games={games} />
      </div>
    </div>
  );
}
