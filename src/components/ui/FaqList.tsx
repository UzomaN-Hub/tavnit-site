'use client';

import { useState } from 'react';

export type FaqItem = { readonly q: string; readonly a: string };

/** Opens on hover with a mouse, on tap or Enter otherwise. Only one answer is open at a time. */
export function FaqList({ items, prefix = 'faq' }: { items: readonly FaqItem[]; prefix?: string }) {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <ul>
      {items.map((f, i) => {
        const isOpen = open === i;
        return (
          <li
            key={f.q}
            className="rule-top relative"
            data-ruled
            onPointerEnter={(e) => {
              if (e.pointerType === 'mouse') setOpen(i);
            }}
          >
            <h3>
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={`${prefix}-a-${i}`}
                id={`${prefix}-q-${i}`}
                onClick={(e) => {
                  const mouse = (e.nativeEvent as PointerEvent).pointerType === 'mouse';
                  setOpen((cur) => (mouse ? i : cur === i ? null : i));
                }}
                className="flex min-h-14 w-full cursor-pointer items-center justify-between gap-6 py-5 text-left text-lg font-medium"
              >
                <span
                  className={`transition-transform duration-500 ${isOpen ? 'translate-x-2' : ''}`}
                >
                  {f.q}
                </span>
                <svg
                  className={`h-5 w-5 shrink-0 transition-transform duration-500 ${isOpen ? 'rotate-45' : ''}`}
                  viewBox="0 0 20 20"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  aria-hidden="true"
                >
                  <path d="M4 10h12M10 4v12" />
                </svg>
              </button>
            </h3>
            <div
              id={`${prefix}-a-${i}`}
              role="region"
              aria-labelledby={`${prefix}-q-${i}`}
              className={`grid transition-[grid-template-rows,visibility] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                isOpen ? 'visible grid-rows-[1fr]' : 'invisible grid-rows-[0fr]'
              }`}
            >
              <div className="min-h-0 overflow-hidden">
                <p className="max-w-2xl pb-6 text-muted">{f.a}</p>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
