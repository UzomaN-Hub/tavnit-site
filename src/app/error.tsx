'use client';

import { Container } from '@/components/layout/Container';
import { Button } from '@/components/ui/Button';
import { site, whatsappUrl } from '@/config/site';

/** Shown when a page fails while running. Apologises without blame and offers a way forward. */
export default function ErrorPage({ reset }: { error: Error; reset: () => void }) {
  return (
    <main id="main" className="bg-bg">
      <Container className="py-28 md:py-40">
        <h1 className="h1">Something went wrong.</h1>
        <p className="lead mt-6 max-w-xl text-muted">
          We are sorry. The page could not load. Reloading usually fixes it, and if it does not you
          can reach us directly.
        </p>
        <div className="mt-10 flex flex-wrap gap-4">
          <Button onClick={reset}>Reload</Button>
          <Button href={whatsappUrl()} variant="whatsapp">
            Message us on WhatsApp
          </Button>
          <Button href={`tel:${site.phoneTel}`} variant="secondary">
            Call us
          </Button>
        </div>
      </Container>
    </main>
  );
}
