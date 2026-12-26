import Link from 'next/link';
import type { ButtonHTMLAttributes, ReactNode } from 'react';

type Common = {
  variant?: 'primary' | 'secondary';
  /** 'dark' for use on Basalt bands and the hero. */
  tone?: 'light' | 'dark';
  loading?: boolean;
  /** When set the control is disabled and the reason is shown and announced. */
  disabledReason?: string;
  children: ReactNode;
  className?: string;
};

type ButtonProps = Common &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> & { href?: undefined };
type LinkProps = Common & { href: string; onClick?: () => void };

const base =
  'relative inline-flex items-center justify-center font-medium transition-colors duration-200 select-none';

function classes(variant: 'primary' | 'secondary', tone: 'light' | 'dark', blocked: boolean) {
  if (variant === 'primary') {
    const ok =
      tone === 'dark'
        ? 'bg-d-accent text-ink hover:bg-d-accent-hover active:bg-d-accent-hover active:translate-y-px'
        : 'bg-accent text-on-accent hover:bg-accent-hover active:bg-accent-hover active:translate-y-px';
    const off =
      tone === 'dark'
        ? 'bg-ink text-d-muted cursor-not-allowed ring-1 ring-d-muted/40'
        : 'bg-surface-alt text-muted cursor-not-allowed';
    return `${base} min-h-12 rounded-[6px] px-6 ${blocked ? off : ok}`;
  }
  const text = tone === 'dark' ? 'text-d-text' : 'text-ink';
  return `${base} min-h-11 px-0.5 ${text} underline decoration-[1.5px] underline-offset-4 ${
    blocked
      ? 'cursor-not-allowed opacity-60'
      : 'hover:decoration-[3px] hover:underline-offset-[5px] active:opacity-80'
  }`;
}

function Spinner() {
  return (
    <svg className="spinner h-4 w-4" viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <circle cx="10" cy="10" r="7.5" stroke="currentColor" strokeOpacity="0.3" strokeWidth="2.5" />
      <path
        d="M17.5 10a7.5 7.5 0 0 0-7.5-7.5"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

/** The label is always rendered (invisible while loading) so the width never changes. */
function Content({ loading, children }: { loading?: boolean; children: ReactNode }) {
  return (
    <span className="grid place-items-center">
      <span className={`col-start-1 row-start-1 ${loading ? 'invisible' : ''}`}>{children}</span>
      {loading ? (
        <span className="col-start-1 row-start-1 inline-flex items-center gap-2">
          <Spinner />
          <span className="sr-only">Loading</span>
        </span>
      ) : null}
    </span>
  );
}

export function Button(props: ButtonProps | LinkProps) {
  const {
    variant = 'primary',
    tone = 'light',
    loading = false,
    disabledReason,
    className = '',
    children,
  } = props;
  const blocked = Boolean(disabledReason) || loading;
  const cls = `${classes(variant, tone, Boolean(disabledReason))} ${loading ? 'cursor-progress' : ''} ${className}`;
  const reasonId = disabledReason ? `${Math.abs(hash(disabledReason))}-reason` : undefined;

  if ('href' in props && props.href !== undefined) {
    return (
      <Link href={props.href} className={cls} onClick={props.onClick}>
        <Content>{children}</Content>
      </Link>
    );
  }

  const { onClick, type = 'button', ...rest } = props as ButtonProps;
  const {
    variant: _v,
    tone: _t,
    loading: _l,
    disabledReason: _d,
    className: _c,
    children: _ch,
    ...native
  } = rest as Record<string, unknown>;
  void [_v, _t, _l, _d, _c, _ch];

  return (
    <>
      <button
        {...(native as ButtonHTMLAttributes<HTMLButtonElement>)}
        type={type}
        className={cls}
        aria-disabled={blocked || undefined}
        aria-busy={loading || undefined}
        aria-describedby={reasonId}
        onClick={(e) => {
          if (blocked) {
            e.preventDefault();
            return;
          }
          onClick?.(e);
        }}
      >
        <Content loading={loading}>{children}</Content>
      </button>
      {disabledReason ? (
        <span
          id={reasonId}
          className={`mt-2 block text-sm ${tone === 'dark' ? 'text-d-muted' : 'text-muted'}`}
        >
          {disabledReason}
        </span>
      ) : null}
    </>
  );
}

function hash(s: string) {
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0;
  return h;
}
