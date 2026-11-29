/**
 * Mail through Resend's REST API, with fetch: no SDK, so it runs on every
 * host. Used by the contact and newsletter Actions (src/actions/index.ts) and
 * the newsletter's confirmation endpoint (src/pages/api/newsletter.ts).
 *
 *   RESEND_API_KEY     the key; without it the forms use Velocity's delivery
 *   RESEND_FROM_EMAIL  the sender, on a domain verified in Resend; defaults
 *                      to `email` in site.config.ts
 *   RESEND_SEGMENT_ID  the segment confirmed subscribers go into, when set
 *
 * Messages from the contact form go to `email` in site.config.ts, with the
 * sender as reply-to. The emails' words are under `contactMail` and
 * `newsletterMail` in the translations.
 */
import { RESEND_API_KEY, RESEND_FROM_EMAIL, RESEND_SEGMENT_ID } from 'astro:env/server';
import siteConfig from '@/config/site.config';
import { defaultLocale, useTranslations } from '@/i18n';
import { DeliveryError } from '@/lib/form-delivery';

const RESEND = 'https://api.resend.com';
const t = useTranslations(defaultLocale);

export const escapeHtml = (s: string) =>
  s.replace(
    /[&<>"']/g,
    (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c] ?? c
  );

/** The sender: the site's name with RESEND_FROM_EMAIL, or the site's address. */
function sender(): string {
  const from = RESEND_FROM_EMAIL || siteConfig.email;
  return from.includes('<') ? from : `${siteConfig.name} <${from}>`;
}

function resend(path: string, method: string, body?: unknown): Promise<Response> {
  return fetch(`${RESEND}${path}`, {
    method,
    headers: {
      Authorization: `Bearer ${RESEND_API_KEY}`,
      'Content-Type': 'application/json',
    },
    body: body === undefined ? undefined : JSON.stringify(body),
    signal: AbortSignal.timeout(10_000),
  });
}

/**
 * Log what Resend answered, for the site's owner (an unverified domain, a
 * wrong key), then fail the delivery so the form shows its error.
 */
async function fail(step: string, response: Response): Promise<never> {
  const detail = await response.text().catch(() => '');
  console.error(`[resend] ${step} refused (HTTP ${response.status}): ${detail.slice(0, 300)}`);
  throw new DeliveryError(response.status);
}

/** A message from the contact form, to the site's address, with the sender as reply-to. */
export async function sendContactMail(data: { name: string; email: string; subject?: string; message: string }): Promise<void> {
  const via = t('contactMail.via', { site: siteConfig.name });
  const subject = data.subject?.trim() || t('contactMail.subject', { name: data.name, site: siteConfig.name });
  const text = [`${data.name} <${data.email}>`, via, '', data.message].join('\n');
  const html = `
    <p><strong>${escapeHtml(data.name)}</strong> &lt;${escapeHtml(data.email)}&gt;<br>
    <span style="color:#566078">${escapeHtml(via)}</span></p>
    <p style="white-space:pre-wrap;font-size:16px;line-height:1.5">${escapeHtml(data.message)}</p>
  `;
  const response = await resend('/emails', 'POST', {
    from: sender(),
    to: [siteConfig.email],
    reply_to: data.email,
    subject,
    text,
    html,
  });
  if (!response.ok) await fail('email', response);
}

/** Step 1 of the newsletter: the email with the link to confirm. */
export async function sendConfirmation(email: string, link: string): Promise<void> {
  const site = siteConfig.name;
  const intro = t('newsletterMail.intro', { site });
  const button = t('newsletterMail.button');
  const ignore = t('newsletterMail.ignore');
  const text = [intro, '', `${button}: ${link}`, '', ignore].join('\n');
  const html = `
    <p style="font-size:16px;line-height:1.5">${escapeHtml(intro)}</p>
    <p style="margin:28px 0"><a href="${escapeHtml(link)}" style="display:inline-block;padding:14px 24px;border-radius:999px;background:#0b1020;color:#ffffff;text-decoration:none;font-weight:600">${escapeHtml(button)}</a></p>
    <p style="font-size:14px;line-height:1.5;color:#566078">${escapeHtml(ignore)}</p>
  `;
  const response = await resend('/emails', 'POST', {
    from: sender(),
    to: [email],
    subject: t('newsletterMail.subject', { site }),
    text,
    html,
  });
  if (!response.ok) await fail('email', response);
}

/** Step 2 of the newsletter: the confirmed address in Resend's contacts. */
export async function addContact(email: string): Promise<void> {
  const segments = RESEND_SEGMENT_ID ? [{ id: RESEND_SEGMENT_ID }] : undefined;
  const created = await resend('/contacts', 'POST', { email, unsubscribed: false, segments });
  if (created.ok) return;
  if (created.status === 401 || created.status === 403) await fail('contact', created);

  // Already a contact: subscribe it again, and put it in the segment.
  const id = encodeURIComponent(email);
  const updated = await resend(`/contacts/${id}`, 'PATCH', { unsubscribed: false });
  if (!updated.ok) await fail('contact', created);
  if (RESEND_SEGMENT_ID) {
    const added = await resend(`/contacts/${id}/segments/${encodeURIComponent(RESEND_SEGMENT_ID)}`, 'POST');
    // Already in the segment is fine too.
    if (!added.ok && added.status !== 409 && added.status !== 422) await fail('segment', added);
  }
}
