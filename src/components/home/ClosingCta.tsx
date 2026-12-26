import { Button } from '@/components/ui/Button';
import { Section } from '@/components/layout/Section';

export function ClosingCta() {
  return (
    <Section space="lg" labelledBy="cta-title" grid>
      <div className="max-w-3xl">
        <h2 id="cta-title" data-lines className="h2-xl">
          Tell us what needs to be built.
        </h2>
        <p className="lead mt-6 max-w-xl text-muted">
          Describe the system, the problem, or the software you inherited. We will come back with
          questions and a plan.
        </p>
        <div className="mt-9">
          <Button href="/start/" variant="ink">
            Start a project
          </Button>
        </div>
      </div>
    </Section>
  );
}
