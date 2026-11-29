import { expect, test } from '@playwright/test';
import { redirects } from '../../src/config/redirects.mjs';

/**
 * Old addresses (src/config/redirects.mjs): each answers with a permanent
 * redirect to a page that exists, and the pages 3.0 still has aren't caught.
 */
test('every old address redirects permanently to a page that exists', async ({ request }) => {
  for (const [from, to] of Object.entries(redirects)) {
    const response = await request.get(`${from}/`, { maxRedirects: 0 });
    expect(response.status(), from).toBe(301);
    expect(new URL(response.headers().location ?? '', 'http://x').pathname, from).toBe(to);
  }
  for (const to of new Set(Object.values(redirects))) {
    expect((await request.get(to)).status(), to).toBe(200);
  }
});

test('pages that 3.0 still has are not redirected', async ({ request }) => {
  for (const path of ['/blog/tag/projects/', '/projects/astro-rocket/', '/blog/writing-posts/']) {
    expect((await request.get(path, { maxRedirects: 0 })).status(), path).toBe(200);
  }
});
