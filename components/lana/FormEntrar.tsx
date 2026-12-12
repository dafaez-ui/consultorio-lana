"use client";

import { useActionState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { entrar, type EstadoEntrar } from "@/app/entrar/actions";
import { CapaPersonaje, Destellos, Escena, ImagenEscena } from "./Escena";
import { RUTAS_INTRO, PEREZ_SALUDO_RELACION } from "@/lib/lana/contenido/intro";

const ESPERA_PUERTA_MS = 1500;

/** Pantalla de la palabra mágica: la casita de Pérez, con él asomándose por el costado. Al acertar, la puerta se ilumina y se abre el cuento. */
export function FormEntrar({ siguiente, configurado }: { siguiente: string; configurado: boolean }) {
  const router = useRouter();
  const [estado, accion, pendiente] = useActionState<EstadoEntrar, FormData>(entrar, { error: null, destino: null, intento: 0 });
  const abriendo = estado.destino !== null;

  useEffect(() => {
    if (!estado.destino) return;
    const reducido = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const t = window.setTimeout(() => router.push(estado.destino as string), reducido ? 200 : ESPERA_PUERTA_MS);
    return () => window.clearTimeout(t);
  }, [estado.destino, router]);

  return (
    <Escena etiqueta="La puerta turquesa">
      <ImagenEscena archivo={RUTAS_INTRO.casaCerrada} alt="Una casita de lana con una pequeña puerta turquesa cerrada, rodeada de flores y hojas." existe decorativa />
      {abriendo ? <div className="entrada-luz" aria-hidden="true" /> : null}
      <CapaPersonaje
        archivo={RUTAS_INTRO.perezSaludo}
        alt="El Ratoncito Pérez se asoma por un costado y saluda."
        existe
        pos={{ x: 0.7, y: 0.33, w: 0.32 }}
        relacion={PEREZ_SALUDO_RELACION}
        className="entrada-perez"
      />
      {abriendo ? <Destellos cantidad={10} /> : null}

      <form action={accion} className={`entrada-tarjeta${estado.error ? (estado.intento % 2 ? " sacude-a" : " sacude-b") : ""}`}>
        <input type="hidden" name="siguiente" value={siguiente} />
        <h1>La puerta turquesa</h1>
        <label htmlFor="palabra">Di la palabra mágica para abrirla</label>
        <input
          id="palabra"
          name="palabra"
          type="password"
          autoComplete="off"
          autoCapitalize="none"
          required
          disabled={!configurado || abriendo}
          aria-describedby="ayuda-palabra"
        />
        <p id="ayuda-palabra" className="ayuda">
          No importan las mayúsculas ni las tildes.
        </p>
        {!configurado ? <p role="alert" className="error">El acceso todavía no está configurado.</p> : null}
        {estado.error ? <p role="alert" className="error">{estado.error}</p> : null}
        {abriendo ? <p role="status" className="entrada-abre">¡Se abre la puerta!</p> : null}
        <button className="boton" type="submit" disabled={pendiente || abriendo || !configurado}>
          {abriendo ? "Abriendo…" : pendiente ? "Probando…" : "Abrir la puerta"}
        </button>
      </form>
    </Escena>
  );
}
