/** Marcador temporal, claramente identificado, para imágenes que aún no existen. */
export function Marcador({ archivo, relacion = "9 / 16", nota }: { archivo: string; relacion?: string; nota?: string }) {
  return (
    <div className="marcador" style={{ aspectRatio: relacion }} role="img" aria-label={`Imagen pendiente: ${archivo}`}>
      <strong>IMAGEN PENDIENTE</strong>
      <code>{archivo}</code>
      {nota ? <span>{nota}</span> : null}
    </div>
  );
}
