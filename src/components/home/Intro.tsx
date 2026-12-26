import { Picture } from '@/components/ui/Picture';
import { Section } from '@/components/layout/Section';
import { Drop } from '@/components/ui/Drop';

export function Intro() {
  return (
    <Section space="lg" labelledBy="intro-title" grid>
      <div className="grid items-center gap-12 md:grid-cols-12 md:gap-8">
        <div className="md:col-span-6">
          <p className="label-mono text-accent">What we do</p>
          <Drop
            as="h2"
            id="intro-title"
            className="h2-xl mt-5"
            text="Software that runs the business, built to last."
          />
          <p className="lead mt-7 max-w-xl text-muted">
            Most failures in software are decided early, in how the system is shaped. We start with
            the architecture: how data moves, where services meet and what happens when something
            breaks. Then we build it, deploy it and keep it running.
          </p>
          <p className="lead mt-5 max-w-xl text-muted">
            The people who design your system are the people who build it, so what was agreed is
            what ships.
          </p>
        </div>
        <div className="md:col-span-5 md:col-start-8">
          <div className="crop">
            <div className="frame-img aspect-[4/5]" data-clip>
              <Picture
                widths={[800, 1300, 2000]}
                name="systems-cubes"
                width={2000}
                height={2000}
                alt="Rows of dark metal blocks joined by glowing lines, like connected systems"
                sizes="(min-width: 768px) 700px, 100vw"
              />
            </div>
          </div>
          <p className="label-mono mt-4 text-subtle">Connected systems, modelled</p>
        </div>
      </div>
    </Section>
  );
}
