import type { Pantalla } from "../tipos";
import { BOTONES, PLATINA, capa } from "./composicion";

/**
 * Capítulo 7 · «El señor Elefante» · Acceso: Aspirador · Recompensa: Tranquilidad.
 * Textos literales del guion (07.01–07.06). Rutas relativas a public/lana.
 * 07.01, 07.02 y 07.05: consultorio del cap. 4 con la salivadera (donde cuelga el eyector) a la izquierda del sillón.
 * 07.03, 07.04 y 07.06: primer plano sobre `cap06/cap06_fondo` con el vaso y el aspirador.
 */
const FONDO = { archivo: "cap04/cap04_fondo.webp", alt: "El consultorio de la Dra. Lana, con la encimera, la alfombra redonda y el carrito con los instrumentos." };
const FONDO_MESA = { archivo: "cap06/cap06_fondo.webp", alt: "Una pared crema tejida y una mesa de lana turquesa, en primer plano." };
const LAMPARA = capa("objetos/lampara/lampara_apagada.webp", "La lámpara dental de lana, apagada, apoyada en la encimera.", 405, 404, 305, 341);
const SALIVADERA = capa("objetos/equipo/salivadera.webp", "La salivadera de lana, con su grifito, un vasito y dos mangueras de aspiración colgando de sus ganchos.", 38, 736, 140, 389);

/** Tomi sentado en el sillón con distintos gestos (misma cámara y misma posición que `sillon_con_tomi`). */
const tomi = (n: number, alt: string) => capa(`objetos/sillon/sillon7_0${n}.webp`, alt, 348, 685, 251, 368);
const TOMI_SORPRENDIDO = tomi(1, "Tomi, sentado en el sillón, mira sorprendido hacia un lado con la boca abierta.");
const TOMI_RIE = tomi(3, "Tomi, sentado en el sillón, se ríe con ganas.");
const TOMI_ESCUCHA = tomi(2, "Tomi, sentado en el sillón, se lleva una mano a la oreja y escucha con una sonrisa.");

/** Doctora (alto 455, pies en y 1110): se calcula el ancho por la proporción de cada pose. */
const lana = (n: number, w: number, h: number, left: number, alt: string) => capa(`poses/lana4_0${n}.webp`, alt, left, 655, Math.round((w * 455) / h), 455);
const LANA_SENALA = lana(1, 271, 495, 185, "La Dra. Lana sonríe y señala con la mano abierta hacia la salivadera, a su izquierda.");
const LANA_JUNTAS = lana(6, 204, 502, 160, "La Dra. Lana sonríe con las manos juntas, tranquila.");

/** Pérez a la altura del suelo del consultorio (alto ≈ 195). */
const perezC = (n: number, w: number, h: number, left: number, top: number, alt: string, alto = 195) =>
  capa(`poses/perez4_0${n}.webp`, alt, left, top, Math.round((w * alto) / h), alto);

// Primer plano: vaso y aspirador. El vaso (904×912) mide 520 px; su abertura queda en ≈ (475, 843).
const vaso = (archivo: string, alt: string) => capa(archivo, alt, 210, 726, 520, 525);
const NIVELES = [
  vaso("cap07/vaso_nivel_0.webp", "Un vaso turquesa de lana, lleno de agua azul hasta arriba."),
  vaso("cap07/vaso_nivel_1.webp", "El vaso, con el agua a dos tercios."),
  vaso("cap07/vaso_nivel_2.webp", "El vaso, con el agua a un tercio."),
  vaso("cap07/vaso_vacio.webp", "El vaso turquesa, ya vacío."),
];
// Aspirador (576×996) a escala .9: la punta (468, 988) queda dentro del vaso, un poco a la derecha del centro.
const ASPIRADOR = capa("cap07/aspirador.webp", "El aspirador dental, un tubito flexible gris con la punta blanca, metido en el vaso como la trompa de un elefante.", 84, -9, 518, 896);

export const cap07: Pantalla[] = [
  {
    id: "07.01",
    titulo: "Un ruido extraño",
    bloques: [
      { tipo: "narracion", texto: "¡Sluuuurp!" },
      { tipo: "narracion", texto: "Tomi miró hacia todos lados." },
      { tipo: "dialogo", quien: "tomi", texto: "—¿Hay un elefante aquí?" },
      { tipo: "narracion", texto: "Pérez levantó sus orejas." },
      { tipo: "dialogo", quien: "perez", texto: "—¡Espero que no! ¡No cabría por la puerta!" },
    ],
    imagen: FONDO,
    capas: [LAMPARA, SALIVADERA, PLATINA, TOMI_SORPRENDIDO, ...BOTONES, perezC(1, 244, 476, 640, 915, "Pérez, con las orejas levantadas y erguidas por la sorpresa.")],
    interaccion: { tipo: "avanzar" },
  },
  {
    id: "07.02",
    titulo: "Un ayudante especial",
    bloques: [
      { tipo: "narracion", texto: "La Dra. Lana mostró un tubito." },
      { tipo: "dialogo", quien: "lana", texto: "—Este es el aspirador. Me ayuda a retirar el agua y la saliva de tu boca." },
      { tipo: "dialogo", quien: "tomi", texto: "—¡Tiene una trompa como un elefante! —dijo Tomi." },
    ],
    imagen: FONDO,
    capas: [LAMPARA, SALIVADERA, PLATINA, TOMI_RIE, ...BOTONES, LANA_SENALA],
    interaccion: { tipo: "avanzar" },
  },
  {
    id: "07.03",
    titulo: "Una demostración",
    bloques: [
      { tipo: "narracion", texto: "La doctora colocó el aspirador en un vasito con agua. Poco a poco, el vaso se fue vaciando." },
      { tipo: "narracion", texto: "Pérez aplaudió." },
      { tipo: "dialogo", quien: "perez", texto: "—¡El señor Elefante tiene mucha sed!" },
    ],
    imagen: FONDO_MESA,
    capas: [NIVELES[1], ASPIRADOR, perezC(2, 257, 457, 715, 880, "Pérez aplaude contento junto al vaso.", 330)],
    interaccion: { tipo: "avanzar" },
  },
  {
    id: "07.04",
    titulo: "Ayuda al señor Elefante",
    bloques: [{ tipo: "dialogo", quien: "lana", texto: "—¿Me ayudas a vaciar el vasito?" }],
    imagen: FONDO_MESA,
    interaccion: { tipo: "vaciar", niveles: NIVELES, aspirador: ASPIRADOR, etiqueta: "Aspirar el agua" },
  },
  {
    id: "07.05",
    titulo: "Ya sé cómo funciona",
    bloques: [
      { tipo: "dialogo", quien: "tomi", texto: "—Ahora sé qué hace ese ruido —dijo Tomi." },
      { tipo: "narracion", texto: "La doctora sonrió." },
      { tipo: "dialogo", quien: "lana", texto: "—Y puedes pedirme que te lo muestre otra vez si lo necesitas." },
    ],
    imagen: FONDO,
    capas: [LAMPARA, SALIVADERA, PLATINA, TOMI_ESCUCHA, ...BOTONES, LANA_JUNTAS, perezC(3, 278, 462, 625, 915, "Pérez señala hacia arriba, como si acabara de entender.")],
    interaccion: { tipo: "avanzar" },
  },
  {
    id: "07.06",
    titulo: "La séptima muelita",
    bloques: [
      { tipo: "narracion", texto: "En el fondo del vaso aparece una muelita dorada." },
      { tipo: "dialogo", quien: "lana", texto: "—¡El señor Elefante nos ha ayudado a encontrarla!" },
    ],
    imagen: FONDO_MESA,
    capas: [NIVELES[3]],
    interaccion: {
      tipo: "recompensa",
      etiqueta: "Tocar la muelita dorada para recogerla",
      sprite: { archivo: "objetos/muelita_07.webp", alt: "Una muelita dorada con un tubito bordado." },
      pos: { x: 0.37, y: 0.4, w: 0.26 },
    },
  },
];
