import type { CapaEscena } from "../tipos";

/** Medidas de las escenas verticales, en píxeles. */
export const W = 941;
export const H = 1672;

/** Coloca una imagen según su posición en píxeles (esquina superior izquierda, ancho y alto) sobre la escena. */
export function capa(archivo: string, alt: string, left: number, top: number, w: number, h: number, giro?: number, origen?: string): CapaEscena {
  return { archivo, alt, pos: { x: left / W, y: 1 - (top + h) / H, w: w / W }, relacion: `${w} / ${h}`, giro, origen };
}

/** Sillón con Tomi ya sentado (una sola pieza: espalda en el respaldo, manos en los reposabrazos). */
export const SILLON_CON_TOMI = capa("objetos/sillon/sillon_con_tomi.webp", "Tomi, sentado derecho en el sillón dental, con la espalda apoyada en el respaldo, las manos en los reposabrazos y las piernas sobre el asiento.", 323, 685, 300, 368);

export const BOTONES = [
  capa("objetos/boton_amarillo.webp", "Un botón amarillo del reposabrazos.", 350, 857, 15, 15),
  capa("objetos/boton_lila.webp", "Un botón lila del reposabrazos.", 369, 860, 15, 15),
];

/**
 * Lámpara y platina tal como se ven en el consultorio del inicio. La platina (recortada de esa misma imagen con
 * `scripts/recortar-platina.mjs`) va siempre después de la lámpara: tapa su base. No moverlas: el recorte incluye pared.
 */
export const lampara = (estado: "encendida" | "apagada") =>
  capa(`objetos/lampara/lampara_${estado}.webp`, `La lámpara dental de lana, ${estado}, unida a la platina.`, 505, 472, 244, 273);

export const PLATINA = capa("objetos/equipo/platina_inicio.webp", "La platina de lana: una bandeja con tres mangueras, sobre su soporte.", 604, 682, 142, 296);

/** Salivadera con el eyector, a la izquierda del sillón (desde el cap. 7). */
export const SALIVADERA = capa("objetos/equipo/salivadera.webp", "La salivadera de lana, con su grifito, un vasito y dos mangueras de aspiración colgando de sus ganchos.", 38, 736, 140, 389);

/**
 * Tomi sentado en el sillón con distintos gestos (caps. 7–9). Todas las poses salen de la imagen aprobada
 * `sillon_con_tomi`, así que el sillón mide lo mismo que en los caps. 3–6 y apoya en la misma línea (y 1053) que `SILLON_CON_TOMI`.
 */
export const tomiSillon = (gesto: string, alt: string) => capa(`objetos/sillon/tomi_sillon_${gesto}.webp`, alt, 323, 675, 300, 378);
