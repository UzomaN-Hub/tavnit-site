import type { Metadata } from 'next';
import { pageMeta } from '@/lib/page-meta';
import { SiteShell } from '@/components/layout/SiteShell';
import { Band } from '@/components/home/Band';
import { Capabilities } from '@/components/home/Capabilities';
import { ClosingCta } from '@/components/home/ClosingCta';
import { Faq } from '@/components/home/Faq';
import { Hero } from '@/components/home/Hero';
import { Industries } from '@/components/home/Industries';
import { Intro } from '@/components/home/Intro';
import { Marquee } from '@/components/home/Marquee';
import { Remote } from '@/components/home/Remote';
import { Testimonials } from '@/components/home/Testimonials';
import { Websites } from '@/components/home/Websites';
import { JsonLd } from '@/components/seo/JsonLd';
import { homeFaq } from '@/config/faq';
import { faqPage } from '@/lib/jsonld';
import { Principles } from '@/components/home/Principles';
import { Process } from '@/components/home/Process';

export const metadata: Metadata = pageMeta({
  title: 'Systems Architecture and Software Engineering | Tavnit',
  description:
    'Tavnit Technologies is a systems architecture and software engineering company. Custom software, cloud infrastructure, integrations and system recovery.',
  path: '/',
});

export default function Home() {
  return (
    <SiteShell headerTone="dark">
      <JsonLd data={faqPage(homeFaq)} />
      <Hero />
      <Marquee />
      <Intro />
      <Capabilities />
      <Websites />
      <Industries />
      <Process />
      <Principles />
      <Band />
      <Remote />
      <Testimonials />
      <Faq />
      <ClosingCta />
    </SiteShell>
  );
}
