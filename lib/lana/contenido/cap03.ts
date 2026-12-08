import type { Pantalla } from "../tipos";
import { BOTONES, H, SILLON_CON_TOMI, W, capa, PLATINA, lampara } from "./composicion";

/**
 * Capítulo 3 · «El sillón espacial» · Acceso: Sillón dental · Recompensa: Curiosidad.
 * Textos literales del guion (03.01–03.06). Rutas relativas a public/lana.
 * Las pantallas 02 y 05 se componen por capas sobre `cap04/cap04_fondo.webp` (consultorio sin sillón) más la lámpara y la platina del inicio:
 * sillón de piezas + poses sueltas de Tomi, la Dra. Lana y Pérez (todas medidas en píxeles de la escena 941×1672).
 */
const EQUIPO = [lampara("encendida"), PLATINA];
const FONDO = { archivo: "cap04/cap04_fondo.webp", alt: "El consultorio de la Dra. Lana, con la alfombra redonda y el carrito con los instrumentos." };

export const cap03: Pantalla[] = [
  {
    id: "03.01",
    titulo: "Una silla muy extraña",
    bloques: [
      { tipo: "narracion", texto: "En el centro del consultorio había un sillón enorme." },
      { tipo: "dialogo", quien: "tomi", texto: "—¿Por qué esa silla es tan grande? —preguntó Tomi." },
      { tipo: "narracion", texto: "Pérez saltó sobre ella." },
      { tipo: "dialogo", quien: "perez", texto: "—¡Porque es una nave espacial!" },
      { tipo: "narracion", texto: "La Dra. Lana se rio." },
      { tipo: "dialogo", quien: "lana", texto: "—Es un sillón dental. Pero podemos imaginar que viajamos al espacio." },
    ],
    imagen: { archivo: "cap03/cap03_p01.webp", alt: "Tomi mira asombrado el sillón dental. Pérez, con casco de astronauta, está de pie sobre el asiento con los brazos en alto, y la Dra. Lana se ríe." },
    interaccion: { tipo: "avanzar" },
  },
  {
    id: "03.02",
    titulo: "Preparados para despegar",
    bloques: [
      { tipo: "narracion", texto: "Tomi se sentó con cuidado. La doctora le mostró los botones." },
      { tipo: "dialogo", quien: "lana", texto: "—Este hace que suba y este hace que baje." },
      { tipo: "dialogo", quien: "perez", texto: "—¡Atención, astronautas! —gritó Pérez—. ¡Preparados para despegar!" },
    ],
    imagen: FONDO,
    capas: [
      ...EQUIPO,
      SILLON_CON_TOMI,
      ...BOTONES,
      capa("poses/lana_02.webp", "La Dra. Lana señala los botones del reposabrazos.", 94, 655, 250, 455),
      capa("poses/perez_02.webp", "Pérez, con casco de astronauta, levanta un puño de pie sobre la encimera.", 762, 636, 93, 128),
    ],
    interaccion: { tipo: "avanzar" },
  },
  {
    id: "03.03",
    titulo: "Tú eres el piloto",
    bloques: [{ tipo: "dialogo", quien: "lana", texto: "—¡Ahora te toca a ti! Prueba los botones del sillón." }],
    imagen: FONDO,
    // La doctora invita al lector; Tomi se baja del sillón para mirar y Pérez sigue sobre la encimera.
    // El sillón se mueve por piezas (base, asiento, respaldo), por eso Tomi no puede quedar sentado.
    capas: [
      ...EQUIPO,
      capa("poses/lana_05.webp", "La Dra. Lana invita a probar los botones, con una mano abierta.", 70, 655, 231, 455),
      capa("poses/tomi_01.webp", "Tomi, de pie junto al sillón, mira contento.", 705, 814, 147, 296),
      capa("poses/perez_02.webp", "Pérez, con casco de astronauta, levanta un puño de pie sobre la encimera.", 762, 636, 93, 128),
    ],
    interaccion: {
      tipo: "sillon",
      caja: { x: 300 / W, y: 650 / H, w: 374 / W, h: 404 / H },
      relacion: "890 / 962",
      capas: {
        base: { archivo: "objetos/sillon/sillon_base.webp", alt: "La base del sillón dental." },
        asiento: { archivo: "objetos/sillon/sillon_asiento.webp", alt: "El asiento del sillón dental." },
        respaldo: { archivo: "objetos/sillon/sillon_respaldo.webp", alt: "El respaldo del sillón dental." },
      },
    },
  },
  {
    id: "03.04",
    titulo: "Un viaje imaginario",
    bloques: [
      { tipo: "dialogo", quien: "perez", texto: "—¡Tres, dos, uno... despegamos!" },
      { tipo: "narracion", texto: "El sillón subió lentamente. Tomi imaginó que viajaba entre estrellas y planetas. Pérez agitaba sus patitas como si estuviera flotando en el espacio." },
    ],
    halo: "oscuro",
    imagen: { archivo: "cap03/cap03_p04.webp", alt: "Un cielo nocturno de lana con estrellas doradas, planetas y una luna. El sillón turquesa vuela como una nave con Tomi reclinado y saludando, y Pérez flota con su casco de astronauta." },
    interaccion: { tipo: "avanzar" },
  },
  {
    id: "03.05",
    titulo: "¿Para qué sirve?",
    bloques: [
      { tipo: "dialogo", quien: "lana", texto: "—El sillón me ayuda a colocarte en una posición cómoda para revisar tus dientes —explicó la doctora—. Y siempre te avisaré antes de moverlo." },
    ],
    imagen: FONDO,
    capas: [
      ...EQUIPO,
      SILLON_CON_TOMI,
      capa("poses/lana_03.webp", "La Dra. Lana explica con calma, con las manos juntas.", 140, 655, 171, 455),
      capa("poses/perez_04.webp", "Pérez, sentado en la alfombra, los mira con curiosidad.", 585, 1000, 89, 108),
    ],
    interaccion: { tipo: "avanzar" },
  },
  {
    id: "03.06",
    titulo: "La tercera muelita",
    bloques: [
      { tipo: "narracion", texto: "Debajo del sillón apareció un pequeño destello." },
      { tipo: "dialogo", quien: "perez", texto: "—¡Otra muelita dorada!" },
      { tipo: "narracion", texto: "Tomi ya conocía uno de los secretos del consultorio." },
    ],
    imagen: { archivo: "escenas/consultorio_mapa.webp", alt: "Debajo del sillón turquesa aparece un pequeño destello dorado." },
    interaccion: {
      tipo: "recompensa",
      etiqueta: "Tocar la muelita dorada para recogerla",
      sprite: { archivo: "objetos/muelita_03.webp", alt: "Una muelita dorada con una estrellita bordada." },
      pos: { x: 0.12, y: 0.38, w: 0.26 },
    },
  },
];
