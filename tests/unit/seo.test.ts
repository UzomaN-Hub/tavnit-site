import { describe, expect, it } from 'vitest';
import { capabilities } from '../../src/config/capabilities';
import { breadcrumbs, faqPage, organization, service } from '../../src/lib/jsonld';
import { pageMeta } from '../../src/lib/page-meta';

describe('structured data', () => {
  it('organization uses only facts we hold', () => {
    const o = organization() as Record<string, unknown>;
    expect(o.name).toBe('Tavnit Technologies');
    expect(o).not.toHaveProperty('aggregateRating');
    expect(o).not.toHaveProperty('foundingDate');
    expect(o).not.toHaveProperty('address');
  });
  it('breadcrumbs are numbered from 1 with absolute URLs', () => {
    const b = breadcrumbs([
      { name: 'Home', path: '/' },
      { name: 'Studio', path: '/studio/' },
    ]);
    expect(b.itemListElement.map((i) => i.position)).toEqual([1, 2]);
    expect(b.itemListElement[1]!.item).toMatch(/^https?:\/\/.+\/studio\/$/);
  });
  it('FAQPage mirrors the visible questions exactly', () => {
    for (const c of capabilities) {
      const f = faqPage(c.faq);
      expect(f.mainEntity.map((q) => q.name)).toEqual(c.faq.map((q) => q.q));
    }
  });
  it('service links back to its page', () => {
    expect(service({ name: 'x', description: 'y', path: '/capabilities/websites/' }).url).toContain(
      '/capabilities/websites/',
    );
  });
});

describe('page metadata', () => {
  it('keeps canonical, social URL and title in step', () => {
    const m = pageMeta({ title: 'A', description: 'B', path: '/x/' });
    expect(m.alternates?.canonical).toBe('/x/');
    expect((m.openGraph as { url: string }).url).toBe('/x/');
    expect((m.openGraph as { title: string }).title).toBe('A');
  });
  it('can mark a page noindex', () => {
    expect(pageMeta({ title: 'A', description: 'B', path: '/x/', noindex: true }).robots).toEqual({
      index: false,
      follow: false,
    });
  });
  it('every capability has a distinct title and a description of useful length', () => {
    const titles = capabilities.map((c) => c.seoTitle);
    expect(new Set(titles).size).toBe(titles.length);
    for (const c of capabilities) {
      expect(c.seoTitle.length).toBeLessThanOrEqual(65);
      expect(c.seoDescription.length).toBeGreaterThan(100);
      expect(c.seoDescription.length).toBeLessThanOrEqual(170);
    }
  });
});
