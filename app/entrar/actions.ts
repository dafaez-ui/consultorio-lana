"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { COOKIE_ACCESO, DURACION_COOKIE_S, accesoConfigurado, claveCorrecta, destinoSeguro, emitirToken } from "@/lib/lana/acceso";

export interface EstadoEntrar {
  error: string | null;
}

export async function entrar(_previo: EstadoEntrar, datos: FormData): Promise<EstadoEntrar> {
  if (!accesoConfigurado()) {
    return { error: "El acceso todavía no está configurado." };
  }
  const intento = String(datos.get("palabra") ?? "").slice(0, 100);
  if (!(await claveCorrecta(intento))) {
    await new Promise((r) => setTimeout(r, 700)); // frena intentos repetidos
    return { error: "Esa no es la palabra mágica. ¡Inténtalo otra vez!" };
  }
  const token = await emitirToken();
  if (!token) return { error: "El acceso todavía no está configurado." };
  const jar = await cookies();
  jar.set(COOKIE_ACCESO, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: DURACION_COOKIE_S,
  });
  redirect(destinoSeguro(datos.get("siguiente")));
}
