import { expect, test } from '@playwright/test';

// The floating share bar under a post (components/blog/ShareBar.astro).
const POST = '/blog/choose-your-colour/';

test('a post has the floating share bar with its links, and no like button', async ({ page }) => {
  await page.goto(POST);
  const bar = page.getByRole('complementary', { name: 'Share this post' });
  await expect(bar).toBeVisible();
  expect(await bar.evaluate((el) => getComputedStyle(el).position)).toBe('fixed');
  await expect(bar.getByRole('link', { name: 'Share on X' })).toHaveAttribute('href', /x\.com\/intent\/post\?text=.+&url=.+choose-your-colour/);
  await expect(bar.getByRole('link', { name: 'Share on LinkedIn' })).toHaveAttribute('href', /linkedin\.com\/sharing\/share-offsite\/\?url=.+choose-your-colour/);
  await expect(bar.getByRole('button', { name: /like/i })).toHaveCount(0);
});

test('copy puts the post address on the clipboard', async ({ page, context }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  await page.goto(POST);
  await page.getByRole('button', { name: 'Copy the link' }).click();
  await expect(page.locator('[data-share-status]')).toHaveText('The link was copied.');
  expect(await page.evaluate(() => navigator.clipboard.readText())).toMatch(/\/blog\/choose-your-colour\/$/);
});
