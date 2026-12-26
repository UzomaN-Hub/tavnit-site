'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import type { ReactNode } from 'react';
import { CheckIcon, CloseIcon, ErrorIcon } from './icons';

type ToastKind = 'success' | 'error';
type ToastItem = { id: number; kind: ToastKind; message: string };

const ToastContext = createContext<{ push: (kind: ToastKind, message: string) => void } | null>(
  null,
);

export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error('useToast must be used inside <ToastProvider>');
  return ctx;
}

const DURATION_MS = 6000;

export function ToastProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<ToastItem[]>([]);
  const next = useRef(1);

  const dismiss = useCallback(
    (id: number) => setItems((all) => all.filter((t) => t.id !== id)),
    [],
  );
  const push = useCallback((kind: ToastKind, message: string) => {
    setItems((all) => [...all, { id: next.current++, kind, message }]);
  }, []);
  const value = useMemo(() => ({ push }), [push]);

  return (
    <ToastContext.Provider value={value}>
      {children}
      {/* Two live regions: errors interrupt, successes are polite. */}
      <div className="pointer-events-none fixed inset-x-0 bottom-0 z-50 flex flex-col items-center gap-2 p-4 sm:items-end">
        <div role="status" aria-live="polite" className="flex w-full max-w-sm flex-col gap-2">
          {items
            .filter((t) => t.kind === 'success')
            .map((t) => (
              <Toast key={t.id} item={t} onDone={dismiss} />
            ))}
        </div>
        <div role="alert" aria-live="assertive" className="flex w-full max-w-sm flex-col gap-2">
          {items
            .filter((t) => t.kind === 'error')
            .map((t) => (
              <Toast key={t.id} item={t} onDone={dismiss} />
            ))}
        </div>
      </div>
    </ToastContext.Provider>
  );
}

function Toast({ item, onDone }: { item: ToastItem; onDone: (id: number) => void }) {
  const [paused, setPaused] = useState(false);
  const remaining = useRef(DURATION_MS);

  useEffect(() => {
    if (paused) return;
    const started = Date.now();
    const t = setTimeout(() => onDone(item.id), remaining.current);
    return () => {
      clearTimeout(t);
      remaining.current -= Date.now() - started;
    };
  }, [paused, item.id, onDone]);

  const ok = item.kind === 'success';
  return (
    <div
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      className={`pointer-events-auto flex items-start gap-3 rounded-[6px] border bg-ink px-4 py-3 text-d-text shadow-lg ${
        ok ? 'border-d-success' : 'border-d-error'
      }`}
    >
      <span className={`mt-0.5 shrink-0 ${ok ? 'text-d-success' : 'text-d-error'}`}>
        {ok ? <CheckIcon /> : <ErrorIcon />}
      </span>
      <p className="flex-1 text-[0.9375rem]">
        <span className="font-semibold">{ok ? 'Done. ' : 'Problem. '}</span>
        {item.message}
      </p>
      <button
        type="button"
        onClick={() => onDone(item.id)}
        aria-label="Dismiss notification"
        className="on-dark -mr-1 grid h-11 w-11 shrink-0 place-items-center rounded-[6px] text-d-muted transition-colors hover:text-d-text"
      >
        <CloseIcon className="h-5 w-5" />
      </button>
    </div>
  );
}
