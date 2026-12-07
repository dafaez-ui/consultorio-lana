import type { CapaEscena, Pantalla } from "../tipos";
import { BOTONES, PLATINA, SILLON_CON_TOMI, W, capa } from "./composicion";

/**
 * Capítulo 4 · «Una estrella sobre mi cabeza» · Acceso: Lámpara · Recompensa: Descubrimientos.
 * Textos literales del guion (04.01–04.05). Rutas relativas a public/lana.
 * Escenas compuestas por capas sobre `cap04/cap04_fondo.webp` (consultorio sin sillón ni lámpara).
 */
const FONDO = { archivo: "cap04/cap04_fondo.webp", alt: "El consultorio de la Dra. Lana, con la encimera, la alfombra redonda y el carrito con los instrumentos." };

// Las dos lámparas comparten lienzo: al cambiar una por otra no se mueven.
const lampara = (estado: "encendida" | "apagada") =>
  capa(`objetos/lampara/lampara_${estado}.webp`, `La lámpara dental de lana, ${estado}, apoyada en la encimera.`, 405, 404, 305, 341);
const APAGADA = lampara("apagada");
const ENCENDIDA = lampara("encendida");
const LUZ = capa("objetos/lampara/luz_suave.webp", "Una luz cálida y suave.", 300, 540, 360, 420);

// La doctora cambia de pose en cada pantalla (misma altura y mismos pies: 455 px, base en y 1110).
// Ancho = ancho original × 455 / alto original.
const LANA_ALTO = 455;
const lana = (n: number, ancho: number, left: number, alt: string) => capa(`poses/lana_0${n}.webp`, alt, left, 655, ancho, LANA_ALTO);
const LANA_SENALA = lana(2, 250, 94, "La Dra. Lana, de perfil, señala hacia arriba, hacia la lámpara.");
const LANA_RIE = lana(4, 182, 124, "La Dra. Lana se ríe con una mano en la boca.");
const LANA = lana(5, 231, 100, "La Dra. Lana le ofrece el interruptor con una mano abierta.");
const LANA_EXPLICA = lana(3, 171, 60, "La Dra. Lana explica con calma, con las manos juntas.");
const LANA_CONTENTA = lana(1, 183, 124, "La Dra. Lana sonríe contenta, de frente.");

// En 04.04 el sillón y la doctora se corren a la izquierda para dejar a la vista el hueco bajo la mesa.
const CORRIMIENTO = -75;
const corrida = (c: CapaEscena): CapaEscena => ({ ...c, pos: { ...c.pos, x: c.pos.x + CORRIMIENTO / W } });

export const cap04: Pantalla[] = [
  {
    id: "04.01",
    titulo: "Una luz misteriosa",
    bloques: [
      { tipo: "narracion", texto: "Tomi miró hacia arriba. Sobre su cabeza había una lámpara muy grande." },
      { tipo: "dialogo", quien: "tomi", texto: "—¿Es una estrella?" },
      { tipo: "dialogo", quien: "lana", texto: "—Casi —respondió la Dra. Lana—. Es una luz que me ayuda a ver tus dientes." },
    ],
    imagen: FONDO,
    capas: [APAGADA, PLATINA, SILLON_CON_TOMI, ...BOTONES, LANA_SENALA],
    interaccion: { tipo: "avanzar" },
  },
  {
    id: "04.02",
    titulo: "¡Demasiado brillo!",
    bloques: [
      { tipo: "narracion", texto: "La doctora encendió la lámpara. Pérez apareció con unas diminutas gafas de sol." },
      { tipo: "dialogo", quien: "perez", texto: "—¡Estoy listo para ir a la playa!" },
      { tipo: "narracion", texto: "Tomi soltó una carcajada." },
    ],
    imagen: FONDO,
    capas: [ENCENDIDA, PLATINA, SILLON_CON_TOMI, ...BOTONES, LANA_RIE, LUZ, capa("poses/perez2_01.webp", "Pérez, con gafas de sol y las manos en la cintura, posa muy contento.", 610, 960, 100, 136)],
    interaccion: { tipo: "avanzar" },
  },
  {
    id: "04.03",
    titulo: "Juguemos con la luz",
    bloques: [{ tipo: "dialogo", quien: "lana", texto: "—¿Quieres probar el interruptor?" }],
    imagen: FONDO,
    capas: [PLATINA, SILLON_CON_TOMI, ...BOTONES, LANA],
    interaccion: { tipo: "interruptor", apagada: APAGADA, encendida: ENCENDIDA, luz: LUZ },
  },
  {
    id: "04.04",
    titulo: "Los rincones escondidos",
    bloques: [
      { tipo: "dialogo", quien: "lana", texto: "—Dentro de tu boca hay pequeños rincones donde cuesta ver —explicó la doctora—. Esta lámpara me ayuda a encontrarlos." },
      { tipo: "narracion", texto: "Pérez buscó debajo de una mesa." },
      { tipo: "dialogo", quien: "perez", texto: "—¡También podría ayudarme a encontrar mis muelitas!" },
    ],
    imagen: FONDO,
    capas: [
      ENCENDIDA,
      corrida(PLATINA),
      corrida(SILLON_CON_TOMI),
      ...BOTONES.map(corrida),
      LANA_EXPLICA,
      capa("poses/perez2_04.webp", "Pérez, a cuatro patas, busca debajo de la mesa.", 560, 800, 150, 147),
    ],
    interaccion: { tipo: "avanzar" },
  },
  {
    id: "04.05",
    titulo: "La cuarta muelita",
    bloques: [
      { tipo: "narracion", texto: "Una muelita dorada aparece iluminada junto a la lámpara." },
      { tipo: "dialogo", quien: "perez", texto: "—¡La encontramos!" },
    ],
    imagen: FONDO,
    capas: [ENCENDIDA, PLATINA, SILLON_CON_TOMI, ...BOTONES, LANA_CONTENTA, capa("poses/perez2_06.webp", "Pérez celebra con los brazos en alto.", 610, 935, 115, 155)],
    interaccion: {
      tipo: "recompensa",
      etiqueta: "Tocar la muelita dorada para recogerla",
      sprite: { archivo: "objetos/muelita_04.webp", alt: "Una muelita dorada con una lupa bordada." },
      pos: { x: 0.725, y: 0.575, w: 0.24 },
    },
  },
];
