import { NextResponse, type NextRequest } from "next/server";
import { COOKIE_NAME, verifySessionToken } from "@/lib/session";

// Protège tout /admin (sauf la page de connexion) et /api/admin.
export async function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;
  const logged = await verifySessionToken(req.cookies.get(COOKIE_NAME)?.value);

  if (pathname === "/admin/login") {
    // déjà connecté : direction le tableau de bord
    if (logged) {
      const url = req.nextUrl.clone();
      url.pathname = "/admin";
      return NextResponse.redirect(url);
    }
    return NextResponse.next();
  }

  if (logged) return NextResponse.next();

  if (pathname.startsWith("/api/")) {
    return NextResponse.json({ error: "Non autorisé" }, { status: 401 });
  }
  const url = req.nextUrl.clone();
  url.pathname = "/admin/login";
  url.search = "";
  return NextResponse.redirect(url);
}

export const config = {
  matcher: ["/admin/:path*", "/api/admin/:path*"],
};
