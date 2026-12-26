import Link from 'next/link';
import { capabilities } from '@/config/capabilities';
import { Button } from '@/components/ui/Button';
import { Section } from '@/components/layout/Section';

export function Capabilities() {
  return (
    <Section tone="alt" space="md" labelledBy="capabilities-title">
      <div className="mb-14 flex flex-wrap items-end justify-between gap-6">
        <h2 id="capabilities-title" data-lines className="h2 max-w-2xl">
          What we build and run.
        </h2>
        <Button href="/capabilities/" variant="secondary">
          All capabilities
        </Button>
      </div>
      <ul>
        {capabilities.map((c) => (
          <li key={c.slug} className="relative">
            <span className="rule absolute inset-x-0 top-0" data-rule />
            <Link
              href={`/capabilities/${c.slug}/`}
              className="group grid gap-4 py-6 md:grid-cols-12 md:gap-8 md:py-8"
            >
              <h3
                className={`h3 md:col-span-6 group-hover:underline group-hover:decoration-accent group-hover:decoration-[1.5px] group-hover:underline-offset-8`}
              >
                {c.title}
              </h3>
              <p className="max-w-xl text-muted md:col-span-5 md:col-start-8">{c.summary}</p>
            </Link>
          </li>
        ))}
      </ul>
    </Section>
  );
}
