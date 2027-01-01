import { contactSchema, fieldErrors } from '../../src/lib/contact-schema';
import { confirmationEmail, notificationEmail, oneLine } from './email';

export interface ContactEnv {
  /** Secrets: set with `wrangler secret put`, never in the repo. */
  RESEND_API_KEY?: string;
  TURNSTILE_SECRET?: string;
  META_CAPI_TOKEN?: string;
  /** Plain variable: the Meta Pixel ID. */
  META_PIXEL_ID?: string;
  /** Plain variables from wrangler.jsonc. */
  NOTIFY_EMAIL?: string;
  FROM_EMAIL?: string;
  /** Comma-separated list of allowed origins, for example "https://example.com,http://localhost:4173". */
  ALLOWED_ORIGINS?: string;
  /** Optional Cloudflare rate-limit binding (5 requests a minute per IP). */
  CONTACT_LIMITER?: { limit(options: { key: string }): Promise<{ success: boolean }> };
}

export async function sha256Hex(value: string): Promise<string> {
  const bytes = new TextEncoder().encode(value.trim().toLowerCase());
  const digest = await crypto.subtle.digest('SHA-256', bytes);
  return [...new Uint8Array(digest)].map((b) => b.toString(16).padStart(2, '0')).join('');
}

/** Meta Conversions API Lead event. Only with marketing consent; failure never affects the enquiry. */
async function sendMetaLead(
  fetcher: typeof fetch,
  env: ContactEnv,
  data: { email?: string; phone: string; eventId?: string },
  request: Request,
) {
  if (!env.META_PIXEL_ID || !env.META_CAPI_TOKEN) return;
  try {
    const res = await fetcher(
      `https://graph.facebook.com/v21.0/${encodeURIComponent(env.META_PIXEL_ID)}/events?access_token=${encodeURIComponent(env.META_CAPI_TOKEN)}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          data: [
            {
              event_name: 'Lead',
              event_time: Math.floor(Date.now() / 1000),
              event_id: data.eventId,
              action_source: 'website',
              event_source_url: request.headers.get('Origin') ?? undefined,
              user_data: {
                ...(data.email ? { em: [await sha256Hex(data.email.toLowerCase())] } : {}),
                ph: [await sha256Hex(data.phone.replace(/[^0-9]/g, ''))],
                client_ip_address: request.headers.get('CF-Connecting-IP') ?? undefined,
                client_user_agent: request.headers.get('User-Agent') ?? undefined,
              },
            },
          ],
        }),
      },
    );
    if (!res.ok) console.error('contact: meta event failed');
  } catch {
    console.error('contact: meta event failed');
  }
}

export const MAX_BODY_BYTES = 16 * 1024;
const REPLY_TIME = '5 minutes';

const json = (body: unknown, status = 200, headers: HeadersInit = {}) =>
  Response.json(body, {
    status,
    headers: { 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff', ...headers },
  });

/** Reads the body but gives up as soon as it passes the cap, whatever Content-Length claims. */
async function readCapped(request: Request, max: number): Promise<string | null> {
  if (!request.body) return '';
  const reader = request.body.getReader();
  const chunks: Uint8Array[] = [];
  let size = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    size += value.byteLength;
    if (size > max) {
      await reader.cancel();
      return null;
    }
    chunks.push(value);
  }
  const all = new Uint8Array(size);
  let offset = 0;
  for (const c of chunks) {
    all.set(c, offset);
    offset += c.byteLength;
  }
  return new TextDecoder().decode(all);
}

async function verifyTurnstile(
  token: string,
  secret: string,
  ip: string | null,
  fetcher: typeof fetch,
  allowedHosts: readonly string[],
) {
  const body = new URLSearchParams({ secret, response: token });
  if (ip) body.set('remoteip', ip);
  try {
    const res = await fetcher('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
      method: 'POST',
      body,
    });
    const data = (await res.json()) as { success?: boolean; hostname?: string };
    if (data.success !== true) return false;
    // A pass earned on some other site must not work here.
    if (data.hostname && !allowedHosts.includes(data.hostname)) return false;
    return true;
  } catch {
    return false;
  }
}

async function sendEmail(
  fetcher: typeof fetch,
  apiKey: string,
  mail: { from: string; to: string; replyTo?: string; subject: string; text: string; html: string },
) {
  const res = await fetcher('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from: mail.from,
      to: [mail.to],
      reply_to: mail.replyTo,
      subject: mail.subject,
      text: mail.text,
      html: mail.html,
    }),
  });
  return res.ok;
}

/**
 * POST /api/contact, in the order set out in ARCHITECTURE.md section 4.
 * A pure function of (request, env, fetch) so every branch can be unit tested.
 */
export async function handleContact(
  request: Request,
  env: ContactEnv,
  fetcher: typeof fetch = fetch,
): Promise<Response> {
  if (request.method !== 'POST') {
    return json({ ok: false, code: 'method' }, 405, { Allow: 'POST' });
  }

  const allowed = (env.ALLOWED_ORIGINS ?? '')
    .split(',')
    .map((o) => o.trim())
    .filter(Boolean);
  const origin = request.headers.get('Origin');
  if (!origin || !allowed.includes(origin)) return json({ ok: false, code: 'origin' }, 403);

  if (!(request.headers.get('Content-Type') ?? '').toLowerCase().startsWith('application/json')) {
    return json({ ok: false, code: 'content_type' }, 415);
  }

  const ip = request.headers.get('CF-Connecting-IP');
  if (env.CONTACT_LIMITER) {
    const { success } = await env.CONTACT_LIMITER.limit({ key: ip ?? 'unknown' });
    if (!success) return json({ ok: false, code: 'rate_limited' }, 429, { 'Retry-After': '60' });
  }

  const raw = await readCapped(request, MAX_BODY_BYTES);
  if (raw === null) return json({ ok: false, code: 'too_large' }, 413);

  let payload: unknown;
  try {
    payload = JSON.parse(raw);
  } catch {
    return json({ ok: false, code: 'bad_json' }, 400);
  }

  const parsed = contactSchema.safeParse(payload);
  if (!parsed.success) {
    return json({ ok: false, code: 'invalid', errors: fieldErrors(parsed.error) }, 422);
  }
  const data = parsed.data;

  // Honeypot: pretend everything worked so bots learn nothing.
  if (data.website) return json({ ok: true });

  if (!env.RESEND_API_KEY || !env.TURNSTILE_SECRET || !env.NOTIFY_EMAIL || !env.FROM_EMAIL) {
    console.error('contact: not configured');
    return json({ ok: false, code: 'not_configured' }, 503);
  }

  const allowedHosts = allowed.flatMap((o) => {
    try {
      return [new URL(o).hostname];
    } catch {
      return [];
    }
  });
  if (
    !(await verifyTurnstile(data.turnstileToken, env.TURNSTILE_SECRET, ip, fetcher, allowedHosts))
  ) {
    return json({ ok: false, code: 'turnstile' }, 403);
  }

  const notify = notificationEmail(data);
  const confirm = confirmationEmail(data, REPLY_TIME);
  const from = `Tavnit Technologies <${oneLine(env.FROM_EMAIL, 200)}>`;

  const notified = await sendEmail(fetcher, env.RESEND_API_KEY, {
    from,
    to: env.NOTIFY_EMAIL,
    replyTo: data.email,
    ...notify,
  });
  if (!notified) {
    console.error('contact: notification email failed'); // no personal data in logs
    return json({ ok: false, code: 'send_failed' }, 502);
  }

  // The confirmation is a courtesy. If it fails the enquiry is already safely with us.
  if (data.email) {
    const confirmed = await sendEmail(fetcher, env.RESEND_API_KEY, {
      from,
      to: data.email,
      ...confirm,
    });
    if (!confirmed) console.error('contact: confirmation email failed');
  }

  if (data.marketingConsent) await sendMetaLead(fetcher, env, data, request);

  return json({ ok: true });
}
