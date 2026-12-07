/**
 * Lógica pura del progreso (sin React ni localStorage) para poder probarla con node --test.
 * Reglas del guion/guía técnica:
 * - Capítulo 1 siempre disponible; el n se desbloquea al completar el n-1.
 * - El capítulo 12 se habilita con las 11 primeras muelitas y registra la 12.ª dentro de la escena.
 * - Nunca se duplican premios. Sin fechas.
 */

export const VERSION_PROGRESO = 1;
export const CLAVE_ALMACEN = "lana:doce-muelitas:v1";
export const TOTAL_CAPITULOS = 12;

export interface Preferencias {
  sonido: boolean; // apagado al inicio
  volumen: number; // 0..1
  narracion: boolean;
  /** null = seguir la preferencia del sistema */
  reducirMovimiento: boolean | null;
}

export interface Progreso {
  version: number;
  introVista: boolean;
  /** La guía de bienvenida del mapa ya se mostró (solo la primera vez). */
  guiaMapaVista: boolean;
  nombre: string; // opcional, solo local
  capituloActual: number | null;
  pantallaActual: number;
  completados: number[];
  muelitas: number[]; // ids de capítulo cuya muelita ya se obtuvo
  secretos: number[]; // secretos de Pérez encontrados (opcional)
  prefs: Preferencias;
}

export function progresoInicial(): Progreso {
  return {
    version: VERSION_PROGRESO,
    introVista: false,
    guiaMapaVista: false,
    nombre: "",
    capituloActual: null,
    pantallaActual: 0,
    completados: [],
    muelitas: [],
    secretos: [],
    prefs: { sonido: false, volumen: 0.6, narracion: false, reducirMovimiento: null },
  };
}

const esIdValido = (n: unknown): n is number =>
  typeof n === "number" && Number.isInteger(n) && n >= 1 && n <= TOTAL_CAPITULOS;

function listaIds(v: unknown): number[] {
  if (!Array.isArray(v)) return [];
  return [...new Set(v.filter(esIdValido))].sort((a, b) => a - b);
}

/** Valida datos leídos del almacenamiento; cualquier campo inválido vuelve a su valor inicial. */
export function validarProgreso(raw: unknown): Progreso {
  const base = progresoInicial();
  if (typeof raw !== "object" || raw === null) return base;
  const r = raw as Record<string, unknown>;
  if (r.version !== VERSION_PROGRESO) return base;
  const prefs = (typeof r.prefs === "object" && r.prefs !== null ? r.prefs : {}) as Record<string, unknown>;
  const volumen = typeof prefs.volumen === "number" && prefs.volumen >= 0 && prefs.volumen <= 1 ? prefs.volumen : base.prefs.volumen;
  return {
    version: VERSION_PROGRESO,
    introVista: r.introVista === true,
    guiaMapaVista: r.guiaMapaVista === true,
    nombre: typeof r.nombre === "string" ? r.nombre.trim().slice(0, 30) : "",
    capituloActual: esIdValido(r.capituloActual) ? r.capituloActual : null,
    pantallaActual: typeof r.pantallaActual === "number" && Number.isInteger(r.pantallaActual) && r.pantallaActual >= 0 && r.pantallaActual < 20 ? r.pantallaActual : 0,
    completados: listaIds(r.completados),
    muelitas: listaIds(r.muelitas),
    secretos: listaIds(r.secretos),
    prefs: {
      sonido: prefs.sonido === true,
      volumen,
      narracion: prefs.narracion === true,
      reducirMovimiento: typeof prefs.reducirMovimiento === "boolean" ? prefs.reducirMovimiento : null,
    },
  };
}

/** Muelitas obtenidas en los capítulos 1–11 (las que habilitan el capítulo 12). */
export function muelitasPrevias(p: Progreso): number {
  return p.muelitas.filter((id) => id <= 11).length;
}

export function capituloDesbloqueado(p: Progreso, id: number): boolean {
  if (!esIdValido(id)) return false;
  if (id === 1) return true;
  if (id === 12) return muelitasPrevias(p) >= 11;
  return p.completados.includes(id - 1);
}

export function capituloCompletado(p: Progreso, id: number): boolean {
  return p.completados.includes(id);
}

export function otorgarMuelita(p: Progreso, id: number): Progreso {
  if (!esIdValido(id) || p.muelitas.includes(id)) return p;
  return { ...p, muelitas: [...p.muelitas, id].sort((a, b) => a - b) };
}

/**
 * Completa un capítulo y entrega su muelita una sola vez.
 * Para el 12 exige haber registrado ya la muelita 12 (se registra en 12.04).
 */
export function completarCapitulo(p: Progreso, id: number): Progreso {
  if (!capituloDesbloqueado(p, id)) return p;
  if (id === 12 && !p.muelitas.includes(12)) return p;
  const conMuelita = otorgarMuelita(p, id);
  if (conMuelita.completados.includes(id)) return conMuelita;
  return { ...conMuelita, completados: [...conMuelita.completados, id].sort((a, b) => a - b) };
}

export function puedeAbrirCofre(p: Progreso): boolean {
  return p.muelitas.length === TOTAL_CAPITULOS;
}

export function siguienteCapitulo(p: Progreso): number | null {
  for (let id = 1; id <= TOTAL_CAPITULOS; id++) {
    if (!p.completados.includes(id) && capituloDesbloqueado(p, id)) return id;
  }
  return null;
}

export function marcarSecreto(p: Progreso, id: number): Progreso {
  if (!esIdValido(id) || p.secretos.includes(id)) return p;
  return { ...p, secretos: [...p.secretos, id].sort((a, b) => a - b) };
}
