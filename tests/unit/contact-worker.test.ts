import { describe, expect, it, vi } from 'vitest';
import { handleContact, MAX_BODY_BYTES, type ContactEnv } from '../../worker/src/contact';
import { escapeHtml, notificationEmail, oneLine } from '../../worker/src/email';
import { contactSchema } from '../../src/lib/contact-schema';

/** Compares the host of a request URL exactly, never by substring. */
const host = (u: unknown) => new URL(String(u)).hostname;
const ORIGIN = 'https://tavnit.example';
const env: ContactEnv = {
  RESEND_API_KEY: 'test-resend',
  TURNSTILE_SECRET: 'test-secret',
  NOTIFY_EMAIL: 'team@tavnit.example',
  FROM_EMAIL: 'hello@tavnit.example',
  ALLOWED_ORIGINS: `${ORIGIN},http://localhost:4173`,
};

const valid = {
  capabilities: ['system-architecture'],
  timeline: 'asap',
  currency: 'NGN',
  budget: 'ngn-2',
  name: 'Ada Obi',
  email: 'ada@example.com',
  country: 'Nigeria',
  phone: '+234 801 234 5678',
  consent: true,
  turnstileToken: 'token',
};

function req(body: unknown, init: RequestInit & { origin?: string | null } = {}) {
  const headers = new Headers({ 'Content-Type': 'application/json' });
  const origin = init.origin === undefined ? ORIGIN : init.origin;
  if (origin) headers.set('Origin', origin);
  return new Request('https://tavnit.example/api/contact', {
    method: init.method ?? 'POST',
    headers,
    body:
      init.method === 'GET' ? undefined : typeof body === 'string' ? body : JSON.stringify(body),
  });
}

function okFetch() {
  return vi.fn(async (url: string | URL | Request) => {
    const u = String(url);
    if (host(u) === 'challenges.cloudflare.com') return Response.json({ success: true });
    return Response.json({ id: 'x' });
  }) as unknown as typeof fetch & ReturnType<typeof vi.fn>;
}

function turnstileFetch(hostname: string) {
  return vi.fn(async (url: string | URL | Request) => {
    if (host(String(url)) === 'challenges.cloudflare.com')
      return Response.json({ success: true, hostname });
    return Response.json({ id: 'x' });
  }) as unknown as typeof fetch & ReturnType<typeof vi.fn>;
}

describe('spam check and response headers', () => {
  it('refuses a pass that was earned on a different site', async () => {
    const res = await handleContact(req(valid), env, turnstileFetch('evil.example'));
    expect(res.status).toBe(403);
  });

  it('accepts a pass earned on an allowed site', async () => {
    const res = await handleContact(req(valid), env, turnstileFetch(new URL(ORIGIN).hostname));
    expect(res.status).toBe(200);
  });

  it('marks API responses as not sniffable and not cacheable', async () => {
    const res = await handleContact(req(valid), env, okFetch());
    expect(res.headers.get('X-Content-Type-Options')).toBe('nosniff');
    expect(res.headers.get('Cache-Control')).toBe('no-store');
  });
});

describe('POST /api/contact', () => {
  it('rejects other methods with 405', async () => {
    const res = await handleContact(req(valid, { method: 'GET' }), env, okFetch());
    expect(res.status).toBe(405);
  });

  it('rejects a wrong or missing Origin with 403', async () => {
    expect(
      (await handleContact(req(valid, { origin: 'https://evil.example' }), env, okFetch())).status,
    ).toBe(403);
    expect((await handleContact(req(valid, { origin: null }), env, okFetch())).status).toBe(403);
  });

  it('rejects non-JSON with 415', async () => {
    const r = new Request('https://tavnit.example/api/contact', {
      method: 'POST',
      headers: { Origin: ORIGIN, 'Content-Type': 'text/plain' },
      body: 'hi',
    });
    expect((await handleContact(r, env, okFetch())).status).toBe(415);
  });

  it('rejects a body over the cap with 413, whatever Content-Length says', async () => {
    const big = JSON.stringify({ ...valid, name: 'x'.repeat(MAX_BODY_BYTES + 10) });
    expect((await handleContact(req(big), env, okFetch())).status).toBe(413);
  });

  it('rejects broken JSON with 400', async () => {
    expect((await handleContact(req('{nope'), env, okFetch())).status).toBe(400);
  });

  it('returns field errors with 422', async () => {
    const res = await handleContact(req({ ...valid, email: 'nope', phone: 'abc' }), env, okFetch());
    expect(res.status).toBe(422);
    const body = (await res.json()) as { errors: Record<string, string> };
    expect(body.errors.email).toBeTruthy();
    expect(body.errors.phone).toBeTruthy();
  });

  it('requires consent', async () => {
    const res = await handleContact(req({ ...valid, consent: false }), env, okFetch());
    expect(res.status).toBe(422);
  });

  it('returns 429 when the rate limiter says no', async () => {
    const limited = { ...env, CONTACT_LIMITER: { limit: async () => ({ success: false }) } };
    expect((await handleContact(req(valid), limited, okFetch())).status).toBe(429);
  });

  it('returns 403 when Turnstile fails', async () => {
    const f = vi.fn(async () => Response.json({ success: false })) as unknown as typeof fetch;
    expect((await handleContact(req(valid), env, f)).status).toBe(403);
  });

  it('answers a filled honeypot with a silent 200 and sends nothing', async () => {
    const f = okFetch();
    const res = await handleContact(req({ ...valid, website: 'http://spam.example' }), env, f);
    expect(res.status).toBe(200);
    expect(f).not.toHaveBeenCalled();
  });

  it('returns 502 with a safe message when Resend fails', async () => {
    const f = vi.fn(async (url: string | URL | Request) =>
      host(url) === 'challenges.cloudflare.com'
        ? Response.json({ success: true })
        : new Response('boom', { status: 500 }),
    ) as unknown as typeof fetch;
    const res = await handleContact(req(valid), env, f);
    expect(res.status).toBe(502);
    expect(await res.text()).not.toContain('boom');
  });

  it('sends a notification and a confirmation on success, with Reply-To set', async () => {
    const f = okFetch();
    const res = await handleContact(req(valid), env, f);
    expect(res.status).toBe(200);
    const calls = (f as unknown as ReturnType<typeof vi.fn>).mock.calls.filter(
      (c) => host(c[0]) === 'api.resend.com',
    );
    expect(calls).toHaveLength(2);
    const first = JSON.parse((calls[0]![1] as RequestInit).body as string);
    expect(first.reply_to).toBe('ada@example.com');
    expect(first.to).toEqual(['team@tavnit.example']);
  });

  it('is 503, not a crash, when secrets are not configured', async () => {
    const res = await handleContact(req(valid), { ALLOWED_ORIGINS: ORIGIN }, okFetch());
    expect(res.status).toBe(503);
  });

  it('logs no personal data on failure', async () => {
    const spy = vi.spyOn(console, 'error').mockImplementation(() => {});
    const f = vi.fn(async (url: string | URL | Request) =>
      host(url) === 'challenges.cloudflare.com'
        ? Response.json({ success: true })
        : new Response('x', { status: 500 }),
    ) as unknown as typeof fetch;
    await handleContact(req(valid), env, f);
    const logged = JSON.stringify(spy.mock.calls);
    expect(logged).not.toContain('ada@example.com');
    expect(logged).not.toContain('Ada');
    spy.mockRestore();
  });
});

describe('form rules', () => {
  const parse = (over: Record<string, unknown>) => contactSchema.safeParse({ ...valid, ...over });

  it('has no free-text project description; one sent by an old form is ignored', () => {
    const r = parse({ description: 'see https://a.example https://b.example https://c.example' });
    expect(r.success).toBe(true);
    expect(r.success && 'description' in r.data).toBe(false);
  });

  it('keeps the name short so it cannot carry a message', () => {
    expect(parse({ name: 'A'.repeat(101) }).success).toBe(false);
  });

  it('requires a phone or WhatsApp number', () => {
    expect(parse({ phone: '' }).success).toBe(false);
    expect(parse({ phone: 'call me' }).success).toBe(false);
  });

  it('only accepts countries from the list', () => {
    expect(parse({ country: 'Atlantis' }).success).toBe(false);
  });

  it('only accepts listed answers to how you heard about us', () => {
    expect(parse({ heardFrom: 'facebook' }).success).toBe(true);
    expect(parse({ heardFrom: '<script>' }).success).toBe(false);
  });
});

describe('email safety', () => {
  it('escapes HTML in every user field', () => {
    const evil = '<script>alert(1)</script>';
    const data = contactSchema.parse({
      ...valid,
      name: `Ada ${evil}`,
    });
    const { html } = notificationEmail(data);
    expect(html).not.toContain('<script>');
    expect(html).toContain('&lt;script&gt;');
  });

  it('escapeHtml covers the five characters', () => {
    expect(escapeHtml(`&<>"'`)).toBe('&amp;&lt;&gt;&quot;&#39;');
  });

  it('strips line breaks from header values', () => {
    expect(oneLine('a\r\nBcc: x@y.z')).not.toMatch(/[\r\n]/);
  });
});

describe('Meta Conversions API', () => {
  const metaEnv = { ...env, META_PIXEL_ID: '123', META_CAPI_TOKEN: 'tok' };
  const metaCalls = (f: unknown) =>
    (f as ReturnType<typeof vi.fn>).mock.calls.filter((c) => host(c[0]) === 'graph.facebook.com');

  it('sends a Lead with a hashed email only when marketing consent is given', async () => {
    const f = okFetch();
    await handleContact(req({ ...valid, marketingConsent: true, eventId: 'abc' }), metaEnv, f);
    const calls = metaCalls(f);
    expect(calls).toHaveLength(1);
    const body = JSON.parse((calls[0]![1] as RequestInit).body as string);
    expect(body.data[0].event_id).toBe('abc');
    expect(body.data[0].user_data.em[0]).toMatch(/^[0-9a-f]{64}$/);
    expect(JSON.stringify(body)).not.toContain('ada@example.com');
  });

  it('sends nothing to Meta without consent', async () => {
    const f = okFetch();
    await handleContact(req({ ...valid, marketingConsent: false }), metaEnv, f);
    expect(metaCalls(f)).toHaveLength(0);
  });
});
