"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { ChevronLeft } from "lucide-react";
import {
  CAPA_PEREZ_PREOCUPADO,
  CAPA_PEREZ_SALUDO,
  PEREZ_RELACION,
  PEREZ_SALUDO_RELACION,
  RUTAS_INTRO,
  ZONA_PICAPORTE,
  intro,
} from "@/lib/lana/contenido/intro";
import { actualizarProgreso, useProgreso } from "./almacen-progreso";
import { CapaPersonaje, Destellos, Escena, Hotspot, ImagenEscena, TarjetaTexto } from "./Escena";
import { useReducirMovimiento } from "./movimiento";

type Paso = 0 | 1 | 2;
const DURACION_PUERTA_MS = 1500;

export function Intro({ existe }: { existe: Record<string, boolean> }) {
  const router = useRouter();
  const progreso = useProgreso();
  const reducir = useReducirMovimiento();
  const [paso, setPaso] = useState<Paso>(0);
  const [abriendo, setAbriendo] = useState(false);
  const [escrito, setEscrito] = useState<string | null>(null); // null = usar el nombre guardado
  const temporizador = useRef<number | null>(null);

  useEffect(() => () => {
    if (temporizador.current) window.clearTimeout(temporizador.current);
  }, []);

  const nombre = escrito ?? progreso.nombre;
  const [pantalla1, pantalla2, pantalla3] = intro;

  function abrirPuerta() {
    if (abriendo) return;
    setAbriendo(true);
    temporizador.current = window.setTimeout(() => setPaso(1), reducir ? 250 : DURACION_PUERTA_MS);
  }

  function guardarNombreYSeguir() {
    const limpio = nombre.trim().slice(0, 30);
    actualizarProgreso((p) => ({ ...p, nombre: limpio }));
    setPaso(2);
  }

  function comenzar() {
    actualizarProgreso((p) => ({ ...p, introVista: true }));
    router.push("/consultorio");
  }

  return (
    <Escena etiqueta="Introducción">
      {paso === 0 ? (
        <>
          <ImagenEscena archivo={RUTAS_INTRO.casaAbierta} alt="" decorativa existe={existe[RUTAS_INTRO.casaAbierta]} />
          <ImagenEscena
            archivo={RUTAS_INTRO.casaCerrada}
            alt={pantalla1.imagen.alt}
            existe={existe[RUTAS_INTRO.casaCerrada]}
            className={abriendo ? "puerta-abriendo" : ""}
          />
          {abriendo ? <div className="luz-puerta" aria-hidden="true" /> : null}
          {abriendo ? <Destellos cantidad={9} /> : null}
          {!abriendo ? (
            <Hotspot zona={ZONA_PICAPORTE} etiqueta="Tocar el picaporte para abrir la puerta" estado="siguiente" onActivar={abrirPuerta} />
          ) : null}
          <TarjetaTexto className={abriendo ? "tarjeta-saliendo" : ""}>
            <p>{pantalla1.bloques[0].texto}</p>
            {!abriendo ? <p className="indicacion">Toca el picaporte dorado.</p> : null}
          </TarjetaTexto>
        </>
      ) : null}

      {paso === 1 ? (
        <>
          <ImagenEscena archivo={RUTAS_INTRO.casaAbierta} alt={pantalla2.imagen.alt} existe={existe[RUTAS_INTRO.casaAbierta]} className="aparece" />
          <CapaPersonaje
            archivo={RUTAS_INTRO.perezSaludo}
            alt="El Ratoncito Pérez saluda con una patita."
            existe={existe[RUTAS_INTRO.perezSaludo]}
            pos={CAPA_PEREZ_SALUDO}
            relacion={PEREZ_SALUDO_RELACION}
            className="entra-perez"
          />
          <Destellos cantidad={6} />
          <TarjetaTexto quien="Pérez" className="tarjeta-arriba">
            <p>{pantalla2.bloques[0].texto}</p>
          </TarjetaTexto>
          <form
            className="controles-abajo"
            onSubmit={(e) => {
              e.preventDefault();
              guardarNombreYSeguir();
            }}
          >
            <div className="fila-nombre">
              <label htmlFor="nombre-nino" className="solo-lectores">Tu nombre (opcional)</label>
              <input
                id="nombre-nino"
                value={nombre}
                onChange={(e) => setEscrito(e.target.value)}
                maxLength={30}
                placeholder="Tu nombre (opcional)"
                autoComplete="off"
                enterKeyHint="next"
              />
              <button className="boton" type="submit">Continuar</button>
            </div>
            <p className="ayuda">Tu nombre se queda solo en este dispositivo.</p>
          </form>
        </>
      ) : null}

      {paso === 2 ? (
        <>
          <ImagenEscena archivo={RUTAS_INTRO.cofreFondo} alt={pantalla3.imagen.alt} existe={existe[RUTAS_INTRO.cofreFondo]} className="aparece" />
          <CapaPersonaje
            archivo={RUTAS_INTRO.perezPreocupado}
            alt="El Ratoncito Pérez se lleva una patita a la mejilla, preocupado."
            existe={existe[RUTAS_INTRO.perezPreocupado]}
            pos={CAPA_PEREZ_PREOCUPADO}
            relacion={PEREZ_RELACION}
            className="entra-perez"
          />
          <TarjetaTexto quien="Pérez" className="tarjeta-arriba">
            <p>{pantalla3.bloques[0].texto}</p>
          </TarjetaTexto>
          <div className="controles-abajo controles-solo-boton">
            <button className="boton boton-ancho" type="button" onClick={comenzar}>
              ¡Comenzar la aventura!
            </button>
          </div>
        </>
      ) : null}

      {paso > 0 ? (
        <button
          type="button"
          className="boton-flotante boton-atras"
          aria-label="Volver a la pantalla anterior"
          onClick={() => {
            if (paso === 1) {
              setAbriendo(false);
              setPaso(0);
            } else setPaso(1);
          }}
        >
          <ChevronLeft aria-hidden="true" />
        </button>
      ) : null}
    </Escena>
  );
}
