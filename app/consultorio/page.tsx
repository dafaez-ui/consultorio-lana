import { Mapa } from "@/components/lana/Mapa";
import { aventuraPrincipal } from "@/lib/lana/contenido";
import { RUTA_MAPA } from "@/lib/lana/contenido/mapa";
import { disponibles } from "@/lib/lana/recursos";

export const metadata = { title: "El consultorio · El Consultorio de Lana" };
export const dynamic = "force-dynamic";

const RUTAS_RECURSOS = [
  ...Array.from({ length: 12 }, (_, i) => `objetos/muelita_${String(i + 1).padStart(2, "0")}.webp`),
  ...aventuraPrincipal.capitulos.flatMap((c) => (c.capa ? [c.capa.archivo] : [])),
];

export default function Consultorio() {
  return (
    <main>
      <Mapa
        existeMapa={disponibles([RUTA_MAPA])[RUTA_MAPA]}
        existeMuelitas={disponibles(RUTAS_RECURSOS)}
        modoDesarrollo={process.env.NODE_ENV !== "production"}
      />
    </main>
  );
}
