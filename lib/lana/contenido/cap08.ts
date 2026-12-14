import type { Pantalla } from "../tipos";
import { BOTONES, PLATINA, SALIVADERA, capa, lampara } from "./composicion";

/**
 * Capítulo 8 · «Mi superpoder secreto» · Acceso: Mano de Tomi · Recompensa: Valentía.
 * Textos literales del guion (08.01–08.06). Rutas relativas a public/lana.
 * 08.01–08.04 y 08.06: consultorio del cap. 4 (lámpara apagada) con Tomi en el sillón.
 * 08.05: primer plano sobre `cap06/cap06_fondo` con la flor y la pluma.
 */
const FONDO = { archivo: "cap04/cap04_fondo.webp", alt: "El consultorio de la Dra. Lana, con la encimera, la alfombra redonda y el carrito con los instrumentos." };
const FONDO_MESA = { archivo: "cap06/cap06_fondo.webp", alt: "Una pared crema tejida y una mesa de lana turquesa, en primer plano." };
const LAMPARA = lampara("apagada");

/** Tomi en el sillón: todas las poses comparten posición y alto (el sillón queda en el mismo sitio). */
const tomi = (n: number, w: number, h: number, alt: string) => capa(`objetos/sillon/sillon8_0${n}.webp`, alt, 335, 685, Math.round((w * 368) / h), 368);
const TOMI_NERVIOSO = tomi(1, 339, 503, "Tomi, sentado en el sillón, mira hacia abajo con el ceño preocupado y las manos sobre la panza.");
const TOMI_IMAGINA = tomi(2, 338, 503, "Tomi, sentado en el sillón, mira hacia arriba con una mano en el mentón, imaginando.");
const TOMI_MANO_ARRIBA = tomi(3, 338, 503, "Tomi, sentado en el sillón, levanta la mano con la palma abierta.");
const TOMI_MANO_ABAJO = tomi(4, 338, 506, "Tomi, sentado en el sillón, sonríe aliviado con las manos sobre los reposabrazos.");

/** Doctora (alto 455, pies en y 1110). */
const lana = (n: number, w: number, h: number, left: number, alt: string) => capa(`poses/lana5_0${n}.webp`, alt, left, 655, Math.round((w * 455) / h), 455);
const LANA_PAUSA = lana(3, 214, 495, 170, "La Dra. Lana sonríe y levanta una mano con la palma abierta: la señal de pausa.");
const LANA_NIEGA = lana(1, 200, 494, 165, "La Dra. Lana sonríe con los ojos cerrados y mueve la cabeza diciendo que no.");
const LANA_SECRETO = lana(2, 202, 494, 170, "La Dra. Lana sonríe y levanta un dedo, como si contara un secreto.");
const LANA_JUNTAS = lana(5, 204, 503, 170, "La Dra. Lana sonríe con las manos juntas, con cariño.");

/** Pérez a la altura del suelo del consultorio. */
const perez = (n: number, w: number, h: number, left: number, alt: string) => {
  const alto = Math.round(h * 0.41);
  return capa(`poses/perez5_0${n}.webp`, alt, left, 1110 - alto, Math.round((w * alto) / h), alto);
};
const PEREZ_PATITA = perez(1, 402, 489, 630, "Pérez levanta una patita con orgullo.");
const PEREZ_CORAZON = perez(6, 323, 502, 650, "Pérez, con las dos patitas sobre el corazón, mira con cariño.");

/** Nube de pensamiento sobre Tomi, con la capita de superhéroe dentro. */
const NUBE = capa("cap08/obj_03.webp", "Una nube de pensamiento de lana blanca.", 505, 615, 200, 202);
const CAPITA = capa("cap08/obj_04.webp", "Una capita roja de superhéroe, con una estrella dorada, flotando dentro de la nube.", 548, 655, 112, 94);

const CONSULTORIO = [LAMPARA, SALIVADERA, PLATINA, ...BOTONES];

export const cap08: Pantalla[] = [
  {
    id: "08.01",
    titulo: "Un pequeño miedo",
    bloques: [
      { tipo: "narracion", texto: "Tomi había descubierto muchas cosas nuevas. Pero cuando llegó el momento de revisar sus dientes, aquellas cosquillas volvieron a aparecer en su panza." },
      { tipo: "dialogo", quien: "tomi", texto: "—Creo que estoy un poquito nervioso —dijo." },
    ],
    imagen: FONDO,
    capas: [...CONSULTORIO, TOMI_NERVIOSO],
    interaccion: { tipo: "avanzar" },
  },
  {
    id: "08.02",
    titulo: "Un superpoder",
    bloques: [
      { tipo: "dialogo", quien: "lana", texto: "—Tengo un superpoder para enseñarte —respondió la Dra. Lana." },
      { tipo: "dialogo", quien: "tomi", texto: "—¿Me volveré invisible?" },
      { tipo: "dialogo", quien: "lana", texto: "—¡No!" },
      { tipo: "dialogo", quien: "tomi", texto: "—¿Podré volar?" },
      { tipo: "dialogo", quien: "lana", texto: "—¡Tampoco!" },
      { tipo: "dialogo", quien: "lana", texto: "—Es el superpoder de pedir una pausa." },
    ],
    imagen: FONDO,
    capas: [...CONSULTORIO, TOMI_IMAGINA, NUBE, CAPITA, LANA_NIEGA],
    interaccion: { tipo: "avanzar" },
  },
  {
    id: "08.03",
    titulo: "La señal secreta",
    bloques: [
      { tipo: "dialogo", quien: "lana", texto: "—Si necesitas descansar, levantarás tu mano. Yo retiraré los instrumentos de tu boca de forma segura y haremos una pausa." },
      { tipo: "narracion", texto: "Tomi levantó su mano. Pérez levantó su patita." },
      { tipo: "dialogo", quien: "perez", texto: "—¡Yo también tengo superpoderes!" },
    ],
    imagen: FONDO,
    capas: [...CONSULTORIO, TOMI_MANO_ARRIBA, LANA_SECRETO, PEREZ_PATITA],
    interaccion: { tipo: "avanzar" },
  },
  {
    id: "08.04",
    titulo: "Practiquemos",
    bloques: [{ tipo: "dialogo", quien: "lana", texto: "—Levanta tu mano si necesitas descansar." }],
    imagen: FONDO,
    capas: [...CONSULTORIO, LANA_PAUSA, PEREZ_PATITA],
    interaccion: {
      tipo: "pausa",
      abajo: TOMI_MANO_ABAJO,
      arriba: TOMI_MANO_ARRIBA,
      etiquetaLevantar: "Levanto mi mano",
      etiquetaContinuar: "Estoy preparado para continuar",
      avisoLevantar: "¡Muy bien! Estamos descansando.",
      avisoContinuar: "Puedes continuar cuando estés preparado.",
    },
  },
  {
    id: "08.05",
    titulo: "Respiramos juntos",
    bloques: [
      { tipo: "dialogo", quien: "lana", texto: "—Imagina que hueles una flor... Y ahora sopla despacito, como si movieras una pluma. Una vez más." },
      { tipo: "narracion", texto: "Tomi se sintió un poquito más tranquilo." },
    ],
    imagen: FONDO_MESA,
    interaccion: {
      tipo: "respirar",
      flor: capa("cap08/obj_01.webp", "Una flor de lana con pétalos rosados, centro amarillo y una hojita.", 80, 640, 360, 538),
      pluma: capa("cap08/obj_02.webp", "Una pluma de lana crema y celeste.", 500, 660, 370, 537),
      etiquetaOler: "Oler la flor",
      etiquetaSoplar: "Soplar la pluma",
      avisoOler: "Imagina que hueles una flor...",
      avisoSoplar: "Ahora sopla despacito, como si movieras una pluma.",
    },
  },
  {
    id: "08.06",
    titulo: "La octava muelita",
    bloques: [
      { tipo: "narracion", texto: "Una muelita aparece junto a la mano de Tomi." },
      { tipo: "dialogo", quien: "perez", texto: "—¡Tu voz y tus emociones son importantes! —dijo Pérez." },
    ],
    imagen: FONDO,
    capas: [...CONSULTORIO, TOMI_MANO_ABAJO, LANA_JUNTAS, PEREZ_CORAZON],
    interaccion: {
      tipo: "recompensa",
      etiqueta: "Tocar la muelita dorada para recogerla",
      sprite: { archivo: "objetos/muelita_08.webp", alt: "Una muelita dorada con una manito bordada." },
      pos: { x: 0.6, y: 0.4, w: 0.16 },
    },
  },
];
