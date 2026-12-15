---
name: connect-forms
description: Make this site's contact form and newsletter signup deliver for real, through Resend (built in), the user's own endpoint, or another provider wired into the Astro Actions in src/actions/index.ts, with secrets in astro:env and the newsletter kept double opt-in. Use when asked to make the contact form send email, connect the newsletter signup, set up Resend or form delivery, or when a form shows an error on the live site.
---

# Connect the forms

**First, read the Project notes in `AGENTS.md`.** They describe this site's own conventions and take priority over the examples here.

`ContactForm` and `NewsletterForm` submit to the `contact` and `newsletter` Actions in `src/actions/index.ts`. Each Action delivers in this order:

1. **`RESEND_API_KEY` set:** the contact form mails `email` in `src/config/site.config.ts` through Resend, with the visitor's address as reply-to; the newsletter signup mails the visitor a signed link to `/newsletter/`, and only the click there (`src/pages/api/newsletter.ts`) adds the address to Resend's contacts (`src/lib/resend.ts`, `src/lib/newsletter.ts`).
2. **`CONTACT_FORM_ENDPOINT` / `NEWSLETTER_ENDPOINT` set:** the submission is forwarded as JSON to that address (`postJson` in `src/lib/form-delivery.ts`), with `NEWSLETTER_API_KEY` as a Bearer token on newsletter requests. A newsletter sent there is single opt-in unless the endpoint confirms the address itself.
3. **Neither, in production:** the submission is refused and the form shows its error, instead of telling the visitor a message was sent that nobody gets. Keep that refusal.
4. **Neither, in development:** the submission is logged and discarded. That path carries `// @velocity-stub contact` or `// @velocity-stub newsletter`, and `pnpm check:agent` warns about it while the form's endpoint variable isn't set (also when Resend is set up; the warning is then expected).

Every submission first passes the rate limit (`src/lib/rate-limit.ts`, five a minute per address) and a honeypot field. Actions run on the server through the deploy adapter, while every page stays prerendered. Don't add `output: 'server'`.

## 1. Choose the route

Ask the user which they want. If they have no preference, use Resend: it needs no code.

| Route | What to do |
|-------|------------|
| Resend | Steps 2 and 4 |
| Their own webhook or form service (Zapier, Make, Formspree, a serverless function) | Set `CONTACT_FORM_ENDPOINT` and/or `NEWSLETTER_ENDPOINT`, then step 4 |
| Another provider (Postmark, Buttondown, Kit, Mailchimp…) | Step 3, then step 4 |

## 2. Set up Resend

The variables are declared in `env.schema` in `astro.config.mjs` and described in `.env.example`:

| Variable | |
|---|---|
| `RESEND_API_KEY` | The Resend key. It also signs the newsletter's confirmation links |
| `RESEND_FROM_EMAIL` | The sender, on a domain verified in Resend; without it, `email` in `site.config.ts` |
| `RESEND_SEGMENT_ID` | Optional: the segment confirmed subscribers go into |

- Put real values in `.env` locally, which git ignores, and in the hosting platform's environment settings for production. On Cloudflare, use `wrangler secret put`. A self-hosted Node server doesn't load `.env` by itself, so start it with `node --env-file=.env dist/server/entry.mjs`.
- `SITE_URL` must be the live address: the newsletter's confirmation link is built from it.
- Contact messages go to `email` in `site.config.ts`; make sure it's the user's own address.
- The sender's domain must be verified in Resend. Resend's `onboarding@resend.dev` sender only delivers to the Resend account owner's own address, which is fine for a first test.
- The emails' words are under `contactMail` and `newsletterMail` in `src/i18n/translations/<language>.ts`.

## 3. Wire another provider

Add the provider's variables to `env.schema` in `astro.config.mjs`, `optional: true` and `access: 'secret'`, so the site still builds without them, and describe each in `.env.example` with a placeholder value, never a real one. Import them from `astro:env/server`, never from `import.meta.env` or `process.env`.

Write the call next to `src/lib/resend.ts` (a module such as `src/lib/postmark.ts`) with `fetch`, not the provider's Node SDK: `fetch` works on every adapter the site deploys to (Node, Vercel, Netlify, Cloudflare). Read the provider's current API reference for the endpoint and body before writing the request; don't guess field names. Throw a `DeliveryError` (from `src/lib/form-delivery.ts`) when the response isn't OK.

Call it from the Action in `src/actions/index.ts`, in the same shape as the Resend branch:

```ts
if (POSTMARK_SERVER_TOKEN) {
  await deliver('contact', () => sendWithPostmark(data));
  return { success: true };
}
```

- Keep the honeypot check and `brake(context)` first, and keep `honeypot` (contact) and `website` (newsletter) optional in `src/lib/forms.ts`: a validation error would tell a bot which field gave it away.
- `deliver()` turns any failure into an `ActionError`, so the form shows its translated error. Never return `{ success: true }` for a message that wasn't delivered.
- Send contact messages to the site's owner with the visitor's address as reply-to. Don't send to the visitor's address, or the form becomes an open relay.
- Keep the newsletter double opt-in: send the confirmation email first and add the address only after the click, as `src/pages/api/newsletter.ts` does for Resend. An address that is already subscribed counts as success; check how the provider reports it (often a `409`), and don't treat other errors as success.
- Log the status with `console.error`, never the key or the endpoint URL.
- Update the privacy page (`src/i18n/privacy/<language>.astro`, every language the site has) to name the new provider and what it receives.

## 4. Send a real message

Validation and type checks don't prove delivery. Before you report a form as working, send a real submission.

1. If no key or endpoint is available in `.env` or the environment, **stop and ask the user for one**. Don't invent a key, mock the provider, or report the form as working without a real send. Tell the user which variables to set and where.
2. Start the dev server with `pnpm dev:bg` and get the port from `pnpm astro dev status`.
3. Submit the form in the browser, or post to the Action directly. `checkOrigin` is on, so send an `Origin` header:

   ```sh
   curl -i -X POST "http://localhost:4321/_actions/contact" \
     -H "Origin: http://localhost:4321" \
     -F name="Delivery test" -F email="you@example.com" \
     -F message="Testing the contact form delivery."
   ```

   Use the real port in both places, and post to `/_actions/newsletter` with only `-F email=…` for the newsletter.
4. Expect HTTP 200. Then confirm with the user, or in the provider's dashboard or logs, that the email arrived. For the newsletter, open the link in the confirmation email, press the button and check that the address is in the contacts. A 200 alone only proves the handler didn't throw.
5. Unset the key, or set an invalid one, and check that the form now shows an error instead of success.

## 5. The E2E form tests

`tests/e2e/forms.spec.ts` runs against the built server, which `playwright.config.ts` starts with `CONTACT_FORM_ENDPOINT` and `NEWSLETTER_ENDPOINT` pointing at a stand-in endpoint, so the forms deliver there without sending real email. Keep it that way. If you add a provider that the Actions try before the endpoints, make sure its variable isn't set when the tests run, or every run sends real email.

## 6. Check your work

1. Run `pnpm validate`.
2. Run `pnpm build && pnpm test:e2e` for the axe, CSP and form checks. If Playwright has no browser, ask before running `pnpm exec playwright install chromium`.
3. Tell the user which variables production needs, and that the forms only deliver once those are set on the hosting platform.
