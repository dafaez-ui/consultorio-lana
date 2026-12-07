import type { Pantalla } from "../tipos";
import { BOTONES, PLATINA, SILLON_CON_TOMI, capa } from "./composicion";

/**
 * Capítulo 5 · «El espejito explorador» · Acceso: Espejo dental · Recompensa: Exploración.
 * Textos literales del guion (05.01–05.05). Rutas relativas a public/lana.
 * 05.01 y 05.02 comparten el consultorio del cap. 4 (fondo + sillón con Tomi + lámpara apagada): los muebles no desaparecen.
 * 05.03 y 05.04–05.05 son primeros planos (cap05_p03 y cap05_p04).
 */
const FONDO = { archivo: "cap04/cap04_fondo.webp", alt: "El consultorio de la Dra. Lana, con la encimera, la alfombra redonda y el carrito con los instrumentos." };
const LAMPARA = capa("objetos/lampara/lampara_apagada.webp", "La lámpara dental de lana, apagada, apoyada en la encimera.", 405, 404, 305, 341);

// Mismos pies y escala (0,906) que la doctora del cap. 4: la hoja nueva tiene el mismo tamaño de dibujo.
const LANA_ESPEJO = capa("poses/lana2_01.webp", "La Dra. Lana sonríe y sostiene en alto un espejito redondo para mostrarlo.", 100, 661, 205, 449);
const LANA_CALMA = capa("poses/lana_05.webp", "La Dra. Lana escucha con calma, con una mano abierta.", 100, 655, 231, 455);

const DENTADURA = { archivo: "cap05/cap05_p04.webp", alt: "Un modelo de dentadura de lana rosa, muy abierto, con sus dientes blancos y las muelas del fondo." };

export const cap05: Pantalla[] = [
  {
    id: "05.01",
    titulo: "Un espejo diminuto",
    bloques: [
      { tipo: "narracion", texto: "La Dra. Lana abrió un cajoncito y sacó un espejo redondo." },
      { tipo: "dialogo", quien: "tomi", texto: "—¿Para qué sirve un espejo tan pequeño? —preguntó Tomi." },
      { tipo: "dialogo", quien: "lana", texto: "—Para mirar tus dientes desde diferentes lugares." },
    ],
    imagen: FONDO,
    capas: [LAMPARA, PLATINA, SILLON_CON_TOMI, ...BOTONES, LANA_ESPEJO],
    interaccion: { tipo: "avanzar" },
  },
  {
    id: "05.02",
    titulo: "Un ratón muy presumido",
    bloques: [
      { tipo: "narracion", texto: "Pérez se acercó al espejo. Se acomodó el moño, estiró sus orejas y sonrió." },
      { tipo: "dialogo", quien: "perez", texto: "—¡Qué ratón tan elegante!" },
      { tipo: "narracion", texto: "Tomi comenzó a reír." },
    ],
    imagen: FONDO,
    capas: [
      LAMPARA,
      PLATINA,
      SILLON_CON_TOMI,
      ...BOTONES,
      LANA_CALMA,
      capa("cap05/perez_espejo.webp", "Pérez se acomoda el moño frente a un espejo redondo, donde se ve su reflejo sonriendo.", 620, 893, 250, 207),
    ],
    interaccion: { tipo: "avanzar" },
  },
  {
    id: "05.03",
    titulo: "Una prueba",
    bloques: [
      { tipo: "narracion", texto: "La doctora acercó el espejito a la mano de Tomi." },
      { tipo: "dialogo", quien: "lana", texto: "—Puedes conocerlo antes de que lo usemos." },
      { tipo: "narracion", texto: "Tomi lo observó con atención. Era pequeño, redondo y brillante." },
    ],
    imagen: { archivo: "cap05/cap05_p03.webp", alt: "Tomi, sentado en el sillón, abre la mano y la doctora le acerca un espejito redondo y brillante." },
    interaccion: { tipo: "avanzar" },
  },
  {
    id: "05.04",
    titulo: "Pequeño explorador",
    bloques: [{ tipo: "dialogo", quien: "lana", texto: "—Algunos dientes están escondidos al fondo. ¿Puedes ayudarme a encontrarlos?" }],
    imagen: DENTADURA,
    interaccion: {
      tipo: "buscar",
      avanzarAlTerminar: true,
      objetos: [
        { id: "fondo-izquierda", etiqueta: "Tocar las muelas del fondo, a la izquierda", zona: { x: 0.04, y: 0.5, w: 0.21, h: 0.22 } },
        { id: "fondo-derecha", etiqueta: "Tocar las muelas del fondo, a la derecha", zona: { x: 0.75, y: 0.5, w: 0.21, h: 0.22 } },
        { id: "fondo-arriba", etiqueta: "Tocar el fondo de arriba, donde se esconden más muelas", zona: { x: 0.33, y: 0.47, w: 0.34, h: 0.1 } },
      ],
    },
  },
  {
    id: "05.05",
    titulo: "La quinta muelita",
    bloques: [
      { tipo: "narracion", texto: "Al explorar el último rincón aparece una muelita dorada." },
      { tipo: "dialogo", quien: "lana", texto: "—¡Excelente trabajo, explorador!" },
    ],
    imagen: DENTADURA,
    interaccion: {
      tipo: "recompensa",
      etiqueta: "Tocar la muelita dorada para recogerla",
      sprite: { archivo: "objetos/muelita_05.webp", alt: "Una muelita dorada con un espejito bordado." },
      pos: { x: 0.37, y: 0.27, w: 0.26 },
    },
  },
];
