// Nigeria city pages. Each page says what businesses in that city typically ask for, in plain terms.
// Rules: no office, address, team or local-client claims (Tavnit works remotely), no invented figures.
// Copy rules apply: tests/unit/copy-rules.test.ts scans this file.

export type City = {
  slug: string;
  name: string;
  /** The H1 on the city page. */
  heading: string;
  seoTitle: string;
  seoDescription: string;
  /** Opening paragraph. Carries the search terms, written naturally. */
  intro: string;
  /** What businesses in this city usually come to us for. Different on every page. */
  asks: readonly { t: string; d: string }[];
  /** Capability slugs to lead with on this page, most relevant first. */
  lead: readonly string[];
  faq: readonly { q: string; a: string }[];
};

export const cities: readonly City[] = [
  {
    slug: 'lagos',
    name: 'Lagos',
    heading: 'Software and Website Development for Lagos Businesses.',
    seoTitle: 'Software and Website Development in Lagos | Tavnit',
    seoDescription:
      'Tavnit Technologies builds custom software, web applications and business websites for companies in Lagos, working remotely by video call and WhatsApp.',
    intro:
      'Tavnit Technologies is a systems architecture and software engineering company that works with businesses in Lagos. We build custom software and web applications, connect the tools a business already uses, and design websites that bring in customers. We work remotely, so a project starts with a call and a short written plan.',
    asks: [
      {
        t: 'Customer-facing platforms',
        d: 'Ordering, booking and account portals for retail, hospitality and service businesses that deal with many customers a day.',
      },
      {
        t: 'Payments and operations linked together',
        d: 'Connecting payment providers, delivery and stock systems so orders, money and records agree without manual copying.',
      },
      {
        t: 'Websites that win enquiries',
        d: 'Fast, clear business websites that work well on phones and give a visitor an easy way to start a conversation.',
      },
    ],
    lead: ['software-platforms', 'websites', 'integrations-automation'],
    faq: [
      {
        q: 'Do you have an office in Lagos?',
        a: 'We work remotely, with clients across Nigeria and abroad. We meet by video call or phone at times that suit you, and every decision is written down.',
      },
      {
        q: 'How quickly will someone reply?',
        a: 'We reply within 5 minutes between 6am and 10pm WAT. You can write on WhatsApp, call, or send a request through the project form.',
      },
      {
        q: 'Can you improve a system we already run?',
        a: 'Yes. We start by understanding what you have, then fix, extend or replace it in stages. You can read about this under system recovery.',
      },
      {
        q: 'Can I plan in naira?',
        a: 'Yes. The project form offers budget ranges in naira as well as dollars, so you can describe a budget in the currency you use.',
      },
    ],
  },
  {
    slug: 'abuja',
    name: 'Abuja',
    heading: 'Software and Website Development for Abuja Organisations.',
    seoTitle: 'Software and Website Development in Abuja | Tavnit',
    seoDescription:
      'Tavnit Technologies builds custom software, reporting systems and professional websites for companies and organisations in Abuja, working remotely.',
    intro:
      'Tavnit Technologies is a systems architecture and software engineering company that works with companies, consultancies and organisations in Abuja. We build custom software for records, approvals and reporting, and professional websites that explain what an organisation does and who it serves. We work remotely, with clear written plans at every stage.',
    asks: [
      {
        t: 'Records, approvals and reporting',
        d: 'Internal systems that keep documents, sign-offs and reports in one place, for teams that answer to boards, donors or regulators.',
      },
      {
        t: 'Websites for credibility',
        d: 'Clear, well-structured websites for firms and organisations that are checked online before a meeting or a contract.',
      },
      {
        t: 'Secure access and clean architecture',
        d: 'Sensible roles and permissions, and a system design that can be reviewed and handed over without surprises.',
      },
    ],
    lead: ['software-platforms', 'system-architecture', 'websites'],
    faq: [
      {
        q: 'Do you have an office in Abuja?',
        a: 'We work remotely, with clients across Nigeria and abroad. We meet by video call or phone at times that suit you, and every decision is written down.',
      },
      {
        q: 'Can you work to our review and approval process?',
        a: 'Yes. We agree the stages and the sign-offs with you at the start, and we document the system as it is built so others can review it.',
      },
      {
        q: 'How quickly will someone reply?',
        a: 'We reply within 5 minutes between 6am and 10pm WAT, by WhatsApp, phone or the project form.',
      },
      {
        q: 'Can you advise before we commit to a build?',
        a: 'Yes. Our architecture and technical consulting work is separate from building. You can have a plan and a clear recommendation first.',
      },
    ],
  },
  {
    slug: 'port-harcourt',
    name: 'Port Harcourt',
    heading: 'Software and Website Development for Port Harcourt Businesses.',
    seoTitle: 'Software and Website Development in Port Harcourt | Tavnit',
    seoDescription:
      'Tavnit Technologies builds custom software, integrations and business websites for companies in Port Harcourt, working remotely by video call and WhatsApp.',
    intro:
      'Tavnit Technologies is a systems architecture and software engineering company that works with businesses in Port Harcourt. We build internal tools and web applications for operations-heavy companies, connect the systems they already run, and build business websites that present a company clearly to new clients. We work remotely, with written plans and regular updates.',
    asks: [
      {
        t: 'Operations and field tools',
        d: 'Systems for job tracking, equipment, inspections and safety records that teams can use on a phone at a site.',
      },
      {
        t: 'Systems that talk to each other',
        d: 'Connecting accounting, procurement and reporting tools so the same figures appear everywhere.',
      },
      {
        t: 'Websites for service companies',
        d: 'Company websites that set out services, certifications and contact details clearly for clients who are comparing suppliers.',
      },
    ],
    lead: ['integrations-automation', 'software-platforms', 'websites'],
    faq: [
      {
        q: 'Do you have an office in Port Harcourt?',
        a: 'We work remotely, with clients across Nigeria and abroad. We meet by video call or phone at times that suit you, and every decision is written down.',
      },
      {
        q: 'Can a system work with poor connectivity?',
        a: 'It can be designed to. We ask where and how your team will use it, and plan for slow or interrupted connections from the start.',
      },
      {
        q: 'How quickly will someone reply?',
        a: 'We reply within 5 minutes between 6am and 10pm WAT, by WhatsApp, phone or the project form.',
      },
      {
        q: 'Can you fix a system that keeps failing?',
        a: 'Yes. We find the cause first, then repair it in stages so your daily work is not interrupted. See our system recovery work.',
      },
    ],
  },
];

export const cityBySlug = (slug: string) => cities.find((c) => c.slug === slug);
