'use client';

import { forwardRef, useId } from 'react';
import type { InputHTMLAttributes, SelectHTMLAttributes, TextareaHTMLAttributes } from 'react';
import { Field, controlClass, describedBy } from './Field';

type Shared = { label: string; optional?: boolean; hint?: string; error?: string };

export const Input = forwardRef<
  HTMLInputElement,
  Shared & Omit<InputHTMLAttributes<HTMLInputElement>, 'id'>
>(function Input({ label, optional, hint, error, className = '', ...rest }, ref) {
  const id = useId();
  return (
    <Field id={id} label={label} optional={optional} hint={hint} error={error}>
      <input
        ref={ref}
        id={id}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy(id, hint, error)}
        className={`${controlClass(Boolean(error))} ${className}`}
        {...rest}
      />
    </Field>
  );
});

export const Textarea = forwardRef<
  HTMLTextAreaElement,
  Shared & { max?: number } & Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, 'id' | 'maxLength'>
>(function Textarea({ label, optional, hint, error, max, value, className = '', ...rest }, ref) {
  const id = useId();
  const length = typeof value === 'string' ? value.length : 0;
  return (
    <Field
      id={id}
      label={label}
      optional={optional}
      hint={hint}
      error={error}
      count={max ? { value: length, max } : undefined}
    >
      <textarea
        ref={ref}
        id={id}
        value={value}
        rows={4}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy(id, hint, error)}
        className={`${controlClass(Boolean(error))} min-h-24 py-2.5 ${className}`}
        {...rest}
      />
    </Field>
  );
});

export const Select = forwardRef<
  HTMLSelectElement,
  Shared & { options: readonly { value: string; label: string }[]; placeholder?: string } & Omit<
      SelectHTMLAttributes<HTMLSelectElement>,
      'id' | 'children'
    >
>(function Select(
  { label, optional, hint, error, options, placeholder, className = '', ...rest },
  ref,
) {
  const id = useId();
  return (
    <Field id={id} label={label} optional={optional} hint={hint} error={error}>
      <select
        ref={ref}
        id={id}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy(id, hint, error)}
        className={`${controlClass(Boolean(error))} ${className}`}
        {...rest}
      >
        {placeholder ? <option value="">{placeholder}</option> : null}
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
    </Field>
  );
});
