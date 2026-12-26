// Static poster of the "Layered system" (DESIGN.md 7b). Replaced by the rendered image + 3D in Phase 3.
const W = 150; // half width of a slab
const H = 75; // half depth
const T = 34; // thickness

const layers = [
  { label: 'Your product', top: '#8a1c2c', edge: '#701522' },
  { label: 'Interface', top: '#f2f1ee', edge: '#d9d7d2' },
  { label: 'Backend', top: '#d9d7d2', edge: '#a9a6a0' },
  { label: 'Infrastructure', top: '#222226', edge: '#0f0f11' },
] as const;

export function HeroPoster() {
  const cx = 230;
  const gap = 62;
  const startY = 30;
  return (
    <svg
      viewBox="0 0 560 420"
      role="img"
      aria-label="Four stacked layers of a software system, from top to bottom: your product, interface, backend and infrastructure."
      className="h-auto w-full"
    >
      {/* Paint bottom layer first so upper layers sit on top of it. */}
      {layers
        .map((l, i) => ({ l, i }))
        .reverse()
        .map(({ l, i }) => {
          const y = startY + i * gap;
          return (
            <g key={l.label}>
              {/* left face */}
              <polygon
                points={`${cx - W},${y + H} ${cx},${y + 2 * H} ${cx},${y + 2 * H + T} ${cx - W},${y + H + T}`}
                fill={l.edge}
              />
              {/* right face */}
              <polygon
                points={`${cx + W},${y + H} ${cx},${y + 2 * H} ${cx},${y + 2 * H + T} ${cx + W},${y + H + T}`}
                fill={l.edge}
              />
              <polygon
                points={`${cx + W},${y + H} ${cx},${y + 2 * H} ${cx},${y + 2 * H + T} ${cx + W},${y + H + T}`}
                fill="#0f0f11"
                fillOpacity="0.22"
              />
              {/* top face */}
              <polygon
                points={`${cx},${y} ${cx + W},${y + H} ${cx},${y + 2 * H} ${cx - W},${y + H}`}
                fill={l.top}
                stroke="#a9a6a0"
                strokeOpacity="0.35"
                strokeWidth="1"
              />
              {/* label with leader line */}
              <line
                x1={cx + W + 14}
                y1={y + H + T / 2}
                x2={cx + W + 54}
                y2={y + H + T / 2}
                stroke="#a9a6a0"
                strokeOpacity="0.6"
              />
              <text
                x={cx + W + 62}
                y={y + H + T / 2 + 4}
                fill="#f2f1ee"
                fontSize="14"
                fontFamily="var(--font-plex-mono), monospace"
                aria-hidden="true"
              >
                {l.label}
              </text>
            </g>
          );
        })}
    </svg>
  );
}
