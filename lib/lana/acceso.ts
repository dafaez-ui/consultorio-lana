/**
 * Acceso por palabra mágica compartida (sin cuentas).
 * - LANA_CLAVE y LANA_COOKIE_SECRET solo existen en el servidor.
 * - La cookie guarda un token firmado (HMAC) derivado de la huella de la clave:
 *   cambiar la clave invalida todas las cookies anteriores.
 * - Falla cerrado: si falta configuración, nadie entra.
 * Usa Web Crypto para funcionar en el proxy y en acciones de servidor.
 * La palabra compartida no equivale a DRM ni a acceso individual.
 */

export const COOKIE_ACCESO = "lana_acceso";
export const DURACION_COOKIE_S = 60 * 60 * 24 * 180;

const enc = new TextEncoder();

const aHex = (buf: ArrayBuffer) =>
  [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join("");

async function sha256(texto: string) {
  return aHex(await crypto.subtle.digest("SHA-256", enc.encode(texto)));
}

async function hmac(secreto: string, mensaje: string) {
  const llave = await crypto.subtle.importKey("raw", enc.encode(secreto), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  return aHex(await crypto.subtle.sign("HMAC", llave, enc.encode(mensaje)));
}

/** Ignora mayúsculas, tildes y espacios sobrantes al comparar la palabra. */
export function normalizarClave(s: string) {
  return s.normalize("NFD").replace(/[̀-ͯ]/g, "").trim().toLowerCase().replace(/\s+/g, " ");
}

function igualConstante(a: string, b: string) {
  if (a.length !== b.length) return false;
  let r = 0;
  for (let i = 0; i < a.length; i++) r |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return r === 0;
}

function configuracion() {
  const clave = process.env.LANA_CLAVE;
  const secreto = process.env.LANA_COOKIE_SECRET;
  if (!clave || !secreto || secreto.length < 32) return null;
  return { clave, secreto };
}

export function accesoConfigurado() {
  return configuracion() !== null;
}

export async function claveCorrecta(intento: string): Promise<boolean> {
  const cfg = configuracion();
  if (!cfg) return false;
  const [a, b] = await Promise.all([sha256(normalizarClave(intento)), sha256(normalizarClave(cfg.clave))]);
  return igualConstante(a, b);
}

export async function emitirToken(): Promise<string | null> {
  const cfg = configuracion();
  if (!cfg) return null;
  const huella = await sha256(normalizarClave(cfg.clave));
  return hmac(cfg.secreto, `lana:v1:${huella}`);
}

export async function tokenValido(token: string | undefined): Promise<boolean> {
  if (!token) return false;
  const esperado = await emitirToken();
  return esperado !== null && igualConstante(token, esperado);
}

/** Solo rutas internas para evitar redirecciones abiertas. */
export function destinoSeguro(destino: unknown, porDefecto = "/aventura") {
  if (typeof destino !== "string") return porDefecto;
  return destino.startsWith("/") && !destino.startsWith("//") && !destino.startsWith("/\\") ? destino : porDefecto;
}
