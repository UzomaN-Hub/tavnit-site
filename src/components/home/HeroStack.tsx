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
              <span className="corner" />
            </div>
          ))}
        </div>
        <ul
          className="stack-labels label-mono"
          style={{ listStyle: 'none', margin: 0, padding: 0 }}
        >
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
      </div>
      <figcaption className="label-mono absolute bottom-0 left-[12%] translate-y-1 text-[0.625rem] text-d-muted">
        Elevation, one system
      </figcaption>
    </figure>
  );
}
