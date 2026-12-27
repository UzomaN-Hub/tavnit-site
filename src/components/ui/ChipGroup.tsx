'use client';

import { useId } from 'react';
import { ErrorIcon } from './icons';

type Option = { value: string; label: string };

type Props = {
  legend: string;
  options: readonly Option[];
  value: readonly string[];
  onChange: (next: string[]) => void;
  /** 'multiple' renders checkboxes, 'single' renders radios. */
  mode?: 'multiple' | 'single';
  hint?: string;
  error?: string;
  disabled?: boolean;
};

export function ChipGroup({
  legend,
  options,
  value,
  onChange,
  mode = 'multiple',
  hint,
  error,
  disabled,
}: Props) {
  const name = useId();
  const errId = `${name}-error`;
  const hintId = `${name}-hint`;

  function toggle(v: string) {
    if (disabled) return;
    if (mode === 'single') return onChange([v]);
    onChange(value.includes(v) ? value.filter((x) => x !== v) : [...value, v]);
  }

  return (
    <fieldset
      className="flex min-w-0 flex-col gap-2"
      data-invalid={error ? '' : undefined}
      aria-describedby={
        [hint ? hintId : null, error ? errId : null].filter(Boolean).join(' ') || undefined
      }
      disabled={disabled}
    >
      <legend className="mb-1 text-sm font-medium">{legend}</legend>
      {hint ? (
        <p id={hintId} className="text-sm text-muted">
          {hint}
        </p>
      ) : null}
      <div className="flex flex-wrap gap-2">
        {options.map((o) => {
          const selected = value.includes(o.value);
          return (
            <label key={o.value} className={disabled ? 'cursor-not-allowed' : 'cursor-pointer'}>
              <input
                type={mode === 'single' ? 'radio' : 'checkbox'}
                name={name}
                value={o.value}
                checked={selected}
                onChange={() => toggle(o.value)}
                className="peer sr-only"
              />
              <span
                className={`inline-flex min-h-10 items-center rounded-[6px] border px-3.5 text-sm transition-colors duration-200 peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-accent ${
                  selected
                    ? 'border-ink bg-ink text-d-text'
                    : error
                      ? 'border-error bg-surface text-ink hover:border-ink'
                      : 'border-line-strong bg-surface text-ink hover:border-ink'
                } ${disabled ? 'opacity-60' : ''}`}
              >
                {o.label}
              </span>
            </label>
          );
        })}
      </div>
      {error ? (
        <p id={errId} className="flex items-start gap-1.5 text-[0.8125rem] font-medium text-error">
          <ErrorIcon className="mt-0.5 h-3.5 w-3.5 shrink-0" />
          <span>{error}</span>
        </p>
      ) : null}
    </fieldset>
  );
}
