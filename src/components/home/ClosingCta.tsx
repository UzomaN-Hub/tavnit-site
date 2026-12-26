import { Button } from '@/components/ui/Button';
import { Section } from '@/components/layout/Section';
import { Drop } from '@/components/ui/Drop';

export function ClosingCta() {
  return (
    <Section space="lg" labelledBy="cta-title" grid>
      <div className="max-w-3xl">
        <Drop as="h2" id="cta-title" className="h2-xl" text="Tell us what needs to be built." />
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
