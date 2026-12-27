import type { MetadataRoute } from 'next';
import { indexable, siteUrl } from '@/config/seo';

export const dynamic = 'force-static';

export default function robots(): MetadataRoute.Robots {
  if (!indexable) return { rules: { userAgent: '*', disallow: '/' } };
  return {
    rules: { userAgent: '*', allow: '/', disallow: ['/start/thank-you/', '/dev/'] },
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
