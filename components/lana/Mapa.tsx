"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { PackageOpen, Settings } from "lucide-react";
import { aventuraPrincipal } from "@/lib/lana/contenido";
import { RUTA_MAPA } from "@/lib/lana/contenido/mapa";
import type { Zona } from "@/lib/lana/tipos";
import {
  capituloCompletado,
  capituloDesbloqueado,
  completarCapitulo,
  otorgarMuelita,
  siguienteCapitulo,
  TOTAL_CAPITULOS,
} from "@/lib/lana/progreso-logica";
import { actualizarProgreso, reiniciarProgreso, useProgreso } from "./almacen-progreso";
import { Ajustes } from "./Ajustes";
import { CartelConsultorio } from "./CartelConsultorio";
import { Coleccion } from "./Coleccion";
import { CapaPersonaje, Destellos, Escena, Hotspot, ImagenEscena, type EstadoHotspot } from "./Escena";
import { IconoMuelita } from "./iconos";


/** Zonas PROVISIONALES (cuadrícula 3×4) usadas solo mientras no exista consultorio_mapa.webp definitivo. */
function zonaProvisional(indice: number): Zona {
  const col = indice % 3;
  const fila = Math.floor(indice / 3);
  return { x: 0.05 + col * 0.31, y: 0.2 + fila * 0.16, w: 0.28, h: 0.13 };
}

export function Mapa({
  existeMapa,
  existeMuelitas,
  modoDesarrollo,
}: {
  existeMapa: boolean;
  existeMuelitas: Record<string, boolean>;
  modoDesarrollo: boolean;
}) {
  const router = useRouter();
  const p = useProgreso();
  const [aviso, setAviso] = useState<string | null>(null);
  const [verColeccion, setVerColeccion] = useState(false);
  const [verAjustes, setVerAjustes] = useState(false);
  const caps = aventuraPrincipal.capitulos;
  const siguiente = siguienteCapitulo(p);
  // Guía de bienvenida: solo la primera vez, y no si ya hay capítulos completados.
  const verGuia = !p.guiaMapaVista && p.completados.length === 0;

  function alActivar(id: number) {
    if (capituloDesbloqueado(p, id)) {
      setAviso(null);
      router.push(`/capitulo/${id}`);
      return;
    }
    if (id === 12) {
      setAviso("El cofre se abrirá cuando hayas encontrado las primeras once muelitas.");
    } else {
      const previo = caps.find((c) => c.id === id - 1);
      setAviso(`¡Todavía no! Primero descubre «${previo?.titulo}».`);
    }
  }

  const estadoDe = (id: number): EstadoHotspot =>
    capituloCompletado(p, id) ? "completo" : id === siguiente ? "siguiente" : capituloDesbloqueado(p, id) ? "disponible" : "bloqueado";

  return (
    <>
      <Escena etiqueta="El consultorio de la Dra. Lana">
        <ImagenEscena
          archivo={RUTA_MAPA}
          alt="El consultorio de lana: un sillón turquesa, una lámpara, una puerta, una dentadura, un cofre violeta y muchos objetos para explorar."
          existe={existeMapa}
        />
        {caps.map((c) =>
          c.capa && existeMuelitas[c.capa.archivo] ? (
            <CapaPersonaje key={`capa-${c.id}`} archivo={c.capa.archivo} alt={c.capa.alt} existe pos={c.capa.pos} relacion="auto" className="capa-mapa" />
          ) : null,
        )}
        {caps.map((c, i) => (
          <Hotspot
            key={c.id}
            zona={c.zona ?? zonaProvisional(i)}
            provisional={c.zona === null || (c.capa !== undefined && !existeMuelitas[c.capa.archivo])}
            numero={c.id}
            etiqueta={`${c.acceso}: ${c.titulo}. ${capituloCompletado(p, c.id) ? "Ya conseguida." : capituloDesbloqueado(p, c.id) ? "Toca para entrar." : "Todavía bloqueado."}`}
            estado={estadoDe(c.id)}
            onActivar={() => alActivar(c.id)}
          />
        ))}
        <CartelConsultorio />
        <Destellos cantidad={5} />

        <header className="barra-mapa">
          <button type="button" className="boton-flotante" aria-label="Ajustes" onClick={() => setVerAjustes(true)}>
            <Settings aria-hidden="true" />
          </button>
          <p className="pastilla-contador" aria-live="polite">
            <IconoMuelita tam={26} />
            <span>
              {p.muelitas.length}/{TOTAL_CAPITULOS}
            </span>
            <span className="solo-lectores"> muelitas conseguidas</span>
          </p>
          <button type="button" className="boton-flotante" aria-label="Mi colección de muelitas" onClick={() => setVerColeccion(true)}>
            <PackageOpen aria-hidden="true" />
          </button>
        </header>

        {verGuia ? (
          <section className="guia-mapa" role="dialog" aria-label="Bienvenida al consultorio">
            <h2>¡Bienvenido!</h2>
            <p>
              Toca lo que <strong>brilla</strong> para empezar. Cada objeto guarda una muelita dorada.
            </p>
            <button type="button" className="boton boton-chico" onClick={() => actualizarProgreso((x) => ({ ...x, guiaMapaVista: true }))}>
              ¡Entendido!
            </button>
          </section>
        ) : null}

        {!existeMapa ? <p className="nota-provisional">Zonas provisionales: se ajustarán con el mapa definitivo.</p> : null}

        <footer className="pie-mapa">
          {aviso ? (
            <p className="aviso" role="status">
              {aviso}
            </p>
          ) : null}
          {siguiente !== null ? (
            <Link className="boton boton-ancho" href={`/capitulo/${siguiente}`}>
              {p.completados.length === 0 ? "Empezar" : "Continuar"}
            </Link>
          ) : null}
        </footer>
      </Escena>

      <Coleccion abierto={verColeccion} onCerrar={() => setVerColeccion(false)} existe={existeMuelitas} />
      <Ajustes abierto={verAjustes} onCerrar={() => setVerAjustes(false)} />

      {modoDesarrollo ? (
        <aside className="panel-dev">
          <strong>[solo desarrollo]</strong>
          <button className="boton boton-chico" type="button" onClick={() => siguiente && actualizarProgreso((x) => (siguiente === 12 ? completarCapitulo(otorgarMuelita(x, 12), 12) : completarCapitulo(x, siguiente)))}>
            Completar el siguiente capítulo
          </button>
          <button className="boton boton-chico boton-secundario" type="button" onClick={() => reiniciarProgreso()}>
            Reiniciar progreso
          </button>
        </aside>
      ) : null}
    </>
  );
}
