import type { ObjetoBuscar, Pantalla } from "../tipos";
import { BOTONES, PLATINA, SALIVADERA, capa, lampara } from "./composicion";

/**
 * Capítulo 9 · «Una boca de león» · Acceso: Dentadura · Recompensa: Conocimiento.
 * Textos literales del guion (09.01–09.06). Rutas relativas a public/lana.
 * Consultorio del cap. 4 (lámpara apagada) con Tomi en el sillón; 09.04 es un primer plano del modelo de dientes de leche.
 */
const FONDO = { archivo: "cap04/cap04_fondo.webp", alt: "El consultorio de la Dra. Lana, con la encimera, la alfombra redonda y el carrito con los instrumentos." };
const FONDO_MESA = { archivo: "cap06/cap06_fondo.webp", alt: "Una pared crema tejida y una mesa de lana turquesa, en primer plano." };
const LAMPARA = lampara("apagada");
const CONSULTORIO = [LAMPARA, SALIVADERA, PLATINA, ...BOTONES];

/** Tomi en el sillón (misma posición y alto en todas las poses). Las poses 8 vienen del cap. 8. */
const tomi = (archivo: string, w: number, h: number, alt: string) => capa(archivo, alt, 335, 685, Math.round((w * 368) / h), 368);
const TOMI_CURIOSO = tomi("objetos/sillon/sillon9_01.webp", 339, 504, "Tomi, sentado en el sillón, mira con curiosidad y la boca en forma de «o».");
const TOMI_LEON = tomi("objetos/sillon/sillon9_02.webp", 338, 504, "Tomi, sentado en el sillón, abre la boca muy grande como un león.");
const TOMI_BOCA_ABIERTA = tomi("objetos/sillon/sillon9_03.webp", 338, 504, "Tomi, sentado en el sillón, abre la boca para la revisión y mira al frente.");
const TOMI_PULGAR = tomi("objetos/sillon/sillon9_05.webp", 338, 507, "Tomi, sentado en el sillón, sonríe con el pulgar arriba.");
const TOMI_MANO_ARRIBA = tomi("objetos/sillon/sillon8_03.webp", 338, 503, "Tomi, sentado en el sillón, levanta la mano con la palma abierta.");

/** Doctora con mascarilla y guantes (alto 455, pies en y 1110). */
const lana = (n: number, w: number, h: number, left: number, alt: string) => capa(`poses/lana6_0${n}.webp`, alt, left, 655, Math.round((w * 455) / h), 455);
const LANA_GUANTES = lana(2, 232, 496, 150, "La Dra. Lana, con mascarilla y guantes, muestra las manos.");
const LANA_MIRA = lana(4, 243, 497, 140, "La Dra. Lana, con mascarilla y guantes, se inclina con el espejito dental en la mano.");
const LANA_PAUSA = lana(6, 248, 506, 150, "La Dra. Lana, con mascarilla, retira las manos y mira con ternura.");

/** Pérez a la altura del suelo del consultorio. */
const perez = (n: number, w: number, h: number, left: number, alt: string) => {
  const alto = Math.round(h * 0.41);
  return capa(`poses/perez9_0${n}.webp`, alt, left, 1110 - alto, Math.round((w * alto) / h), alto);
};
const PEREZ_CHILLIDO = perez(1, 339, 488, 640, "Pérez abre la boca e intenta rugir, pero suena como un chillido pequeñito.");
const PEREZ_ANOTA = perez(3, 362, 486, 635, "Pérez anota todo con un lápiz en su libretita.");
const PEREZ_ATENTO = perez(4, 316, 511, 655, "Pérez mira atento, con la libretita bajo el brazo.");
const PEREZ_LIBRETA = perez(5, 422, 508, 635, "Pérez, sorprendido, abre su libretita.");

/**
 * Modelo de dientes de leche de 09.04: `cap09/dentadura_20.webp` (991×1179) a 880 px de ancho en (30, 480) sobre la escena de 941×1672.
 * Cada diente se define con su centro y tamaño en píxeles de la imagen original; la zona táctil se calcula a la escala de la escena.
 */
const MODELO = { left: 30, top: 480, ancho: 880 };
const ESC = MODELO.ancho / 991;
const diente = (id: string, etiqueta: string, cx: number, cy: number, w: number, h: number): ObjetoBuscar => ({
  id,
  etiqueta,
  zona: {
    x: (MODELO.left + (cx - w / 2) * ESC) / 941,
    y: (MODELO.top + (cy - h / 2) * ESC) / 1672,
    w: (w * ESC) / 941,
    h: (h * ESC) / 1672,
  },
});
/** 10 de arriba (de izquierda a derecha) y 10 de abajo: 4 incisivos, 2 caninos y 4 molares en cada arcada. */
const DIENTES: ObjetoBuscar[] = [
  diente("a1", "Diente de arriba, 1", 146, 388, 52, 105),
  diente("a2", "Diente de arriba, 2", 205, 388, 66, 105),
  diente("a3", "Diente de arriba, 3", 274, 388, 72, 105),
  diente("a4", "Diente de arriba, 4", 351, 388, 82, 105),
  diente("a5", "Diente de arriba, 5", 443, 388, 103, 105),
  diente("a6", "Diente de arriba, 6", 543, 388, 97, 105),
  diente("a7", "Diente de arriba, 7", 631, 388, 78, 105),
  diente("a8", "Diente de arriba, 8", 706, 388, 72, 105),
  diente("a9", "Diente de arriba, 9", 778, 388, 73, 105),
  diente("a10", "Diente de arriba, 10", 847, 388, 65, 105),
  diente("b1", "Diente de abajo, 1", 225, 580, 100, 95),
  diente("b2", "Diente de abajo, 2", 235, 675, 110, 100),
  diente("b3", "Diente de abajo, 3", 280, 775, 80, 110),
  diente("b4", "Diente de abajo, 4", 355, 830, 82, 90),
  diente("b5", "Diente de abajo, 5", 435, 835, 82, 90),
  diente("b6", "Diente de abajo, 6", 540, 835, 85, 90),
  diente("b7", "Diente de abajo, 7", 620, 830, 82, 90),
  diente("b8", "Diente de abajo, 8", 695, 770, 80, 110),
  diente("b9", "Diente de abajo, 9", 745, 670, 110, 100),
  diente("b10", "Diente de abajo, 10", 755, 580, 100, 95),
];
const MODELO_DIENTES = capa("cap09/dentadura_20.webp", "Un modelo de dientes de leche tejido: 10 dientes arriba y 10 abajo.", MODELO.left, MODELO.top, MODELO.ancho, Math.round((MODELO.ancho * 1179) / 991));

export const cap09: Pantalla[] = [
  {
    id: "09.01",
    titulo: "Preparando la revisión",
    bloques: [
      { tipo: "narracion", texto: "La Dra. Lana se lavó las manos y se colocó sus guantes y su mascarilla." },
      { tipo: "dialogo", quien: "tomi", texto: "—¿Por qué te tapas la boca? —preguntó Tomi." },
      { tipo: "dialogo", quien: "lana", texto: "—Para protegernos y cuidar la higiene mientras reviso tus dientes." },
    ],
    imagen: FONDO,
    capas: [...CONSULTORIO, TOMI_CURIOSO, LANA_GUANTES],
    interaccion: { tipo: "avanzar" },
  },
  {
    id: "09.02",
    titulo: "Un gran rugido",
    bloques: [
      { tipo: "dialogo", quien: "lana", texto: "—¿Puedes abrir tu boca como un león?" },
      { tipo: "dialogo", quien: "tomi", texto: "—¡Aaaaaah!" },
      { tipo: "narracion", texto: "Pérez intentó rugir también. Pero su rugido sonó como un pequeño chillido." },
    ],
    imagen: FONDO,
    capas: [...CONSULTORIO, TOMI_LEON, LANA_GUANTES, PEREZ_CHILLIDO],
    interaccion: { tipo: "avanzar" },
  },
  {
    id: "09.03",
    titulo: "Contando dientes",
    bloques: [
      { tipo: "narracion", texto: "Con su espejito, la doctora comenzó a revisar los dientes de Tomi. Miró los de adelante, los de atrás y los que estaban más escondidos. Pérez anotaba todo en su pequeña libreta." },
    ],
    imagen: FONDO,
    capas: [...CONSULTORIO, TOMI_BOCA_ABIERTA, LANA_MIRA, PEREZ_ANOTA],
    interaccion: { tipo: "avanzar" },
  },
  {
    id: "09.04",
    titulo: "Ayúdanos a contar",
    bloques: [
      { tipo: "dialogo", quien: "lana", texto: "—¡Contemos los dientes de leche! Toca cada diente para contarlo." },
    ],
    imagen: FONDO_MESA,
    capas: [MODELO_DIENTES],
    interaccion: {
      tipo: "buscar",
      objetos: DIENTES,
      contador: { etiqueta: "Dientes contados", mensajeFinal: "¡Encontraste los 20 dientes de leche!" },
    },
  },
  {
    id: "09.05",
    titulo: "Una pausa necesaria",
    bloques: [
      { tipo: "narracion", texto: "Tomi necesitó descansar un momento. Levantó su mano y la doctora hizo una pausa. Después de un ratito, Tomi decidió continuar." },
      { tipo: "dialogo", quien: "lana", texto: "—¡Muy bien! —dijo la doctora—. Gracias por avisarme." },
    ],
    imagen: FONDO,
    capas: [...CONSULTORIO, TOMI_MANO_ARRIBA, LANA_PAUSA, PEREZ_ATENTO],
    interaccion: { tipo: "avanzar" },
  },
  {
    id: "09.06",
    titulo: "La novena muelita",
    bloques: [
      { tipo: "narracion", texto: "Pérez abrió su libreta y encontró una muelita dorada escondida entre sus páginas." },
      { tipo: "dialogo", quien: "perez", texto: "—¡Solo nos faltan tres!" },
    ],
    imagen: FONDO,
    capas: [...CONSULTORIO, TOMI_PULGAR, PEREZ_LIBRETA],
    interaccion: {
      tipo: "recompensa",
      etiqueta: "Tocar la muelita dorada para recogerla",
      sprite: { archivo: "objetos/muelita_09.webp", alt: "Una muelita dorada con un libro abierto bordado." },
      pos: { x: 0.78, y: 0.42, w: 0.12 },
    },
  },
];
