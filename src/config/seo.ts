// One place for the site address and the launch switch.
// TODO_ASK_UZOMA: set NEXT_PUBLIC_SITE_URL to the real domain. Until then canonical links use a placeholder.
export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || 'https://tavnit.example').replace(
  /\/$/,
  '',
);

/** Search engines are told to stay away until this is "true" (set at launch, never before). */
export const indexable = process.env.NEXT_PUBLIC_INDEXABLE === 'true';

export const ogImage = { url: '/og.png', width: 1200, height: 630, alt: 'Tavnit Technologies' };
