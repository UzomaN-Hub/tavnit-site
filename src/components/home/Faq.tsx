import { Section } from '@/components/layout/Section';

export const homeFaq = [
  {
    q: 'What does Tavnit Technologies build?',
    a: 'Custom software platforms and web applications, cloud infrastructure, integrations and automation, and websites. We also diagnose, repair and modernise systems that already exist.',
  },
  {
    q: 'Do you build websites for small businesses?',
    a: 'Yes. We build fast, search-ready websites for growing businesses, on the same engineering foundation as our larger systems.',
  },
  {
    q: 'Can you work on a system that already exists?',
    a: 'Yes. Recovery and modernisation of existing systems is one of our core capabilities. We start with a diagnosis of the current system before recommending any change.',
  },
  {
    q: 'How does an engagement start?',
    a: 'With a conversation about the problem. Use the project form or message us on WhatsApp. We aim to reply within 5 minutes, between 6am and 10pm West Africa Time.',
  },
  {
    q: 'How much does a project cost?',
    a: 'Cost depends on scope, so we agree it after a conversation about what you need. The project form includes a budget range selector that helps us prepare for that conversation.',
  },
  {
    q: 'Do you work with businesses outside Nigeria?',
    a: 'Yes. We work remotely with businesses in Nigeria and internationally.',
  },
];

export function Faq() {
  return (
    <Section tone="alt" space="md" labelledBy="faq-title">
      <div className="grid gap-12 md:grid-cols-12 md:gap-8">
        <h2 id="faq-title" data-lines className="h2 md:col-span-4">
          Questions, answered.
        </h2>
        <div className="md:col-span-8">
          {homeFaq.map((f) => (
            <details key={f.q} className="group border-t border-ink/25 last:border-b">
              <summary className="flex min-h-14 cursor-pointer items-center justify-between gap-6 py-5 text-lg font-medium">
                {f.q}
                <svg
                  className="h-5 w-5 shrink-0"
                  viewBox="0 0 20 20"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  aria-hidden="true"
                >
                  <path d="M4 10h12" />
                  <path className="faq-plus-v" d="M10 4v12" />
                </svg>
              </summary>
              <p className="max-w-2xl pb-6 text-muted">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </Section>
  );
}
