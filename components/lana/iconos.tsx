/** Muelita dorada provisional (SVG). Se sustituirá por muelita_XX.png cuando existan las ilustraciones. */
export function IconoMuelita({ lleno = true, tam = 28 }: { lleno?: boolean; tam?: number }) {
  return (
    <svg width={tam} height={tam} viewBox="0 0 32 32" aria-hidden="true" focusable="false">
      <path
        d="M16 5C13 3 6 3 6 10c0 4 3 6 3.500 12 .5 5 2 6 3 5 1.500-1 1.500-6 3.500-6s2 5 3.500 6c1 1 2.500 0 3-5C23 16 26 14 26 10c0-7-7-7-10-5z"
        fill={lleno ? "#e7c37c" : "none"}
        stroke={lleno ? "#b88a2e" : "#173b65"}
        strokeOpacity={lleno ? 1 : 0.45}
        strokeWidth="1.6"
        strokeDasharray={lleno ? undefined : "3 2.5"}
        strokeLinejoin="round"
      />
      {lleno ? <path d="M9.500 9c.5-1.500 1.500-2.300 2.700-2.500" stroke="#fff8e0" strokeWidth="1.600" strokeLinecap="round" fill="none" /> : null}
    </svg>
  );
}
