import type { CSSProperties, ReactNode } from "react";
import { Lock, Star } from "lucide-react";
import type { Zona } from "@/lib/lana/tipos";
import type { CapaPos } from "@/lib/lana/contenido/intro";

/** Marco 9:16 sin recortes: las zonas táctiles se miden respecto de la imagen renderizada completa. */
export function Escena({ children, etiqueta }: { children: ReactNode; etiqueta?: string }) {
  return (
    <div className="escena" role="group" aria-label={etiqueta}>
      <div className="escena-marco">{children}</div>
    </div>
  );
}

const url = (archivo: string) => `/lana/${archivo}`;

function MarcadorLleno({ archivo }: { archivo: string }) {
  return (
    <div className="marcador marcador-lleno" role="img" aria-label={`Imagen pendiente: ${archivo}`}>
      <strong>IMAGEN PENDIENTE</strong>
      <code>{archivo}</code>
    </div>
  );
}

export function ImagenEscena({
  archivo,
  alt,
  existe,
  className = "",
  decorativa = false,
}: {
  archivo: string;
  alt: string;
  existe: boolean;
  className?: string;
  decorativa?: boolean;
}) {
  return (
    <div className={`imagen-escena ${className}`}>
      {existe ? (
        // eslint-disable-next-line @next/next/no-img-element -- WebP estático ya optimizado; el marco controla el tamaño
        <img src={url(archivo)} alt={decorativa ? "" : alt} draggable={false} />
      ) : (
        <MarcadorLleno archivo={archivo} />
      )}
    </div>
  );
}

/** Personaje o capa independiente (PNG transparente) colocada por proporciones del marco. */
export function CapaPersonaje({
  archivo,
  alt,
  existe,
  pos,
  relacion = "4 / 5",
  className = "",
  giro,
  origen,
}: {
  archivo: string;
  alt: string;
  existe: boolean;
  pos: CapaPos;
  relacion?: string;
  className?: string;
  giro?: number;
  origen?: string;
}) {
  const estilo: CSSProperties = {
    ...(giro ? { transform: `rotate(${giro}deg)`, transformOrigin: origen ?? "50% 100%" } : {}),
    left: `${pos.x * 100}%`,
    bottom: `${pos.y * 100}%`,
    width: `${pos.w * 100}%`,
    aspectRatio: relacion,
  };
  return (
    <div className={`capa-personaje ${className}`} style={estilo}>
      {existe ? (
        // eslint-disable-next-line @next/next/no-img-element -- PNG con alfa colocado por capas
        <img src={url(archivo)} alt={alt} draggable={false} />
      ) : (
        <MarcadorLleno archivo={archivo} />
      )}
    </div>
  );
}

export type EstadoHotspot = "disponible" | "siguiente" | "completo" | "bloqueado";

export function Hotspot({
  zona,
  etiqueta,
  numero,
  estado = "disponible",
  provisional = false,
  onActivar,
}: {
  zona: Zona;
  etiqueta: string;
  numero?: number;
  estado?: EstadoHotspot;
  provisional?: boolean;
  onActivar: () => void;
}) {
  const estilo: CSSProperties = {
    left: `${zona.x * 100}%`,
    top: `${zona.y * 100}%`,
    width: `${zona.w * 100}%`,
    height: `${zona.h * 100}%`,
  };
  return (
    <button
      type="button"
      className="hotspot"
      data-estado={estado}
      data-provisional={provisional || undefined}
      style={estilo}
      aria-label={etiqueta}
      aria-disabled={estado === "bloqueado" || undefined}
      onClick={onActivar}
    >
      {numero !== undefined ? (
        <span className="hotspot-insignia" aria-hidden="true">
          {estado === "bloqueado" ? <Lock size={16} /> : estado === "completo" ? <Star size={16} fill="currentColor" /> : numero}
        </span>
      ) : null}
    </button>
  );
}

/** Tarjeta de texto del cuento (HTML real, nunca incrustado en la imagen). */
export function TarjetaTexto({ quien, children, className = "" }: { quien?: string; children: ReactNode; className?: string }) {
  return (
    <div className={`tarjeta-texto ${className}`}>
      {quien ? <span className="hablante">{quien}</span> : null}
      {children}
    </div>
  );
}

/** Destellos suaves (solo CSS). Se apagan solos con «reducir movimiento». */
export function Destellos({ cantidad = 7 }: { cantidad?: number }) {
  return (
    <div className="destellos" aria-hidden="true">
      {Array.from({ length: cantidad }, (_, i) => (
        <i key={i} style={{ "--i": i } as CSSProperties} />
      ))}
    </div>
  );
}
