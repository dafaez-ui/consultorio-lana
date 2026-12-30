/** Cartel tejido colgado sobre la pared del mapa. SVG propio: texto nítido a cualquier tamaño. */
export function CartelConsultorio() {
  return (
    <h1 className="cartel-consultorio">
      <svg viewBox="0 0 780 390" role="img" aria-label="El Consultorio de Lana">
        <defs>
          <pattern id="tejido" width="14" height="12" patternUnits="userSpaceOnUse">
            <path d="M0 2 L7 10 L14 2" fill="none" stroke="#fff" strokeOpacity=".22" strokeWidth="3.5" strokeLinecap="round" />
          </pattern>
        </defs>
        {/* cordón y botón del que cuelga */}
        <path d="M200 96 L390 24 L580 96" fill="none" stroke="#c98a2e" strokeWidth="9" strokeLinecap="round" strokeDasharray="14 5" />
        <circle cx="390" cy="24" r="17" fill="#e3a93c" stroke="#b9791f" strokeWidth="5" />
        {/* tablero */}
        <rect x="24" y="86" width="732" height="292" rx="62" fill="#000" opacity=".12" />
        <rect x="24" y="76" width="732" height="292" rx="62" fill="#8d63b0" />
        <rect x="24" y="76" width="732" height="292" rx="62" fill="url(#tejido)" />
        <rect x="24" y="76" width="732" height="292" rx="62" fill="none" stroke="#e3a93c" strokeWidth="18" />
        <rect x="24" y="76" width="732" height="292" rx="62" fill="none" stroke="#f6cf74" strokeWidth="10" strokeDasharray="6 14" strokeLinecap="round" />
        <rect x="54" y="106" width="672" height="232" rx="40" fill="#fdf3e1" />
        <rect x="54" y="106" width="672" height="232" rx="40" fill="url(#tejido)" />
        <rect x="68" y="120" width="644" height="204" rx="30" fill="none" stroke="#3fa9a5" strokeWidth="5" strokeDasharray="16 11" strokeLinecap="round" />
        {/* dientito */}
        <g transform="translate(92 158)">
          <path
            d="M62 10 C40 -6 0 2 2 44 C3 70 16 80 20 100 C24 122 30 134 40 132 C52 130 48 96 62 96 C76 96 72 130 84 132 C94 134 100 122 104 100 C108 80 121 70 122 44 C124 2 84 -6 62 10 Z"
            fill="#fff" stroke="#c9a56a" strokeWidth="6" strokeLinejoin="round"
          />
          <circle cx="42" cy="48" r="7" fill="#173b65" />
          <circle cx="82" cy="48" r="7" fill="#173b65" />
          <circle cx="28" cy="64" r="9" fill="#f4a3b4" />
          <circle cx="96" cy="64" r="9" fill="#f4a3b4" />
          <path d="M46 62 Q62 80 78 62" fill="none" stroke="#173b65" strokeWidth="6" strokeLinecap="round" />
        </g>
        <g textAnchor="middle" fill="#173b65" style={{ fontFamily: "var(--fuente-titulo)", fontWeight: 700 }}>
          <text x="458" y="186" fontSize="54" textLength="420" lengthAdjust="spacingAndGlyphs">EL CONSULTORIO</text>
          <text x="458" y="282" fontSize="90" fill="#6d3f94" textLength="360" lengthAdjust="spacingAndGlyphs">DE LANA</text>
        </g>
      </svg>
    </h1>
  );
}
