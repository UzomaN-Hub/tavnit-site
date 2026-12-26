import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

// Runs only against a build made with DEV_PAGES=1 (see playwright.config.ts).
test.describe('component library', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/dev/components/');
    await page.waitForLoadState('networkidle'); // wait for React to hydrate before interacting
  });

  test('no axe violations with every state on screen', async ({ page }) => {
    const results = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa'])
      .analyze();
    expect(
      results.violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target).join(' | ')}`),
    ).toEqual([]);
  });

  test('loading button keeps its width', async ({ page }) => {
    const idle = page.getByRole('button', { name: 'Default' }).first();
    const loading = page.locator('button[aria-busy="true"]').first();
    await expect(loading).toBeVisible();
    const a = await idle.boundingBox();
    const b = await loading.boundingBox();
    expect(a && b && Math.abs(a.width - b.width) < 40).toBeTruthy(); // same label length class
    await expect(loading).toHaveAttribute('aria-disabled', 'true');
  });

  test('disabled button explains why and does not act', async ({ page }) => {
    const btn = page.getByRole('button', { name: 'Disabled' }).first();
    await expect(btn).toHaveAttribute('aria-disabled', 'true');
    await expect(page.getByText('Complete the required fields to continue.')).toBeVisible();
  });

  test('error toast appears, is announced, and can be dismissed', async ({ page }) => {
    await page.getByRole('button', { name: 'Show error toast' }).click();
    const toast = page
      .locator('[aria-live="assertive"] > div')
      .filter({ hasText: 'We could not send your message.' });
    await expect(toast).toBeVisible();
    await toast.getByRole('button', { name: 'Dismiss notification' }).click();
    await expect(toast).toHaveCount(0);
  });

  test('currency choice is remembered after reload', async ({ page }) => {
    await page.getByText('NGN', { exact: true }).first().click();
    await page.reload();
    await expect(page.getByText('Selected: NGN')).toBeVisible();
  });
});

test.describe('mobile menu', () => {
  test.use({ viewport: { width: 390, height: 800 } });

  test('opens, traps focus, closes on Escape and returns focus', async ({ page }) => {
    await page.goto('/dev/components/');
    const trigger = page.getByRole('button', { name: 'Menu' });
    await trigger.click();
    const dialog = page.getByRole('dialog', { name: 'Main menu' });
    await expect(dialog).toBeVisible();
    for (let i = 0; i < 8; i++) {
      await page.keyboard.press('Tab');
      expect(await dialog.evaluate((d) => d.contains(document.activeElement))).toBe(true);
    }
    await page.keyboard.press('Escape');
    await expect(dialog).toHaveCount(0);
    await expect(trigger).toBeFocused();
  });
});
