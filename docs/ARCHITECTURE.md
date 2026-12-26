# ARCHITECTURE.md

## 1. Overview
```
Visitor
  │
  ▼
Cloudflare edge (DNS, TLS, WAF, rate limiting, caching)
  ├── Static site (HTML/CSS/JS/images from `next build` static export)
  └── Worker routes
        ├── POST /api/contact  → validate → Turnstile verify → Resend (2 emails) → Meta CAPI (if consented)
        └── GET  /api/geo      → returns visitor country (from Cloudflare request.cf.country) for currency default
```
No database. No server rendering. Everything except the two Worker routes is a static file.

## 2. Repository structure
```
/
├── CLAUDE.md
├── docs/                     all planning documents
├── public/                   static files (favicons, og images, robots.txt generated)
├── content/insights/         MDX articles
├── scripts/                  image optimisation, sitemap generation
├── worker/                   Cloudflare Worker (contact + geo), its own tsconfig
│   ├── src/index.ts
│   ├── src/contact.ts
│   ├── src/geo.ts
│   └── wrangler.toml
├── src/
│   ├── app/                  routes (App Router)
│   ├── components/
│   │   ├── ui/               Button, Input, Chip, Checkbox, Alert, Toast...
│   │   ├── layout/           Header, MobileMenu, Footer, Section
│   │   ├── hero/             HeroCopy, LayeredSystem3D (client, lazy), HeroPoster
│   │   ├── forms/            StartProjectForm and steps
│   │   └── consent/          CookieBanner, ConsentProvider
│   ├── config/               site.ts (company facts), capabilities.ts, budget.ts, nav.ts
│   ├── lib/                  analytics.ts, consent.ts, currency.ts, schema.ts (zod), seo.ts
│   └── styles/               globals.css (tokens)
└── tests/                    e2e, a11y
```

## 3. Configuration as data
- `src/config/site.ts`: company name, legal name, CAC number, address, emails, phone, WhatsApp, markets, founded year, social links. Single source for footer, schema.org and legal pages.
- `src/config/capabilities.ts`: slug, title, short description, SEO title/description, keywords. Drives nav, capability pages, form chips and sitemap.
- `src/config/budget.ts`: ranges per currency, supplied by Uzoma.
- Any value not yet supplied stays as a clearly marked `TODO_ASK_UZOMA` and blocks the release check (a test fails if any remain).

## 4. Contact pipeline (`POST /api/contact`)
1. Accept JSON only, max body 16KB, reject other methods (405).
2. Check `Origin` matches the site domain.
3. Validate with the shared zod schema; return 422 with field errors.
4. Verify Turnstile token server-side; 403 on failure.
5. Cloudflare rate limiting rule: 5 requests per minute per IP on this path (429).
6. Send notification email to Tavnit (Reply-To set to the client's email; all user input escaped; plain text + simple HTML).
7. Send confirmation email to the client (what happens next, no sensitive echo beyond their name and selections).
8. If marketing consent flag is true: send Meta Conversions API `Lead` event (hashed email per Meta spec).
9. Return 200 `{ ok: true }`. Client redirects to `/start/thank-you`.
10. If Resend fails: return 502 with a safe message; client shows error state with email/WhatsApp fallback. Log the failure (no personal data in logs).

## 5. Currency default
- On `/start`, client calls `/api/geo` once (cached in `sessionStorage`). `NG` → NGN, everything else → USD.
- A manual toggle overrides and persists in `localStorage`.
- If the call fails: default USD, toggle still works.

## 6. 3D hero loading
1. HTML hero (H1, paragraph, CTAs) and the static poster image render immediately.
2. After `load` + idle (`requestIdleCallback`, fallback timeout), and only if WebGL2 is available, motion is allowed, Save-Data is off and `deviceMemory >= 4`, the 3D chunk is dynamically imported.
3. The canvas fades in over the poster when the first frame is rendered.
4. Render loop pauses when off-screen (IntersectionObserver) or tab hidden.

## 7. Subdomains (shared DNS on Cloudflare)
- `www` / apex: this site.
- `portfolio.`: Uzoma's portfolio, hosted wherever it lives.
- `institute.`: future Tavnit Institute app.
- Each subdomain is a separate project. Cookies are host-only (never set on the parent domain).
