import { FormEntrar } from "@/components/lana/FormEntrar";
import { accesoConfigurado, destinoSeguro } from "@/lib/lana/acceso";

export const metadata = { title: "Entrar · El Consultorio de Lana" };

export default async function Entrar({ searchParams }: { searchParams: Promise<{ siguiente?: string }> }) {
  const { siguiente } = await searchParams;
  return (
    <main className="pagina pila centrado">
      <h1>La puerta turquesa</h1>
      <p>Di la palabra mágica para abrirla.</p>
      <FormEntrar siguiente={destinoSeguro(siguiente)} configurado={accesoConfigurado()} />
    </main>
  );
}
