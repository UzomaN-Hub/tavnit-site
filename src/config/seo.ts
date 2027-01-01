// One place for the site address and the launch switch.
// NEXT_PUBLIC_SITE_URL is set as a GitHub variable (https://tavnittech.com). The placeholder is for local builds only.
export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || 'https://tavnit.example').replace(
  /\/$/,
  '',
);

/** Search engines are told to stay away until this is "true" (set at launch, never before). */
export const indexable = process.env.NEXT_PUBLIC_INDEXABLE === 'true';

export const ogImage = { url: '/og.png', width: 1200, height: 630, alt: 'Tavnit Technologies' };
