import { Button } from '@/components/ui/Button';
import { Picture } from '@/components/ui/Picture';
import { Section } from '@/components/layout/Section';
import { processSteps as steps } from '@/config/process';
import { Drop } from '@/components/ui/Drop';

export function Process() {
  return (
    <Section space="md" labelledBy="process-title">
      <div className="grid gap-12 md:grid-cols-12 md:gap-8">
        <div className="md:col-span-4">
          <Drop as="h2" id="process-title" className="h2" text="How an engagement runs." />
          <div className="mt-8">
            <Button href="/approach/" variant="secondary">
              Read our approach
            </Button>
          </div>
          <div className="crop mt-12">
            <div className="frame-img aspect-[4/3]" data-clip>
              <Picture
                widths={[640, 1000, 1500]}
                name="meeting"
                width={1600}
                height={1067}
                alt="A project briefing around a meeting table with laptops open"
                sizes="(min-width: 768px) 520px, 100vw"
              />
            </div>
          </div>
        </div>
        <ol className="md:col-span-8">
          {steps.map((s) => (
            <li
              key={s.name}
              className="grid gap-3 border-t border-ink/25 py-8 first:border-t-0 first:pt-0 md:grid-cols-8 md:gap-8"
            >
              <Drop by="word" as="h3" className="h3 md:col-span-2" text={s.name} />
              <p className="max-w-xl md:col-span-6">{s.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  );
}
