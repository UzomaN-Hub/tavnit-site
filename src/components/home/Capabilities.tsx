import Link from 'next/link';
import { capabilities } from '@/config/capabilities';
import { Button } from '@/components/ui/Button';
import { Section } from '@/components/layout/Section';

export function Capabilities() {
  return (
    <Section space="md" labelledBy="capabilities-title">
      <div className="mb-14 flex flex-wrap items-end justify-between gap-6">
        <h2 id="capabilities-title" className="h2 max-w-2xl">
          What we build and run.
        </h2>
        <Button href="/capabilities/" variant="secondary">
          All capabilities
        </Button>
      </div>
      <ul className="border-b border-line">
        {capabilities.map((c, i) => (
          <li key={c.slug} className="border-t border-line">
            <Link
              href={`/capabilities/${c.slug}/`}
              className="group grid gap-4 py-8 md:grid-cols-12 md:gap-8 md:py-10"
            >
              <h3
                className={`${i === 0 ? 'h2' : 'h3'} md:col-span-6 group-hover:underline group-hover:decoration-accent group-hover:decoration-[1.5px] group-hover:underline-offset-8`}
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
