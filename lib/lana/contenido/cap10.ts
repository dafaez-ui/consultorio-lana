import type { ObjetoBuscar, Pantalla } from "../tipos";
import { BOTONES, PLATINA, SALIVADERA, capa, lampara, tomiSillon } from "./composicion";

/**
 * Capítulo 10 · «El cepillito bailarín» · Acceso: Cepillo de profilaxis · Recompensa: Cuidado.
 * Textos literales del guion (10.01–10.06). Rutas relativas a public/lana.
 * Consultorio del cap. 4 (lámpara apagada); 10.02–10.04 sobre el primer plano `cap06/cap06_fondo`.
 */
const FONDO = { archivo: "cap04/cap04_fondo.webp", alt: "El consultorio de la Dra. Lana, con la encimera, la alfombra redonda y el carrito con los instrumentos." };
const FONDO_MESA = { archivo: "cap06/cap06_fondo.webp", alt: "Una pared crema tejida y una mesa de lana turquesa, en primer plano." };
const CONSULTORIO = [lampara("apagada"), SALIVADERA, PLATINA, ...BOTONES];

/** Doctora con mascarilla y guantes (pies en y 1110 en el consultorio). */
const lana = (n: number, w: number, h: number, left: number, alt: string, alto = 455, top = 655) => capa(`poses/lana7_0${n}.webp`, alt, left, top, Math.round((w * alto) / h), alto);
/** Pérez a la altura del suelo del consultorio. */
const perez = (n: number, w: number, h: number, left: number, alt: string, base = 1110, escala = 0.41) => {
  const alto = Math.round(h * escala);
  return capa(`poses/perez10_0${n}.webp`, alt, left, base - alto, Math.round((w * alto) / h), alto);
};

const NOTAS = capa("cap10/obj_06.webp", "Tres notas musicales doradas de lana flotan en el aire.", 700, 780, 130, 108);

/** 10.04: la muela de lana y sus cinco manchas superficiales (solo manchas: no representan caries). */
const MUELA = capa("cap10/obj_03.webp", "Una muela grande de lana crema.", 170, 600, 600, 633);
const mancha = (id: number, archivo: "cap10/obj_04.webp" | "cap10/obj_05.webp", left: number, top: number): ObjetoBuscar => {
  const c = capa(archivo, "Una mancha superficial de lana sobre la muela.", left, top, 120, 104);
  return {
    id: `m${id}`,
    etiqueta: `Limpiar la mancha ${id}`,
    zona: { x: (left - 12) / 941, y: (top - 12) / 1672, w: 144 / 941, h: 128 / 1672 },
    sprite: { archivo, alt: c.alt, pos: c.pos, relacion: c.relacion },
  };
};
const MANCHAS: ObjetoBuscar[] = [
  mancha(1, "cap10/obj_04.webp", 250, 690),
  mancha(2, "cap10/obj_05.webp", 440, 660),
  mancha(3, "cap10/obj_04.webp", 590, 740),
  mancha(4, "cap10/obj_05.webp", 340, 820),
  mancha(5, "cap10/obj_04.webp", 520, 870),
];

export const cap10: Pantalla[] = [
  {
    id: "10.01",
    titulo: "Un nuevo sonido",
    bloques: [
      { tipo: "narracion", texto: "¡Brrrrr!" },
      { tipo: "narracion", texto: "Pérez comenzó a mover sus patitas." },
      { tipo: "dialogo", quien: "perez", texto: "—¡Escuchen! ¡Es música para bailar!" },
      { tipo: "narracion", texto: "Tomi miró la herramienta que sostenía la doctora." },
    ],
    imagen: FONDO,
    capas: [
      ...CONSULTORIO,
      tomiSillon("curioso", "Tomi, sentado en el sillón, mira con curiosidad."),
      lana(1, 197, 496, 110, "La Dra. Lana sostiene el micromotor con el cepillito."),
      perez(1, 373, 481, 625, "Pérez mueve las patitas al ritmo de la música."),
      NOTAS,
    ],
    interaccion: { tipo: "avanzar" },
  },
  {
    id: "10.02",
    titulo: "El cepillito",
    bloques: [
      { tipo: "dialogo", quien: "lana", texto: "—Este pequeño cepillo gira —explicó la Dra. Lana—. A veces lo utilizamos para limpiar y pulir los dientes." },
      { tipo: "narracion", texto: "La doctora se lo mostró antes de acercarlo a su boca." },
    ],
    imagen: FONDO_MESA,
    capas: [
      capa("cap10/obj_01.webp", "El micromotor de lana, con un cepillito redondo en la punta.", 70, 640, 360, 515),
      capa("cap10/obj_02.webp", "El cepillito de profilaxis, una copita de cerdas suaves que gira.", 460, 760, 440, 391),
    ],
    interaccion: { tipo: "avanzar" },
  },
  {
    id: "10.03",
    titulo: "Una demostración divertida",
    bloques: [
      { tipo: "narracion", texto: "Sobre una dentadura de lana, la doctora mostró cómo giraba el cepillo. Pérez comenzó a bailar al ritmo del sonido." },
      { tipo: "dialogo", quien: "perez", texto: "—¡Soy el mejor bailarín del consultorio!" },
    ],
    imagen: FONDO_MESA,
    capas: [
      capa("cap09/dentadura_20.webp", "Una dentadura de lana.", 400, 700, 480, 571),
      lana(3, 262, 493, 10, "La Dra. Lana, inclinada, muestra el cepillo sobre la dentadura.", 560, 700),
      perez(2, 406, 478, 280, "Pérez baila con los brazos abiertos.", 1300, 0.5),
      capa("cap10/obj_06.webp", "Tres notas musicales doradas de lana flotan en el aire.", 300, 760, 130, 108),
    ],
    interaccion: { tipo: "avanzar" },
  },
  {
    id: "10.04",
    titulo: "Dejemos los dientes limpios",
    bloques: [{ tipo: "dialogo", quien: "lana", texto: "—¿Me ayudas a limpiar las manchas de este modelo?" }],
    imagen: FONDO_MESA,
    capas: [MUELA],
    interaccion: {
      tipo: "buscar",
      objetos: MANCHAS,
      limpiar: true,
      contador: { etiqueta: "Manchas limpias", mensajeFinal: "¡Muela limpia!" },
    },
  },
  {
    id: "10.05",
    titulo: "Cada consulta es diferente",
    bloques: [
      { tipo: "dialogo", quien: "lana", texto: "—No todos los niños necesitan los mismos cuidados —explicó la doctora—. Primero revisamos tus dientes y después decidimos qué necesitan." },
    ],
    imagen: FONDO,
    capas: [
      ...CONSULTORIO,
      tomiSillon("mano_abajo", "Tomi, sentado en el sillón, escucha con una sonrisa."),
      lana(5, 240, 499, 100, "La Dra. Lana se inclina con ternura para conversar con Tomi."),
      perez(6, 355, 502, 640, "Pérez escucha con una mano en la oreja."),
    ],
    interaccion: { tipo: "avanzar" },
  },
  {
    id: "10.06",
    titulo: "La décima muelita",
    bloques: [{ tipo: "narracion", texto: "Pérez dio una última vuelta de baile y descubrió una muelita dorada debajo de sus pies." }],
    imagen: FONDO,
    capas: [
      ...CONSULTORIO,
      tomiSillon("contento", "Tomi, sentado en el sillón, sonríe contento."),
      lana(6, 196, 502, 110, "La Dra. Lana sonríe con las manos juntas."),
      perez(4, 405, 506, 620, "Pérez da una última vuelta de baile."),
    ],
    interaccion: {
      tipo: "recompensa",
      etiqueta: "Tocar la muelita dorada para recogerla",
      sprite: { archivo: "objetos/muelita_10.webp", alt: "Una muelita dorada de lana." },
      pos: { x: 0.64, y: 0.29, w: 0.1 },
    },
  },
];
