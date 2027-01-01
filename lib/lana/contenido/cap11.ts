import type { ObjetoBuscar, Pantalla } from "../tipos";
import { capa } from "./composicion";

/**
 * Capítulo 11 · «La misión de las sonrisas» · Acceso: Cepillo dental · Recompensa: Buenos hábitos.
 * Textos literales del guion (11.01–11.06). Rutas relativas a public/lana.
 * Escenas completas, salvo 11.04 (juego) sobre el primer plano `cap06/cap06_fondo` con el modelo del cap. 9.
 */
const escena = (n: string, alt: string) => ({ archivo: `cap11/escena_11_${n}.webp`, alt });
const FONDO_MESA = { archivo: "cap06/cap06_fondo.webp", alt: "Una pared crema tejida y una mesa de lana turquesa, en primer plano." };

/** Modelo de dientes a 880 px de ancho en (30, 480); las zonas se definen en píxeles de la imagen original (991×1179). */
const MODELO = { left: 30, top: 480, ancho: 880 };
const ESC = MODELO.ancho / 991;
const MODELO_DIENTES = capa("cap09/dentadura_20.webp", "Un modelo de dientes de lana, con la boca abierta.", MODELO.left, MODELO.top, MODELO.ancho, Math.round((MODELO.ancho * 1179) / 991));

const rincon = (id: string, etiqueta: string, x1: number, y1: number, x2: number, y2: number): ObjetoBuscar => ({
  id,
  etiqueta,
  zona: {
    x: (MODELO.left + x1 * ESC) / 941,
    y: (MODELO.top + y1 * ESC) / 1672,
    w: ((x2 - x1) * ESC) / 941,
    h: ((y2 - y1) * ESC) / 1672,
  },
});
const RINCONES: ObjetoBuscar[] = [
  rincon("a1", "Cepillar las muelas de arriba de un lado", 120, 320, 310, 450),
  rincon("a2", "Cepillar los dientes de adelante, arriba", 310, 320, 670, 450),
  rincon("a3", "Cepillar las muelas de arriba del otro lado", 670, 320, 880, 450),
  rincon("b1", "Cepillar las muelas de abajo de un lado", 165, 530, 314, 785),
  rincon("b2", "Cepillar los dientes de adelante, abajo", 314, 780, 665, 890),
  rincon("b3", "Cepillar las muelas de abajo del otro lado", 665, 530, 815, 785),
];

export const cap11: Pantalla[] = [
  {
    id: "11.01",
    titulo: "Una misión para casa",
    bloques: [
      { tipo: "dialogo", quien: "lana", texto: "—Ahora que conoces mi consultorio, tengo una misión para ti —dijo la Dra. Lana." },
      { tipo: "dialogo", quien: "tomi", texto: "—¿Otra aventura? —preguntó Tomi." },
      { tipo: "dialogo", quien: "lana", texto: "—¡Sí! La aventura de cuidar tus dientes todos los días." },
    ],
    imagen: escena("01", "La Dra. Lana le muestra un cepillo dental a Tomi, que junta las manos ilusionado. Pérez salta contento."),
    interaccion: { tipo: "avanzar" },
  },
  {
    id: "11.02",
    titulo: "El cepillo y la pasta",
    bloques: [
      { tipo: "narracion", texto: "La doctora mostró un cepillo dental y una pasta con flúor." },
      { tipo: "dialogo", quien: "lana", texto: "—Necesitamos cepillar nuestros dientes por la mañana y antes de dormir. Y un adulto puede ayudarte a hacerlo muy bien." },
    ],
    imagen: escena("02", "La Dra. Lana muestra a Tomi el cepillo con un poquito de pasta y el tubo. Pérez observa."),
    interaccion: { tipo: "avanzar" },
  },
  {
    id: "11.03",
    titulo: "Todos los rincones",
    bloques: [
      { tipo: "dialogo", quien: "lana", texto: "—Cepillamos por fuera, por dentro y por donde masticamos. ¡No podemos olvidarnos de los dientes del fondo!" },
      { tipo: "narracion", texto: "Pérez levantó su diminuto cepillo." },
      { tipo: "dialogo", quien: "perez", texto: "—¡Yo estoy preparado!" },
    ],
    imagen: escena("03", "La Dra. Lana cepilla un modelo de dentadura, Tomi abre grande la boca y Pérez levanta su cepillito."),
    interaccion: { tipo: "avanzar" },
  },
  {
    id: "11.04",
    titulo: "El juego del cepillado",
    bloques: [{ tipo: "dialogo", quien: "lana", texto: "—¡Vamos a cepillar todos los rincones!" }],
    imagen: FONDO_MESA,
    capas: [MODELO_DIENTES],
    interaccion: {
      tipo: "buscar",
      objetos: RINCONES,
      brillo: true,
      cepillo: {
        sprite: capa("cap11/cepillo_01.webp", "El cepillo dental, que limpia cada rincón.", 0, 0, 480, 66),
        punta: { x: 0.09, y: 0.75 },
        reposo: { x: 0.26, y: 0.76 },
      },
      contador: { etiqueta: "Rincones cepillados", mensajeFinal: "¡Cepillaste todos los rincones!" },
    },
  },
  {
    id: "11.05",
    titulo: "Los amigos de los dientes",
    bloques: [
      { tipo: "narracion", texto: "La Dra. Lana colocó sobre una mesa diferentes alimentos." },
      { tipo: "dialogo", quien: "lana", texto: "—El agua es una gran amiga de nuestros dientes. También es importante comer alimentos variados y evitar consumir cosas azucaradas muchas veces durante el día." },
      { tipo: "narracion", texto: "Pérez levantó un vasito de agua." },
      { tipo: "dialogo", quien: "perez", texto: "—¡Salud por nuestras sonrisas!" },
    ],
    imagen: escena("05", "Sobre una mesita hay agua, manzana, zanahoria, queso, pan y banana. La Dra. Lana señala el agua, Tomi mira y Pérez brinda."),
    interaccion: { tipo: "avanzar" },
  },
  {
    id: "11.06",
    titulo: "La undécima muelita",
    bloques: [
      { tipo: "narracion", texto: "Una muelita dorada aparece dentro del vasito donde se guardan los cepillos." },
      { tipo: "dialogo", quien: "perez", texto: "—¡Ya tenemos once! —celebró Pérez." },
    ],
    imagen: escena("06", "Sobre la mesita, un vaso lila con dos cepillos. Tomi mira sorprendido, la Dra. Lana sonríe y Pérez celebra."),
    interaccion: {
      tipo: "recompensa",
      etiqueta: "Tocar la muelita dorada para recogerla",
      sprite: { archivo: "objetos/muelita_11.webp", alt: "Una muelita dorada de lana." },
      pos: { x: 0.421, y: 0.156, w: 0.066 },
    },
  },
];
