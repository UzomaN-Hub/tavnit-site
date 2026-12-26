'use client';

import { useState } from 'react';
import type { ReactNode } from 'react';
import { CheckIcon, CloseIcon, ErrorIcon, InfoIcon, WarningIcon } from './icons';

export type AlertKind = 'info' | 'success' | 'warning' | 'error';

const styles: Record<AlertKind, { box: string; icon: ReactNode; title: string }> = {
  info: {
    box: 'border-line-strong bg-surface text-ink',
    icon: <InfoIcon className="text-ink" />,
    title: 'Information',
  },
  success: {
    box: 'border-success bg-surface text-ink',
    icon: <CheckIcon className="text-success" />,
    title: 'Success',
  },
  warning: {
    box: 'border-warning bg-surface text-ink',
    icon: <WarningIcon className="text-warning" />,
    title: 'Warning',
  },
  error: {
    box: 'border-error bg-surface text-ink',
    icon: <ErrorIcon className="text-error" />,
    title: 'Error',
  },
};

type Props = {
  kind: AlertKind;
  children: ReactNode;
  /** Short bold lead-in. Defaults to the kind name so meaning never rests on colour alone. */
  title?: string;
  /** Offer a close button. Do not use for critical errors the visitor must act on. */
  dismissible?: boolean;
  action?: ReactNode;
};

export function Alert({ kind, children, title, dismissible, action }: Props) {
  const [open, setOpen] = useState(true);
  if (!open) return null;
  const s = styles[kind];
  return (
    <div
      role={kind === 'error' ? 'alert' : 'status'}
      className={`flex items-start gap-3 rounded-[6px] border px-4 py-3 ${s.box}`}
    >
      <span className="mt-0.5 shrink-0">{s.icon}</span>
      <div className="min-w-0 flex-1 text-[0.9375rem]">
        <p className="font-semibold">{title ?? s.title}</p>
        <div className="mt-0.5 text-muted">{children}</div>
        {action ? <div className="mt-3">{action}</div> : null}
      </div>
      {dismissible ? (
        <button
          type="button"
          onClick={() => setOpen(false)}
          aria-label="Dismiss"
          className="-mr-1 grid h-11 w-11 shrink-0 place-items-center rounded-[6px] text-muted transition-colors hover:text-ink"
        >
          <CloseIcon className="h-5 w-5" />
        </button>
      ) : null}
    </div>
  );
}
