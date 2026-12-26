import { Picture } from '@/components/ui/Picture';

/** Full-width image band. Decorative: the heading beside it carries the meaning. */
export function Band() {
  return (
    <section aria-label="Engineering at work" className="on-dark relative bg-ink">
      <div className="frame-img h-[22rem] rounded-none md:h-[30rem]" data-clip>
        <Picture
          name="code-red"
          width={1600}
          height={900}
          alt="Source code on a dark screen with a red glow behind it"
          sizes="100vw"
        />
      </div>
      <div className="wrap pointer-events-none absolute inset-x-0 bottom-0 pb-8 md:pb-12">
        <p className="label-mono max-w-md text-d-text">
          Architecture first, code second, operations after launch.
        </p>
      </div>
    </section>
  );
}
