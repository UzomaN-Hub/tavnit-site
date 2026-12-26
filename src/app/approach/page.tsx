import type { Metadata } from 'next';
import { ClosingCta } from '@/components/home/ClosingCta';
import { Section } from '@/components/layout/Section';
import { SiteShell } from '@/components/layout/SiteShell';
import { PageHero } from '@/components/pages/PageHero';
import { Drop } from '@/components/ui/Drop';
import { processSteps } from '@/config/process';

export const metadata: Metadata = {
  title: 'How We Work: Our Software Engineering Approach | Tavnit',
  description:
    'How a Tavnit Technologies engagement runs: define, design, build and run, with a clear deliverable at every stage and plain-language updates throughout.',
  alternates: { canonical: '/approach/' },
};

const notes = [
  {
    id: 'comms',
    title: 'How we keep you informed.',
    body: 'We agree an update rhythm at the start. Each update is written, short and specific: what was done, what comes next and what we need from you. Calls are available whenever you prefer to talk.',
  },
  {
    id: 'ownership',
    title: 'Code and ownership.',
    body: 'The written agreement states who owns the code and the intellectual property before any work begins. We document the system so that you are never dependent on us to understand it.',
  },
  {
    id: 'after',
    title: 'After launch.',
    body: 'We monitor the system, fix faults and plan its next stage of growth with you, under a support arrangement agreed in advance.',
  },
] as const;

export default function ApproachPage() {
  return (
    <SiteShell>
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
