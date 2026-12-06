import { NextResponse, type NextRequest } from "next/server";
import { COOKIE_ACCESO, tokenValido } from "@/lib/lana/acceso";

/** El «portero»: sin cookie válida no se entra a la aventura ni a los recursos para familias. */
export async function proxy(req: NextRequest) {
  if (await tokenValido(req.cookies.get(COOKIE_ACCESO)?.value)) return NextResponse.next();
  const url = req.nextUrl.clone();
  url.pathname = "/entrar";
  url.search = `?siguiente=${encodeURIComponent(req.nextUrl.pathname)}`;
  return NextResponse.redirect(url);
}

export const config = {
  matcher: ["/aventura/:path*", "/consultorio/:path*", "/capitulo/:path*", "/familias/:path*"],
};
