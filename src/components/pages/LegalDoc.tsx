import type { ReactNode } from 'react';
import { Container } from '@/components/layout/Container';
import { SiteShell } from '@/components/layout/SiteShell';
import { PageHero } from './PageHero';

export type LegalSection = { title: string; body: ReactNode };

/** Shared layout for Privacy, Terms and Cookies. */
export function LegalDoc({
  path,
  name,
  heading,
  intro,
  updated,
  sections,
}: {
  path: string;
  name: string;
  heading: string;
  intro: string;
  updated: string;
  sections: readonly LegalSection[];
}) {
  return (
    <SiteShell>
      <PageHero
        crumbs={[{ label: 'Home', href: '/' }, { label: name }]}
        label="Legal"
        heading={heading}
        intro={intro}
      />
      <section
        className="bg-bg pb-14 pt-2 md:pb-16"
        aria-label={`${name} details`}
        data-path={path}
      >
        <Container>
          <p className="label-mono text-muted">Last updated {updated}</p>
          <div className="mt-6 grid max-w-3xl gap-6">
            {sections.map((s) => (
              <div key={s.title} className="legal">
                <h2 className="h3">{s.title}</h2>
                <div className="mt-1.5 grid gap-2 text-muted">{s.body}</div>
              </div>
            ))}
          </div>
        </Container>
      </section>
    </SiteShell>
  );
}
