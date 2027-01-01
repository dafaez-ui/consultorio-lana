"use client";

import Link from "next/link";
import { Fragment, useEffect, useRef, useState, useSyncExternalStore, type CSSProperties, type TouchEvent } from "react";
import { ChevronDown, ChevronLeft, ChevronRight, ChevronUp, Home, KeyRound, Lightbulb, LightbulbOff, RotateCcw, RotateCw, Star } from "lucide-react";
import type { Bloque, CapaEscena, CapituloMeta, Pantalla } from "@/lib/lana/tipos";
import { capituloDesbloqueado, completarCapitulo, TOTAL_CAPITULOS } from "@/lib/lana/progreso-logica";
import { actualizarProgreso, useProgreso } from "./almacen-progreso";
import { CapaPersonaje, Destellos, Escena, Hotspot, ImagenEscena, TarjetaTexto } from "./Escena";
import { IconoMuelita } from "./iconos";
import { useReducirMovimiento } from "./movimiento";

const DURACION_RECOGER_MS = 1100;
const sinSuscripcion = () => () => {};
const MAX_CARACTERES_PASO = 150;

/** Límites del sillón de juguete: 3 niveles de altura y 3 de reclinado (sin tiempos ni respuestas incorrectas). */
const NIVEL_MAX = 3;
const PASO_ALTURA = 1.8; // % de la altura del sillón por nivel
const PASO_RECLINAR = 7; // grados por nivel
const MENSAJES_SILLON = {
  subir: "¡Ya está lo más arriba que puede!",
  bajar: "¡Ya está lo más abajo!",
  reclinar: "¡Ya está muy reclinado! Puedes enderezarlo.",
  enderezar: "¡Ya está derechito!",
} as const;

/** Reparte el texto literal del guion en pasos cortos (sin cortar ningún bloque) para que nunca tape la escena. */
function agruparEnPasos(bloques: Bloque[]): Bloque[][] {
  const pasos: Bloque[][] = [];
  let actual: Bloque[] = [];
  let largo = 0;
  for (const b of bloques) {
    if (actual.length && largo + b.texto.length > MAX_CARACTERES_PASO) {
      pasos.push(actual);
      actual = [];
      largo = 0;
    }
    actual.push(b);
    largo += b.texto.length;
  }
  if (actual.length) pasos.push(actual);
  return pasos;
}

/**
 * Lector de capítulos: imagen a pantalla completa (marco 9:16), texto arriba, controles abajo.
 * Todo es opcional salvo avanzar: las actividades se pueden saltar y la muelita se entrega al terminar el capítulo.
 */
export function Lector({
  capitulo,
  pantallas,
  existe,
}: {
  capitulo: CapituloMeta;
  pantallas: Pantalla[];
  existe: Record<string, boolean>;
}) {
  const montado = useSyncExternalStore(sinSuscripcion, () => true, () => false);
  const progreso = useProgreso();
  const reducir = useReducirMovimiento();
  const [indiceLocal, setIndiceLocal] = useState<number | null>(null);
  const [hechas, setHechas] = useState<Record<string, string | true>>({});
  const [pasos, setPasos] = useState<Record<string, number>>({});
  const [avisoSillon, setAvisoSillon] = useState<string | null>(null);
  const [recogiendo, setRecogiendo] = useState(false);
  const [cierre, setCierre] = useState<{ yaTenia: boolean } | null>(null);
  const inicioToque = useRef<number | null>(null);
  const temporizador = useRef<number | null>(null);

  useEffect(() => () => {
    if (temporizador.current) window.clearTimeout(temporizador.current);
  }, []);

  const total = pantallas.length;
  const guardado = progreso.capituloActual === capitulo.id ? Math.min(progreso.pantallaActual, total - 1) : 0;
  const indice = Math.min(indiceLocal ?? guardado, total - 1);
  const pantalla = pantallas[indice];
  const inter = pantalla.interaccion;
  const hecha = hechas[pantalla.id];
  const esUltima = indice === total - 1;
  const marca = inter.tipo === "efectos" || inter.tipo === "vaciar" ? false : !!hecha;
  const claveTexto = `${pantalla.id}-${marca ? "b" : "a"}`;
  const listaTexto = inter.tipo === "revelar" && hecha && inter.bloquesDespues ? inter.bloquesDespues : pantalla.bloques;
  const pasosTexto = agruparEnPasos(listaTexto);
  const paso = Math.min(pasos[claveTexto] ?? 0, pasosTexto.length - 1);

  function ir(n: number) {
    const destino = Math.max(0, Math.min(total - 1, n));
    setIndiceLocal(destino);
    setAvisoSillon(null);
    actualizarProgreso((p) => ({ ...p, capituloActual: capitulo.id, pantallaActual: destino }));
  }

  function recoger() {
    if (recogiendo || cierre) return;
    const yaTenia = progreso.muelitas.includes(capitulo.id);
    setRecogiendo(true);
    temporizador.current = window.setTimeout(
      () => {
        actualizarProgreso((p) => ({ ...completarCapitulo(p, capitulo.id), capituloActual: null, pantallaActual: 0 }));
        setCierre({ yaTenia });
        setRecogiendo(false);
      },
      reducir ? 0 : DURACION_RECOGER_MS,
    );
  }

  const [sillonAltura, sillonReclinado] =
    inter.tipo === "sillon" && typeof hecha === "string" ? hecha.split(",").map((n) => Number(n) || 0) : [0, 0];

  function moverSillon(accion: keyof typeof MENSAJES_SILLON) {
    if (inter.tipo !== "sillon") return;
    let a = sillonAltura;
    let r = sillonReclinado;
    if (accion === "subir") a += 1;
    if (accion === "bajar") a -= 1;
    if (accion === "reclinar") r += 1;
    if (accion === "enderezar") r -= 1;
    if (a < 0 || a > NIVEL_MAX || r < 0 || r > NIVEL_MAX) {
      setAvisoSillon(MENSAJES_SILLON[accion]);
      return;
    }
    setAvisoSillon(null);
    setHechas((h) => ({ ...h, [pantalla.id]: `${a},${r}` }));
  }

  const nivelAgua = inter.tipo === "vaciar" ? Math.min(Number(hecha) || 0, inter.niveles.length - 1) : 0;
  const repetir = useRef<number | null>(null);
  function bajarAgua() {
    if (inter.tipo !== "vaciar") return;
    const ultimo = inter.niveles.length - 1;
    setHechas((h) => ({ ...h, [pantalla.id]: String(Math.min((Number(h[pantalla.id]) || 0) + 1, ultimo)) }));
  }
  function empezarAspirar() {
    bajarAgua();
    if (repetir.current !== null) window.clearInterval(repetir.current);
    repetir.current = window.setInterval(bajarAgua, 900);
  }
  function pararAspirar() {
    if (repetir.current !== null) window.clearInterval(repetir.current);
    repetir.current = null;
  }
  useEffect(() => pararAspirar, []);

  const manoArriba = inter.tipo === "pausa" && hecha === "arriba";
  const fase = inter.tipo === "respirar" && typeof hecha === "string" ? hecha : null;
  const luzEncendida = inter.tipo === "interruptor" && hecha === "si";
  const alternarLuz = () => setHechas((h) => ({ ...h, [pantalla.id]: h[pantalla.id] === "si" ? "no" : "si" }));
  const capaFija = (c: CapaEscena, className = "capa-mapa") =>
    existe[c.archivo] ? <CapaPersonaje key={c.archivo} archivo={c.archivo} alt={c.alt} existe pos={c.pos} relacion={c.relacion} giro={c.giro} origen={c.origen} className={className} /> : null;

  function encontrar(id: string) {
    if (inter.tipo !== "buscar" || hallados.includes(id)) return;
    const lista = [...hallados, id];
    setHechas((h) => ({ ...h, [pantalla.id]: lista.join(",") }));
    if (inter.avanzarAlTerminar && lista.length === inter.objetos.length) {
      temporizador.current = window.setTimeout(() => ir(indice + 1), reducir ? 300 : 1100);
    }
  }

  function siguiente() {
    if (paso < pasosTexto.length - 1) {
      setPasos((p) => ({ ...p, [claveTexto]: paso + 1 }));
      return;
    }
    // Si la pantalla esconde una sorpresa que cuenta el resto del texto, «Siguiente» la revela primero.
    if (inter.tipo === "revelar" && !hecha) {
      setHechas((h) => ({ ...h, [pantalla.id]: true }));
      return;
    }
    if (!esUltima) ir(indice + 1);
    else recoger();
  }

  function atras() {
    if (paso > 0) setPasos((p) => ({ ...p, [claveTexto]: paso - 1 }));
    else ir(indice - 1);
  }

  // Teclado: flechas para navegar.
  useEffect(() => {
    if (!montado) return;
    function alTeclear(e: KeyboardEvent) {
      if (cierre || (e.target instanceof HTMLElement && /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName))) return;
      if (e.key === "ArrowRight") siguiente();
      if (e.key === "ArrowLeft") atras();
    }
    window.addEventListener("keydown", alTeclear);
    return () => window.removeEventListener("keydown", alTeclear);
  });

  if (!montado) return <Escena etiqueta={`Capítulo ${capitulo.id}`}>{null}</Escena>;

  if (!capituloDesbloqueado(progreso, capitulo.id)) {
    return (
      <main className="pagina pila centrado">
        <h1>¡Todavía no!</h1>
        <p>Primero descubre los capítulos anteriores en el consultorio.</p>
        <Link className="boton" href="/consultorio">Volver al consultorio</Link>
      </main>
    );
  }

  function alTocarInicio(e: TouchEvent) {
    inicioToque.current = e.touches[0]?.clientX ?? null;
  }
  function alTocarFin(e: TouchEvent) {
    const x0 = inicioToque.current;
    inicioToque.current = null;
    if (x0 === null || cierre) return;
    const dx = (e.changedTouches[0]?.clientX ?? x0) - x0;
    if (dx < -70) siguiente();
    if (dx > 70) ir(indice - 1);
  }

  const hallados = inter.tipo === "buscar" && typeof hecha === "string" ? hecha.split(",").filter(Boolean) : [];
  const siguienteObjeto = inter.tipo === "buscar" ? inter.objetos.find((o) => !hallados.includes(o.id)) : undefined;
  const imagenActual = inter.tipo === "revelar" && hecha && inter.imagenDespues ? inter.imagenDespues : pantalla.imagen;
  const elegida = inter.tipo === "eleccion" && typeof hecha === "string" ? hecha : null;
  const haySiguiente = capitulo.id < TOTAL_CAPITULOS;
  const ultima = pantallas[total - 1].interaccion;
  const spriteRecompensa = ultima.tipo === "recompensa" ? ultima.sprite.archivo : null;

  return (
    <Escena etiqueta={`Capítulo ${capitulo.id}: ${capitulo.titulo}`}>
      <div className="lector-toques" onTouchStart={alTocarInicio} onTouchEnd={alTocarFin}>
        <ImagenEscena
          key={`${pantalla.id}-${marca ? "b" : "a"}`}
          archivo={imagenActual.archivo}
          alt={imagenActual.alt}
          existe={existe[imagenActual.archivo]}
          className="aparece"
        />

        {/* La lámpara va detrás de los personajes; su luz, delante. */}
        {inter.tipo === "interruptor" ? (
          <>
            {capaFija(inter.apagada)}
            {capaFija(inter.encendida, `capa-mapa capa-luz${luzEncendida ? " capa-luz-on" : ""}`)}
          </>
        ) : null}

        {pantalla.capas?.map((c) => capaFija(c))}

        {inter.tipo === "pausa" ? (
          <>
            {capaFija(inter.abajo)}
            {capaFija(inter.arriba, `capa-mapa capa-luz${manoArriba ? " capa-luz-on" : ""}`)}
          </>
        ) : null}

        {inter.tipo === "respirar" ? (
          <>
            {capaFija(inter.flor, `capa-mapa respira-flor${fase === "oler" ? " respira-oler" : ""}`)}
            {capaFija(inter.pluma, `capa-mapa respira-pluma${fase === "soplar" ? " respira-sopla" : ""}`)}
          </>
        ) : null}

        {inter.tipo === "vaciar" ? (
          <>
            {inter.niveles.map((c, i) => capaFija(c, `capa-mapa capa-luz${i === nivelAgua ? " capa-luz-on" : ""}`))}
            {capaFija(inter.aspirador)}
          </>
        ) : null}

        {inter.tipo === "efectos"
          ? inter.opciones.map((o) => capaFija(o.efecto, `capa-mapa capa-luz${hecha === o.id ? " capa-luz-on" : ""}`))
          : null}

        {inter.tipo === "interruptor" ? (
          <>
            {capaFija(inter.luz, `capa-mapa capa-luz${luzEncendida ? " capa-luz-on" : ""}`)}
            <Hotspot
              zona={{ x: inter.apagada.pos.x, y: 0.28, w: inter.apagada.pos.w * 0.65, h: 0.1 }}
              etiqueta={luzEncendida ? "Apagar la lámpara" : "Encender la lámpara"}
              estado={hecha ? "disponible" : "siguiente"}
              onActivar={alternarLuz}
            />
          </>
        ) : null}

        {inter.tipo === "buscar"
          ? inter.objetos.map((o) => {
              const hallado = hallados.includes(o.id);
              const activo = !hallado && (!inter.enOrden || siguienteObjeto?.id === o.id);
              return (
                <Fragment key={o.id}>
                  {o.sprite ? (
                    <div
                      className="objeto-buscar"
                      data-hallado={hallado || undefined}
                      data-limpio={(hallado && inter.limpiar) || undefined}
                      style={{ left: `${o.sprite.pos.x * 100}%`, bottom: `${o.sprite.pos.y * 100}%`, width: `${o.sprite.pos.w * 100}%`, aspectRatio: o.sprite.relacion }}
                    >
                      {existe[o.sprite.archivo] ? (
                        // eslint-disable-next-line @next/next/no-img-element -- WebP con alfa
                        <img src={`/lana/${o.sprite.archivo}`} alt="" draggable={false} />
                      ) : (
                        <KeyRound aria-hidden="true" className="objeto-buscar-icono" />
                      )}
                    </div>
                  ) : null}
                  {activo ? <Hotspot zona={o.zona} etiqueta={o.etiqueta} estado="siguiente" onActivar={() => encontrar(o.id)} /> : null}
                  {hallado && inter.brillo ? (
                    <span className="brillo-zona" aria-hidden="true" style={{ left: `${o.zona.x * 100}%`, top: `${o.zona.y * 100}%`, width: `${o.zona.w * 100}%`, height: `${o.zona.h * 100}%` }} />
                  ) : null}
                  {hallado ? (
                    <span className="hallado" aria-hidden="true" style={{ left: `${(o.zona.x + o.zona.w / 2) * 100}%`, top: `${(o.zona.y + o.zona.h / 2) * 100}%` }}>
                      <Star size={22} fill="currentColor" />
                    </span>
                  ) : null}
                </Fragment>
              );
            })
          : null}

        {inter.tipo === "buscar" && inter.cepillo && existe[inter.cepillo.sprite.archivo] ? (
          (() => {
            const c = inter.cepillo;
            const ultimo = inter.objetos.find((o) => o.id === hallados[hallados.length - 1]);
            const x = ultimo ? ultimo.zona.x + ultimo.zona.w / 2 : c.reposo.x;
            const y = ultimo ? ultimo.zona.y + ultimo.zona.h / 2 : c.reposo.y;
            return (
              <div
                className="cepillo-limpia"
                style={{ left: `${x * 100}%`, top: `${y * 100}%`, width: `${c.sprite.pos.w * 100}%`, aspectRatio: c.sprite.relacion, transform: `translate(${-c.punta.x * 100}%, ${-c.punta.y * 100}%)` }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element -- WebP con alfa */}
                <img key={hallados.length} className={hallados.length ? "cepillo-frota" : undefined} src={`/lana/${c.sprite.archivo}`} alt="" draggable={false} />
              </div>
            );
          })()
        ) : null}

        {inter.tipo === "sillon" ? (
          <div
            className="sillon-piezas"
            role="img"
            aria-label={`El sillón dental: altura ${sillonAltura} de ${NIVEL_MAX}, reclinado ${sillonReclinado} de ${NIVEL_MAX}.`}
            style={{ left: `${inter.caja.x * 100}%`, top: `${inter.caja.y * 100}%`, width: `${inter.caja.w * 100}%`, aspectRatio: inter.relacion }}
          >
            {(["respaldo", "base", "asiento"] as const).map((pieza) => {
              const ref = inter.capas[pieza];
              const sube = pieza === "base" ? 0 : sillonAltura * PASO_ALTURA;
              const gira = pieza === "respaldo" ? -sillonReclinado * PASO_RECLINAR : 0;
              const estilo: CSSProperties = { transform: `translateY(-${sube}%) rotate(${gira}deg)` };
              return existe[ref.archivo] ? (
                // eslint-disable-next-line @next/next/no-img-element -- WebP con alfa; las piezas se mueven por separado
                <img key={pieza} className={`sillon-pieza sillon-${pieza}`} src={`/lana/${ref.archivo}`} alt="" draggable={false} style={estilo} />
              ) : (
                <span key={pieza} className="marcador asoma-marcador">{ref.archivo}</span>
              );
            })}
          </div>
        ) : null}

        {inter.tipo === "revelar" && !hecha ? (
          <Hotspot zona={inter.zona} etiqueta={inter.etiqueta} estado="siguiente" onActivar={() => setHechas((h) => ({ ...h, [pantalla.id]: true }))} />
        ) : null}
        {inter.tipo === "revelar" && hecha && inter.asoma ? (
          <div
            className="asoma"
            style={{ left: `${inter.asoma.x * 100}%`, width: `${inter.asoma.w * 100}%`, bottom: `${(1 - inter.asoma.baseY) * 100}%`, aspectRatio: inter.asoma.relacion }}
          >
            <div className="asoma-sprite">
              {existe[inter.asoma.sprite.archivo] ? (
                // eslint-disable-next-line @next/next/no-img-element -- WebP con alfa
                <img src={`/lana/${inter.asoma.sprite.archivo}`} alt={inter.asoma.sprite.alt} draggable={false} />
              ) : (
                <span className="marcador asoma-marcador">
                  <strong>IMAGEN PENDIENTE</strong>
                  <code>{inter.asoma.sprite.archivo}</code>
                </span>
              )}
            </div>
          </div>
        ) : null}
        {inter.tipo === "revelar" && hecha ? <Destellos cantidad={6} /> : null}

        {inter.tipo === "recompensa" && !cierre ? (
          <button
            type="button"
            className={`muelita-boton ${recogiendo ? "muelita-vuela" : "muelita-late"}`}
            style={{ left: `${inter.pos.x * 100}%`, bottom: `${inter.pos.y * 100}%`, width: `${inter.pos.w * 100}%` } as CSSProperties}
            aria-label={inter.etiqueta}
            onClick={recoger}
          >
            {existe[inter.sprite.archivo] ? (
              // eslint-disable-next-line @next/next/no-img-element -- PNG/WebP con alfa colocado por capas
              <img src={`/lana/${inter.sprite.archivo}`} alt="" draggable={false} />
            ) : (
              <IconoMuelita tam={96} />
            )}
          </button>
        ) : null}
        {recogiendo ? <Destellos cantidad={10} /> : null}

        <header className="barra-lector">
          <Link className="boton-flotante" href="/consultorio" aria-label="Volver al consultorio">
            <Home aria-hidden="true" />
          </Link>
          <p className="pastilla-contador pastilla-progreso" aria-live="polite">
            <span className="puntos" aria-hidden="true">
              {pantallas.map((p, i) => (
                <i key={p.id} data-activo={i === indice || undefined} data-hecho={i < indice || undefined} />
              ))}
            </span>
            <span className="solo-lectores">
              Pantalla {indice + 1} de {total}
            </span>
          </p>
          <span className="boton-flotante boton-vacio" aria-hidden="true" />
        </header>

        <TarjetaTexto className={`tarjeta-arriba tarjeta-lector${pantalla.tarjeta === "estrecha" ? " tarjeta-estrecha" : ""}${pantalla.halo === "claro" ? " halo-claro" : pantalla.halo === "oscuro" ? " texto-sobre-oscuro" : ""}`}>
          {pasosTexto[paso].map((b, i) => (
            <p key={i} className={b.tipo === "dialogo" ? "bloque-dialogo" : undefined}>
              {b.texto}
            </p>
          ))}
          {elegida && inter.tipo === "eleccion" ? (
            <p className="mensaje-comun" role="status">
              {inter.mensajeComun}
            </p>
          ) : null}
        </TarjetaTexto>

        <div className="controles-abajo controles-lector">
          {inter.tipo === "eleccion" ? (
            <div className="opciones-emocion" role="group" aria-label="¿Cómo te sientes?">
              {inter.opciones.map((o) => (
                <button
                  key={o.id}
                  type="button"
                  className="opcion-emocion"
                  aria-pressed={elegida === o.id}
                  onClick={() => setHechas((h) => ({ ...h, [pantalla.id]: o.id }))}
                >
                  {o.icono && existe[o.icono] ? (
                    // eslint-disable-next-line @next/next/no-img-element -- icono con alfa
                    <img src={`/lana/${o.icono}`} alt="" draggable={false} />
                  ) : null}
                  <span>{o.etiqueta}</span>
                </button>
              ))}
            </div>
          ) : null}
          {inter.tipo === "buscar" && inter.contador ? (
            <p className="aviso-sillon" role="status" aria-live="polite">
              {hallados.length === inter.objetos.length ? inter.contador.mensajeFinal : `${inter.contador.etiqueta}: ${hallados.length} de ${inter.objetos.length}`}
            </p>
          ) : null}
          {inter.tipo === "vaciar" ? (
            <>
              <p className="aviso-sillon" role="status" aria-live="polite">
                {nivelAgua >= inter.niveles.length - 1 ? "¡El vaso quedó vacío!" : "Toca o mantén pulsado para vaciar el vasito."}
              </p>
              <button
                type="button"
                className="boton boton-secundario boton-interruptor"
                onPointerDown={empezarAspirar}
                onPointerUp={pararAspirar}
                onPointerLeave={pararAspirar}
                onPointerCancel={pararAspirar}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    if (!e.repeat) bajarAgua();
                  }
                }}
                disabled={nivelAgua >= inter.niveles.length - 1}
              >
                {inter.etiqueta}
              </button>
            </>
          ) : null}
          {inter.tipo === "efectos" ? (
            <>
              <p className="aviso-sillon" role="status" aria-live="polite">
                {inter.opciones.find((o) => o.id === hecha)?.texto ?? "Prueba los botones. No hay forma de equivocarse."}
              </p>
              <div className="botones-efectos" role="group" aria-label="Elige qué lanza la herramienta">
                {inter.opciones.map((o) => (
                  <button key={o.id} type="button" className="boton-sillon" aria-pressed={hecha === o.id} onClick={() => setHechas((h) => ({ ...h, [pantalla.id]: o.id }))}>
                    <span>{o.etiqueta}</span>
                  </button>
                ))}
              </div>
            </>
          ) : null}
          {inter.tipo === "pausa" ? (
            <>
              <p className="aviso-sillon" role="status" aria-live="polite">
                {manoArriba ? inter.avisoLevantar : hecha === "abajo" ? inter.avisoContinuar : "Prueba los botones. No hay forma de equivocarse."}
              </p>
              <div className="botones-pausa" role="group" aria-label="Señal de pausa">
                <button type="button" className="boton-sillon" aria-pressed={manoArriba} disabled={manoArriba} onClick={() => setHechas((h) => ({ ...h, [pantalla.id]: "arriba" }))}>
                  <span>{inter.etiquetaLevantar}</span>
                </button>
                <button type="button" className="boton-sillon" disabled={!manoArriba} onClick={() => setHechas((h) => ({ ...h, [pantalla.id]: "abajo" }))}>
                  <span>{inter.etiquetaContinuar}</span>
                </button>
              </div>
            </>
          ) : null}
          {inter.tipo === "respirar" ? (
            <>
              <p className="aviso-sillon" role="status" aria-live="polite">
                {fase === "oler" ? inter.avisoOler : fase === "soplar" ? inter.avisoSoplar : "Si quieres, respira con nosotros. Toca el botón cuando estés listo."}
              </p>
              <button type="button" className="boton boton-secundario boton-interruptor" onClick={() => setHechas((h) => ({ ...h, [pantalla.id]: h[pantalla.id] === "oler" ? "soplar" : "oler" }))}>
                {fase === "oler" ? inter.etiquetaSoplar : inter.etiquetaOler}
              </button>
            </>
          ) : null}
          {inter.tipo === "interruptor" ? (
            <button type="button" className="boton boton-secundario boton-interruptor" aria-pressed={luzEncendida} onClick={alternarLuz}>
              {luzEncendida ? <LightbulbOff aria-hidden="true" /> : <Lightbulb aria-hidden="true" />}
              {luzEncendida ? "Apagar la luz" : "Encender la luz"}
            </button>
          ) : null}
          {inter.tipo === "sillon" ? (
            <>
              <p className="aviso-sillon" role="status" aria-live="polite">
                {avisoSillon ?? "Prueba los botones. No hay forma de equivocarse."}
              </p>
              <div className="botones-sillon" role="group" aria-label="Controles del sillón">
                <button type="button" className="boton-sillon" onClick={() => moverSillon("subir")}>
                  <ChevronUp aria-hidden="true" />
                  <span>Subir</span>
                </button>
                <button type="button" className="boton-sillon" onClick={() => moverSillon("bajar")}>
                  <ChevronDown aria-hidden="true" />
                  <span>Bajar</span>
                </button>
                <button type="button" className="boton-sillon" onClick={() => moverSillon("reclinar")}>
                  <RotateCcw aria-hidden="true" />
                  <span>Reclinar</span>
                </button>
                <button type="button" className="boton-sillon" onClick={() => moverSillon("enderezar")}>
                  <RotateCw aria-hidden="true" />
                  <span>Enderezar</span>
                </button>
              </div>
            </>
          ) : null}
          <div className="nav-lector">
            <button type="button" className="boton-flotante" aria-label="Pantalla anterior" disabled={indice === 0} onClick={atras}>
              <ChevronLeft aria-hidden="true" />
            </button>
            <button type="button" className="boton boton-siguiente" onClick={siguiente} disabled={recogiendo}>
              {esUltima && paso === pasosTexto.length - 1 ? "Recoger mi muelita" : "Siguiente"}
              {!(esUltima && paso === pasosTexto.length - 1) ? <ChevronRight aria-hidden="true" /> : null}
            </button>
          </div>
        </div>
      </div>

      {cierre ? (
        <div className="cierre" role="dialog" aria-modal="true" aria-labelledby="titulo-cierre">
          <div className="cierre-tarjeta">
            <Destellos cantidad={8} />
            {spriteRecompensa && existe[spriteRecompensa] ? (
              // eslint-disable-next-line @next/next/no-img-element -- WebP con alfa
              <img className="muelita-cierre" src={`/lana/${spriteRecompensa}`} alt="" draggable={false} />
            ) : (
              <IconoMuelita tam={84} />
            )}
            <h2 id="titulo-cierre">¡Muelita conseguida!</h2>
            <p className="contador">Muelita conseguida: {capitulo.recompensa}.</p>
            {cierre.yaTenia ? <p className="ayuda">Esta muelita ya estaba en tu colección: no se repite.</p> : null}
            <p className="secreto-perez">
              <strong>Secreto de Pérez:</strong> {capitulo.secreto}
            </p>
            <div className="fila-botones">
              <Link className="boton" href="/consultorio">
                Volver al consultorio
              </Link>
              {haySiguiente ? (
                <Link className="boton boton-secundario" href={`/capitulo/${capitulo.id + 1}`}>
                  Siguiente capítulo
                </Link>
              ) : null}
            </div>
          </div>
        </div>
      ) : null}
    </Escena>
  );
}
