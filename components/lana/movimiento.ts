"use client";

import { useSyncExternalStore } from "react";
import { useProgreso } from "./almacen-progreso";

const CONSULTA = "(prefers-reduced-motion: reduce)";

function suscribir(cb: () => void) {
  const mq = window.matchMedia(CONSULTA);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
}

/** true si hay que reducir el movimiento: ajuste propio, o el del sistema cuando no se ha elegido. */
export function useReducirMovimiento(): boolean {
  const { prefs } = useProgreso();
  const sistema = useSyncExternalStore(suscribir, () => window.matchMedia(CONSULTA).matches, () => false);
  return prefs.reducirMovimiento ?? sistema;
}
