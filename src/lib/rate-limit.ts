/**
 * A brake on the public forms.
 *
 * The contact and newsletter Actions (src/actions/index.ts) and the
 * newsletter's confirmation endpoint (src/pages/api/newsletter.ts) take posts
 * from anyone and spend the site owner's Resend account: one sends mail from
 * their domain, the others send confirmation mail and write contacts.
 * Validation and the honeypot stop a bot that fills every field it finds;
 * neither stops somebody who reads the form once and posts it in a loop. That
 * loop would use up the day's Resend quota, after which the real contact form
 * fails, fill the owner's inbox, and can get the sending domain flagged.
 *
 * WHAT THIS CATCHES, AND WHAT IT DOESN'T
 *
 * The count lives in this module's memory, so it is per server instance. That
 * stops one client hammering one warm instance: a script, a scraper. It
 * doesn't stop a flood spread across many addresses, and on a serverless host
 * the real ceiling is this limit times the number of warm instances, with a
 * cold start beginning again at zero. On Cloudflare Workers it is weakest,
 * because an isolate is short-lived.
 *
 * A limiter in front of the site is better for a site under real pressure:
 * Vercel's firewall, Cloudflare's or Netlify's rate limiting. Those see the
 * request before any of this runs and hold one count for every instance. This
 * module is the floor every site built with the theme gets.
 *
 * IT FAILS OPEN, ON PURPOSE
 *
 * When no client address can be read, the request is allowed. A contact form
 * that refuses real enquiries is a worse failure than one that is sometimes
 * spammed, and the address is missing when a host doesn't expose it, not when
 * somebody is attacking.
 *
 * KEYED ON THE ADDRESS, NOT ON THE SUBMITTED EMAIL
 *
 * Whoever posts chooses the email field, so keying on it would let them dodge
 * the limit by changing it. The cost: an office or a mobile carrier shares
 * one address, so a second person behind it can be caught. At five posts a
 * minute that is unlikely to reach anybody real.
 */

/** Requests allowed per address within a window. */
export const LIMIT = 5;

/** Length of the window, in seconds. */
export const WINDOW_SECONDS = 60;

/**
 * Most addresses tracked at once. Somebody rotating source addresses would
 * otherwise grow the map until the instance runs out of memory. Ended windows
 * are swept on write, and once the cap is reached a new address is let through
 * uncounted: refusing it would turn a full map into an outage.
 */
const MAX_KEYS = 10_000;

interface Window {
  count: number;
  /** Epoch milliseconds at which this window ends. */
  reset: number;
}

const windows = new Map<string, Window>();

function sweep(now: number): void {
  for (const [key, window] of windows) {
    if (now > window.reset) windows.delete(key);
  }
}

export interface RateLimitResult {
  allowed: boolean;
  /** Seconds until the current window ends. 0 when the request was allowed. */
  retryAfter: number;
}

/** Count an attempt against a key. A null key (no address) is allowed. */
export function allowRequest(key: string | null, now: number = Date.now()): RateLimitResult {
  if (!key) return { allowed: true, retryAfter: 0 };

  const existing = windows.get(key);
  if (!existing || now > existing.reset) {
    if (!existing) {
      sweep(now);
      if (windows.size >= MAX_KEYS) return { allowed: true, retryAfter: 0 };
    }
    windows.set(key, { count: 1, reset: now + WINDOW_SECONDS * 1000 });
    return { allowed: true, retryAfter: 0 };
  }

  existing.count += 1;
  if (existing.count <= LIMIT) return { allowed: true, retryAfter: 0 };
  return { allowed: false, retryAfter: Math.ceil((existing.reset - now) / 1000) };
}

/** The machine itself: a proxy on the same server, or a test run. */
const isLoopback = (address: string) => /^(127\.|::1$|::ffff:127\.)/.test(address);

/**
 * The address to count against, or null when none can be read.
 *
 * `clientAddress` is what Astro gives an Action or an endpoint; the Vercel,
 * Netlify and Node adapters fill it in. Reading it throws on an adapter that
 * doesn't support it, so it is read inside a try. Cloudflare passes the
 * address as a header.
 *
 * A loopback address isn't the visitor's: behind nginx or Caddy on the same
 * machine every request comes from 127.0.0.1, and counting that would let
 * five visitors a minute lock everyone else out. Then the proxy's
 * x-forwarded-for is used, its last entry, which is the one the proxy added
 * (the entries before it are whatever the client sent). Without it, the
 * request is allowed.
 */
export function clientKey(context: { request: Request; clientAddress: string }): string | null {
  let address: string | undefined;
  try {
    address = context.clientAddress;
  } catch {
    // The adapter doesn't support it; fall through to the headers.
  }
  if (address && !isLoopback(address)) return address;

  const headers = context.request.headers;
  const cloudflare = headers.get('cf-connecting-ip')?.trim();
  if (cloudflare) return cloudflare;

  const forwarded = headers.get('x-forwarded-for')?.split(',').at(-1)?.trim();
  return forwarded && !isLoopback(forwarded) ? forwarded : null;
}

/** Reset the counters. For the tests; nothing in the site calls it. */
export function resetRateLimit(): void {
  windows.clear();
}

/** How many addresses are tracked. For the tests: the sweep and the cap. */
export function trackedAddresses(): number {
  return windows.size;
}
