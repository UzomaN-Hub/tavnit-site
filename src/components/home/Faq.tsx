'use client';

import { useState } from 'react';
import { Section } from '@/components/layout/Section';
import { Drop } from '@/components/ui/Drop';
import { homeFaq } from '@/config/faq';

/** Opens on hover with a mouse, on tap or Enter otherwise. Only one answer is open at a time. */
export function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <Section tone="alt" space="md" labelledBy="faq-title" id="faq" className="scroll-mt-14">
      <div className="grid gap-12 md:grid-cols-12 md:gap-8">
        <Drop as="h2" id="faq-title" className="h2 md:col-span-4" text="Questions, answered." />
        <ul className="md:col-span-8">
          {homeFaq.map((f, i) => {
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
                    aria-controls={`faq-a-${i}`}
                    id={`faq-q-${i}`}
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
                  id={`faq-a-${i}`}
                  role="region"
                  aria-labelledby={`faq-q-${i}`}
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
      </div>
    </Section>
  );
}
