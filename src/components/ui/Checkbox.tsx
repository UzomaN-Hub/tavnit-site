'use client';

import { forwardRef, useId } from 'react';
import type { InputHTMLAttributes, ReactNode } from 'react';
import { ErrorIcon, TickIcon } from './icons';

type Props = Omit<InputHTMLAttributes<HTMLInputElement>, 'id' | 'type'> & {
  label: ReactNode;
  error?: string;
};

export const Checkbox = forwardRef<HTMLInputElement, Props>(function Checkbox(
  { label, error, className = '', disabled, ...rest },
  ref,
) {
  const id = useId();
  const errId = `${id}-error`;
  return (
    <div className={`flex flex-col gap-1.5 ${className}`}>
      <label
        htmlFor={id}
        className={`flex items-start gap-3 ${disabled ? 'cursor-not-allowed text-muted' : 'cursor-pointer'}`}
      >
        <span className="relative mt-0.5 grid h-6 w-6 shrink-0 place-items-center">
          <input
            ref={ref}
            id={id}
            type="checkbox"
            disabled={disabled}
            aria-invalid={error ? true : undefined}
            aria-describedby={error ? errId : undefined}
            className={`peer absolute inset-0 h-full w-full cursor-[inherit] appearance-none rounded-[4px] border-2 bg-surface transition-colors duration-200 checked:border-accent checked:bg-accent hover:border-ink disabled:bg-surface-alt ${
              error ? 'border-error' : 'border-line-strong'
            }`}
            {...rest}
          />
          <TickIcon className="pointer-events-none relative h-4 w-4 text-on-accent opacity-0 peer-checked:opacity-100" />
        </span>
        <span className="text-sm leading-snug">{label}</span>
      </label>
      {error ? (
        <p id={errId} className="flex items-start gap-1.5 text-[0.8125rem] font-medium text-error">
          <ErrorIcon className="mt-0.5 h-3.5 w-3.5 shrink-0" />
          <span>{error}</span>
        </p>
      ) : null}
    </div>
  );
});
