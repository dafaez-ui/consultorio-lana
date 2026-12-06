"use client";

import { useEffect } from "react";
import { useProgreso } from "./almacen-progreso";

/** Aplica la preferencia de movimiento reducido al documento (null = seguir al sistema). */
export function AplicadorAjustes() {
  const { prefs } = useProgreso();
  useEffect(() => {
    const el = document.documentElement;
    if (prefs.reducirMovimiento === true) el.dataset.motion = "reducir";
    else if (prefs.reducirMovimiento === false) el.dataset.motion = "normal";
    else delete el.dataset.motion;
  }, [prefs.reducirMovimiento]);
  return null;
}
