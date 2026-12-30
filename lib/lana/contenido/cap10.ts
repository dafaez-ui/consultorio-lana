import type { ObjetoBuscar, Pantalla } from "../tipos";
import { capa } from "./composicion";

/**
 * Capítulo 10 · «El cepillito bailarín» · Acceso: Cepillo de profilaxis · Recompensa: Cuidado.
 * Textos literales del guion (10.01–10.06). Rutas relativas a public/lana.
 * 10.01–10.03, 10.05 y 10.06 son escenas completas; 10.04 sobre el primer plano `cap06/cap06_fondo`.
 */
const FONDO_MESA = { archivo: "cap06/cap06_fondo.webp", alt: "Una pared crema tejida y una mesa de lana turquesa, en primer plano." };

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
    imagen: { archivo: "cap10/escena_10_01.webp", alt: "En el consultorio, Tomi mira sorprendido el cepillito que sostiene la Dra. Lana. Pérez levanta las patitas." },
    capas: [NOTAS],
    interaccion: { tipo: "avanzar" },
  },
  {
    id: "10.02",
    titulo: "El cepillito",
    bloques: [
      { tipo: "dialogo", quien: "lana", texto: "—Este pequeño cepillo gira —explicó la Dra. Lana—. A veces lo utilizamos para limpiar y pulir los dientes." },
      { tipo: "narracion", texto: "La doctora se lo mostró antes de acercarlo a su boca." },
    ],
    imagen: { archivo: "cap10/escena_10_02.webp", alt: "La Dra. Lana le muestra de cerca el cepillito a Tomi, que la mira atento. Pérez observa." },
    interaccion: { tipo: "avanzar" },
  },
  {
    id: "10.03",
    titulo: "Una demostración divertida",
    bloques: [
      { tipo: "narracion", texto: "Sobre una dentadura de lana, la doctora mostró cómo giraba el cepillo. Pérez comenzó a bailar al ritmo del sonido." },
      { tipo: "dialogo", quien: "perez", texto: "—¡Soy el mejor bailarín del consultorio!" },
    ],
    imagen: { archivo: "cap10/escena_10_03.webp", alt: "Tomi se ríe con un modelo de dentadura en las manos mientras la Dra. Lana apoya el cepillito. Pérez baila." },
    capas: [NOTAS],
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
    imagen: { archivo: "cap10/escena_10_05.webp", alt: "La Dra. Lana, con un espejito en la mano, le explica a Tomi, que la escucha pensativo. Pérez presta atención." },
    interaccion: { tipo: "avanzar" },
  },
  {
    id: "10.06",
    titulo: "La décima muelita",
    bloques: [{ tipo: "narracion", texto: "Pérez dio una última vuelta de baile y descubrió una muelita dorada debajo de sus pies." }],
    imagen: { archivo: "cap10/escena_10_06.webp", alt: "Pérez da una vuelta de baile. Tomi se inclina a mirarlo y se ríe, y la Dra. Lana sonríe." },
    interaccion: {
      tipo: "recompensa",
      etiqueta: "Tocar la muelita dorada para recogerla",
      sprite: { archivo: "objetos/muelita_10.webp", alt: "Una muelita dorada de lana." },
      pos: { x: 0.75, y: 0.285, w: 0.1 },
    },
  },
];
