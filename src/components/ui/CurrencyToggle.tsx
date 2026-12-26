'use client';

import { useSyncExternalStore } from 'react';

export type Currency = 'NGN' | 'USD';
const KEY = 'tavnit.currency';
const EVENT = 'tavnit:currency';
let memory: Currency | null = null; // used if localStorage is unavailable

function readSaved(): Currency | null {
  try {
    const saved = localStorage.getItem(KEY);
    if (saved === 'NGN' || saved === 'USD') return saved;
  } catch {
    /* storage unavailable */
  }
  return memory;
}

function subscribe(cb: () => void) {
  window.addEventListener('storage', cb);
  window.addEventListener(EVENT, cb);
  return () => {
    window.removeEventListener('storage', cb);
    window.removeEventListener(EVENT, cb);
  };
}

/**
 * Remembers the visitor's choice. The initial value comes from /api/geo (NG gives NGN, otherwise USD).
 * A stored manual choice always wins over the geo default.
 */
export function useCurrency(initial: Currency = 'USD') {
  const saved = useSyncExternalStore(subscribe, readSaved, () => null);
  const currency = saved ?? initial;

  function choose(next: Currency) {
    memory = next;
    try {
      localStorage.setItem(KEY, next);
    } catch {
      /* the choice still applies for this visit via memory */
    }
    window.dispatchEvent(new Event(EVENT));
  }
  return [currency, choose] as const;
}

export function CurrencyToggle({
  value,
  onChange,
  disabled,
}: {
  value: Currency;
  onChange: (c: Currency) => void;
  disabled?: boolean;
}) {
  const options: Currency[] = ['NGN', 'USD'];
  return (
    <fieldset className="min-w-0" disabled={disabled}>
      <legend className="sr-only">Currency</legend>
      <div className="inline-flex rounded-[6px] border border-line-strong bg-surface p-1">
        {options.map((c) => (
          <label key={c} className={disabled ? 'cursor-not-allowed' : 'cursor-pointer'}>
            <input
              type="radio"
              name="currency"
              value={c}
              checked={value === c}
              onChange={() => onChange(c)}
              className="peer sr-only"
            />
            <span
              className={`label-mono inline-flex min-h-10 min-w-16 items-center justify-center rounded-[4px] px-4 transition-colors duration-200 peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-accent ${
                value === c ? 'bg-ink text-d-text' : 'text-ink hover:bg-bg'
              } ${disabled ? 'opacity-60' : ''}`}
            >
              {c}
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}
