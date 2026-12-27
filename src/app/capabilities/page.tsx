import type { Metadata } from 'next';
import { pageMeta } from '@/lib/page-meta';
import { JsonLd } from '@/components/seo/JsonLd';
import { breadcrumbs } from '@/lib/jsonld';
import Link from 'next/link';
import { ClosingCta } from '@/components/home/ClosingCta';
import { Section } from '@/components/layout/Section';
import { SiteShell } from '@/components/layout/SiteShell';
import { PageHero } from '@/components/pages/PageHero';
import { Drop } from '@/components/ui/Drop';
import { capabilities } from '@/config/capabilities';

export const metadata: Metadata = pageMeta({
  title: 'Software Development and Engineering Capabilities | Tavnit',
  description:
    'What Tavnit Technologies builds and runs: custom software platforms, system architecture, cloud infrastructure, integrations, system recovery and websites.',
  path: '/capabilities/',
});

export default function CapabilitiesIndex() {
  return (
    <SiteShell>
      <JsonLd
        data={breadcrumbs([
          { name: 'Home', path: '/' },
          { name: 'Capabilities', path: '/capabilities/' },
        ])}
      />
      <PageHero
        crumbs={[{ label: 'Home', href: '/' }, { label: 'Capabilities' }]}
        label="Capabilities"
        heading="What We Build and Run."
        intro="Tavnit Technologies is a systems architecture and software engineering company. These are the six areas we work in, from custom software development to cloud infrastructure, integrations, recovery of failing systems and websites."
      />
      <Section tone="alt" space="md" labelledBy="cap-list-title">
        <h2 id="cap-list-title" className="sr-only">
          All capabilities
        </h2>
        <ul>
          {capabilities.map((c) => (
            <li key={c.slug} className="rule-top relative">
              <Link
                href={`/capabilities/${c.slug}/`}
                className="group grid gap-4 py-8 md:grid-cols-12 md:gap-8 md:py-10"
              >
                <Drop
                  as="h3"
                  by="word"
                  className="h2 md:col-span-6 group-hover:underline group-hover:decoration-accent group-hover:decoration-[1.5px] group-hover:underline-offset-8"
                  text={c.title}
                />
                <div className="md:col-span-5 md:col-start-8">
                  <p className="max-w-xl text-muted">{c.summary}</p>
                  <span className="link mt-4">View capability</span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </Section>
      <ClosingCta />
    </SiteShell>
  );
}
