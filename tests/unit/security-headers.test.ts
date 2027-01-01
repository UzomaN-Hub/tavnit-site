import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

const headers = readFileSync('public/_headers', 'utf8');
const csp = headers
  .split('\n')
  .find((l) => l.trim().startsWith('Content-Security-Policy:'))
  ?.trim();

describe('security headers', () => {
  it('enforces a content security policy, not only reports one', () => {
    expect(csp).toBeTruthy();
    expect(headers).not.toContain('Content-Security-Policy-Report-Only');
  });

  it('blocks framing, plugins and base-tag tricks, and never allows eval', () => {
    expect(csp).toContain("frame-ancestors 'none'");
    expect(csp).toContain("object-src 'none'");
    expect(csp).toContain("base-uri 'self'");
    expect(csp).toContain("form-action 'self'");
    expect(csp).not.toContain('unsafe-eval');
  });

  it('keeps scripts and connections to a short list of named sites', () => {
    const scripts = csp?.match(/script-src ([^;]+)/)?.[1] ?? '';
    const connect = csp?.match(/connect-src ([^;]+)/)?.[1] ?? '';
    expect(scripts).not.toMatch(/(^| )https:( |$)|\*( |$)/);
    expect(connect).not.toMatch(/(^| )https:( |$)|(^| )\*( |$)/);
  });

  it('sets the standard protective headers', () => {
    for (const h of [
      'Strict-Transport-Security',
      'X-Content-Type-Options: nosniff',
      'Referrer-Policy',
      'Permissions-Policy',
      'Cross-Origin-Opener-Policy',
      'X-Frame-Options: DENY',
    ])
      expect(headers).toContain(h);
  });
});
