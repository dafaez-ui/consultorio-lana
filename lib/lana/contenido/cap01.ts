import type { Pantalla } from "../tipos";

/**
 * Capítulo 1 · «Las cosquillas en la panza» · Acceso: Puerta · Recompensa: Emociones.
 * Textos literales del guion (01.01–01.06). Rutas relativas a public/lana.
 * Las zonas táctiles son aproximadas hasta tener las imágenes definitivas de p03 y p06.
 */
export const cap01: Pantalla[] = [
  {
    id: "01.01",
    titulo: "Una mañana diferente",
    bloques: [
      { tipo: "narracion", texto: "Aquella mañana, Tomi estaba jugando con sus bloques de colores cuando mamá se acercó." },
      { tipo: "dialogo", quien: "mama", texto: "—Hoy tenemos una visita muy especial —le dijo—. Vamos a conocer a la dentista." },
      { tipo: "narracion", texto: "Tomi dejó sus juguetes y abrió mucho los ojos." },
      { tipo: "dialogo", quien: "tomi", texto: "—¿A la dentista?" },
    ],
    imagen: { archivo: "cap01/cap01_p01.webp", alt: "Tomi, sentado en una alfombra, juega con bloques de colores mientras su mamá, arrodillada a su lado, le sonríe." },
    interaccion: { tipo: "avanzar" },
  },
  {
    id: "01.02",
    titulo: "Una sensación extraña",
    bloques: [
      { tipo: "narracion", texto: "Tomi sintió unas pequeñas cosquillas en la panza. No eran cosquillas de risa. Eran de esas que aparecen cuando no sabemos qué va a suceder." },
      { tipo: "dialogo", quien: "tomi", texto: "—Mamá, ¿qué me van a hacer allí?" },
      { tipo: "dialogo", quien: "mama", texto: "—Vamos a descubrirlo juntos —respondió mamá, abrazándolo." },
    ],
    imagen: { archivo: "cap01/cap01_p02.webp", alt: "Mamá abraza a Tomi, que se lleva una mano a la panza y se ve preocupado." },
    interaccion: { tipo: "avanzar" },
  },
  {
    id: "01.03",
    titulo: "Una vocecita misteriosa",
    // El guion cuenta esta pantalla en dos tiempos: antes y después de que asome Pérez.
    bloques: [
      { tipo: "narracion", texto: "De repente, algo se movió detrás de un almohadón." },
      { tipo: "dialogo", quien: "perez", texto: "—¡Pssst! ¡Tomi!" },
    ],
    tarjeta: "estrecha",
    imagen: { archivo: "cap01/cap01_p03a.webp", alt: "Tomi mira con curiosidad el cojín turquesa del sofá mientras mamá recoge bloques. Algo parece moverse detrás del cojín." },
    interaccion: {
      tipo: "revelar",
      etiqueta: "Tocar el cojín turquesa para ver quién se esconde",
      zona: { x: 0.66, y: 0.33, w: 0.24, h: 0.13 },
      bloquesDespues: [
        { tipo: "narracion", texto: "Dos grandes orejas aparecieron entre los cojines." },
        { tipo: "dialogo", quien: "perez", texto: "—¡Soy yo, el Ratoncito Pérez!" },
        { tipo: "narracion", texto: "Tomi no podía creer lo que estaba viendo." },
      ],
      asoma: {
        sprite: { archivo: "objetos/perez_asoma.webp", alt: "El Ratoncito Pérez asoma las orejas, los ojos y las patitas por detrás del cojín turquesa." },
        x: 0.675,
        w: 0.22,
        baseY: 0.362,
        relacion: "1254 / 964",
      },
    },
  },
  {
    id: "01.04",
    titulo: "Una misión especial",
    bloques: [
      { tipo: "dialogo", quien: "perez", texto: "—Conozco un lugar donde puedes descubrir todos los secretos de los dientes —dijo Pérez." },
      { tipo: "dialogo", quien: "perez", texto: "—Además, necesito tu ayuda. He perdido mis doce muelitas doradas." },
      { tipo: "dialogo", quien: "tomi", texto: "—¿Doce muelitas? —preguntó Tomi." },
      { tipo: "dialogo", quien: "perez", texto: "—¡Doce! Y creo que están escondidas en el consultorio de la Dra. Lana." },
    ],
    tarjeta: "estrecha",
    imagen: { archivo: "cap01/cap01_p04.webp", alt: "Pérez, de pie sobre el sofá, muestra su bolsito a Tomi y le explica su misión." },
    interaccion: { tipo: "avanzar" },
  },
  {
    id: "01.05",
    titulo: "¿Cómo te sientes?",
    bloques: [
      {
        tipo: "dialogo",
        quien: "perez",
        texto: "—Antes de comenzar, quiero preguntarte algo. ¿Cómo te sientes cuando piensas en visitar al dentista?",
      },
    ],
    imagen: { archivo: "cap01/cap01_p05.webp", alt: "Pérez te mira de frente, con curiosidad, esperando tu respuesta." },
    interaccion: {
      tipo: "eleccion",
      opciones: [
        { id: "contento", etiqueta: "Contento", icono: "emociones/emocion_contento.webp" },
        { id: "curioso", etiqueta: "Curioso", icono: "emociones/emocion_curioso.webp" },
        { id: "tranquilo", etiqueta: "Tranquilo", icono: "emociones/emocion_tranquilo.webp" },
        { id: "nervioso", etiqueta: "Nervioso", icono: "emociones/emocion_nervioso.webp" },
        { id: "asustado", etiqueta: "Asustado", icono: "emociones/emocion_asustado.webp" },
        { id: "triste", etiqueta: "Triste", icono: "emociones/emocion_triste.webp" },
      ],
      mensajeComun:
        "¡Gracias por contarme cómo te sientes! Todas las emociones son bienvenidas. Vamos a descubrir cosas nuevas juntos.",
    },
  },
  {
    id: "01.06",
    titulo: "La primera muelita",
    bloques: [
      { tipo: "narracion", texto: "Una pequeña luz dorada comenzó a brillar debajo del almohadón." },
      { tipo: "dialogo", quien: "perez", texto: "—¡Nuestra primera muelita! —exclamó Pérez." },
      { tipo: "dialogo", quien: "perez", texto: "—Acabas de descubrir un secreto muy importante: está bien sentir miedo cuando algo es nuevo." },
    ],
    tarjeta: "estrecha",
    imagen: { archivo: "cap01/cap01_p06.webp", alt: "Una luz dorada brilla debajo del cojín turquesa, que está levantado. Tomi y Pérez miran emocionados." },
    interaccion: {
      tipo: "recompensa",
      etiqueta: "Tocar la muelita dorada para recogerla",
      sprite: { archivo: "objetos/muelita_01.webp", alt: "Una muelita dorada de crochet con un corazón bordado." },
      pos: { x: 0.6, y: 0.46, w: 0.26 },
    },
  },
];
