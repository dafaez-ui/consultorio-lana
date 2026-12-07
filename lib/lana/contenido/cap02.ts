import type { CapaEscena, Pantalla } from "../tipos";
import { capa } from "./composicion";

/**
 * Capítulo 2 · «Una nueva amiga» · Acceso: Dra. Lana · Recompensa: Confianza.
 * Textos literales del guion (02.01–02.06). Rutas relativas a public/lana.
 * Las pantallas 05 y 06 usan la imagen del mapa del consultorio (sin personajes): el cepillo y el espejo
 * ya están dibujados en ella, y la muelita pequeña se coloca por código.
 */
const PEREZ_SALUDO: CapaEscena = {
  archivo: "personajes/perez_saludo_v2.webp",
  alt: "El Ratoncito Pérez saluda con una patita.",
  pos: { x: 0.58, y: 0.12, w: 0.3 }, // sobre el césped, a la derecha de los escalones
  relacion: "924 / 1378",
};

/** Muelita escondida en el suelo, junto a la puerta (misma posición en las pantallas 05 y 06). */
const POS_MUELITA = { x: 0.2, y: 0.36, w: 0.08 };

export const cap02: Pantalla[] = [
  {
    id: "02.01",
    titulo: "La puerta turquesa",
    bloques: [
      { tipo: "narracion", texto: "Pérez sacó una pequeña llave dorada de su bolsito." },
      { tipo: "dialogo", quien: "perez", texto: "—¡Aquí estamos!" },
      { tipo: "narracion", texto: "Frente a Tomi había una puerta turquesa rodeada de flores de lana." },
      { tipo: "dialogo", quien: "perez", texto: "—¿Quieres abrirla conmigo?" },
    ],
    imagen: { archivo: "escenas/consultorio_exterior_cerrado_v2.webp", alt: "El consultorio de la Dra. Lana por fuera: una clínica de lana con techo lila, un cartel con una muela sonriente y una puerta turquesa cerrada, rodeada de flores. Pérez tiene una llavecita dorada." },
    halo: "claro",
    capas: [PEREZ_SALUDO],
    interaccion: {
      tipo: "buscar",
      enOrden: true,
      avanzarAlTerminar: true,
      objetos: [
        {
          id: "llave",
          etiqueta: "Tocar la llave dorada",
          zona: { x: 0.43, y: 0.7, w: 0.15, h: 0.16 },
          sprite: { archivo: "objetos/llave_dorada.webp", alt: "Una llave dorada de crochet.", pos: { x: 0.46, y: 0.16, w: 0.09 }, relacion: "607 / 1199" },
        },
        { id: "puerta", etiqueta: "Tocar la puerta turquesa para abrirla", zona: { x: 0.24, y: 0.38, w: 0.29, h: 0.27 } },
      ],
    },
  },
  {
    id: "02.02",
    titulo: "Un lugar sorprendente",
    bloques: [
      { tipo: "narracion", texto: "Al abrirse la puerta, Tomi descubrió un lugar lleno de colores, luces y objetos curiosos. Había un sillón enorme, una lámpara brillante y muchos cajoncitos." },
      { tipo: "dialogo", quien: "tomi", texto: "—¡Guau! —exclamó Tomi." },
      { tipo: "dialogo", quien: "perez", texto: "—¡Bienvenido al Consultorio de Lana! —dijo Pérez." },
    ],
    imagen: { archivo: "escenas/consultorio_exterior_abierto_v2.webp", alt: "La puerta turquesa se abrió y dentro del consultorio se ve un sillón turquesa, una lámpara y cajoncitos." },
    halo: "claro",
    capas: [PEREZ_SALUDO],
    interaccion: { tipo: "avanzar" },
  },
  {
    id: "02.03",
    titulo: "La doctora",
    bloques: [
      { tipo: "narracion", texto: "Una doctora de cabello largo y uniforme azul se acercó sonriendo." },
      { tipo: "dialogo", quien: "lana", texto: "—¡Hola, Tomi! Soy la Dra. Lana." },
      { tipo: "dialogo", quien: "tomi", texto: "—¿Tú eres la que cuida los dientes?" },
      { tipo: "dialogo", quien: "lana", texto: "—¡Exactamente! Mi trabajo es ayudarte a tener una boca sana." },
    ],
    imagen: { archivo: "cap02/cap02_p03.webp", alt: "La Dra. Lana saluda sonriendo a Tomi y a su mamá dentro del consultorio." },
    interaccion: { tipo: "avanzar" },
  },
  {
    id: "02.04",
    titulo: "Conociendo el lugar",
    bloques: [
      { tipo: "dialogo", quien: "lana", texto: "—Hoy vamos a conocernos y a descubrir cómo funciona mi consultorio. Puedes hacerme todas las preguntas que quieras." },
      { tipo: "narracion", texto: "Tomi miró a mamá. Ella le sonrió y tomó su mano." },
    ],
    imagen: { archivo: "cap02/cap02_p04.webp", alt: "Mamá toma la mano de Tomi mientras la Dra. Lana les sonríe." },
    interaccion: { tipo: "avanzar" },
  },
  {
    id: "02.05",
    titulo: "El juego de los descubrimientos",
    bloques: [{ tipo: "dialogo", quien: "perez", texto: "—¿Puedes encontrar un cepillo, un espejo y una pequeña muelita? —pregunta Pérez." }],
    imagen: { archivo: "escenas/consultorio_mapa.webp", alt: "El consultorio con un cepillo, un espejo y una pequeña muelita escondida en el suelo, junto a la puerta." },
    capas: [capa("poses/perez2_05.webp", "Pérez sonríe y levanta un dedito para proponer el juego.", 620, 915, 130, 180)],
    interaccion: {
      tipo: "buscar",
      avanzarAlTerminar: true,
      objetos: [
        { id: "cepillo", etiqueta: "Tocar el cepillo de dientes", zona: { x: 0.265, y: 0.655, w: 0.1, h: 0.1 } },
        { id: "espejo", etiqueta: "Tocar el espejo", zona: { x: 0.455, y: 0.655, w: 0.08, h: 0.1 } },
        {
          id: "muelita",
          etiqueta: "Tocar la pequeña muelita",
          zona: { x: 0.185, y: 0.56, w: 0.11, h: 0.085 },
          sprite: { archivo: "objetos/muelita_02.webp", alt: "Una pequeña muelita escondida.", pos: POS_MUELITA, relacion: "281 / 301" },
        },
      ],
    },
  },
  {
    id: "02.06",
    titulo: "La segunda muelita",
    bloques: [
      { tipo: "narracion", texto: "Al encontrar el último objeto, se ilumina una muelita dorada." },
      { tipo: "dialogo", quien: "perez", texto: "—¡Lo conseguimos! —celebró Pérez." },
      { tipo: "dialogo", quien: "perez", texto: "—Cuando conocemos un lugar nuevo, podemos sentirnos más preparados para explorarlo." },
    ],
    imagen: { archivo: "escenas/consultorio_mapa.webp", alt: "La muelita escondida junto a la puerta se ilumina de color dorado." },
    interaccion: {
      tipo: "recompensa",
      etiqueta: "Tocar la muelita dorada para recogerla",
      sprite: { archivo: "objetos/muelita_02.webp", alt: "Una muelita dorada con dos manitas que se dan la mano." },
      pos: { x: 0.12, y: 0.38, w: 0.26 }, // más grande que la escondida: es el premio del capítulo
    },
  },
];
