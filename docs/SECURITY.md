# SECURITY.md

"Unhackable" does not exist. The goal: a minimal attack surface, defence in depth, and verifiable results (securityheaders.com A/A+, Mozilla Observatory A+, zero high/critical dependency vulnerabilities at release).

## 1. Attack surface
- Static files (no server rendering, no database, no admin panel, no logins).
- Two Worker routes: `/api/contact`, `/api/geo`.
- Third-party scripts: Turnstile, GA4, Google Ads, Meta Pixel (the last three only after consent).

## 2. HTTP security headers (set on all responses)
- `Strict-Transport-Security: max-age=63072000; includeSubDomains; preload` (submit to the HSTS preload list only after confirming every subdomain serves HTTPS)
- `Content-Security-Policy` (strict allowlist; start in report-only for one week, then enforce):
  - `default-src 'self'`
  - `script-src 'self' 'sha256-...'` (hashes for inline consent/bootstrap scripts) `https://challenges.cloudflare.com https://www.googletagmanager.com https://connect.facebook.net`
  - `connect-src 'self' https://www.google-analytics.com https://*.analytics.google.com https://www.googletagmanager.com https://www.facebook.com`
  - `img-src 'self' data: https://www.google-analytics.com https://www.googletagmanager.com https://www.facebook.com`
  - `frame-src https://challenges.cloudflare.com https://www.googletagmanager.com`
  - `style-src 'self' 'unsafe-inline'` (only if required by libraries; remove if possible)
  - `font-src 'self'`, `object-src 'none'`, `base-uri 'self'`, `form-action 'self'`, `frame-ancestors 'none'`, `upgrade-insecure-requests`
- `X-Content-Type-Options: nosniff`
- `Referrer-Policy: strict-origin-when-cross-origin`
- `Permissions-Policy: camera=(), microphone=(), geolocation=(), payment=(), usb=()`
- `Cross-Origin-Opener-Policy: same-origin`
- Remove `X-Powered-By` and server banners.

## 3. Contact endpoint hardening
See ARCHITECTURE.md section 4. In addition:
- Strict zod schema: lengths, allowed enums, email format, URL format; strip unknown keys.
- Escape all user input in emails; never put user input in email headers except a validated Reply-To.
- Honeypot field in addition to Turnstile.
- CORS: same origin only.
- Generic error messages to clients; details only in logs, without personal data.

## 4. Secrets
- Stored only as Cloudflare Worker secrets (`wrangler secret put`): `RESEND_API_KEY`, `TURNSTILE_SECRET`, `META_CAPI_TOKEN`.
- Never in the repo, never in client code, never in `NEXT_PUBLIC_*` variables (only public site keys there).
- `.env*` in `.gitignore`; secret scanning enabled on GitHub; pre-commit check with `gitleaks` optional.

## 5. Accounts and access
- 2FA (authenticator app, not SMS) on: domain registrar, Cloudflare, GitHub, Resend, Google (Ads, Analytics, Search Console), Meta Business.
- GitHub: `main` protected, PRs required, CI must pass.
- Least privilege API tokens (Cloudflare token scoped to this zone/worker only).
- Recovery codes stored offline.

## 6. Dependencies and supply chain
- Exact versions pinned, lockfile committed.
- Dependabot/Renovate weekly; `pnpm audit` in CI (fail on high/critical).
- Prefer few dependencies. Review any new dependency (maintenance, size, permissions).
- Third-party scripts only from the allowlist above; no random widgets.

## 7. Email security (domain)
- SPF, DKIM (Resend + mailbox provider), DMARC starting `p=none` with reports, moving to `p=quarantine` after 2-4 weeks of clean reports.
- Do not send marketing email from the site in v1.

## 8. Cookies and consent
| Category | What | Default |
|---|---|---|
| Necessary | Consent choice (first-party), Turnstile | Always on |
| Analytics | GA4 (`_ga`, `_ga_*`) | Off until consent |
| Marketing | Google Ads, Meta Pixel (`_fbp`, `_gcl_*`) | Off until consent |
- Google Consent Mode v2: `ad_storage`, `analytics_storage`, `ad_user_data`, `ad_personalization` default `denied`, updated on choice.
- Meta Pixel loads only after marketing consent. Conversions API events only when the form submission carries marketing consent.
- Cloudflare Web Analytics is cookieless and may run without consent.
- Cookies are first-party, `Secure`, `SameSite=Lax`, host-only.

## 9. Privacy and legal compliance
Frameworks: Nigeria Data Protection Act 2023 (NDPA) and GDPR (visitors from the UK/EU).
- Privacy policy: who Tavnit is, what data is collected (form fields, analytics with consent), why (responding to enquiries, improving the site, ads measurement with consent), legal basis, where it goes (Resend, Google, Meta, Cloudflare), retention, rights (access, correction, deletion, objection), how to exercise them (privacy email), complaint routes (NDPC in Nigeria, ICO/EU authorities).
- Collect only needed data. Phone and company are optional.
- Retention: enquiries kept in the inbox for up to 24 months unless a contract starts; deleted on request within 30 days.
- Data deletion requests: a dedicated email address (e.g. privacy@) listed in the policy and footer.
- Terms of use; cookie policy listing every cookie.
- Business details in the footer once registered: legal name, CAC RC number, registered address.
- Lawyer review recommended before launch (flag to Uzoma).

## 10. Launch compliance checklist
- [ ] Privacy policy  [ ] Terms  [ ] Cookie policy  [ ] Consent banner (reject as easy as accept)
- [ ] Form consent checkbox with policy link  [ ] Only necessary fields required
- [ ] Third-party scripts audited  [ ] No dark patterns  [ ] No hidden fees or prices
- [ ] No fake reviews  [ ] No unsupported claims  [ ] Alt text everywhere
- [ ] Contrast AA  [ ] Keyboard navigation  [ ] Business details shown
- [ ] Stock image licences recorded  [ ] Data deletion route  [ ] Security headers verified

## 11. Monitoring and response
- Uptime monitor on `/` and `/api/geo` (5-minute checks, alerts to email/WhatsApp).
- Worker error rate alert in Cloudflare.
- If a secret leaks: rotate immediately (Resend, Turnstile, Meta), redeploy, review logs.
- Quarterly: rerun header scans, dependency review, test the contact flow end to end.
