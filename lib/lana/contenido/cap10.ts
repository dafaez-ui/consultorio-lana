import type { ObjetoBuscar, Pantalla } from "../tipos";
import { BOTONES, PLATINA, SALIVADERA, capa, lampara } from "./composicion";

/**
 * Capítulo 10 · «El cepillito bailarín» · Acceso: Cepillo de profilaxis · Recompensa: Cuidado.
 * Textos literales del guion (10.01–10.06). Rutas relativas a public/lana.
 * Consultorio del cap. 4 (lámpara apagada); 10.02–10.04 sobre el primer plano `cap06/cap06_fondo`.
 */
const FONDO = { archivo: "cap04/cap04_fondo.webp", alt: "El consultorio de la Dra. Lana, con la encimera, la alfombra redonda y el carrito con los instrumentos." };
const FONDO_MESA = { archivo: "cap06/cap06_fondo.webp", alt: "Una pared crema tejida y una mesa de lana turquesa, en primer plano." };
const CONSULTORIO = [lampara("apagada"), SALIVADERA, PLATINA, ...BOTONES];

/** Doctora girada hacia Tomi (hoja 8): misma escala que la anterior, pies en y 1110. */
const lanaMira = (n: number, w: number, h: number, left: number, alt: string) => {
  const alto = Math.round(h * 0.774);
  return capa(`poses/lana8_0${n}.webp`, alt, left, 1110 - alto, Math.round(w * 0.774), alto);
};
/** Tomi mirando a la doctora (hoja D). */
const tomiMira = (gesto: string, alt: string) => capa(`objetos/sillon/tomi_sillon_mira_${gesto}.webp`, alt, 323, 675, 300, 378);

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
      tomiMira("curioso", "Tomi, sentado en el sillón, mira a la doctora con curiosidad."),
      lanaMira(1, 287, 588, 70, "La Dra. Lana mira a Tomi y sostiene el micromotor con el cepillito."),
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
    imagen: FONDO,
    capas: [
      ...CONSULTORIO,
      tomiMira("atento", "Tomi, sentado en el sillón, mira atento a la doctora."),
      lanaMira(1, 287, 588, 70, "La Dra. Lana muestra el micromotor con el cepillito que gira."),
      capa("cap10/obj_02.webp", "El cepillito de profilaxis, una copita de cerdas suaves que gira.", 270, 500, 200, 178),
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
    imagen: FONDO,
    capas: [
      ...CONSULTORIO,
      tomiMira("modelo", "Tomi, sentado en el sillón, sostiene un modelito de dentadura de lana."),
      lanaMira(2, 296, 578, 60, "La Dra. Lana, inclinada hacia Tomi, muestra con el micromotor cómo gira el cepillito sobre el modelo."),
      perez(2, 406, 478, 650, "Pérez baila con los brazos abiertos."),
      capa("cap10/obj_06.webp", "Tres notas musicales doradas de lana flotan en el aire.", 720, 800, 130, 108),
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
      cepillo: {
        sprite: capa("cap10/obj_02.webp", "El cepillito de profilaxis, que gira para limpiar.", 0, 0, 200, 178),
        punta: { x: 0.72, y: 0.5 },
        reposo: { x: 0.8, y: 0.76 },
      },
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
      tomiMira("atento", "Tomi, sentado en el sillón, escucha a la doctora con una sonrisa."),
      lanaMira(3, 316, 606, 60, "La Dra. Lana conversa con Tomi y lo mira con ternura."),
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
      tomiMira("contento", "Tomi, sentado en el sillón, sonríe contento."),
      lanaMira(4, 221, 604, 90, "La Dra. Lana mira a Tomi y sonríe con las manos juntas."),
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
