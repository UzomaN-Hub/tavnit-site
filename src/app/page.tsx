import type { Metadata } from 'next';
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
import { Websites } from '@/components/home/Websites';
import { Principles } from '@/components/home/Principles';
import { Process } from '@/components/home/Process';

export const metadata: Metadata = {
  title: 'Systems Architecture and Software Engineering | Tavnit',
  description:
    'Tavnit Technologies is a systems architecture and software engineering company. Custom software, cloud infrastructure, integrations and system recovery.',
};

// Testimonials stay absent until real ones are supplied.
export default function Home() {
  return (
    <SiteShell headerTone="dark">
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
      <Faq />
      <ClosingCta />
    </SiteShell>
  );
}
