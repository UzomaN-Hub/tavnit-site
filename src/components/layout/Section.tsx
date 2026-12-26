import type { ReactNode } from 'react';
import { Container } from './Container';

const tones = {
  paper: 'bg-bg text-ink',
  alt: 'bg-surface-alt text-ink',
  dark: 'on-dark bg-ink text-d-text',
} as const;

/** Vertical rhythm varies on purpose (DESIGN.md section 3): pick a size per section. */
const spaces = {
  sm: 'py-16 md:py-24',
  md: 'py-20 md:py-32',
  lg: 'py-24 md:py-40',
} as const;

export function Section({
  tone = 'paper',
  space = 'md',
  children,
  className = '',
  id,
  labelledBy,
}: {
  tone?: keyof typeof tones;
  space?: keyof typeof spaces;
  children: ReactNode;
  className?: string;
  id?: string;
  labelledBy?: string;
}) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={`${tones[tone]} ${spaces[space]} ${className}`}
    >
      <Container>{children}</Container>
    </section>
  );
}
