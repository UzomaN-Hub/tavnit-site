// Capability set from CONTENT.md section 6 (to be confirmed with Uzoma).
// Drives the Home list, the capabilities index, each capability page, the footer and (later) the sitemap.
// Copy rules apply: tests/unit/copy-rules.test.ts scans this file.

export type Capability = {
  slug: string;
  /** Name used in lists, the nav and the footer. */
  title: string;
  /** One sentence for lists and cards. */
  summary: string;
  /** The H1 on the capability page. */
  heading: string;
  seoTitle: string;
  seoDescription: string;
  /** Opening paragraph. Carries the search terms, written naturally. */
  intro: string;
  who: string;
  deliver: readonly { t: string; d: string }[];
  faq: readonly { q: string; a: string }[];
  related: readonly string[];
};

export const capabilities: readonly Capability[] = [
  {
    slug: 'software-platforms',
    title: 'Software platforms and web applications',
    summary:
      'Custom platforms, internal tools and customer-facing web applications, designed around how your business operates and built to be maintained and extended.',
    heading: 'Custom Software Platforms and Web Applications.',
    seoTitle: 'Custom Software Development in Nigeria | Tavnit',
    seoDescription:
      'Tavnit Technologies designs and builds custom software platforms, web applications and internal tools for businesses in Nigeria and abroad. Start with a conversation.',
    intro:
      'Tavnit Technologies is a custom software development company. We design and build the platforms, web applications and internal tools that a business runs on, and we stay to maintain and extend them.',
    who: 'Businesses that have outgrown spreadsheets and off-the-shelf tools, teams that need a customer-facing platform, and organisations replacing several disconnected systems with one.',
    deliver: [
      {
        t: 'A written scope',
        d: 'What will be built and what will not, agreed before work starts.',
      },
      {
        t: 'A system design',
        d: 'Architecture, data model and integrations, documented so another engineer can follow it.',
      },
      {
        t: 'Working software in stages',
        d: 'Each increment is deployed to a test environment you can use, so you review software instead of slides.',
      },
      {
        t: 'Tests and documentation',
        d: 'Automated tests for the parts that matter most, and handover notes for whoever maintains it next.',
      },
      {
        t: 'Deployment and support',
        d: 'The platform goes live with monitoring in place, and we remain available after launch.',
      },
    ],
    faq: [
      {
        q: 'What kinds of software do you build?',
        a: 'Customer portals, booking and ordering platforms, internal operations tools, dashboards and reporting systems, and APIs that other software depends on.',
      },
      {
        q: 'Who owns the code?',
        a: 'You will know before we start. Ownership of the code is written into our agreement.',
      },
      {
        q: 'Can you build on software we already have?',
        a: 'Yes. We review the current system first, then extend it, replace parts of it or leave it alone, depending on what the review finds.',
      },
      {
        q: 'How long does a build take?',
        a: 'It depends on scope. After the first conversation we send a plan in stages, so you can see what arrives and when.',
      },
    ],
    related: ['system-architecture', 'integrations-automation', 'cloud-infrastructure'],
  },
  {
    slug: 'websites',
    title: 'Websites and digital presence',
    summary:
      'Fast, accessible, search-ready websites that sit on the same engineering foundation as everything else we build.',
    heading: 'Websites and Digital Presence.',
    seoTitle: 'Website Development Company in Nigeria | Tavnit',
    seoDescription:
      'Tavnit Technologies builds fast, search-ready websites for businesses in Nigeria and abroad, from small local businesses to large companies.',
    intro:
      'Tavnit Technologies is a website development company that builds fast, accessible, search-ready websites for businesses of every size, on the same engineering foundation as our larger systems.',
    who: 'New and growing businesses that need a professional site, established companies replacing a slow or outdated one, and businesses that want bookings, orders or enquiries to arrive through the site.',
    deliver: [
      {
        t: 'Design and build',
        d: 'Responsive pages designed for phones first, because most visitors arrive on one.',
      },
      {
        t: 'Speed',
        d: 'Pages that open quickly on mobile data.',
      },
      {
        t: 'Search-ready structure',
        d: 'Clear titles, descriptions, structured data and clean addresses, so search engines understand each page.',
      },
      {
        t: 'Enquiry and booking tools',
        d: 'Forms, WhatsApp links, bookings or ordering, where your business needs them.',
      },
      {
        t: 'Handover and care',
        d: 'Clear documentation, and ongoing maintenance if you want it.',
      },
    ],
    faq: [
      {
        q: 'How much does a website cost?',
        a: 'Cost depends on the number of pages and the features you need, so we agree it after a short conversation. The project form includes a budget range selector.',
      },
      {
        q: 'Will people find my website on Google?',
        a: 'We build in the structure search engines need, with proper titles, descriptions and fast pages. No one can promise a ranking, so we do not.',
      },
      {
        q: 'Do you only build large systems?',
        a: 'No. We build for businesses at every stage, and a small site gets the same engineering care as a large platform.',
      },
      {
        q: 'Can my website grow into something bigger?',
        a: 'Yes. Because it sits on a proper foundation, you can add bookings, a shop or a customer portal later without starting over.',
      },
    ],
    related: ['software-platforms', 'integrations-automation', 'cloud-infrastructure'],
  },
  {
    slug: 'system-architecture',
    title: 'System architecture and technical consulting',
    summary:
      'Architecture reviews, system design and technical direction before and during a build, so decisions about data, services and infrastructure are made on purpose.',
    heading: 'System Architecture and Technical Consulting.',
    seoTitle: 'System Architecture Consulting | Tavnit Technologies',
    seoDescription:
      'System architecture consulting from Tavnit Technologies: architecture reviews, system design and technical direction for businesses planning or untangling software.',
    intro:
      'Tavnit Technologies provides system architecture consulting for businesses that are planning, reviewing or untangling software. We make the decisions about data, services and infrastructure explicit, written down and tied to cost and risk.',
    who: 'Founders and managers about to commission software, teams whose system has become hard to change, and businesses comparing the options for building or buying.',
    deliver: [
      {
        t: 'Architecture review',
        d: 'Findings on the current system in plain language: what is sound, where the risks are and what to change first.',
      },
      {
        t: 'Target design',
        d: 'A documented design of the system you need, with the reason behind each major choice.',
      },
      {
        t: 'Technology recommendations',
        d: 'Tools chosen so that other engineers can maintain them, with the alternatives we considered.',
      },
      {
        t: 'A phased plan',
        d: 'The order of work, the dependencies between steps and the risks at each stage.',
      },
      {
        t: 'Technical direction',
        d: 'An engineer who guides your team through the build and checks that the design is followed.',
      },
    ],
    faq: [
      {
        q: 'When should we involve an architect?',
        a: 'Before development starts, or as soon as a system becomes difficult to change. Early decisions are the cheapest to get right.',
      },
      {
        q: 'Can you review a system another team built?',
        a: 'Yes. We review the code, the data and the infrastructure, and report in plain language.',
      },
      {
        q: 'Will you tell us if the current system should be kept?',
        a: 'Yes. The review states whether to keep, repair or replace each part, with the reasons.',
      },
      {
        q: 'Do we have to hire you to build the design?',
        a: 'No. The design is documented so that any capable team can build from it.',
      },
    ],
    related: ['software-platforms', 'cloud-infrastructure', 'system-recovery'],
  },
  {
    slug: 'cloud-infrastructure',
    title: 'Cloud infrastructure and DevOps',
    summary:
      'Cloud environments, deployment pipelines and monitoring that keep software running, scalable and recoverable.',
    heading: 'Cloud Infrastructure and DevOps.',
    seoTitle: 'Cloud Infrastructure and DevOps Services | Tavnit',
    seoDescription:
      'Cloud infrastructure and DevOps services from Tavnit Technologies: environments, automated deployment, monitoring and backups that keep business software running.',
    intro:
      'Tavnit Technologies sets up and runs cloud infrastructure for business software: environments, deployment pipelines, monitoring and backups. Releases become routine, and failures become recoverable.',
    who: 'Teams that deploy by hand, businesses whose site or application goes down without warning, and companies moving from a single server to a setup that can grow.',
    deliver: [
      {
        t: 'Environments',
        d: 'Separate test and live environments that match each other, so what works in testing works live.',
      },
      {
        t: 'Automated deployment',
        d: 'Every change is tested and released through a pipeline, with a clear way back if something goes wrong.',
      },
      {
        t: 'Monitoring and alerts',
        d: 'You hear about a problem before your customers do.',
      },
      {
        t: 'Backups and recovery',
        d: 'Backups that have been restored in a rehearsal, with a written recovery plan.',
      },
      {
        t: 'Security basics',
        d: 'Access control, secret handling and dependency checks built into the pipeline.',
      },
    ],
    faq: [
      {
        q: 'Can you work with the tools we already use?',
        a: 'Yes. We work with the tools and platforms you already use or prefer, and we only suggest a different one when there is a clear reason, which we explain.',
      },
      {
        q: 'Can you reduce our hosting cost?',
        a: 'We review current usage and report what can be reduced and what each change affects.',
      },
      {
        q: 'What is DevOps?',
        a: 'It is the practice of building, testing and releasing software through automated, repeatable steps, and monitoring it afterwards.',
      },
      {
        q: 'Do you support the system after setup?',
        a: 'Yes. Ongoing monitoring and support can be agreed as part of the engagement.',
      },
    ],
    related: ['software-platforms', 'system-architecture', 'system-recovery'],
  },
  {
    slug: 'integrations-automation',
    title: 'Integrations, APIs and automation',
    summary:
      'Connections between the systems you already use, with APIs and automation that remove manual work between them.',
    heading: 'Integrations, APIs and Automation.',
    seoTitle: 'API Integration and Automation Services | Tavnit',
    seoDescription:
      'API integration and automation services from Tavnit Technologies. We connect the systems your business already uses so data moves between them without retyping.',
    intro:
      'Tavnit Technologies builds API integrations and automation that connect the systems a business already uses, so data moves between them without being retyped.',
    who: 'Businesses that copy data between systems by hand, teams that need payment, messaging or accounting tools connected to their own software, and companies that need an API for partners or mobile apps.',
    deliver: [
      {
        t: 'An integration map',
        d: 'Which systems hold which data, where it needs to move and what triggers each transfer.',
      },
      {
        t: 'API design',
        d: 'Clear, documented interfaces for your own software, ready for partners and mobile apps.',
      },
      {
        t: 'Connectors and automations',
        d: 'The working links between your systems, built to run without anyone watching them.',
      },
      {
        t: 'Error handling',
        d: 'Failed transfers are logged and retried, with an alert when a person needs to step in.',
      },
      {
        t: 'Documentation',
        d: 'How each connection works, so it can be maintained and extended.',
      },
    ],
    faq: [
      {
        q: 'What can be integrated?',
        a: 'Anything with an API or a data export: payment providers, messaging services, accounting software, customer systems and your own applications.',
      },
      {
        q: 'Can you automate repetitive office work?',
        a: 'Yes. We map the steps first, automate the ones that follow clear rules and leave judgement calls to people.',
      },
      {
        q: 'What if a system has no API?',
        a: 'We look at other routes, such as data exports, database access or a purpose-built bridge, and say which are safe to use.',
      },
      {
        q: 'How do you keep integrations reliable?',
        a: 'With retries, logging and alerts, and with tests against the other system’s test environment where one exists.',
      },
    ],
    related: ['software-platforms', 'system-architecture', 'cloud-infrastructure'],
  },
  {
    slug: 'system-recovery',
    title: 'Debugging, recovery and modernisation',
    summary:
      'Diagnosis and repair of failing software, and careful modernisation of legacy systems without stopping the business that depends on them.',
    heading: 'Debugging, Recovery and Modernisation.',
    seoTitle: 'Software Debugging and Modernisation | Tavnit',
    seoDescription:
      'Software debugging, recovery and legacy system modernisation from Tavnit Technologies. We diagnose and repair failing systems without stopping your business.',
    intro:
      'Tavnit Technologies diagnoses and repairs failing software and modernises legacy systems in stages, without stopping the business that depends on them.',
    who: 'Businesses with software that is slow, unstable or broken, owners who inherited a system nobody fully understands, and teams whose original developers have left.',
    deliver: [
      {
        t: 'Diagnosis',
        d: 'What is failing, why it is failing and how urgent each problem is, in plain language.',
      },
      {
        t: 'Stabilisation',
        d: 'Fixes that stop the immediate damage first, so the business can keep working.',
      },
      {
        t: 'Documentation',
        d: 'The system written down, often for the first time, so it no longer depends on one person’s memory.',
      },
      {
        t: 'Staged modernisation',
        d: 'Parts are replaced or upgraded in an order that keeps the business running throughout.',
      },
      {
        t: 'Safeguards',
        d: 'Tests and monitoring, so the same fault cannot return unnoticed.',
      },
    ],
    faq: [
      {
        q: 'Can you fix software we did not build?',
        a: 'Yes. Taking over unfamiliar code is a standard part of this work.',
      },
      {
        q: 'Do you need the original developers?',
        a: 'They help if they are available, but we can work from the code, the data and the behaviour of the system.',
      },
      {
        q: 'Will the system go offline while you work?',
        a: 'We plan changes to avoid downtime, and we agree any unavoidable window with you in advance.',
      },
      {
        q: 'Should we repair or rewrite?',
        a: 'Some systems are better repaired in stages and others need replacing. The diagnosis says which, with the reasons.',
      },
    ],
    related: ['system-architecture', 'software-platforms', 'cloud-infrastructure'],
  },
];

export const capabilityBySlug = (slug: string) => capabilities.find((c) => c.slug === slug);
