import { Button } from '@/components/ui/Button';
import { whatsappUrl } from '@/config/site';
import { HeroStack } from './HeroStack';

const lines = ['We Engineer', 'Software', 'Systems.'];

export function Hero() {
  return (
    <section
      data-hero
      aria-labelledby="hero-title"
      className="hero-bg grid-bg on-dark overflow-hidden text-d-text"
    >
      <div className="wrap grid items-center gap-10 pb-16 pt-32 md:min-h-[44rem] md:grid-cols-12 md:gap-6 md:pb-20 md:pt-36">
        <div className="md:col-span-7">
          <p
            className="label-mono hero-fade text-d-muted"
            style={{ '--d': 0 } as React.CSSProperties}
          >
            Systems architecture and software engineering
          </p>
          <h1 id="hero-title" className="h1 mt-6">
            {lines.map((l, i) => (
              <span key={l}>
                <span className="reveal-line" style={{ '--i': i } as React.CSSProperties}>
                  <span>{l}</span>
                </span>
                {i < lines.length - 1 ? ' ' : null}
              </span>
            ))}
          </h1>
          <p
            className="lead hero-fade mt-7 max-w-xl text-d-muted"
            style={{ '--d': 250 } as React.CSSProperties}
          >
            Tavnit Technologies designs, builds and runs the software that businesses depend on.
            That covers large platforms, cloud infrastructure and integrations, and the websites
            that put a growing business in front of its customers.
          </p>
          <div
            className="hero-fade mt-9 flex flex-wrap items-center gap-3"
            style={{ '--d': 400 } as React.CSSProperties}
          >
            <Button href="/start/" tone="dark">
              Start a project
            </Button>
            <Button href={whatsappUrl()} variant="whatsapp" tone="dark">
              Message us on WhatsApp
            </Button>
          </div>
          <p
            className="hero-fade mt-5 font-mono text-xs tracking-wide text-d-muted"
            style={{ '--d': 500 } as React.CSSProperties}
          >
            Replies within 5 minutes, 6am to 10pm West Africa Time.
          </p>
        </div>
        <div className="hero-fade md:col-span-5" style={{ '--d': 200 } as React.CSSProperties}>
          <HeroStack />
        </div>
      </div>
    </section>
  );
}
