import type { CapaEscena, Pantalla } from "../tipos";
import { BOTONES, PLATINA, SILLON_CON_TOMI, capa } from "./composicion";

/**
 * Capítulo 6 · «Viento y gotitas» · Acceso: Jeringa triple · Recompensa: Sensaciones.
 * Textos literales del guion (06.01–06.06). Rutas relativas a public/lana.
 * 06.01–06.03 y 06.05 usan el consultorio del cap. 4; 06.04 y 06.06 son escenas propias (cap06_fondo).
 * Los efectos (aire, agua) salen de la punta de la herramienta: se colocan por la punta de cada pose de Lana.
 */
const FONDO = { archivo: "cap04/cap04_fondo.webp", alt: "El consultorio de la Dra. Lana, con la encimera, la alfombra redonda y el carrito con los instrumentos." };
const FONDO_6 = { archivo: "cap06/cap06_fondo.webp", alt: "Una mesa de lana con una alfombrita, lista para mostrar la herramienta de aire y agua." };
const LAMPARA = capa("objetos/lampara/lampara_apagada.webp", "La lámpara dental de lana, apagada, apoyada en la encimera.", 405, 404, 305, 341);

// Doctora (escala ≈ 0,92: alto 455, pies en y 1110). La punta de la herramienta de cada pose, ya a escala.
const LANA_EN_ALTO = capa("poses/lana3_01.webp", "La Dra. Lana levanta con cuidado la herramienta de aire y agua.", 100, 655, 248, 455);
const LANA_APUNTA = capa("poses/lana3_02.webp", "La Dra. Lana acerca la herramienta a la mano de Tomi.", 60, 655, 323, 455);
const LANA_EXPLICA = capa("poses/lana3_03.webp", "La Dra. Lana explica con calma, con la herramienta en la mano.", 100, 655, 246, 455);
const PUNTA = { x: 60 + 317, y: 655 + 153 }; // lana3_02

/** Efecto que sale de la punta (su origen está en el centro del borde izquierdo de la imagen). */
const efecto = (archivo: string, alt: string, natural: [number, number, number], escala: number): CapaEscena => {
  const [w, h, oy] = natural;
  return capa(archivo, alt, PUNTA.x, PUNTA.y - oy * escala, w * escala, h * escala);
};
const AIRE = () => efecto("objetos/jeringa/efecto_aire.webp", "Una ráfaga suave de aire que sale de la herramienta.", [668, 384, 204], 0.3);
const AGUA = () => efecto("objetos/jeringa/efecto_agua.webp", "Un chorrito de agua que sale de la herramienta.", [692, 300, 98], 0.3);
const AIRE_AGUA = () => efecto("objetos/jeringa/efecto_aire_agua.webp", "Aire y agua saliendo juntos de la herramienta.", [709, 390, 211], 0.3);

const base = [LAMPARA, PLATINA, SILLON_CON_TOMI, ...BOTONES];
const perez = (n: number, alt: string, left: number, top: number, w: number, h: number) => capa(`poses/perez3_0${n}.webp`, alt, left, top, w, h);

// Jeringa triple de la escena 06.04 (pantalla propia)
const JERINGA = capa("objetos/jeringa/jeringa_triple.webp", "La herramienta de aire y agua de la doctora, de lana, con su punta delgada.", 40, 700, 520, 382);
const J_PUNTA = { x: 40 + 1316 * (520 / 1323), y: 700 + 26 * (520 / 1323) };
const efectoJ = (archivo: string, alt: string, [w, h, oy]: [number, number, number]) => {
  const e = 0.42;
  return capa(archivo, alt, J_PUNTA.x, J_PUNTA.y - oy * e, w * e, h * e);
};

export const cap06: Pantalla[] = [
  {
    id: "06.01",
    titulo: "¡Fuuuu!",
    bloques: [
      { tipo: "narracion", texto: "¡Fuuuu!" },
      { tipo: "narracion", texto: "Tomi escuchó un pequeño sonido." },
      { tipo: "dialogo", quien: "tomi", texto: "—¿Qué fue eso?" },
      { tipo: "dialogo", quien: "lana", texto: "—Es una herramienta que puede lanzar aire y agua —explicó la Dra. Lana." },
    ],
    imagen: FONDO,
    capas: [...base, LANA_EN_ALTO],
    interaccion: { tipo: "avanzar" },
  },
  {
    id: "06.02",
    titulo: "Aire en la mano",
    bloques: [
      { tipo: "dialogo", quien: "lana", texto: "—¿Quieres sentir primero el aire en tu mano?" },
      { tipo: "narracion", texto: "La doctora acercó la herramienta." },
      { tipo: "narracion", texto: "¡Fuuu!" },
      { tipo: "dialogo", quien: "tomi", texto: "—¡Hace cosquillas! —dijo Tomi." },
      { tipo: "narracion", texto: "El aire movió suavemente los bigotes de Pérez." },
    ],
    imagen: FONDO,
    capas: [
      ...base,
      LANA_APUNTA,
      AIRE(),
      perez(1, "Pérez, con las orejas y los bigotes movidos por el viento.", 620, 930, 169, 196),
    ],
    interaccion: { tipo: "avanzar" },
  },
  {
    id: "06.03",
    titulo: "Lluvia en el consultorio",
    bloques: [
      { tipo: "dialogo", quien: "lana", texto: "—También puede lanzar un poquito de agua." },
      { tipo: "narracion", texto: "¡Chis, chis!" },
      { tipo: "narracion", texto: "Pérez abrió un diminuto paraguas." },
      { tipo: "dialogo", quien: "tomi", texto: "—¡Está lloviendo en el consultorio!" },
    ],
    imagen: FONDO,
    capas: [
      ...base,
      LANA_APUNTA,
      AGUA(),
      perez(3, "Pérez abre un diminuto paraguas y estira la mano para sentir las gotitas.", 600, 920, 158, 201),
    ],
    interaccion: { tipo: "avanzar" },
  },
  {
    id: "06.04",
    titulo: "Elige tú",
    bloques: [{ tipo: "dialogo", quien: "lana", texto: "—Elige aire, agua o los dos juntos." }],
    imagen: FONDO_6,
    capas: [JERINGA],
    interaccion: {
      tipo: "efectos",
      opciones: [
        { id: "aire", etiqueta: "Aire", texto: "¡Fuuu! Una ráfaga suave de aire.", efecto: efectoJ("objetos/jeringa/efecto_aire.webp", "Una ráfaga suave de aire.", [668, 384, 204]) },
        { id: "agua", etiqueta: "Agua", texto: "¡Chis, chis! Un chorrito de agua.", efecto: efectoJ("objetos/jeringa/efecto_agua.webp", "Un chorrito de agua.", [692, 300, 98]) },
        { id: "los-dos", etiqueta: "Los dos", texto: "Aire y agua juntos: ¡fuuu, chis!", efecto: efectoJ("objetos/jeringa/efecto_aire_agua.webp", "Aire y agua juntos.", [709, 390, 211]) },
      ],
    },
  },
  {
    id: "06.05",
    titulo: "Limpiar, enjuagar y secar",
    bloques: [
      { tipo: "dialogo", quien: "lana", texto: "—El aire y el agua me ayudan a limpiar, enjuagar y secar los dientes —explicó la doctora." },
      { tipo: "narracion", texto: "Tomi ya sabía qué esperar cuando escuchara aquel sonido." },
    ],
    imagen: FONDO,
    capas: [...base, LANA_EXPLICA, perez(5, "Pérez, con el paraguas cerrado, se sacude una oreja.", 620, 925, 152, 195)],
    interaccion: { tipo: "avanzar" },
  },
  {
    id: "06.06",
    titulo: "La sexta muelita",
    bloques: [{ tipo: "narracion", texto: "Una gotita brillante se transforma en una muelita dorada." }],
    imagen: FONDO_6,
    capas: [capa("objetos/jeringa/gota_grande.webp", "Una gran gota brillante, hecha de lana azul clarito.", 235, 496, 470, 512)],
    interaccion: {
      tipo: "recompensa",
      etiqueta: "Tocar la muelita dorada para recogerla",
      sprite: { archivo: "objetos/muelita_06.webp", alt: "Una muelita dorada con una gotita bordada." },
      pos: { x: 0.369, y: 0.472, w: 0.26 },
    },
  },
];
