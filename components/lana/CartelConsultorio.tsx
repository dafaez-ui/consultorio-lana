/** Cartel tejido colgado sobre la pared del mapa. */
export function CartelConsultorio() {
  return (
    <h1 className="cartel-consultorio">
      {/* eslint-disable-next-line @next/next/no-img-element -- WebP estático con alfa; el marco controla el tamaño */}
      <img src="/lana/objetos/cartel.webp" alt="El Consultorio de Lana" width={900} height={534} draggable={false} />
    </h1>
  );
}
