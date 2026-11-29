import { expect, test } from '@playwright/test';
import { redirects } from '../../src/config/redirects.mjs';

// 2.7's blog posts (src/config/redirects.mjs) go to the blog.
for (const [from, to] of Object.entries(redirects)) {
  test(`${from} redirects to ${to}`, async ({ request }) => {
    const response = await request.get(from, { maxRedirects: 0 });
    expect(response.status()).toBe(301);
    expect(new URL(response.headers().location, 'http://x').pathname).toBe(to);
  });
}
