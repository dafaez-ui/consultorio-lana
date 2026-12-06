import Link from "next/link";

export const metadata = { title: "Muestra · El Consultorio de Lana" };

/** Pública. La muestra (capítulo demostrativo) se decide en la etapa 7. */
export default function Muestra() {
  return (
    <main className="pagina pila centrado">
      <h1>Muestra gratuita</h1>
      <p>Pendiente: la autora definirá qué capítulo se ofrece como muestra.</p>
      <Link className="boton boton-secundario" href="/">Volver al inicio</Link>
    </main>
  );
}
