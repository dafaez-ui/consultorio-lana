/** Tipos del contenido de una aventura. Los datos narrativos viven aparte de los componentes. */

export type Personaje = "perez" | "lana" | "tomi" | "mama" | "narrador";

/** Referencia a una imagen. `pendiente: true` => se muestra un marcador identificado. */
export interface ImagenRef {
  archivo: string; // p. ej. "cap01_p01.webp" (relativo a public/lana/<carpeta>)
  alt: string;
  pendiente?: boolean;
}

/** Bloque de texto visible. Respetar literalmente el guion. */
export interface Bloque {
  tipo: "narracion" | "dialogo" | "sonido" | "mensaje";
  texto: string;
  quien?: Personaje;
}

/** Zona táctil normalizada (0–1) respecto de la imagen renderizada completa. */
export interface Zona {
  x: number;
  y: number;
  w: number;
  h: number;
}

/** Capa de personaje/objeto: x/y/w en proporción del marco; y se mide desde abajo. */
export interface CapaPos {
  x: number;
  y: number;
  w: number;
}

/**
 * Personaje que sube desde detrás de un objeto de la escena. El sprite se recorta por su borde inferior,
 * que coincide con `baseY` (borde superior del objeto, medido desde arriba, 0–1).
 */
export interface Asoma {
  sprite: ImagenRef;
  x: number; // borde izquierdo, proporción del ancho
  w: number; // ancho, proporción del ancho
  baseY: number; // línea donde se corta, proporción de la altura medida desde arriba
  relacion: string; // aspect-ratio CSS del sprite, p. ej. "1 / 1"
}

/** Personaje decorativo (sprite con alfa) colocado sobre la imagen de una pantalla. */
export interface CapaEscena {
  archivo: string;
  alt: string;
  pos: CapaPos;
  relacion: string;
  /** Giro en grados (negativo = antihorario) alrededor de `origen` (CSS transform-origin; por defecto abajo al centro). */
  giro?: number;
  origen?: string;
}

/** Objeto que el niño toca en una actividad de búsqueda; el sprite (opcional) se dibuja siempre en su sitio. */
export interface ObjetoBuscar {
  id: string;
  etiqueta: string;
  zona: Zona;
  sprite?: { archivo: string; alt: string; pos: CapaPos; relacion: string };
}

export interface OpcionEleccion {
  id: string;
  etiqueta: string;
  /** Icono opcional (relativo a public/lana). Si no existe se muestra solo el texto. */
  icono?: string;
}

export type Interaccion =
  | { tipo: "avanzar" }
  | { tipo: "tocar"; objetivos: string[]; ordenLibre?: boolean }
  /**
   * Tocar una zona revela algo: o bien cambia la imagen por otra idéntica con un añadido (`imagenDespues`),
   * o bien sube un personaje desde detrás de un objeto (`asoma`).
   */
  | {
      tipo: "revelar";
      zona: Zona;
      etiqueta: string;
      imagenDespues?: ImagenRef;
      asoma?: Asoma;
      /** Texto que sustituye al inicial una vez revelado (el guion lo cuenta en dos tiempos). */
      bloquesDespues?: Bloque[];
    }
  /** Todas las opciones reciben el mismo mensaje; no hay respuestas incorrectas. */
  | { tipo: "eleccion"; opciones: OpcionEleccion[]; mensajeComun: string }
  | { tipo: "botones"; botones: string[] }
  /**
   * Sillón dental de piezas móviles (base fija; asiento y respaldo suben/bajan; el respaldo se reclina).
   * `caja` es la posición del lienzo del sillón (0–1 sobre la escena). Los límites los pone el lector.
   */
  | { tipo: "sillon"; caja: Zona; relacion: string; capas: { base: ImagenRef; asiento: ImagenRef; respaldo: ImagenRef } }
  /**
   * Tocar objetos de la escena (en cualquier orden, o uno tras otro con `enOrden`).
   * Es opcional: se puede avanzar sin hacerla. Con `avanzarAlTerminar` pasa sola a la pantalla siguiente.
   */
  | { tipo: "buscar"; objetos: ObjetoBuscar[]; enOrden?: boolean; avanzarAlTerminar?: boolean; contador?: { etiqueta: string; mensajeFinal: string }; limpiar?: boolean; brillo?: boolean; cepillo?: { sprite: CapaEscena; punta: { x: number; y: number }; reposo: { x: number; y: number } } }
  | { tipo: "arrastrar"; alternativaToque: true }
  | { tipo: "conteo"; total: number }
  | { tipo: "animacion" }
  /** Lámpara que el niño enciende y apaga (fundido suave, sin destellos). Las capas comparten posición. */
  | { tipo: "interruptor"; apagada: CapaEscena; encendida: CapaEscena; luz: CapaEscena }
  /** «Experimenta tú mismo»: botones que muestran un efecto (con fundido suave) desde la herramienta. Es opcional. */
  | { tipo: "efectos"; opciones: { id: string; etiqueta: string; texto: string; efecto: CapaEscena }[] }
  /** Vaso que se vacía: cada toque (o mantener pulsado) pasa al siguiente nivel del agua. `niveles` van de lleno a vacío; el aspirador va encima. Es opcional. */
  | { tipo: "vaciar"; niveles: CapaEscena[]; aspirador: CapaEscena; etiqueta: string }
  /** Señal de pausa: «Levanto mi mano» muestra la capa `arriba` (fundido) y «Estoy preparado para continuar» vuelve a `abajo`. Es opcional. */
  | { tipo: "pausa"; abajo: CapaEscena; arriba: CapaEscena; etiquetaLevantar: string; etiquetaContinuar: string; avisoLevantar: string; avisoContinuar: string }
  /** Respiración opcional sin tiempos ni retenciones: cada toque alterna «oler la flor» (la flor crece suave) y «soplar la pluma» (la pluma se mece). */
  | { tipo: "respirar"; flor: CapaEscena; pluma: CapaEscena; etiquetaOler: string; etiquetaSoplar: string; avisoOler: string; avisoSoplar: string }
  /** Última pantalla del capítulo: recoger la muelita (se entrega por completar, no por acertar). */
  | { tipo: "recompensa"; sprite: ImagenRef; pos: CapaPos; etiqueta: string };

export interface Pantalla {
  id: string; // "01.01"
  titulo: string;
  bloques: Bloque[];
  imagen: ImagenRef;
  interaccion: Interaccion;
  /** "estrecha": la tarjeta de texto deja libre el lado derecho (p. ej. para que asome un personaje). */
  tarjeta?: "estrecha";
  /** "claro": halo blanco más intenso detrás del texto; "oscuro": texto claro con halo oscuro para fondos de cielo nocturno. «claro» antes: (escenas con fondo oscuro o recargado, como la casita). */
  halo?: "claro" | "oscuro";
  /** Personajes decorativos sobre la imagen. */
  capas?: CapaEscena[];
  /** Audio opcional (narración), nunca se reproduce solo. */
  audio?: string;
}

/** Personaje que se coloca como capa independiente sobre el mapa (si el archivo no existe, la zona se ve provisional). */
export interface CapaMapa {
  archivo: string;
  pos: CapaPos;
  alt: string;
}

export interface CapituloMeta {
  id: number; // 1..12
  slug: string;
  titulo: string;
  /** Objeto del consultorio que da acceso desde el mapa. */
  acceso: string;
  /** Aprendizaje que representa la muelita. */
  recompensa: string;
  /** Secreto escondido de Pérez (texto del guion, sección 03). */
  secreto: string;
  /** Zona del mapa. null mientras no exista consultorio_mapa.webp definitivo. */
  zona: Zona | null;
  capa?: CapaMapa;
  /** El capítulo 12 se habilita con 11 muelitas y abre el cofre. */
  especial?: "cofre-final";
}

export interface Capitulo extends CapituloMeta {
  pantallas: Pantalla[];
}

export interface Aventura {
  id: string;
  titulo: string;
  subtitulo: string;
  lema: string;
  capitulos: CapituloMeta[];
}
