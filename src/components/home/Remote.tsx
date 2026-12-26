import { Button } from '@/components/ui/Button';
import { Section } from '@/components/layout/Section';
import { DropText } from '@/components/ui/Drop';
import { site, whatsappUrl } from '@/config/site';

export function Remote() {
  return (
    <Section tone="dark" space="lg" labelledBy="remote-title" grid>
      <div className="grid gap-12 md:grid-cols-12 md:gap-8">
        <div className="md:col-span-7">
          <p className="label-mono text-d-accent">Reach</p>
          <h2 id="remote-title" data-drop className="h2-xl drop-run mt-5">
            <span className="sr-only">We work remotely, with clients anywhere.</span>
            <DropText text="We work " />
            <span className="em-word" aria-hidden="true">
              <DropText text="remotely" offset={8} />
            </span>
            <DropText text=", with clients anywhere." offset={16} />
          </h2>
          <p className="lead mt-7 max-w-xl text-d-muted">
            Design, build and support all run over secure online channels, so you never need to
            travel to us. Clients across Nigeria and abroad work with us by message, call and a
            shared project board.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-3">
            <Button href={whatsappUrl()} variant="whatsapp" tone="dark">
              Message us on WhatsApp
            </Button>
            <Button href={`tel:${site.phoneTel}`} variant="outline" tone="dark">
              Call us
            </Button>
          </div>
          <div className="mt-3">
            <Button href="/start/" variant="secondary" tone="dark">
              Or use the project form
            </Button>
          </div>
        </div>
        <dl className="md:col-span-4 md:col-start-9">
          <div className="rule-top relative py-5" data-ruled>
            <dt className="label-mono text-d-muted">Reply time</dt>
            <dd className="h3 mt-2">Within 5 minutes</dd>
          </div>
          <div className="rule-top relative py-5" data-ruled>
            <dt className="label-mono text-d-muted">Hours</dt>
            <dd className="h3 mt-2">6am to 10pm WAT</dd>
          </div>
          <div className="rule-top relative py-5" data-ruled>
            <dt className="label-mono text-d-muted">Outside those hours</dt>
            <dd className="mt-2 text-d-muted">
              Messages sent overnight are answered first thing the next morning.
            </dd>
          </div>
        </dl>
      </div>
    </Section>
  );
}
