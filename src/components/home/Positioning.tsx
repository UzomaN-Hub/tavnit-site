import { Section } from '@/components/layout/Section';

export function Positioning() {
  return (
    <Section tone="dark" space="lg" labelledBy="positioning-title">
      <div className="max-w-4xl">
        <h2 id="positioning-title" className="h2">
          Software fails at the architecture level long before it fails in the code.
        </h2>
        <p className="lead mt-8 max-w-2xl text-d-muted">
          Slow releases, rising costs and outages usually trace back to early decisions about
          structure, data and infrastructure. We make those decisions deliberately, write them down,
          and design each system so it can change as the business does.
        </p>
      </div>
    </Section>
  );
}
