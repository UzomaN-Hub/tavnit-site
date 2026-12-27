import type { Metadata } from 'next';
import { pageMeta } from '@/lib/page-meta';
import { JsonLd } from '@/components/seo/JsonLd';
import { breadcrumbs } from '@/lib/jsonld';
import { ClosingCta } from '@/components/home/ClosingCta';
import { Section } from '@/components/layout/Section';
import { SiteShell } from '@/components/layout/SiteShell';
import { PageHero } from '@/components/pages/PageHero';
import { Drop } from '@/components/ui/Drop';
import { processSteps } from '@/config/process';

export const metadata: Metadata = pageMeta({
  title: 'How We Work: Our Software Engineering Approach | Tavnit',
  description:
    'How a Tavnit Technologies engagement runs: define, design, build and run, with a clear deliverable at every stage and plain-language updates throughout.',
  path: '/approach/',
});

const notes = [
  {
    id: 'comms',
    title: 'How we keep you informed.',
    body: 'You get short written updates throughout: what was done, what comes next and anything we need from you. If you would rather talk, we are happy to jump on a call.',
  },
  {
    id: 'ownership',
    title: 'Code and ownership.',
    body: 'Everything is agreed in writing before work starts, including who owns the code. We also document the system, so you are never dependent on us to understand it.',
  },
  {
    id: 'after',
    title: 'After launch.',
    body: 'We monitor the system, fix faults and plan its next stage of growth with you, with support that suits how you work.',
  },
] as const;

export default function ApproachPage() {
  return (
    <SiteShell>
      <JsonLd
        data={breadcrumbs([
          { name: 'Home', path: '/' },
          { name: 'Approach', path: '/approach/' },
        ])}
      />
      <PageHero
        crumbs={[{ label: 'Home', href: '/' }, { label: 'Approach' }]}
        label="Approach"
        heading="How an Engagement Runs."
        intro="Every Tavnit Technologies engagement follows four stages. Each ends with something you can review, so you always know what has been done and what comes next."
      />

      <Section tone="alt" space="md" labelledBy="stages-title">
        <h2 id="stages-title" className="sr-only">
          The four stages
        </h2>
        <ol>
          {processSteps.map((s) => (
            <li
              key={s.name}
              className="rule-top relative grid gap-5 py-10 md:grid-cols-12 md:gap-8"
            >
              <Drop as="h3" className="h2 md:col-span-3" text={s.name} />
              <p className="max-w-xl md:col-span-5">{s.detail}</p>
              <div className="md:col-span-3 md:col-start-10">
                <p className="label-mono text-muted">You receive</p>
                <p className="mt-2 font-medium">{s.receive}</p>
              </div>
            </li>
          ))}
        </ol>
      </Section>

      <Section space="md" labelledBy="notes-title">
        <h2 id="notes-title" className="sr-only">
          Working practices
        </h2>
        <div className="grid gap-12 md:grid-cols-3 md:gap-10">
          {notes.map((n) => (
            <div key={n.id} className="rule-top relative pt-6" data-ruled>
              <Drop as="h3" by="word" className="h3" text={n.title} />
              <p className="mt-3 text-muted">{n.body}</p>
            </div>
          ))}
        </div>
      </Section>

      <ClosingCta />
    </SiteShell>
  );
}
