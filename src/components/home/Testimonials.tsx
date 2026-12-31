import { Section } from '@/components/layout/Section';
import { Drop } from '@/components/ui/Drop';
import { testimonials } from '@/config/testimonials';

function initials(name: string) {
  return name
    .split(' ')
    .map((w) => w[0])
    .slice(0, 2)
    .join('');
}

/** Client quotes. The key sentence of each is set larger inside the full, unedited quote. */
export function Testimonials() {
  return (
    <Section tone="paper" space="md" labelledBy="testimonials-title" grid>
      <p className="label-mono text-accent">Client words</p>
      <Drop
        as="h2"
        id="testimonials-title"
        className="h2 mt-4 max-w-3xl"
        text="What our clients say."
      />
      <div className="mt-9 grid gap-5 md:grid-cols-3">
        {testimonials.map((t) => {
          const at = t.text.indexOf(t.highlight);
          const before = t.text.slice(0, at);
          const after = t.text.slice(at + t.highlight.length);
          return (
            <figure
              key={t.company}
              className="group relative flex flex-col rounded-[8px] border border-line bg-surface p-6 transition-[transform,border-color] duration-300 hover:-translate-y-1 hover:border-accent motion-reduce:transition-none motion-reduce:hover:translate-y-0"
            >
              <span
                aria-hidden="true"
                className="block h-9 font-display text-[5rem] font-bold leading-[0.9] text-accent"
              >
                &ldquo;
              </span>
              <blockquote className="mt-3 flex-1 text-muted">
                <p className="leading-relaxed">
                  {before}
                  <span className="font-display text-[1.15rem] font-semibold leading-snug tracking-[-0.01em] text-ink">
                    {t.highlight}
                  </span>
                  {after}
                </p>
              </blockquote>
              <figcaption className="mt-6 flex items-center gap-3 border-t border-line pt-4">
                <span
                  aria-hidden="true"
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-ink font-display text-sm font-semibold text-d-text"
                >
                  {initials(t.company)}
                </span>
                <span>
                  <span className="block font-display font-semibold text-ink">{t.company}</span>
                  <span className="label-mono block text-muted">Client</span>
                </span>
              </figcaption>
            </figure>
          );
        })}
      </div>
    </Section>
  );
}
