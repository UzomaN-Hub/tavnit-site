'use client';

import { useState } from 'react';

const services = [
  'Software platforms',
  'System architecture',
  'Cloud infrastructure',
  'Integrations and automation',
  'Debugging and recovery',
  'Modernisation',
  'Websites',
];

// Tools we work with, taken from the engineering stacks behind our own projects.
const tools = [
  'Next.js',
  'React',
  'TypeScript',
  'Tailwind CSS',
  'Python',
  'FastAPI',
  'PostgreSQL',
  'SQLAlchemy',
  'Redis',
  'Celery',
  'Docker',
  'GitHub Actions',
  'Cloudflare',
  'Playwright',
  'Vitest',
  'pytest',
  'k6',
  'Sentry',
  'Zod',
  'TanStack Query',
  'OpenAI API',
];

function Half({ items, hidden = false }: { items: readonly string[]; hidden?: boolean }) {
  return (
    <ul className="marq-half" aria-hidden={hidden || undefined}>
      {items.map((t) => (
        <li key={t}>{t}</li>
      ))}
    </ul>
  );
}

export function Marquee() {
  const [paused, setPaused] = useState(false);
  return (
    <section
      aria-label="Services and tools"
      data-marq
      data-paused={paused}
      className="marq on-dark border-y border-d-text/10 bg-[#0f0f11] py-5 text-d-text"
    >
      <div className="marq-track marq-left font-display text-2xl font-semibold tracking-tight md:text-3xl">
        <Half items={services} />
        <Half items={services} hidden />
        <Half items={services} hidden />
        <Half items={services} hidden />
      </div>
      <div className="marq-track marq-right label-mono mt-5 text-d-muted">
        <Half items={tools} />
        <Half items={tools} hidden />
      </div>
      <div className="wrap mt-4 flex justify-end">
        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          aria-pressed={paused}
          className="label-mono min-h-11 px-2 text-d-muted hover:text-d-text"
        >
          {paused ? 'Play motion' : 'Pause motion'}
        </button>
      </div>
    </section>
  );
}
