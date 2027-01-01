// Structured data builders. Only facts we hold: no invented ratings, addresses, founding dates or logos.
import { site } from '../config/site';
import { siteUrl } from '../config/seo';

export const organization = () => ({
  '@context': 'https://schema.org',
  '@type': ['Organization', 'ProfessionalService'],
  name: site.name,
  url: siteUrl,
  description:
    'Tavnit Technologies is a systems architecture and software engineering company that designs, builds and runs software for businesses.',
  telephone: site.phoneTel,
  email: site.email,
  areaServed: [{ '@type': 'Country', name: 'Nigeria' }, 'Worldwide'],
  contactPoint: {
    '@type': 'ContactPoint',
    contactType: 'sales',
    telephone: site.phoneTel,
    email: site.email,
    availableLanguage: 'English',
  },
});

export const breadcrumbs = (items: readonly { name: string; path: string }[]) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: items.map((it, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: it.name,
    item: `${siteUrl}${it.path}`,
  })),
});

export const service = (s: {
  name: string;
  description: string;
  path: string;
  /** A Nigerian city the service is offered in (remotely). Replaces the default area. */
  city?: string;
}) => ({
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: s.name,
  description: s.description,
  url: `${siteUrl}${s.path}`,
  provider: { '@type': 'Organization', name: site.name, url: siteUrl },
  areaServed: s.city
    ? [{ '@type': 'City', name: s.city }]
    : [{ '@type': 'Country', name: 'Nigeria' }, 'Worldwide'],
});

/** Only for FAQs that are visible on the same page. */
export const faqPage = (items: readonly { q: string; a: string }[]) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: items.map((i) => ({
    '@type': 'Question',
    name: i.q,
    acceptedAnswer: { '@type': 'Answer', text: i.a },
  })),
});
