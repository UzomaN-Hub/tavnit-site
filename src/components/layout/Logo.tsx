import Link from 'next/link';

/** Interim wordmark until the designer's logo is supplied: "Tavnit" with "Technologies" beneath. */
export function Logo({ className = '' }: { className?: string }) {
  return (
    <Link
      href="/"
      aria-label="Tavnit Technologies, home"
      className={`inline-flex flex-col leading-none ${className}`}
    >
      <span className="font-display text-[1.65rem] font-bold tracking-[-0.03em]">Tavnit</span>
      <span className="mt-[3px] font-mono text-[0.5625rem] font-medium uppercase tracking-[0.34em] opacity-75">
        Technologies
      </span>
    </Link>
  );
}
