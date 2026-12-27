import type { MetadataRoute } from 'next';
import { capabilities } from '@/config/capabilities';
import { cities } from '@/config/cities';
import { siteUrl } from '@/config/seo';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    '/',
    '/capabilities/',
    ...capabilities.map((c) => `/capabilities/${c.slug}/`),
    '/nigeria/',
    ...cities.map((c) => `/nigeria/${c.slug}/`),
    '/approach/',
    '/studio/',
    '/start/',
    '/privacy/',
    '/terms/',
    '/cookies/',
  ];
  return paths.map((p) => ({ url: `${siteUrl}${p}` }));
}
