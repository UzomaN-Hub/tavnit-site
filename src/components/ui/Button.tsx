import Link from 'next/link';
import type { ButtonHTMLAttributes } from 'react';

export type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ink' | 'whatsapp' | 'nav';

type Common = {
  variant?: ButtonVariant;
  /** 'dark' for use on Basalt bands and the hero. */
  tone?: 'light' | 'dark';
  loading?: boolean;
  /** When set the control is disabled and the reason is shown and announced. */
  disabledReason?: string;
  /** Plain text: it is rendered twice for the rolling hover effect. */
  children: string;
  className?: string;
};

type AsButton = Common &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children' | 'className'> & { href?: undefined };
type AsLink = Common & { href: string; onClick?: () => void };

const variantClass: Record<ButtonVariant, string> = {
  primary: 'btn btn-primary',
  secondary: 'link',
  outline: 'btn btn-outline',
  ink: 'btn btn-ink',
  whatsapp: 'btn btn-whatsapp',
  nav: 'btn btn-nav',
};

function WhatsAppGlyph() {
  return (
    <svg
      className="glyph"
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12.04 2a9.9 9.9 0 0 0-8.5 14.9L2 22l5.26-1.38A9.9 9.9 0 1 0 12.04 2Zm0 1.8a8.1 8.1 0 1 1-4.13 15.06l-.3-.17-3.12.82.83-3.04-.2-.31A8.1 8.1 0 0 1 12.04 3.8Zm-3.2 3.9c-.16 0-.42.06-.64.3-.22.25-.84.82-.84 2s.86 2.32.98 2.48c.12.16 1.66 2.64 4.1 3.6 2.02.8 2.43.64 2.87.6.44-.04 1.42-.58 1.62-1.14.2-.56.2-1.04.14-1.14-.06-.1-.22-.16-.46-.28-.24-.12-1.42-.7-1.64-.78-.22-.08-.38-.12-.54.12-.16.24-.62.78-.76.94-.14.16-.28.18-.52.06-.24-.12-1.02-.38-1.94-1.2-.72-.64-1.2-1.42-1.34-1.66-.14-.24-.02-.37.1-.49.1-.11.24-.28.36-.42.12-.14.16-.24.24-.4.08-.16.04-.3-.02-.42-.06-.12-.54-1.3-.74-1.78-.2-.46-.4-.4-.54-.4Z" />
    </svg>
  );
}

function Label({ children, variant }: { children: string; variant: ButtonVariant }) {
  if (variant === 'secondary') return <>{children}</>;
  return (
    <>
      {variant === 'whatsapp' ? <WhatsAppGlyph /> : null}
      <span className="btn-clip">
        <span className="roll" data-label={children}>
          {children}
        </span>
      </span>
      {variant === 'ink' ? <span className="bar" aria-hidden="true" /> : null}
    </>
  );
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

export function Button(props: AsButton | AsLink) {
  const {
    variant = 'primary',
    tone = 'light',
    loading = false,
    disabledReason,
    className = '',
    children,
  } = props;
  const blocked = Boolean(disabledReason) || loading;
  const cls = [variantClass[variant], tone === 'dark' ? 'on-dark-btn' : '', className]
    .join(' ')
    .trim();
  const magnetic = variant === 'primary' || variant === 'ink' ? { 'data-magnetic': '' } : {};

  if (props.href !== undefined) {
    const external = /^(https?:|tel:|mailto:)/.test(props.href);
    const content = <Label variant={variant}>{children}</Label>;
    return external ? (
      <a
        href={props.href}
        className={cls}
        target={props.href.startsWith('http') ? '_blank' : undefined}
        rel="noopener noreferrer"
        {...magnetic}
      >
        {content}
      </a>
    ) : (
      <Link href={props.href} className={cls} onClick={props.onClick} {...magnetic}>
        {content}
      </Link>
    );
  }

  const { onClick, type = 'button', ...rest } = props;
  const native = { ...rest } as Record<string, unknown>;
  for (const k of ['variant', 'tone', 'loading', 'disabledReason', 'className', 'children'])
    delete native[k];
  const reasonId = disabledReason
    ? `reason-${children.replace(/ /g, '-').toLowerCase()}`
    : undefined;

  return (
    <>
      <button
        {...(native as ButtonHTMLAttributes<HTMLButtonElement>)}
        {...magnetic}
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
        {loading ? (
          <span className="inline-flex items-center gap-2">
            <Spinner />
            <span>{children}</span>
          </span>
        ) : (
          <Label variant={variant}>{children}</Label>
        )}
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
