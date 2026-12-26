// Insights stays out of the nav until the first article is published.
export const publishedArticles = 0;

export const navLinks = [
  { href: '/capabilities/', label: 'Capabilities' },
  { href: '/approach/', label: 'Approach' },
  { href: '/studio/', label: 'Studio' },
  { href: '/#faq', label: 'FAQs' },
  ...(publishedArticles > 0 ? [{ href: '/insights/', label: 'Insights' }] : []),
];

export const legalLinks = [
  { href: '/privacy/', label: 'Privacy' },
  { href: '/terms/', label: 'Terms' },
  { href: '/cookies/', label: 'Cookies' },
];
