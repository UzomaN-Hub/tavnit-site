import type { Metadata } from 'next';
import { SiteShell } from '@/components/layout/SiteShell';
import { Brief } from '@/components/home/Brief';
import { Capabilities } from '@/components/home/Capabilities';
import { ClosingCta } from '@/components/home/ClosingCta';
import { Faq } from '@/components/home/Faq';
import { Hero } from '@/components/home/Hero';
import { Positioning } from '@/components/home/Positioning';
import { Principles } from '@/components/home/Principles';
import { Process } from '@/components/home/Process';

export const metadata: Metadata = {
  title: 'Systems Architecture and Software Engineering | Tavnit',
  description:
    'Tavnit Technologies is a systems architecture and software engineering company. Custom software, cloud infrastructure, integrations and system recovery.',
};

// Sections that need facts from Uzoma are intentionally absent until supplied:
// industries served, markets and working model, testimonials (real only).
export default function Home() {
  return (
    <SiteShell headerTone="dark">
      <Hero />
      <Brief />
      <Positioning />
      <Capabilities />
      <Process />
      <Principles />
      <Faq />
      <ClosingCta />
    </SiteShell>
  );
}
