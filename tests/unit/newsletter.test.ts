import { describe, it, expect } from 'vitest';
import { LINK_LIFETIME, normalizeEmail, signToken, verifyToken } from '@/lib/newsletter';

const SECRET = 're_test_secret';

describe('the newsletter confirmation link', () => {
  it('gives back the address it was signed for', async () => {
    const token = await signToken('ada@example.com', SECRET);
    expect(await verifyToken(token, SECRET)).toBe('ada@example.com');
  });

  it('keeps the address trimmed and in lower case', async () => {
    expect(normalizeEmail('  Ada@Example.COM ')).toBe('ada@example.com');
    const token = await signToken(' Ada@Example.com', SECRET);
    expect(await verifyToken(token, SECRET)).toBe('ada@example.com');
  });

  it('stops working once it has expired', async () => {
    const now = 1_000_000;
    const token = await signToken('ada@example.com', SECRET, now);
    expect(await verifyToken(token, SECRET, now + LINK_LIFETIME - 1)).toBe('ada@example.com');
    expect(await verifyToken(token, SECRET, now + LINK_LIFETIME + 1)).toBeNull();
  });

  it('is refused when signed with another secret', async () => {
    const token = await signToken('ada@example.com', 'another secret');
    expect(await verifyToken(token, SECRET)).toBeNull();
  });

  it('is refused when its address has been changed', async () => {
    const [, signature] = (await signToken('ada@example.com', SECRET)).split('.');
    const forged = Buffer.from(JSON.stringify({ e: 'eve@example.com', x: Date.now() + 1000 })).toString('base64url');
    expect(await verifyToken(`${forged}.${signature}`, SECRET)).toBeNull();
  });

  it('is refused when it is not a token at all', async () => {
    for (const bad of ['', 'abc', 'a.b.c', '!!!.???']) expect(await verifyToken(bad, SECRET)).toBeNull();
  });
});
