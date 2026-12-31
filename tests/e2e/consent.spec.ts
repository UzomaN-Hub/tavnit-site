import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

const THIRD_PARTY = /googletagmanager|google-analytics|connect\.facebook|facebook\.com/;

test('nothing third party is requested before a choice', async ({ page }) => {
  const hits: string[] = [];
  page.on('request', (r) => {
    if (THIRD_PARTY.test(r.url())) hits.push(r.url());
  });
  await page.goto('/');
  await page.waitForTimeout(1500);
  expect(hits).toEqual([]); // still nothing before any interaction
  await page.keyboard.press('Shift'); // the banner appears on first interaction
  await expect(page.getByRole('region', { name: 'Cookie choice' })).toBeVisible();
  await page.waitForTimeout(1000);
  expect(hits).toEqual([]);
});

test('banner offers Accept all and Reject all, plus a link to manage settings and has no axe violations', async ({
  page,
}) => {
  await page.goto('/');
  await page.keyboard.press('Shift');
  const banner = page.getByRole('region', { name: 'Cookie choice' });
  await expect(banner).toBeVisible();
  await expect(banner.getByRole('button')).toHaveText([
    'Accept all',
    'Reject all',
    'Manage cookie settings',
  ]);
  const r = await new AxeBuilder({ page }).analyze();
  expect(r.violations.map((v) => v.id)).toEqual([]);
});

test('banner floats over the screen and stays in view while scrolling, until a choice is made', async ({
  page,
}) => {
  await page.goto('/');
  await page.keyboard.press('Shift');
  const banner = page.getByRole('region', { name: 'Cookie choice' });
  await expect(banner).toBeVisible();
  const inView = async () => {
    const box = await banner.boundingBox();
    const vh = page.viewportSize()!.height;
    return !!box && box.y >= 0 && box.y + box.height <= vh + 1 && box.y > vh / 2;
  };
  expect(await banner.evaluate((el) => getComputedStyle(el).position)).toBe('fixed');
  expect(await inView()).toBe(true);
  await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight / 2));
  await page.waitForTimeout(400);
  expect(await inView()).toBe(true);
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(400);
  expect(await inView()).toBe(true);
});

test('Reject all hides the banner, is remembered, sets no cookies and loads nothing', async ({
  page,
}) => {
  const hits: string[] = [];
  page.on('request', (r) => {
    if (THIRD_PARTY.test(r.url())) hits.push(r.url());
  });
  await page.goto('/');
  await page.getByRole('button', { name: 'Reject all' }).click();
  await expect(page.getByRole('region', { name: 'Cookie choice' })).toHaveCount(0);
  await page.reload();
  await expect(page.getByRole('region', { name: 'Cookie choice' })).toHaveCount(0);
  expect(await page.context().cookies()).toEqual([]);
  expect(hits).toEqual([]);
});

test('Manage cookie settings opens settings; footer link reopens them; analytics can be saved alone', async ({
  page,
}) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Manage cookie settings' }).click();
  const dialog = page.getByRole('dialog', { name: 'Cookie settings' });
  await expect(dialog).toBeVisible();
  const r = await new AxeBuilder({ page }).analyze();
  expect(r.violations.map((v) => v.id)).toEqual([]);
  await dialog.getByRole('checkbox', { name: /Analytics/ }).check();
  await dialog.getByRole('button', { name: 'Save choice' }).click();
  await expect(dialog).toBeHidden();
  const saved = await page.evaluate(() =>
    JSON.parse(localStorage.getItem('tavnit.consent') ?? '{}'),
  );
  expect(saved).toMatchObject({ analytics: true, marketing: false });
  await page.getByRole('button', { name: 'Cookie settings', exact: true }).click();
  await expect(dialog).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(dialog).toBeHidden();
});

test('Cookie settings opens even if clicked before the banner code has loaded', async ({
  page,
}) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Cookie settings', exact: true }).click();
  await expect(page.getByRole('dialog', { name: 'Cookie settings' })).toBeVisible();
});
