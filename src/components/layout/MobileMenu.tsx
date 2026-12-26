'use client';

import Link from 'next/link';
import { useEffect, useRef } from 'react';
import { navLinks } from '@/config/nav';
import { Button } from '@/components/ui/Button';
import { CloseIcon } from '@/components/ui/icons';

const FOCUSABLE = 'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

export function MobileMenu({
  open,
  onClose,
  currentPath,
}: {
  open: boolean;
  onClose: () => void;
  currentPath: string;
}) {
  const panel = useRef<HTMLDivElement>(null);

  // Lock page scroll while open and restore focus to the trigger on close.
  useEffect(() => {
    if (!open) return;
    const previous = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    panel.current?.querySelector<HTMLElement>(FOCUSABLE)?.focus();
    return () => {
      document.body.style.overflow = prevOverflow;
      previous?.focus();
    };
  }, [open]);

  // Escape closes. Tab is trapped inside the panel.
  useEffect(() => {
    if (!open) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') return onClose();
      if (e.key !== 'Tab' || !panel.current) return;
      const items = Array.from(panel.current.querySelectorAll<HTMLElement>(FOCUSABLE));
      const first = items[0];
      const last = items[items.length - 1];
      if (!first || !last) return;
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      ref={panel}
      id="mobile-menu"
      role="dialog"
      aria-modal="true"
      aria-label="Main menu"
      className="on-dark fixed inset-0 z-50 flex flex-col bg-ink px-6 pb-8 pt-4 text-d-text"
    >
      <div className="flex min-h-14 items-center justify-between">
        <span className="font-display text-xl font-bold tracking-tight">Tavnit</span>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close menu"
          className="grid h-11 w-11 place-items-center rounded-[6px]"
        >
          <CloseIcon className="h-6 w-6" />
        </button>
      </div>
      <nav aria-label="Mobile" className="mt-10 flex flex-1 flex-col gap-2">
        {navLinks.map((l) => (
          <Link
            key={l.href}
            href={l.href}
            onClick={onClose}
            aria-current={currentPath.startsWith(l.href) ? 'page' : undefined}
            className="font-display text-4xl font-bold tracking-tight py-2 aria-[current=page]:underline aria-[current=page]:decoration-d-accent aria-[current=page]:decoration-[2px] aria-[current=page]:underline-offset-8"
          >
            {l.label}
          </Link>
        ))}
      </nav>
      <Button href="/start/" tone="dark" onClick={onClose} className="w-full">
        Start a project
      </Button>
    </div>
  );
}
