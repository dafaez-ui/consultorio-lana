"use client";

import { useState } from "react";
import { actualizarProgreso, almacenamientoDisponible, reiniciarProgreso, useProgreso } from "./almacen-progreso";
import { Dialogo } from "./Dialogo";
import { useReducirMovimiento } from "./movimiento";

export function Ajustes({ abierto, onCerrar }: { abierto: boolean; onCerrar: () => void }) {
  const { prefs, nombre } = useProgreso();
  const reducir = useReducirMovimiento();
  const [confirmando, setConfirmando] = useState(false);

  const cambiar = (parcial: Partial<typeof prefs>) => actualizarProgreso((p) => ({ ...p, prefs: { ...p.prefs, ...parcial } }));

  return (
    <Dialogo
      abierto={abierto}
      titulo="Ajustes"
      onCerrar={() => {
        setConfirmando(false);
        onCerrar();
      }}
    >
      <div className="pila">
        <label className="ajuste">
          <input type="checkbox" checked={prefs.sonido} onChange={(e) => cambiar({ sonido: e.target.checked })} />
          <span>Sonidos</span>
        </label>
        <label className="ajuste ajuste-rango">
          <span>Volumen</span>
          <input
            type="range"
            min={0}
            max={1}
            step={0.1}
            value={prefs.volumen}
            onChange={(e) => cambiar({ volumen: Number(e.target.value) })}
            disabled={!prefs.sonido}
          />
        </label>
        <label className="ajuste">
          <input type="checkbox" checked={prefs.narracion} onChange={(e) => cambiar({ narracion: e.target.checked })} />
          <span>Narración en voz</span>
        </label>
        <label className="ajuste">
          <input type="checkbox" checked={reducir} onChange={(e) => cambiar({ reducirMovimiento: e.target.checked })} />
          <span>Reducir movimiento</span>
        </label>
        <label className="ajuste ajuste-rango">
          <span>Tu nombre</span>
          <input
            type="text"
            className="campo"
            value={nombre}
            maxLength={30}
            placeholder="(opcional)"
            autoComplete="off"
            onChange={(e) => actualizarProgreso((p) => ({ ...p, nombre: e.target.value.slice(0, 30) }))}
          />
        </label>
        <p className="ayuda">
          Tu progreso y tu nombre se guardan solo en este dispositivo y no se comparten con otros aparatos.
          {almacenamientoDisponible() ? "" : " Ahora mismo tu navegador no permite guardar: el progreso se perderá al cerrar."}
        </p>
        {confirmando ? (
          <div className="tarjeta pila" role="alertdialog" aria-label="Confirmar reinicio">
            <p>¿Seguro? Se borrarán las muelitas y el progreso de este dispositivo.</p>
            <div className="fila-botones">
              <button
                className="boton"
                type="button"
                onClick={() => {
                  reiniciarProgreso();
                  setConfirmando(false);
                  onCerrar();
                }}
              >
                Sí, empezar de nuevo
              </button>
              <button className="boton boton-secundario" type="button" onClick={() => setConfirmando(false)}>
                No, volver
              </button>
            </div>
          </div>
        ) : (
          <button className="boton boton-secundario" type="button" onClick={() => setConfirmando(true)}>
            Empezar de nuevo
          </button>
        )}
      </div>
    </Dialogo>
  );
}
