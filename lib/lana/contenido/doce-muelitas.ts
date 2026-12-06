import type { Aventura, CapituloMeta } from "../tipos";

/**
 * Metadatos de los 12 capítulos, tomados literalmente del guion maestro
 * (mapa principal y sección «Secretos escondidos de Pérez»).
 * El contenido de las pantallas se añade capítulo por capítulo (etapas 4 y 5).
 * Las zonas del mapa se registrarán cuando exista consultorio_mapa.webp definitivo.
 */
const capitulos: CapituloMeta[] = [
  { id: 1, slug: "las-cosquillas-en-la-panza", titulo: "Las cosquillas en la panza", acceso: "Puerta", recompensa: "Emociones", secreto: "Todas las emociones son importantes.", zona: { x: 0, y: 0.31, w: 0.19, h: 0.27 } },
  { id: 2, slug: "una-nueva-amiga", titulo: "Una nueva amiga", acceso: "Dra. Lana", recompensa: "Confianza", secreto: "Puedes preguntar todo lo que necesites saber.", zona: { x: 0.165, y: 0.4, w: 0.172, h: 0.255 }, capa: { archivo: "personajes/lana_mapa.webp", pos: { x: 0.165, y: 0.345, w: 0.172 }, alt: "La Dra. Lana, de pie, te saluda." } },
  { id: 3, slug: "el-sillon-espacial", titulo: "El sillón espacial", acceso: "Sillón dental", recompensa: "Curiosidad", secreto: "El sillón dental puede moverse para ayudarte a estar cómodo.", zona: { x: 0.33, y: 0.39, w: 0.4, h: 0.23 } },
  { id: 4, slug: "una-estrella-sobre-mi-cabeza", titulo: "Una estrella sobre mi cabeza", acceso: "Lámpara", recompensa: "Descubrimientos", secreto: "La lámpara permite ver mejor dentro de tu boca.", zona: { x: 0.54, y: 0.28, w: 0.26, h: 0.13 } },
  { id: 5, slug: "el-espejito-explorador", titulo: "El espejito explorador", acceso: "Espejo dental", recompensa: "Exploración", secreto: "El espejo dental ayuda a mirar lugares escondidos.", zona: { x: 0.455, y: 0.655, w: 0.08, h: 0.1 } },
  { id: 6, slug: "viento-y-gotitas", titulo: "Viento y gotitas", acceso: "Jeringa triple", recompensa: "Sensaciones", secreto: "Puedes conocer algunas sensaciones antes de comenzar.", zona: { x: 0.55, y: 0.655, w: 0.1, h: 0.1 } },
  { id: 7, slug: "el-senor-elefante", titulo: "El señor Elefante", acceso: "Aspirador", recompensa: "Tranquilidad", secreto: "El aspirador retira el agua y la saliva.", zona: { x: 0.66, y: 0.655, w: 0.09, h: 0.1 } },
  { id: 8, slug: "mi-superpoder-secreto", titulo: "Mi superpoder secreto", acceso: "Mano de Tomi", recompensa: "Valentía", secreto: "Puedes pedir una pausa cuando la necesites.", zona: { x: 0.62, y: 0.494, w: 0.119, h: 0.166 }, capa: { archivo: "personajes/tomi_mapa.webp", pos: { x: 0.62, y: 0.34, w: 0.119 }, alt: "Tomi levanta la mano." } },
  { id: 9, slug: "una-boca-de-leon", titulo: "Una boca de león", acceso: "Dentadura", recompensa: "Conocimiento", secreto: "Los niños suelen tener 20 dientes de leche cuando han salido todos.", zona: { x: 0.13, y: 0.655, w: 0.125, h: 0.1 } },
  { id: 10, slug: "el-cepillito-bailarin", titulo: "El cepillito bailarín", acceso: "Cepillo de profilaxis", recompensa: "Cuidado", secreto: "Cada sonrisa necesita cuidados diferentes.", zona: { x: 0.765, y: 0.655, w: 0.09, h: 0.1 } },
  { id: 11, slug: "la-mision-de-las-sonrisas", titulo: "La misión de las sonrisas", acceso: "Cepillo dental", recompensa: "Buenos hábitos", secreto: "Cepillarse con pasta con flúor dos veces al día ayuda a prevenir las caries.", zona: { x: 0.265, y: 0.655, w: 0.1, h: 0.1 } },
  { id: 12, slug: "el-gran-tesoro", titulo: "El gran tesoro", acceso: "Cofre", recompensa: "Seguridad", secreto: "Aprender y pedir ayuda también son formas de ser valiente.", zona: { x: 0.765, y: 0.52, w: 0.225, h: 0.125 }, especial: "cofre-final" },
];

export const doceMuelitas: Aventura = {
  id: "doce-muelitas",
  titulo: "El Consultorio de Lana",
  subtitulo: "El misterio de las 12 muelitas doradas",
  lema: "Donde las sonrisas se tejen con cariño.",
  capitulos,
};
