"use client";

import { useSyncExternalStore } from "react";
import { CLAVE_ALMACEN, progresoInicial, validarProgreso, type Progreso } from "@/lib/lana/progreso-logica";

/**
 * Almacén de progreso en localStorage (versionado, validado y tolerante a bloqueo).
 * No se sincroniza entre dispositivos y nunca sale del navegador.
 */

const SERVIDOR = progresoInicial();
const oyentes = new Set<() => void>();
let actual: Progreso | null = null;
let disponible = true;

function cargar(): Progreso {
  if (actual) return actual;
  try {
    const raw = window.localStorage.getItem(CLAVE_ALMACEN);
    actual = raw ? validarProgreso(JSON.parse(raw)) : progresoInicial();
  } catch {
    disponible = false; // almacenamiento bloqueado o JSON dañado
    actual = progresoInicial();
  }
  return actual;
}

function suscribir(cb: () => void) {
  oyentes.add(cb);
  const alCambiar = (e: StorageEvent) => {
    if (e.key === CLAVE_ALMACEN) {
      actual = null; // otra pestaña escribió: volver a leer
      cb();
    }
  };
  window.addEventListener("storage", alCambiar);
  return () => {
    oyentes.delete(cb);
    window.removeEventListener("storage", alCambiar);
  };
}

export function actualizarProgreso(fn: (p: Progreso) => Progreso) {
  const nuevo = fn(cargar());
  actual = nuevo;
  try {
    window.localStorage.setItem(CLAVE_ALMACEN, JSON.stringify(nuevo));
  } catch {
    disponible = false;
  }
  oyentes.forEach((o) => o());
}

export function reiniciarProgreso() {
  actualizarProgreso(() => progresoInicial());
}

export function almacenamientoDisponible() {
  return disponible;
}

export function useProgreso(): Progreso {
  return useSyncExternalStore(suscribir, cargar, () => SERVIDOR);
}
