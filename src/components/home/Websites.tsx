import { Button } from '@/components/ui/Button';
import { Picture } from '@/components/ui/Picture';
import { Section } from '@/components/layout/Section';
import { Drop } from '@/components/ui/Drop';

const points = [
  [
    'Fast on any phone',
    'Pages that open quickly on mobile data, because most of your customers are on a phone.',
  ],
  [
    'Found on Google',
    'Search-ready structure and content, so people looking for what you offer can find you.',
  ],
  [
    'Built to grow',
    'The same engineering as our larger systems, so adding a booking tool, a shop or a portal later needs no rebuild.',
  ],
] as const;

export function Websites() {
  return (
    <Section space="md" labelledBy="web-title">
      <div className="grid items-stretch gap-12 md:grid-cols-12 md:gap-8">
        <div className="order-2 self-stretch md:order-1 md:col-span-6">
          <div className="crop h-full">
            <div
              className="frame-img aspect-[4/3] md:aspect-auto md:h-full md:min-h-[32rem]"
              data-clip
            >
              <Picture
                widths={[900, 1500, 2200]}
                name="salon-pos"
                width={1600}
                height={1067}
                alt="A salon owner taking a card payment from a customer on a tablet till"
                sizes="(min-width: 768px) 1400px, 100vw"
                className="h-full w-full object-[62%_50%]"
              />
            </div>
          </div>
        </div>
        <div className="order-1 md:order-2 md:col-span-5 md:col-start-8">
          <p className="label-mono text-accent">For growing businesses</p>
          <Drop
            as="h2"
            id="web-title"
            className="h2 mt-5"
            text="Starting out? Start with a website that works for you."
          />
          <p className="lead mt-6 max-w-xl text-muted">
            A small business needs a website that loads fast, shows up in search and brings in
            enquiries. We build these properly, at the scale you are at today.
          </p>
          <dl className="mt-8">
            {points.map(([t, d]) => (
              <div key={t} className="rule-top relative py-5" data-ruled>
                <Drop by="word" as="dt" className="h3" text={t} />
                <dd className="mt-1.5 max-w-md text-muted">{d}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-6">
            <Button href="/capabilities/websites/" variant="outline">
              About our websites
            </Button>
          </div>
        </div>
      </div>
    </Section>
  );
}
