import { Button } from '@/components/ui/Button';
import { Section } from '@/components/layout/Section';
import { whatsappUrl } from '@/config/site';

export function ClosingCta() {
  return (
    <Section space="lg" labelledBy="cta-title">
      <div className="max-w-4xl">
        <h2 id="cta-title" className="h1">
          Tell us what needs to be built.
        </h2>
        <p className="lead mt-8 max-w-2xl text-muted">
          Describe the system, the problem, or the software you inherited. We will come back with
          questions and a plan.
        </p>
        <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
          <Button href="/start/">Start a project</Button>
          <a
            href={whatsappUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center px-0.5 underline decoration-[1.5px] underline-offset-4 transition-all hover:decoration-[3px] hover:underline-offset-[5px]"
          >
            Message us on WhatsApp
          </a>
        </div>
      </div>
    </Section>
  );
}
