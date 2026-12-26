import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test('home renders with one h1', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('h1')).toHaveCount(1);
  await expect(page.locator('h1')).toContainText(/engineer software systems/i);
});

test('unknown route shows 404 content', async ({ page }) => {
  const res = await page.goto('/does-not-exist/');
  expect(res?.status()).toBe(404);
});

test('home has no axe violations', async ({ page }) => {
  await page.goto('/');
  const results = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag22aa'])
    .analyze();
  expect(results.violations).toEqual([]);
});

test('private component page is not in the production build', async ({ page }) => {
  const res = await page.goto('/dev/components/');
  expect(res?.status()).toBe(404);
});
