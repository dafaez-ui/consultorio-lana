import type { Aventura, Pantalla } from "../tipos";
import { cap01 } from "./cap01";
import { cap02 } from "./cap02";
import { cap03 } from "./cap03";
import { cap04 } from "./cap04";
import { cap05 } from "./cap05";
import { cap06 } from "./cap06";
import { cap07 } from "./cap07";
import { cap08 } from "./cap08";
import { cap09 } from "./cap09";
import { cap10 } from "./cap10";
import { cap11 } from "./cap11";
import { doceMuelitas } from "./doce-muelitas";

/** Registro de aventuras. Futuras aventuras independientes se añaden aquí. */
export const aventuras: Record<string, Aventura> = {
  [doceMuelitas.id]: doceMuelitas,
};

export const aventuraPrincipal = doceMuelitas;

export function capituloPorId(id: number) {
  return aventuraPrincipal.capitulos.find((c) => c.id === id) ?? null;
}

/** Pantallas de cada capítulo ya escrito. Se añaden de uno en uno (etapa 5). */
const pantallas: Record<number, Pantalla[]> = {
  1: cap01,
  2: cap02,
  3: cap03,
  4: cap04,
  5: cap05,
  6: cap06,
  7: cap07,
  8: cap08,
  9: cap09,
  10: cap10,
  11: cap11,
};

export function pantallasDe(id: number): Pantalla[] | null {
  return pantallas[id] ?? null;
}

/** Todas las rutas de imagen que usa una lista de pantallas (para comprobar cuáles existen). */
export function rutasDe(lista: Pantalla[]): string[] {
  const rutas = new Set<string>();
  for (const p of lista) {
    rutas.add(p.imagen.archivo);
    for (const c of p.capas ?? []) rutas.add(c.archivo);
    const i = p.interaccion;
    if (i.tipo === "revelar") {
      if (i.imagenDespues) rutas.add(i.imagenDespues.archivo);
      if (i.asoma) rutas.add(i.asoma.sprite.archivo);
    }
    if (i.tipo === "interruptor") for (const c of [i.apagada, i.encendida, i.luz]) rutas.add(c.archivo);
    if (i.tipo === "efectos") for (const o of i.opciones) rutas.add(o.efecto.archivo);
    if (i.tipo === "pausa") for (const c of [i.abajo, i.arriba]) rutas.add(c.archivo);
    if (i.tipo === "respirar") for (const c of [i.flor, i.pluma]) rutas.add(c.archivo);
    if (i.tipo === "vaciar") for (const c of [...i.niveles, i.aspirador]) rutas.add(c.archivo);
    if (i.tipo === "recompensa") rutas.add(i.sprite.archivo);
    if (i.tipo === "sillon") for (const c of Object.values(i.capas)) rutas.add(c.archivo);
    if (i.tipo === "buscar") {
      for (const o of i.objetos) if (o.sprite) rutas.add(o.sprite.archivo);
      if (i.cepillo) rutas.add(i.cepillo.sprite.archivo);
    }
    if (i.tipo === "eleccion") for (const o of i.opciones) if (o.icono) rutas.add(o.icono);
  }
  return [...rutas];
}
