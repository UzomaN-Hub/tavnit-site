import { Section } from '@/components/layout/Section';
import { principles } from '@/config/principles';
import { Drop } from '@/components/ui/Drop';

export function Principles() {
  return (
    <Section tone="alt" space="md" labelledBy="principles-title">
      <Drop as="h2" id="principles-title" className="h2 max-w-3xl" text="Working principles." />
      <dl className="mt-14 grid gap-x-16 gap-y-10 md:grid-cols-2">
        {principles.map((p) => (
          <div key={p.title} className="border-t border-line pt-6">
            <Drop by="word" as="dt" className="h3" text={p.title} />
            <dd className="mt-3 max-w-lg text-muted">{p.body}</dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
