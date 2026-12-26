import { Section } from '@/components/layout/Section';

const principles = [
  {
    title: 'Decisions are written down',
    body: 'Architecture choices and their reasons are documented, so the system can be understood, handed over and changed by someone who was not in the room.',
  },
  {
    title: 'Systems are designed for failure',
    body: 'We plan for what happens when a service is slow, a dependency is down or data arrives wrong, and we build recovery in from the start.',
  },
  {
    title: 'Plain language, always',
    body: 'We explain technical choices in terms of cost, risk and outcome, so the people accountable for the business can make informed decisions.',
  },
  {
    title: 'Familiar tools over fashionable ones',
    body: 'We choose well-understood technology that other engineers can maintain, and we record why each choice was made.',
  },
];

export function Principles() {
  return (
    <Section tone="alt" space="md" labelledBy="principles-title">
      <h2 id="principles-title" data-lines className="h2 max-w-3xl">
        Working principles.
      </h2>
      <dl className="mt-14 grid gap-x-16 gap-y-10 md:grid-cols-2">
        {principles.map((p) => (
          <div key={p.title} className="border-t border-line pt-6">
            <dt className="h3">{p.title}</dt>
            <dd className="mt-3 max-w-lg text-muted">{p.body}</dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
