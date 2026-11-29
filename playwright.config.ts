import { defineConfig, devices } from '@playwright/test';

const PORT = Number(process.env.E2E_PORT ?? 4399);
const SINK_PORT = PORT + 1;

/**
 * E2E tests run against the production build served by the Node adapter, so
 * prerendered pages, Astro Actions and the Pagefind index are all real.
 * Build first: `pnpm build && pnpm test:e2e` (CI does this).
 */
export default defineConfig({
  testDir: 'tests/e2e',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? [['github'], ['html', { open: 'never' }]] : 'list',
  use: {
    baseURL: `http://localhost:${PORT}`,
    trace: 'on-first-retry',
  },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
  webServer: [
    // A stand-in for the forms' delivery: it answers every POST with 200, so
    // the contact and newsletter Actions deliver (CONTACT_FORM_ENDPOINT,
    // NEWSLETTER_ENDPOINT) instead of refusing, as production does without a
    // way to send. No email leaves the machine.
    {
      command: `"${process.execPath}" -e "require('http').createServer((q, s) => { q.resume(); q.on('end', () => s.end('{}')); }).listen(${SINK_PORT})"`,
      port: SINK_PORT,
      reuseExistingServer: !process.env.CI,
    },
    {
      command: `"${process.execPath}" dist/server/entry.mjs`,
      port: PORT,
      env: {
        HOST: '127.0.0.1',
        PORT: String(PORT),
        CONTACT_FORM_ENDPOINT: `http://127.0.0.1:${SINK_PORT}/contact`,
        NEWSLETTER_ENDPOINT: `http://127.0.0.1:${SINK_PORT}/newsletter`,
      },
      reuseExistingServer: !process.env.CI,
    },
  ],
});
