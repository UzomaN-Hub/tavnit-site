import type { Metadata } from 'next';
import { pageMeta } from '@/lib/page-meta';
import { Suspense } from 'react';
import { Container } from '@/components/layout/Container';
import { SiteShell } from '@/components/layout/SiteShell';
import { StartForm } from '@/components/start/StartForm';
import { Button } from '@/components/ui/Button';
import { emailUrl, site, whatsappUrl } from '@/config/site';

export const metadata: Metadata = pageMeta({
  title: 'Start a Project | Tavnit Technologies',
  description:
    'Tell Tavnit Technologies what you need built. Three short steps, and a person replies within minutes between 6am and 10pm WAT.',
  path: '/start/',
});

export default function StartPage() {
  return (
    <SiteShell>
      <section
        aria-labelledby="start-title"
        className="grid-bg on-paper bg-bg pb-12 pt-9 md:pb-16 md:pt-11"
      >
        <Container>
          <div className="grid gap-8 md:grid-cols-12 md:gap-8">
            <div className="md:col-span-5">
              <p className="label-mono text-muted">Start a project</p>
              <h1 id="start-title" className="h1 mt-4">
                Tell Us What Needs Building.
              </h1>
              <p className="lead mt-6 text-muted">
                Three short steps. A person reads every request and replies within {site.replyTime},
                between 6am and 10pm WAT.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Button href={whatsappUrl()} variant="whatsapp">
                  WhatsApp or call
                </Button>
                <Button href={emailUrl()} variant="outline">
                  Email us
                </Button>
              </div>
              <noscript>
                <p className="mt-6 text-muted">
                  The form needs JavaScript. You can reach us on WhatsApp, by phone or by email
                  instead.
                </p>
              </noscript>
            </div>
            <div className="md:col-span-6 md:col-start-7">
              <Suspense fallback={<p className="text-muted">Loading the form.</p>}>
                <StartForm />
              </Suspense>
            </div>
          </div>
        </Container>
      </section>
    </SiteShell>
  );
}
