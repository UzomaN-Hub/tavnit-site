// Capability set from CONTENT.md section 6 (to be confirmed with Uzoma).
// `summary` is shared by the Home page and the capabilities index.
export const capabilities = [
  {
    slug: 'software-platforms',
    title: 'Software platforms and web applications',
    summary:
      'Custom platforms, internal tools and customer-facing web applications, designed around how your business operates and built to be maintained and extended.',
  },
  {
    slug: 'system-architecture',
    title: 'System architecture and technical consulting',
    summary:
      'Architecture reviews, system design and technical direction before and during a build, so decisions about data, services and infrastructure are made on purpose.',
  },
  {
    slug: 'cloud-infrastructure',
    title: 'Cloud infrastructure and DevOps',
    summary:
      'Cloud environments, deployment pipelines and monitoring that keep software running, scalable and recoverable.',
  },
  {
    slug: 'integrations-automation',
    title: 'Integrations, APIs and automation',
    summary:
      'Connections between the systems you already use, with APIs and automation that remove manual work between them.',
  },
  {
    slug: 'system-recovery',
    title: 'Debugging, recovery and modernisation',
    summary:
      'Diagnosis and repair of failing software, and careful modernisation of legacy systems without stopping the business that depends on them.',
  },
  {
    slug: 'websites',
    title: 'Websites and digital presence',
    summary:
      'Fast, accessible, search-ready websites that sit on the same engineering foundation as everything else we build.',
  },
] as const;
