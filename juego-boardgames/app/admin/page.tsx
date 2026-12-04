import Link from "next/link";
import { getAllGamesFresh } from "@/lib/games";
import { backend } from "@/lib/store";
import NewGameForm from "./new-game-form";

export default async function Dashboard() {
  const { games, seeded } = await getAllGamesFresh();
  const storage = backend();
  const featured = games.find((g) => g.featured && g.published);

  return (
    <main className="mx-auto max-w-5xl px-4 py-8 space-y-6">
      {storage === "none" && (
        <div className="rounded-xl border border-amber-300 bg-amber-50 p-4 text-sm text-amber-900">
          <strong>Base de données non configurée.</strong> Tu peux consulter les
          jeux, mais pas enregistrer de modification. Ajoute « Upstash Redis »
          (et « Blob » pour les images) depuis l&apos;onglet Storage de ton
          projet Vercel — voir <code>ADMIN.md</code>.
        </div>
      )}
      {storage !== "none" && seeded && (
        <div className="rounded-xl border border-sky-200 bg-sky-50 p-4 text-sm text-sky-900">
          Les jeux ci-dessous viennent du site actuel. Ils seront enregistrés en
          base dès ta première modification.
        </div>
      )}

      <section className="rounded-2xl bg-white p-5 shadow-sm border border-gray-100">
        <h2 className="font-bree text-xl text-[#58937E] mb-3">Ajouter un jeu</h2>
        <NewGameForm />
      </section>

      <section>
        <div className="flex items-baseline justify-between mb-3">
          <h2 className="font-bree text-xl text-[#58937E]">Jeux ({games.length})</h2>
          <p className="text-sm text-gray-500">
            À la une : {featured ? <strong>{featured.name}</strong> : "aucun"}
          </p>
        </div>
        <ul className="grid gap-3">
          {games.map((g) => (
            <li
              key={g.id}
              className="flex items-center gap-4 rounded-2xl bg-white p-3 shadow-sm border border-gray-100"
            >
              <div className="h-16 w-16 shrink-0 rounded-xl bg-[#f3f7f5] flex items-center justify-center overflow-hidden">
                {g.logo ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={g.logo} alt="" className="h-full w-full object-contain" />
                ) : (
                  <span className="text-xs text-gray-400">Pas de logo</span>
                )}
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate font-semibold">{g.name}</p>
                <p className="truncate text-xs text-gray-500">/{g.slug}</p>
                <div className="mt-1 flex flex-wrap gap-1.5 text-[11px]">
                  <span
                    className={`rounded-full px-2 py-0.5 ${
                      g.published
                        ? "bg-emerald-100 text-emerald-800"
                        : "bg-gray-200 text-gray-700"
                    }`}
                  >
                    {g.published ? "Publié" : "Brouillon"}
                  </span>
                  <span className="rounded-full bg-[#58937E]/15 px-2 py-0.5 text-[#3f6f5d]">
                    {g.status === "prototype" ? "Prototype" : "Terminé"}
                  </span>
                  {g.featured && (
                    <span className="rounded-full bg-amber-100 px-2 py-0.5 text-amber-800">
                      À la une
                    </span>
                  )}
                </div>
              </div>
              <div className="flex shrink-0 items-center gap-2">
                {g.published && (
                  <Link
                    href={`/${g.slug}`}
                    target="_blank"
                    className="hidden sm:inline rounded-lg px-3 py-1.5 text-sm text-gray-600 hover:bg-gray-100"
                  >
                    Voir ↗
                  </Link>
                )}
                <Link
                  href={`/admin/games/${g.id}`}
                  className="rounded-lg bg-[#58937E] px-3 py-1.5 text-sm font-medium text-white hover:bg-[#4a7e6b]"
                >
                  Modifier
                </Link>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
