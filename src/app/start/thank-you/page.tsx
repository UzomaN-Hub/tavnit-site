import type { Metadata } from 'next';
import { pageMeta } from '@/lib/page-meta';
import { Container } from '@/components/layout/Container';
import { SiteShell } from '@/components/layout/SiteShell';
import { LeadEvent } from '@/components/start/LeadEvent';
import { Button } from '@/components/ui/Button';
import { emailUrl, site, whatsappUrl } from '@/config/site';

export const metadata: Metadata = pageMeta({
  title: 'Request Received | Tavnit Technologies',
  description: 'Thank you. We have your request and will reply shortly.',
  path: '/start/thank-you/',
  noindex: true,
});

export default function ThankYouPage() {
  return (
    <SiteShell>
      <LeadEvent />
      <section aria-labelledby="thanks-title" className="grid-bg on-paper bg-bg py-14 md:py-20">
        <Container>
          <p className="label-mono text-muted">Request received</p>
          <h1 id="thanks-title" className="h1 mt-4">
            Thank You.
          </h1>
          <p className="lead mt-6 max-w-2xl text-muted">
            We have your request and a person will read it. We reply within {site.replyTime},
            between 6am and 10pm WAT. Messages sent overnight are answered first thing in the
            morning.
          </p>
          <ul className="mt-8 max-w-2xl list-disc space-y-2 pl-5 text-muted">
            <li>A confirmation is on its way to your inbox.</li>
            <li>We will ask any questions we need answered, then suggest a plan.</li>
            <li>You can reply to the confirmation email to add details.</li>
          </ul>
          <div className="mt-10 flex flex-wrap gap-4">
            <Button href={whatsappUrl()} variant="whatsapp">
              WhatsApp or call
            </Button>
            <Button href={emailUrl()} variant="outline">
              Email us
            </Button>
            <Button href="/capabilities/" variant="secondary">
              See our capabilities
            </Button>
          </div>
        </Container>
      </section>
    </SiteShell>
  );
}
