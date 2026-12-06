import Link from "next/link";
import { aventuraPrincipal } from "@/lib/lana/contenido";

/** Landing provisional (etapa 7 la sustituye). No contiene precios ni enlaces de compra. */
export default function Inicio() {
  return (
    <main className="pagina pila centrado">
      <h1>{aventuraPrincipal.titulo}</h1>
      <h2>{aventuraPrincipal.subtitulo}</h2>
      <p className="lema">{aventuraPrincipal.lema}</p>
      <div className="tarjeta">
        <p>Página en construcción.</p>
      </div>
      <Link className="boton" href="/entrar">Ya tengo la palabra mágica</Link>
      <Link className="boton boton-secundario" href="/muestra">Probar una muestra</Link>
    </main>
  );
}
