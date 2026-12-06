import { Intro } from "@/components/lana/Intro";
import { RUTAS_INTRO } from "@/lib/lana/contenido/intro";
import { disponibles } from "@/lib/lana/recursos";

export const metadata = { title: "La aventura · El Consultorio de Lana" };
export const dynamic = "force-dynamic"; // detecta imágenes nuevas sin recompilar

export default function Aventura() {
  return (
    <main>
      <Intro existe={disponibles(Object.values(RUTAS_INTRO))} />
    </main>
  );
}
