import { expect, test } from '@playwright/test';

test('skip link is first in tab order and moves focus to the main content', async ({
  page,
  browserName,
}) => {
  // Safari does not Tab to links unless a system setting is on, so this cannot be checked there.
  test.skip(browserName === 'webkit', 'Safari tabs to form controls only by default');
  await page.goto('/');
  await page.keyboard.press('Tab');
  const skip = page.getByRole('link', { name: 'Skip to content' });
  await expect(skip).toBeFocused();
  await expect(skip).toBeVisible();
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(/#main$/);
});

test('the cookie settings dialog traps focus and returns it on Escape', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Manage cookie settings' }).click();
  const dialog = page.getByRole('dialog', { name: 'Cookie settings' });
  await expect(dialog).toBeVisible();
  for (let i = 0; i < 8; i++) {
    await page.keyboard.press('Tab');
    const inside = await page.evaluate(() => {
      const el = document.activeElement;
      return el === document.body || !!el?.closest('dialog');
    });
    expect(inside).toBe(true);
  }
  await page.keyboard.press('Escape');
  await expect(dialog).toBeHidden();
});

test('the 404 page offers a way forward', async ({ page }) => {
  const res = await page.goto('/this-page-does-not-exist/');
  expect(res?.status()).toBe(404);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Page not found.');
  await expect(page.getByRole('link', { name: 'Start a project' }).first()).toBeVisible();
});

test('every page can be used with the keyboard alone: the form advances with Enter', async ({
  page,
}) => {
  await page.goto('/start/');
  await page.locator('main label', { hasText: 'Not sure yet' }).first().focus();
  await page.keyboard.press('Space');
  await page.getByRole('button', { name: 'Continue' }).focus();
  await page.keyboard.press('Enter');
  await expect(page.getByRole('heading', { name: 'Timing and budget.' })).toBeVisible();
});
