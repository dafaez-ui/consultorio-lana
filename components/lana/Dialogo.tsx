"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { X } from "lucide-react";

/** Ventana modal accesible basada en <dialog> (foco atrapado y cierre con Esc). */
export function Dialogo({
  abierto,
  titulo,
  onCerrar,
  children,
}: {
  abierto: boolean;
  titulo: string;
  onCerrar: () => void;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (abierto && !d.open) d.showModal();
    if (!abierto && d.open) d.close();
  }, [abierto]);

  return (
    <dialog ref={ref} className="dialogo" aria-labelledby="dialogo-titulo" onClose={onCerrar} onClick={(e) => e.target === ref.current && onCerrar()}>
      <div className="dialogo-cuerpo">
        <div className="dialogo-cabecera">
          <h2 id="dialogo-titulo">{titulo}</h2>
          <button type="button" className="boton-flotante boton-cerrar" aria-label="Cerrar" onClick={onCerrar}>
            <X aria-hidden="true" />
          </button>
        </div>
        {children}
      </div>
    </dialog>
  );
}
