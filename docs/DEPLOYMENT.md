# DEPLOYMENT.md

## 1. Accounts needed (all with 2FA)
GitHub, Cloudflare, Resend, Google (Analytics, Ads, Search Console, Business Profile), Meta Business, mailbox provider (Zoho Mail or Google Workspace), uptime monitor.

## 2. Domain and DNS
- Register the domain (Cloudflare Registrar supports .com and many others; a `.ng` domain must be bought from a Nigerian registrar, with DNS then pointed to Cloudflare nameservers).
- All DNS lives on Cloudflare.
- Records:
  - apex + `www` → the site (redirect one to the other; pick apex or www once and keep it)
  - `portfolio` → wherever the portfolio is hosted
  - `institute` → reserved for later
  - Email: MX (mailbox provider or Cloudflare Email Routing), SPF, DKIM (Resend + mailbox), DMARC
  - Verification TXT records: Google Search Console, Meta domain verification
- SSL/TLS mode: Full (strict). Always Use HTTPS on. Minimum TLS 1.2.

## 3. Email
- **Receiving:** Cloudflare Email Routing forwards hello@, projects@, privacy@ (any number of addresses) to Uzoma's inbox for free.
- **Sending as the domain from a mailbox:** needs a mailbox provider (Zoho Mail or Google Workspace). Decide before launch.
- **Website emails:** Resend with the domain verified (send from e.g. `projects@` or `no-reply@`, Reply-To set appropriately).

## 4. Hosting
- Cloudflare, static export served as static assets with the Worker handling `/api/*`.
- Before launch, confirm Cloudflare's current terms allow a commercial site on the plan used.
- Size limit: keep the Worker small (it only handles two routes).

## 5. Environments
| Environment | Trigger | URL |
|---|---|---|
| Local | `pnpm dev` (site) + `wrangler dev` (worker) | localhost |
| Preview | every pull request | Cloudflare preview URL (noindex, Turnstile test keys) |
| Production | merge to `main` | the domain |
- Environment variables documented in `.env.example` (public keys only) and `worker/README.md` (secret names only).
- Preview deployments send emails to a test inbox only.

## 6. CI (GitHub Actions) on every PR
1. Install (pnpm, cached)
2. Lint + typecheck
3. Unit tests (Vitest)
4. Build (static export + worker)
5. Playwright smoke tests (nav, form happy path with mocked endpoint, 404)
6. axe accessibility checks on key pages
7. Lighthouse CI with budgets (fail if under thresholds)
8. `pnpm audit` (fail on high/critical)
9. Check for `TODO_ASK_UZOMA` markers (fail on release branches)

## 7. Release and rollback
- Merge to `main` deploys production.
- Rollback: redeploy the previous version from Cloudflare's deployment history, or revert the commit.
- Tag releases (`v1.0.0`...) with a short changelog.

## 8. Launch day checklist
- [ ] DNS propagated, HTTPS valid on apex and www, redirect correct
- [ ] Security headers verified (securityheaders.com, Mozilla Observatory)
- [ ] Contact form tested end to end in production (real email received, auto-reply received)
- [ ] Turnstile production keys in place
- [ ] Consent banner works; no tags fire before consent (check in DevTools Network)
- [ ] GA4, Google Ads, Meta conversions verified
- [ ] Search Console verified, sitemap submitted
- [ ] Uptime monitor active
- [ ] Lighthouse mobile scores recorded for Home and every capability page
- [ ] Legal pages live and linked; business details in footer
