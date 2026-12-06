"use client";

import { aventuraPrincipal } from "@/lib/lana/contenido";
import { puedeAbrirCofre, TOTAL_CAPITULOS } from "@/lib/lana/progreso-logica";
import { useProgreso } from "./almacen-progreso";
import { Dialogo } from "./Dialogo";
import { IconoMuelita } from "./iconos";

export const rutaMuelita = (id: number) => `objetos/muelita_${String(id).padStart(2, "0")}.webp`;

/** Colección de muelitas (el cofre del mapa). Usa las ilustraciones si existen y el icono provisional si no. */
export function Coleccion({ abierto, onCerrar, existe }: { abierto: boolean; onCerrar: () => void; existe: Record<string, boolean> }) {
  const p = useProgreso();
  return (
    <Dialogo abierto={abierto} titulo="Mi colección" onCerrar={onCerrar}>
      <p className="contador">{p.muelitas.length} de {TOTAL_CAPITULOS} muelitas</p>
      <ul className="rejilla-muelitas">
        {aventuraPrincipal.capitulos.map((c) => {
          const tiene = p.muelitas.includes(c.id);
          const ruta = rutaMuelita(c.id);
          return (
            <li key={c.id} data-tiene={tiene || undefined}>
              {existe[ruta] ? (
                // eslint-disable-next-line @next/next/no-img-element -- WebP con alfa
                <img className={tiene ? "muelita-img" : "muelita-img muelita-apagada"} src={`/lana/${ruta}`} alt="" draggable={false} />
              ) : (
                <IconoMuelita lleno={tiene} tam={40} />
              )}
              <span>{tiene ? c.recompensa : "Por descubrir"}</span>
              <span className="solo-lectores">{tiene ? "Conseguida" : "Todavía no"}</span>
            </li>
          );
        })}
      </ul>
      {puedeAbrirCofre(p) ? <p>¡Tienes las doce! El cofre está listo.</p> : null}
    </Dialogo>
  );
}
