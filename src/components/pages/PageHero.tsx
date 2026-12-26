import Link from 'next/link';
import type { ReactNode } from 'react';
import { Container } from '@/components/layout/Container';
import { Drop } from '@/components/ui/Drop';

export type Crumb = { label: string; href?: string };

/** Header block for inner pages: breadcrumb, label, H1 and an opening paragraph. */
export function PageHero({
  crumbs,
  label,
  heading,
  intro,
  children,
}: {
  crumbs: readonly Crumb[];
  label: string;
  heading: string;
  intro: string;
  children?: ReactNode;
}) {
  return (
    <section
      aria-labelledby="page-title"
      className="grid-bg on-paper bg-bg pb-14 pt-12 md:pb-20 md:pt-16"
    >
      <Container>
        <nav aria-label="Breadcrumb" className="mb-10 text-sm text-muted">
          <ol className="flex flex-wrap items-center gap-x-2">
            {crumbs.map((c, i) => (
              <li key={c.label} className="flex items-center gap-2">
                {c.href ? (
                  <Link href={c.href} className="underline-offset-4 hover:text-ink hover:underline">
                    {c.label}
                  </Link>
                ) : (
                  <span aria-current="page" className="text-ink">
                    {c.label}
                  </span>
                )}
                {i < crumbs.length - 1 ? <span aria-hidden="true">/</span> : null}
              </li>
            ))}
          </ol>
        </nav>
        <p className="label-mono text-accent">{label}</p>
        <Drop as="h1" id="page-title" className="h1 mt-5 max-w-4xl" text={heading} by="letter" />
        <p className="lead mt-7 max-w-2xl text-muted">{intro}</p>
        {children ? <div className="mt-9 flex flex-wrap items-center gap-3">{children}</div> : null}
      </Container>
    </section>
  );
}
