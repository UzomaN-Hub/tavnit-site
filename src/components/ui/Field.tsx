import type { ReactNode } from 'react';
import { ErrorIcon } from './icons';

type FieldProps = {
  id: string;
  label: string;
  optional?: boolean;
  hint?: string;
  error?: string;
  /** Shows "n / max" under the field. */
  count?: { value: number; max: number };
  children: ReactNode;
};

export const hintId = (id: string) => `${id}-hint`;
export const errorId = (id: string) => `${id}-error`;

export function describedBy(id: string, hint?: string, error?: string) {
  return (
    [hint ? hintId(id) : null, error ? errorId(id) : null].filter(Boolean).join(' ') || undefined
  );
}

export function Field({ id, label, optional, hint, error, count, children }: FieldProps) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="text-[0.9375rem] font-medium text-ink">
        {label}
        {optional ? <span className="ml-2 font-normal text-subtle">(optional)</span> : null}
      </label>
      {hint ? (
        <p id={hintId(id)} className="text-sm text-muted">
          {hint}
        </p>
      ) : null}
      {children}
      <div className="flex items-start justify-between gap-4">
        {error ? (
          <p id={errorId(id)} className="flex items-start gap-2 text-sm font-medium text-error">
            <ErrorIcon className="mt-0.5 h-4 w-4 shrink-0" />
            <span>{error}</span>
          </p>
        ) : (
          <span />
        )}
        {count ? (
          <p
            className={`label-mono shrink-0 ${count.value > count.max ? 'text-error' : 'text-subtle'}`}
          >
            {count.value} / {count.max}
          </p>
        ) : null}
      </div>
    </div>
  );
}

export const controlClass = (invalid: boolean) =>
  [
    'w-full rounded-[6px] border bg-surface px-4 text-ink placeholder:text-subtle',
    'min-h-12 transition-colors duration-200',
    invalid ? 'border-error border-2' : 'border-line-strong hover:border-ink',
    'focus-visible:border-accent',
    'disabled:cursor-not-allowed disabled:bg-surface-alt disabled:text-muted',
    'read-only:bg-bg read-only:text-muted',
  ].join(' ');
