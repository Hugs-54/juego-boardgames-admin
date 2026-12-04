import type { Metadata } from "next";
import Link from "next/link";
import { isAdmin } from "@/lib/auth";
import { logoutAction } from "./actions";

export const metadata: Metadata = {
  title: "Administration – Ju&Go",
  robots: { index: false, follow: false, nocache: true },
};

export const dynamic = "force-dynamic";

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const logged = await isAdmin();

  return (
    <div className="min-h-screen bg-[#f3f7f5] text-gray-800">
      <header className="bg-[#58937E] text-white shadow">
        <div className="mx-auto max-w-5xl px-4 py-3 flex items-center justify-between gap-4">
          <Link href="/admin" className="font-bree text-xl sm:text-2xl">
            Ju&amp;Go · Administration
          </Link>
          {logged && (
            <div className="flex items-center gap-4 text-sm">
              <Link href="/" target="_blank" className="hover:underline">
                Voir le site ↗
              </Link>
              <form action={logoutAction}>
                <button
                  type="submit"
                  className="rounded-lg bg-white/15 px-3 py-1.5 hover:bg-white/25"
                >
                  Se déconnecter
                </button>
              </form>
            </div>
          )}
        </div>
      </header>
      {children}
    </div>
  );
}
