import { describe, it, expect, beforeEach } from 'vitest';
import { allowRequest, clientKey, resetRateLimit, trackedAddresses, LIMIT, WINDOW_SECONDS } from '@/lib/rate-limit';

const context = (clientAddress?: string, headers: Record<string, string> = {}) => ({
  request: new Request('https://example.com/_actions/contact', { method: 'POST', headers }),
  clientAddress: clientAddress as string,
});

describe('the brake on the forms', () => {
  beforeEach(() => resetRateLimit());

  it('allows up to the limit and refuses the one after it', () => {
    const now = 1_000_000;
    for (let i = 0; i < LIMIT; i++) expect(allowRequest('1.2.3.4', now).allowed).toBe(true);
    expect(allowRequest('1.2.3.4', now).allowed).toBe(false);
  });

  it('says how long to wait, in whole seconds within the window', () => {
    const now = 1_000_000;
    for (let i = 0; i < LIMIT; i++) allowRequest('1.2.3.4', now);
    const refused = allowRequest('1.2.3.4', now + 10_000);
    expect(refused.allowed).toBe(false);
    expect(refused.retryAfter).toBeGreaterThan(0);
    expect(refused.retryAfter).toBeLessThanOrEqual(WINDOW_SECONDS);
  });

  it('starts the count again once the window has passed', () => {
    const now = 1_000_000;
    for (let i = 0; i < LIMIT; i++) allowRequest('1.2.3.4', now);
    expect(allowRequest('1.2.3.4', now).allowed).toBe(false);
    expect(allowRequest('1.2.3.4', now + WINDOW_SECONDS * 1000 + 1).allowed).toBe(true);
  });

  it('counts each address separately, so one caller cannot refuse another', () => {
    const now = 1_000_000;
    for (let i = 0; i < LIMIT + 1; i++) allowRequest('1.2.3.4', now);
    expect(allowRequest('5.6.7.8', now).allowed).toBe(true);
  });

  it('allows the request when no address can be read', () => {
    for (let i = 0; i < LIMIT * 10; i++) expect(allowRequest(null).allowed).toBe(true);
  });

  it('stops growing under rotating addresses, and keeps answering', () => {
    const now = 1_000_000;
    for (let i = 0; i < 12_000; i++) {
      expect(allowRequest(`10.${Math.floor(i / 65536)}.${Math.floor(i / 256) % 256}.${i % 256}`, now).allowed).toBe(true);
    }
    expect(trackedAddresses()).toBeLessThanOrEqual(10_000);
    // Past the cap a new address goes uncounted, so it is never refused.
    for (let i = 0; i < LIMIT + 3; i++) expect(allowRequest('203.0.113.9', now).allowed).toBe(true);
  });

  it('forgets ended windows rather than holding a slot for ever', () => {
    const now = 1_000_000;
    for (let i = 0; i < 500; i++) allowRequest(`192.0.2.${i % 256}-${i}`, now);
    expect(trackedAddresses()).toBe(500);
    allowRequest('198.51.100.1', now + WINDOW_SECONDS * 1000 + 1);
    expect(trackedAddresses()).toBeLessThan(500);
  });
});

describe('the address a request is counted against', () => {
  it('is the address Astro gives', () => {
    expect(clientKey(context('9.9.9.9'))).toBe('9.9.9.9');
  });

  it('is the Cloudflare header when Astro has none', () => {
    expect(clientKey(context(undefined, { 'cf-connecting-ip': '7.7.7.7' }))).toBe('7.7.7.7');
  });

  it('is read safely from an adapter that throws on clientAddress', () => {
    const throwing = {
      request: new Request('https://example.com/', { headers: { 'cf-connecting-ip': '7.7.7.7' } }),
      get clientAddress(): string {
        throw new Error('not supported');
      },
    };
    expect(clientKey(throwing)).toBe('7.7.7.7');
  });

  /**
   * Behind nginx or Caddy on the same machine every request comes from
   * 127.0.0.1; counting that would let five visitors a minute lock out the
   * rest. The proxy appends the address it saw to x-forwarded-for, so the
   * last entry is the one to trust; the entries before it are the client's.
   */
  it('is the last x-forwarded-for entry behind a local proxy, not the loopback', () => {
    expect(clientKey(context('127.0.0.1', { 'x-forwarded-for': '6.6.6.6, 3.3.3.3' }))).toBe('3.3.3.3');
    expect(clientKey(context('::ffff:127.0.0.1', { 'x-forwarded-for': '3.3.3.3' }))).toBe('3.3.3.3');
  });

  it('is null for a loopback without a proxy header, so the request is allowed', () => {
    expect(clientKey(context('127.0.0.1'))).toBeNull();
    expect(clientKey(context('::1'))).toBeNull();
  });

  it('is null when nothing identifies the caller', () => {
    expect(clientKey(context())).toBeNull();
  });
});
