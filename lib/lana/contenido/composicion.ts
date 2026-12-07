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

/** Platina (bandeja con las mangueras de jeringa, turbina y micromotor): a la derecha del paciente; su brazo toca el respaldo del sillón. */
export const PLATINA = capa("objetos/equipo/platina.webp", "La platina de lana: una bandeja con tres mangueras de las que cuelgan la jeringa, la turbina y el micromotor.", 585, 690, 330, 290);
