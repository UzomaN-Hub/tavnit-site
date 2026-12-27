import type { Metadata } from 'next';
import { pageMeta } from '@/lib/page-meta';
import { JsonLd } from '@/components/seo/JsonLd';
import { breadcrumbs } from '@/lib/jsonld';
import { ClosingCta } from '@/components/home/ClosingCta';
import { Remote } from '@/components/home/Remote';
import { Section } from '@/components/layout/Section';
import { SiteShell } from '@/components/layout/SiteShell';
import { PageHero } from '@/components/pages/PageHero';
import { Drop } from '@/components/ui/Drop';
import { principles } from '@/config/principles';

export const metadata: Metadata = pageMeta({
  title: 'About Tavnit Technologies | Software Engineering Company',
  description:
    'Tavnit Technologies is a systems architecture and software engineering company. Learn what the name means, how we work and the principles behind our engineering.',
  path: '/studio/',
});

export default function StudioPage() {
  return (
    <SiteShell>
      <JsonLd
        data={breadcrumbs([
          { name: 'Home', path: '/' },
          { name: 'Studio', path: '/studio/' },
        ])}
      />
      <PageHero
        crumbs={[{ label: 'Home', href: '/' }, { label: 'Studio' }]}
        label="Studio"
        heading="An Engineering Company."
        intro="Tavnit Technologies is a systems architecture and software engineering company. We design, build and run the software that businesses depend on, and we work remotely with clients anywhere."
      />

      <Section tone="alt" space="md" labelledBy="name-title">
        <div className="grid gap-8 md:grid-cols-12">
          <Drop as="h2" id="name-title" className="h2 md:col-span-4" text="What Tavnit means." />
          <div className="md:col-span-7 md:col-start-6">
            <p className="lead max-w-2xl text-muted">
              Tavnit is a Hebrew word meaning pattern or blueprint. It describes how we work: every
              system starts as a design, and the design comes before the code.
            </p>
          </div>
        </div>
      </Section>

      <Section space="md" labelledBy="beliefs-title">
        <Drop as="h2" id="beliefs-title" className="h2 max-w-3xl" text="What we hold to." />
        <dl className="mt-12 grid gap-x-16 gap-y-10 md:grid-cols-2">
          {principles.map((p) => (
            <div key={p.title} className="rule-top relative pt-6" data-ruled>
              <Drop as="dt" by="word" className="h3" text={p.title} />
              <dd className="mt-3 max-w-lg text-muted">{p.body}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Remote />
      <ClosingCta />
    </SiteShell>
  );
}
