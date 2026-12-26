import type { ReactNode } from 'react';
import { Container } from './Container';

const tones = {
  paper: 'bg-bg text-ink',
  alt: 'bg-surface-alt text-ink',
  dark: 'on-dark bg-ink text-d-text',
} as const;

/** Vertical rhythm varies on purpose (DESIGN.md section 3): pick a size per section. */
const spaces = { sm: 'sec-sm', md: 'sec', lg: 'sec-lg' } as const;

export function Section({
  tone = 'paper',
  space = 'md',
  children,
  className = '',
  id,
  labelledBy,
  grid = false,
}: {
  tone?: keyof typeof tones;
  space?: keyof typeof spaces;
  children: ReactNode;
  className?: string;
  id?: string;
  labelledBy?: string;
  /** Faint blueprint grid behind the content. */
  grid?: boolean;
}) {
  const gridCls = grid ? `grid-bg ${tone === 'dark' ? '' : 'on-paper'}` : '';
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={`${tones[tone]} ${spaces[space]} ${gridCls} ${className}`}
    >
      <Container>{children}</Container>
    </section>
  );
}
