import { Section } from '@/components/layout/Section';
import { Drop } from '@/components/ui/Drop';

const industries = [
  ['Hospital and healthcare', 'Patient records, scheduling, billing and reporting systems.'],
  ['Tourism and hospitality', 'Booking, reservations and guest-facing platforms.'],
  ['Schools and education', 'Admissions, results, fees and learning portals.'],
  ['Retail and marketing', 'Online stores, inventory, campaigns and customer data.'],
  ['Legal and professional services', 'Case, document and client management.'],
  ['Logistics and transport', 'Tracking, dispatch and fleet operations.'],
  ['Real estate', 'Listings, tenancy and property management tools.'],
  ['Finance and payments', 'Payment flows, reconciliation and reporting.'],
] as const;

export function Industries() {
  return (
    <Section tone="alt" space="md" labelledBy="ind-title">
      <div className="grid gap-10 md:grid-cols-12 md:gap-8">
        <div className="md:col-span-4">
          <p className="label-mono text-accent">Where we work</p>
          <Drop as="h2" id="ind-title" className="h2 mt-5" text="Industries we can serve." />
          <p className="mt-5 max-w-sm text-muted">
            Our job is to get the job done, whatever the sector. If your business runs on software,
            we can build or fix it.
          </p>
        </div>
        <ul className="md:col-span-8">
          {industries.map(([name, note]) => (
            <li
              key={name}
              className="group relative grid gap-1 py-5 md:grid-cols-2 md:gap-8 md:py-6"
            >
              <span className="rule absolute inset-x-0 top-0" data-rule />
              <Drop
                by="word"
                as="h3"
                className="h3 transition-transform duration-500 group-hover:translate-x-2"
                text={name}
              />
              <p className="text-muted">{note}</p>
            </li>
          ))}
          <li className="relative py-5 text-muted md:py-6">
            <span className="rule absolute inset-x-0 top-0" data-rule />
            And any other business that depends on software.
          </li>
        </ul>
      </div>
    </Section>
  );
}
