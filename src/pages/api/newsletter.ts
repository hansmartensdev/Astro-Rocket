/**
 * POST /api/newsletter: step 2 of the newsletter's double opt-in.
 *
 *   1. The signup form (NewsletterForm, through the `newsletter` Action in
 *      src/actions/index.ts) sends the address an email with a link to
 *      /newsletter/?t=<token>, signed and valid for three days
 *      (src/lib/newsletter.ts). Nothing is stored yet.
 *   2. The button on that page sends the token here. When the signature and
 *      the date hold, the address is added to Resend's contacts, in the
 *      segment RESEND_SEGMENT_ID when it's set. An address that is already a
 *      contact (it signed up before, or unsubscribed and came back) is
 *      subscribed again.
 *
 * The click is the reader's own: a mail program that opens links to scan
 * them lands on the page and confirms nothing. Sent without JavaScript, the
 * button gets a redirect to /newsletter/?status=<state> instead of JSON.
 * Rate-limited like the forms (src/lib/rate-limit.ts).
 */
import type { APIRoute } from 'astro';
import { RESEND_API_KEY } from 'astro:env/server';
import { verifyToken } from '@/lib/newsletter';
import { allowRequest, clientKey } from '@/lib/rate-limit';
import { addContact } from '@/lib/resend';

export const prerender = false;

type State = 'done' | 'expired' | 'failed' | 'busy';

export const POST: APIRoute = async (context) => {
  const { request } = context;
  const wantsPage = (request.headers.get('accept') ?? '').includes('text/html');
  const reply = (state: State, status = 200) =>
    wantsPage
      ? Response.redirect(new URL(`/newsletter/?status=${state}`, request.url), 303)
      : new Response(JSON.stringify({ success: state === 'done', state }), {
          status,
          headers: { 'Content-Type': 'application/json' },
        });

  if (!allowRequest(clientKey(context)).allowed) return reply('busy', 429);
  if (!RESEND_API_KEY) return reply('failed', 500);

  try {
    const token = (await request.formData()).get('token')?.toString() ?? '';
    const email = await verifyToken(token, RESEND_API_KEY);
    if (!email) return reply('expired', 400);
    await addContact(email);
    return reply('done');
  } catch {
    // src/lib/resend.ts has logged what Resend answered.
    return reply('failed', 500);
  }
};
