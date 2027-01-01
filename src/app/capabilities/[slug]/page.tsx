import type { Metadata } from 'next';
import { pageMeta } from '@/lib/page-meta';
import { JsonLd } from '@/components/seo/JsonLd';
import { breadcrumbs, faqPage, service } from '@/lib/jsonld';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ClosingCta } from '@/components/home/ClosingCta';
import { Section } from '@/components/layout/Section';
import { SiteShell } from '@/components/layout/SiteShell';
import { PageHero } from '@/components/pages/PageHero';
import { StickyCta } from '@/components/pages/StickyCta';
import { Button } from '@/components/ui/Button';
import { Drop } from '@/components/ui/Drop';
import { FaqList } from '@/components/ui/FaqList';
import { capabilities, capabilityBySlug } from '@/config/capabilities';
import { processSteps } from '@/config/process';
import { emailUrl, whatsappUrl } from '@/config/site';

export const dynamicParams = false;

export function generateStaticParams() {
  return capabilities.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const c = capabilityBySlug(slug);
  if (!c) return {};
  return pageMeta({
    title: c.seoTitle,
    description: c.seoDescription,
    path: `/capabilities/${c.slug}/`,
  });
}

export default async function CapabilityPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const c = capabilityBySlug(slug);
  if (!c) notFound();
  const related = c.related.map((s) => capabilityBySlug(s)).filter((x) => x !== undefined);

  return (
    <SiteShell>
      <JsonLd
        data={[
          breadcrumbs([
            { name: 'Home', path: '/' },
            { name: 'Capabilities', path: '/capabilities/' },
            { name: c.title, path: `/capabilities/${c.slug}/` },
          ]),
          service({
            name: c.title,
            description: c.seoDescription,
            path: `/capabilities/${c.slug}/`,
          }),
          faqPage(c.faq),
        ]}
      />
      <PageHero
        crumbs={[
          { label: 'Home', href: '/' },
          { label: 'Capabilities', href: '/capabilities/' },
          { label: c.title },
        ]}
        label="Capability"
        heading={c.heading}
        intro={c.intro}
      >
        <Button href={`/start/?capability=${c.slug}`}>Start a project</Button>
        <Button href={whatsappUrl()} variant="whatsapp">
          WhatsApp or call
        </Button>
        <Button href={emailUrl()} variant="outline">
          Email us
        </Button>
      </PageHero>

      <Section tone="alt" space="md" labelledBy="who-title">
        <div className="grid gap-8 md:grid-cols-12">
          <Drop as="h2" id="who-title" className="h2 md:col-span-4" text="Who this is for." />
          <p className="lead max-w-2xl text-muted md:col-span-7 md:col-start-6">{c.who}</p>
        </div>
      </Section>

      <Section space="md" labelledBy="deliver-title">
        <div className="grid gap-7 md:grid-cols-12 md:gap-8">
          <Drop as="h2" id="deliver-title" className="h2 md:col-span-4" text="What we deliver." />
          <ul className="md:col-span-8">
            {c.deliver.map((d) => (
              <li key={d.t} className="rule-top relative grid gap-2 py-6 md:grid-cols-2 md:gap-8">
                <Drop as="h3" by="word" className="h3" text={d.t} />
                <p className="text-muted">{d.d}</p>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <Section tone="dark" space="md" labelledBy="runs-title" grid>
        <div className="grid gap-7 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-4">
            <Drop as="h2" id="runs-title" className="h2" text="How the work runs." />
            <div className="mt-8">
              <Button href="/approach/" variant="secondary" tone="dark">
                Read our approach
              </Button>
            </div>
          </div>
          <ol className="md:col-span-8">
            {processSteps.map((s) => (
              <li
                key={s.name}
                className="rule-top relative grid gap-2 py-6 md:grid-cols-8 md:gap-8"
              >
                <h3 className="h3 md:col-span-2">{s.name}</h3>
                <p className="max-w-xl text-d-muted md:col-span-6">{s.receive}</p>
              </li>
            ))}
          </ol>
        </div>
      </Section>

      <Section tone="alt" space="md" labelledBy="faq-title">
        <div className="grid gap-8 md:grid-cols-12 md:gap-8">
          <Drop as="h2" id="faq-title" className="h2 md:col-span-4" text="Common questions." />
          <div className="md:col-span-8">
            <FaqList items={c.faq} prefix="cap" />
          </div>
        </div>
      </Section>

      <Section space="sm" labelledBy="related-title">
        <h2 id="related-title" className="label-mono text-muted">
          Related capabilities
        </h2>
        <ul className="mt-6 grid gap-x-8 md:grid-cols-3">
          {related.map((r) => (
            <li key={r.slug} className="rule-top relative">
              <Link
                href={`/capabilities/${r.slug}/`}
                className="block py-5 font-display text-lg font-semibold tracking-tight hover:underline hover:decoration-accent hover:decoration-[1.5px] hover:underline-offset-8"
              >
                {r.title}
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      <ClosingCta />
      <StickyCta capability={c.slug} />
    </SiteShell>
  );
}
