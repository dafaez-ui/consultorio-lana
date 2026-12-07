import type { CapaPos, Pantalla, Zona } from "../tipos";

export type { CapaPos };

/**
 * Introducción interactiva. Textos literales del guion (INTRO.01–03).
 * Las rutas son relativas a public/lana. Mientras el archivo no exista se muestra un marcador.
 */
export const RUTAS_INTRO = {
  casaCerrada: "escenas/casa_cerrada_v2.webp",
  /** Puerta abierta con el interior de la casa de Pérez (el consultorio se descubre recién en el cap. 2, con casa_abierta_v2). */
  casaAbierta: "escenas/casa_abierta_perez_v2.webp",
  perezSaludo: "personajes/perez_saludo_v2.webp",
  cofreFondo: "escenas/intro_cofre_fondo_v2.webp",
  perezPreocupado: "personajes/perez_preocupado_v2.webp",
} as const;

export const intro: Pantalla[] = [
  {
    id: "INTRO.01",
    titulo: "Bienvenida",
    bloques: [
      {
        tipo: "narracion",
        texto:
          "En un pequeño rincón del mundo, escondida detrás de una diminuta puerta turquesa, existe una casita muy especial. Allí vive alguien que seguramente conoces... ¡El Ratoncito Pérez!",
      },
    ],
    imagen: { archivo: RUTAS_INTRO.casaCerrada, alt: "Una casita de lana con una pequeña puerta turquesa cerrada, rodeada de flores y hojas." },
    interaccion: { tipo: "tocar", objetivos: ["picaporte"] },
  },
  {
    id: "INTRO.02",
    titulo: "Presentación",
    bloques: [
      {
        tipo: "dialogo",
        quien: "perez",
        texto:
          "—¡Hola! ¡Qué alegría verte! Justo estaba buscando un ayudante para una misión muy importante. Pero antes de comenzar... ¿cómo te llamas?",
      },
    ],
    imagen: { archivo: RUTAS_INTRO.casaAbierta, alt: "La puerta turquesa está abierta y se ve el interior de la casita de Pérez, con una camita, una mesita con una vela y una estantería. Pérez saluda desde la entrada." },
    interaccion: { tipo: "avanzar" },
  },
  {
    id: "INTRO.03",
    titulo: "El misterio",
    bloques: [
      {
        tipo: "dialogo",
        quien: "perez",
        texto:
          "—¡Oh, no! ¡Mis muelitas doradas han desaparecido! Tenía doce, y cada una guardaba un secreto sobre las sonrisas. Creo que se han escondido en el consultorio de mi amiga, la Dra. Lana. ¿Me ayudas a encontrarlas?",
      },
    ],
    imagen: { archivo: RUTAS_INTRO.cofreFondo, alt: "Pérez, preocupado, mira un cofre violeta con detalles dorados que está vacío." },
    interaccion: { tipo: "botones", botones: ["¡Comenzar la aventura!"] },
  },
];

/** Zona del picaporte, normalizada (0–1) sobre casa_cerrada. Recalibrar con la imagen definitiva. */
export const ZONA_PICAPORTE: Zona = { x: 0.513, y: 0.465, w: 0.15, h: 0.085 };

/** Capa de Pérez sobre la escena: x/y/w en proporción del marco; y se mide desde abajo (pies). */
/** Pérez v2 saludando (recorte 924×1378 px). */
export const PEREZ_SALUDO_RELACION = "924 / 1378";
/** Pérez v2 preocupado (recorte 897×1335 px). */
export const PEREZ_RELACION = "897 / 1335";
/** Delante de la casita, a la derecha del arco (pies ≈ 79,5 % desde arriba), para no tapar el consultorio. */
export const CAPA_PEREZ_SALUDO: CapaPos = { x: 0.6, y: 0.205, w: 0.34 };
/** A la izquierda del cofre, sobre la alfombra (pies ≈ 77 % desde arriba). */
export const CAPA_PEREZ_PREOCUPADO: CapaPos = { x: 0.08, y: 0.23, w: 0.4 };
