import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ClosingCta } from '@/components/home/ClosingCta';
import { Section } from '@/components/layout/Section';
import { SiteShell } from '@/components/layout/SiteShell';
import { PageHero } from '@/components/pages/PageHero';
import { StickyCta } from '@/components/pages/StickyCta';
import { JsonLd } from '@/components/seo/JsonLd';
import { Button } from '@/components/ui/Button';
import { Drop } from '@/components/ui/Drop';
import { FaqList } from '@/components/ui/FaqList';
import { capabilities } from '@/config/capabilities';
import { cities, cityBySlug } from '@/config/cities';
import { emailUrl, whatsappUrl } from '@/config/site';
import { breadcrumbs, faqPage, service } from '@/lib/jsonld';
import { pageMeta } from '@/lib/page-meta';

export const dynamicParams = false;

export function generateStaticParams() {
  return cities.map((c) => ({ city: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ city: string }>;
}): Promise<Metadata> {
  const { city } = await params;
  const c = cityBySlug(city);
  if (!c) return {};
  return pageMeta({
    title: c.seoTitle,
    description: c.seoDescription,
    path: `/nigeria/${c.slug}/`,
  });
}

const workingWith = [
  {
    t: 'Remote, by design',
    d: 'We work with clients by video call, phone and WhatsApp, so you do not need to travel or find a meeting room.',
  },
  {
    t: 'Written plans',
    d: 'Scope, stages and decisions are written down and shared, so you always know what is being built and why.',
  },
  {
    t: 'Fast replies',
    d: 'We reply within 5 minutes between 6am and 10pm WAT. Messages sent overnight are answered first thing.',
  },
];

export default async function CityPage({ params }: { params: Promise<{ city: string }> }) {
  const { city } = await params;
  const c = cityBySlug(city);
  if (!c) notFound();

  const ordered = [
    ...c.lead.map((s) => capabilities.find((x) => x.slug === s)),
    ...capabilities.filter((x) => !c.lead.includes(x.slug)),
  ].filter((x) => x !== undefined);
  const others = cities.filter((x) => x.slug !== c.slug);

  return (
    <SiteShell>
      <JsonLd
        data={[
          breadcrumbs([
            { name: 'Home', path: '/' },
            { name: 'Nigeria', path: '/nigeria/' },
            { name: c.name, path: `/nigeria/${c.slug}/` },
          ]),
          service({
            name: `Software and website development in ${c.name}`,
            description: c.seoDescription,
            path: `/nigeria/${c.slug}/`,
            city: c.name,
          }),
          faqPage(c.faq),
        ]}
      />
      <PageHero
        crumbs={[
          { label: 'Home', href: '/' },
          { label: 'Nigeria', href: '/nigeria/' },
          { label: c.name },
        ]}
        label={c.name}
        heading={c.heading}
        intro={c.intro}
      >
        <Button href="/start/">Start a project</Button>
        <Button href={whatsappUrl()} variant="whatsapp">
          WhatsApp or call
        </Button>
        <Button href={emailUrl()} variant="outline">
          Email us
        </Button>
      </PageHero>

      <Section tone="alt" space="md" labelledBy="asks-title">
        <div className="grid gap-7 md:grid-cols-12 md:gap-8">
          <Drop
            as="h2"
            id="asks-title"
            className="h2 md:col-span-4"
            text={`What ${c.name} businesses ask for.`}
          />
          <ul className="md:col-span-8">
            {c.asks.map((a) => (
              <li key={a.t} className="rule-top relative grid gap-2 py-6 md:grid-cols-2 md:gap-8">
                <Drop as="h3" by="word" className="h3" text={a.t} />
                <p className="text-muted">{a.d}</p>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <Section space="md" labelledBy="what-title">
        <div className="grid gap-7 md:grid-cols-12 md:gap-8">
          <Drop as="h2" id="what-title" className="h2 md:col-span-4" text="What we build." />
          <ul className="md:col-span-8">
            {ordered.map((cap) => (
              <li key={cap.slug} className="rule-top relative">
                <Link
                  href={`/capabilities/${cap.slug}/`}
                  className="group grid gap-2 py-6 md:grid-cols-2 md:gap-8"
                >
                  <h3 className="h3 group-hover:underline group-hover:decoration-accent group-hover:decoration-[1.5px] group-hover:underline-offset-8">
                    {cap.title}
                  </h3>
                  <p className="text-muted">{cap.summary}</p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <Section tone="dark" space="md" labelledBy="working-title" grid>
        <div className="grid gap-7 md:grid-cols-12 md:gap-8">
          <Drop
            as="h2"
            id="working-title"
            className="h2 md:col-span-4"
            text={`Working with you in ${c.name}.`}
          />
          <ul className="md:col-span-8">
            {workingWith.map((w) => (
              <li key={w.t} className="rule-top relative grid gap-2 py-6 md:grid-cols-8 md:gap-8">
                <h3 className="h3 md:col-span-3">{w.t}</h3>
                <p className="max-w-xl text-d-muted md:col-span-5">{w.d}</p>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <Section tone="alt" space="md" labelledBy="faq-title">
        <div className="grid gap-8 md:grid-cols-12 md:gap-8">
          <Drop as="h2" id="faq-title" className="h2 md:col-span-4" text="Common questions." />
          <div className="md:col-span-8">
            <FaqList items={c.faq} prefix="city" />
          </div>
        </div>
      </Section>

      <Section space="sm" labelledBy="other-title">
        <h2 id="other-title" className="label-mono text-muted">
          Other cities in Nigeria
        </h2>
        <ul className="mt-6 grid gap-x-8 md:grid-cols-3">
          {others.map((o) => (
            <li key={o.slug} className="rule-top relative">
              <Link
                href={`/nigeria/${o.slug}/`}
                className="block py-5 font-display text-lg font-semibold tracking-tight hover:underline hover:decoration-accent hover:decoration-[1.5px] hover:underline-offset-8"
              >
                {o.name}
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      <ClosingCta />
      <StickyCta />
    </SiteShell>
  );
}
