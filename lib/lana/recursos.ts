import fs from "node:fs";
import path from "node:path";

/**
 * Comprueba en el servidor qué imágenes existen realmente en public/lana.
 * Nunca se asume que un archivo del inventario existe: si falta, la interfaz muestra un marcador identificado.
 */
export function disponibles(rutas: string[]): Record<string, boolean> {
  const base = path.join(process.cwd(), "public", "lana");
  return Object.fromEntries(rutas.map((r) => [r, fs.existsSync(path.join(base, r))]));
}
