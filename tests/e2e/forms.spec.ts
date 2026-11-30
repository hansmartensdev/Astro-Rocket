import { expect, test } from '@playwright/test';
import { hasRoute } from './site';

test.describe('contact form (Astro Action)', () => {
  test.skip(!hasRoute('contact'), 'no contact page in this project');

  test('submits successfully', async ({ page }) => {
    await page.goto('/contact');
    const form = page.locator('#contact-form');
    // Wait for the form's script, so the click isn't sent the plain way.
    await expect(form).toHaveAttribute('data-init', 'true');
    await form.getByLabel('Name').fill('Ada Lovelace');
    await form.getByLabel('Email').fill('ada@example.com');
    await form.getByLabel('Message').fill('Hello from the Playwright suite!');

    const actionCall = page.waitForResponse((r) => r.url().includes('/_actions/contact'));
    await form.getByRole('button', { name: 'Send Message' }).click();
    expect((await actionCall).status()).toBe(200);

    await expect(page.locator('#form-message')).toHaveText(/^Thanks, your message is on its way/);
    await expect(form.getByLabel('Name')).toHaveValue('');
  });

  test('shows server-side validation errors', async ({ page }) => {
    await page.goto('/contact');
    const form = page.locator('#contact-form');
    // Wait for the form's script, so the click isn't sent the plain way.
    await expect(form).toHaveAttribute('data-init', 'true');
    await form.getByLabel('Name').fill('Ada');
    await form.getByLabel('Email').fill('ada@example.com');
    await form.getByLabel('Message').fill('Too short');
    // Skip the browser's own checks (minlength) to reach the 10-char server rule
    await form.evaluate((el: HTMLFormElement) => (el.noValidate = true));
    await form.getByRole('button', { name: 'Send Message' }).click();

    await expect(page.locator('#form-message')).toHaveText(/at least 10 characters/);
  });

  test('shows a field error only after interaction, linked for screen readers', async ({ page }) => {
    await page.goto('/contact');
    const form = page.locator('#contact-form');
    // Wait for the form's script, so the click isn't sent the plain way.
    await expect(form).toHaveAttribute('data-init', 'true');
    const message = form.getByLabel('Message');
    const error = form.locator('[data-field-error]').filter({ has: page.locator('[data-field-error-text]') });

    // Nothing on load, even though the empty required field is invalid
    await expect(message).not.toHaveAttribute('aria-invalid', 'true');
    await expect(error.first()).toBeHidden();

    await message.fill('Too short');
    await message.blur();
    await expect(message).toHaveAttribute('aria-invalid', 'true');
    const errorId = await message.getAttribute('data-error-id');
    await expect(message).toHaveAttribute('aria-describedby', new RegExp(`\\b${errorId}\\b`));
    // In the site's language (ui.ts), not the browser's
    await expect(page.locator(`#${errorId}`)).toContainText('Use at least 10 characters (you have 9).');

    // Clears as soon as the value is valid
    await message.fill('Long enough to pass the check');
    await expect(message).not.toHaveAttribute('aria-invalid', 'true');
    await expect(page.locator(`#${errorId}`)).toBeHidden();
  });

  test('keeps help text the page linked itself while the error comes and goes', async ({ page }) => {
    await page.goto('/contact');
    const email = page.locator('#contact-form').getByLabel('Email');
    await email.evaluate((el) => {
      const help = document.createElement('p');
      help.id = 'external-help';
      help.textContent = 'We reply within a day.';
      el.closest('form')!.prepend(help);
      el.setAttribute('aria-describedby', 'external-help');
    });
    const errorId = await email.getAttribute('data-error-id');
    await email.fill('not-an-email');
    await email.blur();
    await expect(email).toHaveAttribute('aria-describedby', `external-help ${errorId}`);
    await email.fill('ada@example.com');
    await expect(email).toHaveAttribute('aria-describedby', 'external-help');
  });
});

test.describe('without JavaScript', () => {
  test.use({ javaScriptEnabled: false });

  test('forms still reach their Action', async ({ page }) => {
    test.skip(!hasRoute('contact'), 'no contact page in this project');
    await page.goto('/contact');
    const form = page.locator('#contact-form');
    await form.getByLabel('Name').fill('Ada Lovelace');
    await form.getByLabel('Email').fill('ada@example.com');
    await form.getByLabel('Message').fill('Hello from a browser without JavaScript');

    const actionCall = page.waitForResponse((r) => r.url().includes('/_actions/contact'));
    await form.getByRole('button', { name: 'Send Message' }).click();
    expect((await actionCall).status()).toBe(200);
  });
});

test('newsletter form subscribes via Astro Action', async ({ page }) => {
  await page.goto('/blog/choose-your-colour/');
  const form = page.locator('form.newsletter-form').first();
  await expect(form).toHaveAttribute('data-init', 'true');
  await form.locator('input[name="email"]').fill('ada@example.com');
  await form.getByRole('button').click();
  await expect(form.locator('.newsletter-message')).toHaveText('Thanks for subscribing!');
});

test('a press on Send that ends a too-short message still sends the form', async ({ page }) => {
  // Pressing the button blurs the message field, which then shows its error
  // above the button. If the error came at once, the button would move from
  // under the pointer before the release and the click would be lost.
  await page.goto('/contact');
  const form = page.locator('#contact-form');
  await expect(form).toHaveAttribute('data-init', 'true');
  await form.getByLabel('Name').fill('Ada');
  await form.getByLabel('Email').fill('ada@example.com');
  await form.getByLabel('Message').fill('Too short');
  await form.evaluate((el: HTMLFormElement) => (el.noValidate = true));
  const send = form.getByRole('button', { name: 'Send Message' });
  await send.scrollIntoViewIfNeeded();
  const box = await send.boundingBox();
  if (!box) throw new Error('no button');
  await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
  await page.mouse.down();
  await page.waitForTimeout(200);
  await page.mouse.up();
  await expect(page.locator('#form-message')).toHaveText(/at least 10 characters/);
  await expect(form.getByText(/Use at least 10 characters/)).toBeVisible();
});
