import { Section } from '@/components/layout/Section';

export function Brief() {
  return (
    <Section space="lg" labelledBy="brief-title">
      <div className="grid gap-10 md:grid-cols-12 md:gap-8">
        <h2 id="brief-title" className="h2 md:col-span-7">
          Engineering that starts with architecture.
        </h2>
        <div className="space-y-6 md:col-span-5 md:pt-3">
          <p className="lead">
            Tavnit Technologies designs, builds, rescues and runs software systems for businesses.
            Every engagement begins with the architecture: how data moves, where the system can
            fail, and how it will be operated after launch.
          </p>
          <p className="text-muted">
            That discipline is what lets software hold up as a business grows. The name Tavnit means
            pattern or blueprint, and the work follows one.
          </p>
        </div>
      </div>
    </Section>
  );
}
