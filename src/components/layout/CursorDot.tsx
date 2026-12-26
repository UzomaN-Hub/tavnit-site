'use client';

import { useEffect, useRef } from 'react';

const INTERACTIVE =
  'a, button, summary, [role="button"], [data-hover], label, input, textarea, select';

/**
 * A small dot that follows the pointer tip. Oxblood on light surfaces, paper on dark ones, and it
 * grows over anything clickable. Mouse and trackpad only: touch devices never see it. The system
 * cursor stays, so nothing about pointing gets harder.
 */
export function CursorDot() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    const el = ref.current;
    if (!el) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let x = 0;
    let y = 0;
    let tx = 0;
    let ty = 0;
    let raf = 0;
    let seen = false;

    const step = () => {
      x += (tx - x) * (reduce ? 1 : 0.5);
      y += (ty - y) * (reduce ? 1 : 0.5);
      el.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      raf = Math.abs(tx - x) + Math.abs(ty - y) > 0.3 ? requestAnimationFrame(step) : 0;
    };
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse' && e.pointerType !== 'pen') return;
      tx = e.clientX;
      ty = e.clientY;
      if (!seen) {
        seen = true;
        x = tx;
        y = ty;
        el.dataset.shown = 'true';
      }
      const target = e.target instanceof Element ? e.target : null;
      el.dataset.tone = target?.closest('.on-dark') ? 'dark' : 'light';
      if (target?.closest(INTERACTIVE)) el.dataset.active = 'true';
      else delete el.dataset.active;
      if (!raf) raf = requestAnimationFrame(step);
    };
    const hide = () => {
      seen = false;
      delete el.dataset.shown;
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    document.documentElement.addEventListener('pointerleave', hide);
    return () => {
      window.removeEventListener('pointermove', onMove);
      document.documentElement.removeEventListener('pointerleave', hide);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div ref={ref} className="cursor-dot" aria-hidden="true">
      <i />
    </div>
  );
}
