import { FormEntrar } from "@/components/lana/FormEntrar";
import { accesoConfigurado, destinoSeguro } from "@/lib/lana/acceso";

export const metadata = { title: "Entrar · El Consultorio de Lana" };

export default async function Entrar({ searchParams }: { searchParams: Promise<{ siguiente?: string }> }) {
  const { siguiente } = await searchParams;
  return (
    <FormEntrar siguiente={destinoSeguro(siguiente)} configurado={accesoConfigurado()} />
  );
}
