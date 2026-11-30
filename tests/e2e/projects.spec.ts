/**
 * The project pages (the portfolio), which tests/e2e/site.ts doesn't list:
 * every default-locale project loads without errors and passes axe, on a
 * desktop and a phone. Skipped when aurora.config.mjs → projects is off.
 */
import fs from 'node:fs';
import path from 'node:path';
import { expect, test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { aurora } from '../../src/config/aurora.config.mjs';
import { defaultLocale } from '../../src/i18n/locales.mjs';

const dir = path.join(process.cwd(), 'src/content/projects', defaultLocale);
const slugs = fs.existsSync(dir)
  ? fs
      .readdirSync(dir)
      .filter((f) => /\.mdx?$/.test(f))
      .filter((f) => !/^draft:\s*true/m.test(fs.readFileSync(path.join(dir, f), 'utf8')))
      .map((f) => f.replace(/\.mdx?$/, ''))
  : [];

const VIEWPORTS = {
  desktop: { width: 1280, height: 800 },
  mobile: { width: 390, height: 844 },
};

for (const slug of aurora.projects ? slugs : []) {
  const url = `/projects/${slug}`;
  test.describe(url, () => {
    test('renders without console errors', async ({ page }) => {
      const errors: string[] = [];
      page.on('pageerror', (err) => errors.push(err.message));
      page.on('console', (msg) => msg.type() === 'error' && errors.push(msg.text()));
      const response = await page.goto(url);
      expect(response?.status()).toBe(200);
      await expect(page.locator('h1')).toHaveCount(1);
      expect(errors).toEqual([]);
    });

    for (const [device, viewport] of Object.entries(VIEWPORTS)) {
      test(`has no serious accessibility violations on ${device}`, async ({ page }) => {
        await page.setViewportSize(viewport);
        await page.emulateMedia({ reducedMotion: 'reduce' });
        await page.goto(url);
        const { violations } = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa']).exclude('astro-dev-toolbar').analyze();
        const serious = violations.filter((v) => v.impact === 'serious' || v.impact === 'critical');
        expect(serious.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(' ')).join(', ')}`)).toEqual([]);
      });
    }
  });
}

test('a tag page shows the projects with that tag', async ({ page }) => {
  test.skip(!aurora.projects, 'projects are off');
  await page.goto('/projects');
  const tag = page.locator('.pj-tags a.pj-tag[href*="/tag/"]').first();
  const count = Number(await tag.locator('.pj-tag__count').innerText());
  await tag.click();
  await expect(page).toHaveURL(/\/projects\/tag\//);
  await expect(page.locator('h1')).toHaveText(/^\s*#/);
  await expect(page.locator('.pj-grid > li')).toHaveCount(count);
});

test('the gallery beside a project title moves with its buttons', async ({ page }) => {
  test.skip(!aurora.projects || !slugs.includes('astro-rocket'), 'no demo gallery');
  await page.goto('/projects/astro-rocket');
  const gallery = page.getByRole('region', { name: /pictures/ });
  await expect(gallery).toBeVisible();
  await expect(page.getByRole('link', { name: 'View the demo' })).toBeVisible();
  const current = gallery.locator('[data-carousel-current]');
  await expect(current).toHaveText('1');
  await gallery.getByRole('button', { name: 'Next picture' }).click();
  await expect(current).toHaveText('2');
  await expect(gallery.getByRole('tab').nth(1)).toHaveAttribute('aria-selected', 'true');
});
