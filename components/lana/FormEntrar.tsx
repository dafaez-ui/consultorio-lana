"use client";

import { useActionState } from "react";
import { entrar, type EstadoEntrar } from "@/app/entrar/actions";

export function FormEntrar({ siguiente, configurado }: { siguiente: string; configurado: boolean }) {
  const [estado, accion, pendiente] = useActionState<EstadoEntrar, FormData>(entrar, { error: null });
  return (
    <form action={accion} className="tarjeta form-entrar">
      <input type="hidden" name="siguiente" value={siguiente} />
      <label htmlFor="palabra">Escribe la palabra mágica</label>
      <input id="palabra" name="palabra" type="password" autoComplete="off" autoCapitalize="none" required disabled={!configurado} aria-describedby="ayuda-palabra" />
      <p id="ayuda-palabra" className="ayuda">
        La recibiste con tu compra. No importan las mayúsculas ni las tildes.
      </p>
      {!configurado ? <p role="alert" className="error">El acceso todavía no está configurado.</p> : null}
      {estado.error ? <p role="alert" className="error">{estado.error}</p> : null}
      <button className="boton" type="submit" disabled={pendiente || !configurado}>
        {pendiente ? "Abriendo…" : "Entrar"}
      </button>
    </form>
  );
}
