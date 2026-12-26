import { Fragment } from 'react';
import { Button } from '@/components/ui/Button';
import { Container } from '@/components/layout/Container';
import { HeroPoster } from './HeroPoster';

const lines = ['We engineer', 'software', 'systems.'];

export function Hero() {
  return (
    <section className="hero-bg on-dark text-d-text" aria-labelledby="hero-title">
      <Container className="grid items-center gap-12 pb-20 pt-32 md:min-h-[min(100svh,60rem)] md:grid-cols-12 md:gap-8 md:pb-24 md:pt-36">
        <div className="md:col-span-6 lg:col-span-6">
          <h1 id="hero-title" className="h1">
            {lines.map((line, i) => (
              <Fragment key={line}>
                <span className="reveal-line">
                  <span style={{ '--i': i } as React.CSSProperties}>{line}</span>
                </span>
                {i < lines.length - 1 ? ' ' : null}
              </Fragment>
            ))}
          </h1>
          <p className="lead mt-8 max-w-xl text-d-muted">
            Tavnit Technologies is a systems architecture and software engineering company. We
            design, build, rescue and run custom software: platforms and web applications, cloud
            infrastructure, API integrations and automation, and the repair and modernisation of
            existing systems.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
            <Button href="/start/" tone="dark">
              Start a project
            </Button>
            <Button href="/capabilities/" tone="dark" variant="secondary">
              See capabilities
            </Button>
          </div>
        </div>
        <div className="md:col-span-6">
          <HeroPoster />
        </div>
      </Container>
    </section>
  );
}
