import { test, expect } from '@playwright/test';
test('Open a curated show through its visitor link', async ({ page, context }) => {
  await page.goto('/');
  await expect(
    page.getByRole('heading', { name: 'Museum of Small Disasters', exact: true }),
  ).toBeVisible();
  await page.getByLabel('Exhibition title').fill('Lost and toasted');
  await page.getByRole('button', { name: /lone sock/ }).click();
  await page.getByRole('button', { name: /bent key/ }).click();
  await page.getByRole('button', { name: 'Open exhibition', exact: true }).click();
  const url = (await page
    .getByRole('link', { name: 'Gallery entrance' })
    .getAttribute('href'))!;
  const guest = await context.newPage();
  await guest.goto(url);
  const id = new URL(url).searchParams.get('room');
  await expect(guest.getByRole('heading', { name: 'Lost and toasted' })).toBeVisible();
  await expect(guest.getByRole('heading', { name: 'The bent key' })).toBeVisible();
  expect((await guest.request.get('/api/rooms/' + id)).status()).toBe(200);
  if (process.env.CAPTURE_PREVIEW && test.info().project.name === 'desktop')
    await page.screenshot({ path: 'docs/preview.png', fullPage: true });
  const width = page.viewportSize()!.width;
  await expect
    .poll(() => page.evaluate(() => document.documentElement.scrollWidth))
    .toBeLessThanOrEqual(width);
  await page.goto('/');
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  await page.keyboard.press('Tab');
  await expect(page.locator(':focus')).toHaveCount(1);
});
