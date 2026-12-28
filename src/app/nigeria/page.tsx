import type { Metadata } from 'next';
import Link from 'next/link';
import { ClosingCta } from '@/components/home/ClosingCta';
import { Section } from '@/components/layout/Section';
import { SiteShell } from '@/components/layout/SiteShell';
import { PageHero } from '@/components/pages/PageHero';
import { JsonLd } from '@/components/seo/JsonLd';
import { Drop } from '@/components/ui/Drop';
import { cities } from '@/config/cities';
import { breadcrumbs } from '@/lib/jsonld';
import { pageMeta } from '@/lib/page-meta';

export const metadata: Metadata = pageMeta({
  title: 'Software and Website Development in Nigeria | Tavnit',
  description:
    'Tavnit Technologies builds custom software, integrations and websites for businesses across Nigeria, working remotely. Find the page for your city.',
  path: '/nigeria/',
});

export default function NigeriaIndex() {
  return (
    <SiteShell>
      <JsonLd
        data={breadcrumbs([
          { name: 'Home', path: '/' },
          { name: 'Nigeria', path: '/nigeria/' },
        ])}
      />
      <PageHero
        crumbs={[{ label: 'Home', href: '/' }, { label: 'Nigeria' }]}
        label="Nigeria"
        heading="Software Development for Businesses Across Nigeria."
        intro="Tavnit Technologies works with companies and organisations across Nigeria. We build custom software, connect the systems you already use and design websites that bring in clients. Everything is done remotely, by video call, phone and WhatsApp."
      />
      <Section tone="alt" space="md" labelledBy="cities-title">
        <h2 id="cities-title" className="sr-only">
          Cities
        </h2>
        <ul>
          {cities.map((c) => (
            <li key={c.slug} className="rule-top relative">
              <Link
                href={`/nigeria/${c.slug}/`}
                className="group grid gap-4 py-8 md:grid-cols-12 md:gap-8 md:py-10"
              >
                <Drop
                  as="h3"
                  by="word"
                  className="h2 md:col-span-6 group-hover:underline group-hover:decoration-accent group-hover:decoration-[1.5px] group-hover:underline-offset-8"
                  text={c.name}
                />
                <div className="md:col-span-5 md:col-start-8">
                  <p className="max-w-xl text-muted">{c.asks.map((a) => a.t).join(', ')}.</p>
                  <span className="link mt-4">{`Software and websites in ${c.name}`}</span>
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
