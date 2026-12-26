/** Four layers of one system as CSS 3D slabs. Motion.tsx adds tilt, separation and scroll response. */
const layers = [
  { name: 'Infrastructure', top: '#34343a', edge: '#1b1b1f' },
  { name: 'Backend and data', top: '#8e8c86', edge: '#6a6862' },
  { name: 'Interface', top: '#f2f1ee', edge: '#c9c7c0' },
  { name: 'Your product', top: '#8a1c2c', edge: '#5a1220' },
] as const;

export function HeroStack() {
  return (
    <figure
      className="scene"
      data-scene
      aria-label="Four layers of one system: infrastructure, backend and data, interface, and your product"
    >
      <svg
        className="scene-draw"
        viewBox="0 0 100 92"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <g
          fill="none"
          stroke="rgba(169,166,160,0.55)"
          strokeWidth="1"
          vectorEffect="non-scaling-stroke"
        >
          <path
            className="draw"
            pathLength={1}
            style={{ animationDelay: '900ms' }}
            d="M6 22V80"
            vectorEffect="non-scaling-stroke"
          />
          <path
            className="draw"
            pathLength={1}
            style={{ animationDelay: '1100ms' }}
            d="M3.5 22h5M3.5 80h5"
            vectorEffect="non-scaling-stroke"
          />
          <path
            className="draw"
            pathLength={1}
            style={{ animationDelay: '1200ms' }}
            d="M12 88h58"
            vectorEffect="non-scaling-stroke"
          />
          <path
            className="draw"
            pathLength={1}
            style={{ animationDelay: '1400ms' }}
            d="M12 85.5v5M70 85.5v5"
            vectorEffect="non-scaling-stroke"
          />
        </g>
        <g fill="#d96a7a">
          <circle cx="6" cy="22" r="0.9" />
          <circle cx="6" cy="80" r="0.9" />
        </g>
      </svg>
      <div className="stack-float">
        <div className="stack" data-stack>
          {layers.map((l, i) => (
            <div
              key={l.name}
              className="slab"
              style={{ '--i': i, '--top': l.top, '--edge': l.edge } as React.CSSProperties}
            >
              <span className="face face-side" />
              <span className="face face-front" />
              <span className="face face-top" />
            </div>
          ))}
        </div>
      </div>
      <ul className="stack-labels label-mono" style={{ listStyle: 'none', margin: 0, padding: 0 }}>
        {layers.map((l, i) => (
          <li
            key={l.name}
            className={`stack-label ${i === 3 ? 'is-product' : ''}`}
            style={{ '--i': i } as React.CSSProperties}
          >
            {l.name}
          </li>
        ))}
      </ul>
      <figcaption className="label-mono absolute bottom-0 left-[12%] translate-y-1 text-[0.625rem] text-d-muted">
        Elevation, one system
      </figcaption>
    </figure>
  );
}
