import { ActionError, defineAction } from 'astro:actions';
import { CONTACT_FORM_ENDPOINT, NEWSLETTER_API_KEY, NEWSLETTER_ENDPOINT, RESEND_API_KEY } from 'astro:env/server';
import siteConfig from '@/config/site.config';
import { contactSchema, newsletterSchema } from '@/lib/forms';
import { postJson, warnUndelivered, DeliveryError } from '@/lib/form-delivery';
import { normalizeEmail, signToken } from '@/lib/newsletter';
import { allowRequest, clientKey } from '@/lib/rate-limit';
import { sendConfirmation, sendContactMail } from '@/lib/resend';

/**
 * Astro Actions: the server side of the contact form and the newsletter
 * signup. Actions render on demand (via the adapter resolved in
 * astro.config.mjs), even though every page is prerendered.
 *
 * Delivery, in this order:
 * - RESEND_API_KEY set: the contact form mails the site's address through
 *   Resend, and the newsletter signup sends a confirmation email (double
 *   opt-in). The address is added to Resend's contacts only after its owner
 *   clicks the link, on /newsletter/ (src/pages/api/newsletter.ts). See
 *   src/lib/resend.ts.
 * - CONTACT_FORM_ENDPOINT / NEWSLETTER_ENDPOINT set: each submission is
 *   forwarded as JSON to your own endpoint (a webhook, a serverless function,
 *   Zapier, Formspree...). NEWSLETTER_API_KEY, when set, is sent as a Bearer
 *   token with newsletter requests. A newsletter sent there is single opt-in
 *   unless your endpoint confirms the address itself.
 * - Neither, in production: the submission is refused, so the form shows an
 *   error instead of telling the visitor a message was sent that nobody gets.
 * - Neither, in development: the submission is logged and discarded. That
 *   path is marked @velocity-stub; `npm run check:agent` warns about it.
 *
 * Every submission first passes the rate limit (src/lib/rate-limit.ts): five
 * a minute from one address.
 */
export const server = {
  contact: defineAction({
    accept: 'form',
    input: contactSchema,
    handler: async ({ honeypot, ...data }, context) => {
      brake(context);
      // Bots fill hidden fields. Report success so they don't retry, but drop it.
      if (honeypot) return { success: true };

      if (RESEND_API_KEY) {
        await deliver('contact', () => sendContactMail(data));
        return { success: true };
      }
      if (CONTACT_FORM_ENDPOINT) {
        await deliver('contact', () => postJson(CONTACT_FORM_ENDPOINT!, data));
        return { success: true };
      }
      if (import.meta.env.PROD) notSetUp('contact');

      // @velocity-stub contact (no delivery configured: discarded, see npm run check:agent)
      warnUndelivered('contact', 'RESEND_API_KEY or CONTACT_FORM_ENDPOINT');
      if (import.meta.env.DEV) {
        // eslint-disable-next-line no-console
        console.log('[actions.contact]', data);
      }
      return { success: true };
    },
  }),

  newsletter: defineAction({
    accept: 'form',
    input: newsletterSchema,
    handler: async ({ email, website }, context) => {
      brake(context);
      if (website) return { success: true, confirm: false };

      if (RESEND_API_KEY) {
        const address = normalizeEmail(email);
        const link = new URL(`/newsletter/?t=${await signToken(address, RESEND_API_KEY)}`, siteConfig.url);
        await deliver('newsletter', () => sendConfirmation(address, link.href));
        // The form tells the visitor to look for the email.
        return { success: true, confirm: true };
      }
      if (NEWSLETTER_ENDPOINT) {
        const headers: Record<string, string> = NEWSLETTER_API_KEY
          ? { authorization: `Bearer ${NEWSLETTER_API_KEY}` }
          : {};
        await deliver('newsletter', () => postJson(NEWSLETTER_ENDPOINT!, { email }, headers));
        return { success: true, confirm: false };
      }
      if (import.meta.env.PROD) notSetUp('newsletter');

      // @velocity-stub newsletter (no delivery configured: discarded, see npm run check:agent)
      warnUndelivered('newsletter', 'RESEND_API_KEY or NEWSLETTER_ENDPOINT');
      if (import.meta.env.DEV) {
        // eslint-disable-next-line no-console
        console.log('[actions.newsletter]', email);
      }
      return { success: true, confirm: false };
    },
  }),
};

/** Refuse a sixth submission within a minute from one address. */
function brake(context: { request: Request; clientAddress: string }): void {
  if (!allowRequest(clientKey(context)).allowed) {
    throw new ActionError({ code: 'TOO_MANY_REQUESTS', message: 'Too many submissions from this address.' });
  }
}

function notSetUp(form: string): never {
  console.error(`[actions.${form}] refused: set RESEND_API_KEY, or the form's endpoint, to deliver it`);
  throw new ActionError({ code: 'INTERNAL_SERVER_ERROR', message: `The ${form} form is not set up.` });
}

/**
 * Run a delivery and turn any failure into an ActionError, so the form shows
 * its error message instead of telling the visitor it worked.
 */
async function deliver(form: string, send: () => Promise<void>): Promise<void> {
  try {
    await send();
  } catch (error) {
    // Log only the status: a fetch error's message can include the endpoint URL and any token in it.
    const status = error instanceof DeliveryError ? error.status : undefined;
    console.error(`[actions.${form}] delivery failed${status ? ` (HTTP ${status})` : ''}`);
    throw new ActionError({ code: 'INTERNAL_SERVER_ERROR', message: `The ${form} form could not be delivered.` });
  }
}
