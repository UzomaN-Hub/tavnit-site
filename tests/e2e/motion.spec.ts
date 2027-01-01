import { expect, test } from '@playwright/test';

test('section headings drop in once per load and do not replay on scroll', async ({
  page,
  isMobile,
}) => {
  test.skip(!!isMobile, 'phones get the lighter page with no heading drops');
  await page.goto('/');
  await page.keyboard.press('Shift'); // the motion code starts on first interaction
  await expect(page.locator('html.drop-ready')).toHaveCount(1);

  const heading = page.locator('#faq-title');
  // Count every class change on the heading from now on.
  await heading.evaluate((el) => {
    (window as unknown as { __changes: number }).__changes = 0;
    new MutationObserver(() => {
      (window as unknown as { __changes: number }).__changes += 1;
    }).observe(el, { attributes: true, attributeFilter: ['class'] });
  });

  await heading.scrollIntoViewIfNeeded();
  await expect(heading).toHaveClass(/drop-run/);
  await page.waitForTimeout(800);
  const afterFirst = await page.evaluate(
    () => (window as unknown as { __changes: number }).__changes,
  );

  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(500);
  await heading.scrollIntoViewIfNeeded();
  await page.waitForTimeout(800);

  await expect(heading).toHaveClass(/drop-run/);
  const afterSecond = await page.evaluate(
    () => (window as unknown as { __changes: number }).__changes,
  );
  expect(afterSecond).toBe(afterFirst);
});
