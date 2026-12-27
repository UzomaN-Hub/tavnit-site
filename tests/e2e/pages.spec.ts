import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const slugs = [
  'software-platforms',
  'system-architecture',
  'cloud-infrastructure',
  'integrations-automation',
  'system-recovery',
  'websites',
];
const routes = [
  '/capabilities/',
  ...slugs.map((s) => `/capabilities/${s}/`),
  '/nigeria/',
  '/nigeria/lagos/',
  '/nigeria/abuja/',
  '/nigeria/port-harcourt/',
  '/approach/',
  '/studio/',
  '/privacy/',
  '/terms/',
  '/cookies/',
];

for (const route of routes) {
  test(`${route} has one h1, a title, a description and no axe violations`, async ({ page }) => {
    await page.goto(route);
    await expect(page.locator('h1')).toHaveCount(1);
    await expect(page.locator('h1')).not.toHaveText('');
    await expect(page).toHaveTitle(/Tavnit/);
    const description = await page.locator('meta[name="description"]').getAttribute('content');
    expect((description ?? '').length).toBeGreaterThan(60);
    const results = await new AxeBuilder({ page }).analyze();
    expect(results.violations).toEqual([]);
  });
}

test('capability page links to related pages and the footer lists every capability', async ({
  page,
}) => {
  await page.goto('/capabilities/websites/');
  await expect(page.getByRole('navigation', { name: 'Breadcrumb' })).toBeVisible();
  await expect(
    page.locator('a[href^="/capabilities/"]').filter({ hasText: 'Software platforms' }).first(),
  ).toBeVisible();
  await expect(
    page.getByRole('contentinfo').locator('a[href^="/capabilities/"]:not([href="/capabilities/"])'),
  ).toHaveCount(6);
});

test('header nav reaches Capabilities, Approach and Studio', async ({ page, isMobile }) => {
  test.skip(isMobile, 'desktop nav only');
  await page.goto('/');
  for (const [label, path] of [
    ['Capabilities', '/capabilities/'],
    ['Approach', '/approach/'],
    ['Studio', '/studio/'],
  ] as const) {
    await page.getByRole('navigation', { name: 'Main' }).getByRole('link', { name: label }).click();
    await expect(page).toHaveURL(new RegExp(`${path}$`));
    await page.goto('/');
  }
});

test('canonical, social tags and structured data are present on a capability page', async ({
  page,
}) => {
  await page.goto('/capabilities/websites/');
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
    'href',
    /\/capabilities\/websites\/$/,
  );
  await expect(page.locator('meta[property="og:title"]')).toHaveCount(1);
  await expect(page.locator('meta[property="og:image"]')).toHaveCount(1);
  const blocks = await page.locator('script[type="application/ld+json"]').allTextContents();
  const types = blocks.flatMap((b) => {
    const d = JSON.parse(b);
    return (Array.isArray(d) ? d : [d]).map((x) => JSON.stringify(x['@type']));
  });
  for (const t of ['BreadcrumbList', 'Service', 'FAQPage']) {
    expect(types.join(' ')).toContain(t);
  }
});

test('thank-you page is noindex and the footer links all three legal pages', async ({ page }) => {
  await page.goto('/start/thank-you/');
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', /noindex/);
  for (const name of ['Privacy', 'Terms', 'Cookies']) {
    await expect(
      page.getByRole('navigation', { name: 'Legal' }).getByRole('link', { name }),
    ).toBeVisible();
  }
});

test('city page has Service structured data for its city, and links to the hub', async ({
  page,
}) => {
  await page.goto('/nigeria/lagos/');
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
    'href',
    /\/nigeria\/lagos\/$/,
  );
  const blocks = await page
    .locator('script[type="application/ld+json"]')
    .evaluateAll((els) => els.flatMap((e) => JSON.parse(e.textContent ?? '{}')));
  const svc = blocks.find((b) => b['@type'] === 'Service');
  expect(svc.areaServed).toEqual([{ '@type': 'City', name: 'Lagos' }]);
  await expect(page.locator('main a[href="/nigeria/"]').first()).toBeVisible();
});
