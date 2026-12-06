import Link from "next/link";
import { notFound } from "next/navigation";
import { Lector } from "@/components/lana/Lector";
import { capituloPorId, pantallasDe, rutasDe } from "@/lib/lana/contenido";
import { disponibles } from "@/lib/lana/recursos";

export const dynamic = "force-dynamic"; // detecta imágenes nuevas sin recompilar

export default async function Capitulo({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const cap = /^\d{1,2}$/.test(id) ? capituloPorId(Number(id)) : null;
  if (!cap) notFound();

  const pantallas = pantallasDe(cap.id);
  if (!pantallas) {
    return (
      <main className="pagina pila centrado">
        <h1>Capítulo {cap.id}: {cap.titulo}</h1>
        <p>Este capítulo llegará pronto.</p>
        <Link className="boton boton-secundario" href="/consultorio">Volver al consultorio</Link>
      </main>
    );
  }

  return (
    <main>
      <Lector capitulo={cap} pantallas={pantallas} existe={disponibles(rutasDe(pantallas))} />
    </main>
  );
}
