import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';
import type { Page } from '@playwright/test';

async function toStep2(page: Page) {
  await page
    .locator('main label', { hasText: 'System architecture and technical consulting' })
    .click();
  await page.getByRole('button', { name: 'Continue' }).click();
  await expect(page.getByRole('heading', { name: 'About the project.' })).toBeVisible();
}

async function toStep3(page: Page) {
  await toStep2(page);
  await page
    .getByLabel('Tell us what you have in mind')
    .fill('We need a system that connects our clinics and keeps records in one place.');
  await page.getByLabel('When do you need it?').selectOption('asap');
  await page.getByRole('button', { name: 'Continue' }).click();
  await expect(page.getByRole('heading', { name: 'Budget.' })).toBeVisible();
}

async function toStep4(page: Page) {
  await toStep3(page);
  await page.locator('main label', { hasText: 'Not sure yet' }).click();
  await page.getByRole('button', { name: 'Continue' }).click();
  await expect(page.getByRole('heading', { name: 'Your details.' })).toBeVisible();
}

async function fillDetails(page: Page) {
  await page.getByLabel('Full name').fill('Ada Obi');
  await page.getByLabel('Country').selectOption('Nigeria');
  await page.getByLabel('Phone or WhatsApp').fill('+234 801 234 5678');
  await page.getByRole('checkbox').check();
}

test.beforeEach(async ({ page }) => {
  await page.goto('/start/');
});

test('Continue is never disabled and says what is missing', async ({ page }) => {
  await page.getByRole('button', { name: 'Continue' }).click();
  await expect(page.getByText('Choose at least one option')).toBeVisible();
  await expect(page.getByRole('button', { name: 'Continue' })).toBeEnabled();
});

test('?capability= preselects the capability', async ({ page }) => {
  await page.goto('/start/?capability=websites');
  await expect(page.getByRole('checkbox', { name: 'Websites and digital presence' })).toBeChecked();
});

test('draft is restored with a notice and can be cleared', async ({ page }) => {
  await toStep2(page);
  await page.getByLabel('Tell us what you have in mind').fill('A half written description');
  await page.reload();
  await expect(page.getByText('We restored your answers.')).toBeVisible();
  await page.getByRole('button', { name: 'Start over' }).click();
  await expect(page.getByRole('heading', { name: 'What do you need?' })).toBeVisible();
});

test('step 2 asks for a few words, and one word is enough', async ({ page }) => {
  await toStep2(page);
  await page.getByLabel('When do you need it?').selectOption('asap');
  await page.getByRole('button', { name: 'Continue' }).click();
  await expect(page.getByText('Tell us a few words about what you need.')).toBeVisible();
  await expect(page.getByLabel('Tell us what you have in mind')).toBeFocused();
  await page.getByLabel('Tell us what you have in mind').fill('Website');
  await page.getByRole('button', { name: 'Continue' }).click();
  await expect(page.getByRole('heading', { name: 'Budget.' })).toBeVisible();
});

test('errors show under their own field, with no pop-up box', async ({ page }) => {
  await toStep4(page);
  await page.getByRole('button', { name: 'Send request' }).click();
  await expect(page.getByText('Enter your full name.')).toBeVisible();
  await expect(page.getByText('Choose your country.')).toBeVisible();
  await expect(page.getByText('Enter a phone or WhatsApp number.')).toBeVisible();
  await expect(page.getByText('Please check the following')).toHaveCount(0);
  await expect(page.getByLabel('Full name')).toBeFocused();
});

test('step 1 leaves out cloud infrastructure and lists websites third', async ({ page }) => {
  await expect(page.locator('main label', { hasText: 'Cloud infrastructure' })).toHaveCount(0);
  const labels = await page.locator('main fieldset label').allInnerTexts();
  expect(labels[2]).toContain('Websites and digital presence');
});

test('the first budget range starts under 500', async ({ page }) => {
  await toStep3(page);
  await expect(page.locator('main label', { hasText: /^Under (₦500,000|\$500)$/ })).toBeVisible();
});

test('a full submission goes to the thank-you page', async ({ page }) => {
  let body: Record<string, unknown> = {};
  await page.route('**/api/contact', async (route) => {
    body = route.request().postDataJSON();
    await route.fulfill({ json: { ok: true } });
  });
  await toStep4(page);
  await fillDetails(page);
  await page.getByRole('button', { name: 'Send request' }).click();
  await expect(page).toHaveURL(/\/start\/thank-you\/$/);
  expect(body.capabilities).toEqual(['system-architecture']);
  expect(body.consent).toBe(true);
});

for (const [status, message] of [
  [403, /couldn.t verify/i],
  [429, /Too many attempts/],
  [502, /could not send your request/i],
] as const) {
  test(`server ${status} shows a helpful message and keeps the answers`, async ({ page }) => {
    await page.route('**/api/contact', (route) => route.fulfill({ status, json: { ok: false } }));
    await toStep4(page);
    await fillDetails(page);
    await page.getByRole('button', { name: 'Send request' }).click();
    await expect(page.getByRole('alert').filter({ hasText: message })).toBeVisible();
    // A short line under the button, not a large box
    const box = await page.getByRole('alert').filter({ hasText: message }).boundingBox();
    expect(box?.height ?? 999).toBeLessThan(110);
    await expect(page.getByLabel('Full name')).toHaveValue('Ada Obi');
  });
}

test('server field errors send the visitor back to the right step', async ({ page }) => {
  await page.route('**/api/contact', (route) =>
    route.fulfill({
      status: 422,
      json: { ok: false, code: 'invalid', errors: { email: 'Enter a valid email address.' } },
    }),
  );
  await toStep4(page);
  await fillDetails(page);
  await page.getByRole('button', { name: 'Send request' }).click();
  await expect(page.getByText('Enter a valid email address.')).toBeVisible();
});

test('offline: warns, then sends once when the connection returns', async ({ page }) => {
  let calls = 0;
  let online = false;
  await page.route('**/api/contact', (route) => {
    calls += 1;
    return online ? route.fulfill({ json: { ok: true } }) : route.abort('internetdisconnected');
  });
  await toStep4(page);
  await fillDetails(page);
  await page.evaluate(() =>
    Object.defineProperty(navigator, 'onLine', { get: () => false, configurable: true }),
  );
  await page.getByRole('button', { name: 'Send request' }).click();
  await expect(page.getByText('You’re offline.')).toBeVisible();
  online = true;
  await page.evaluate(() => {
    Object.defineProperty(navigator, 'onLine', { get: () => true, configurable: true });
    window.dispatchEvent(new Event('online'));
  });
  await expect(page).toHaveURL(/thank-you/);
  expect(calls).toBe(2);
});

test('every step, and the error state, has no axe violations', async ({ page }) => {
  test.setTimeout(120_000);
  const check = async () => {
    const r = await new AxeBuilder({ page }).analyze();
    expect(r.violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target).join(' | ')}`)).toEqual(
      [],
    );
  };
  await check();
  await page.getByRole('button', { name: 'Continue' }).click();
  await check();
  await toStep2(page);
  await check();
  await page.getByRole('button', { name: 'Continue' }).click();
  await check();
  await page
    .getByLabel('Tell us what you have in mind')
    .fill('We need a system that connects our clinics.');
  await page.getByLabel('When do you need it?').selectOption('asap');
  await page.getByRole('button', { name: 'Continue' }).click();
  await check();
  await page.locator('main label', { hasText: 'Not sure yet' }).click();
  await page.getByRole('button', { name: 'Continue' }).click();
  await check();
});

test('thank-you page has one h1 and no axe violations', async ({ page }) => {
  await page.goto('/start/thank-you/');
  await expect(page.getByRole('heading', { level: 1 })).toHaveCount(1);
  const r = await new AxeBuilder({ page }).analyze();
  expect(r.violations).toEqual([]);
});
