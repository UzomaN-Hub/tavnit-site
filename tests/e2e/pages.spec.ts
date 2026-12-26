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
  '/approach/',
  '/studio/',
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
