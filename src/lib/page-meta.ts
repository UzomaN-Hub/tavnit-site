import type { Metadata } from 'next';

/** Title, description, canonical and social tags for a page, kept in step. `path` starts and ends with "/". */
export function pageMeta(opts: {
  title: string;
  description: string;
  path: string;
  noindex?: boolean;
}): Metadata {
  return {
    title: opts.title,
    description: opts.description,
    alternates: { canonical: opts.path },
    openGraph: {
      type: 'website',
      siteName: 'Tavnit Technologies',
      title: opts.title,
      description: opts.description,
      url: opts.path,
      images: ['/og.png'],
    },
    twitter: { card: 'summary_large_image', title: opts.title, description: opts.description },
    ...(opts.noindex ? { robots: { index: false, follow: false } } : {}),
  };
}
