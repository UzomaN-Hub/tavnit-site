# BUILD-PLAN.md

Work phase by phase. Do not start a phase until the previous one meets its acceptance criteria. Open one PR per phase (or smaller).

## Phase 0: Foundation
- Next.js (App Router, TypeScript strict, static export), Tailwind v4, pnpm, ESLint, Prettier, Vitest, Playwright.
- `worker/` with Wrangler, a `/api/geo` route returning the country.
- CI pipeline (DEPLOYMENT.md section 6) with placeholder pages.
- Deploy a "coming soon" page to a Cloudflare preview.
**Done when:** CI is green, preview URL works on Windows-local and Cloudflare.

## Phase 1: Design system
- Tokens in `globals.css` (DESIGN.md section 1), fonts, type scale.
- UI components with every state: Button, Link, Input, Textarea, Select, Chip group, Checkbox, Alert, Toast, CurrencyToggle.
- Layout: Section, Container, Header (centered nav, hide/show on scroll), MobileMenu, Footer.
- A private `/dev/components` page listing every component in every state (excluded from build/sitemap in production).
**Done when:** every state visible on the dev page, keyboard and screen-reader checked, axe clean.

## Phase 2: Home page (without 3D)
- Copy written by Claude Code following CONTENT.md and the Automaark blueprint. Ask Uzoma for facts first.
- All sections in CONTENT.md section 2, with varied layouts (DESIGN.md section 3).
- Hero: H1 + paragraph + CTAs + facts row + static poster image of the layered stack.
- GSAP: hero line reveal only, plus purposeful motion where agreed.
**Done when:** Lighthouse mobile 95+, no anti-slop violations (run the checklist), Uzoma approves copy.

## Phase 3: 3D hero
- LayeredSystem3D with R3F (DESIGN.md section 7), lazy-loaded per ARCHITECTURE.md section 6.
- Fallback logic and pause-when-hidden.
- Produce the static poster from the same scene (render a high-res frame, export AVIF/WebP).
**Done when:** LCP unchanged vs Phase 2 (within 100ms), 60fps desktop, fallback verified (reduced motion, no WebGL, Save-Data), oxblood renders true.

## Phase 4: Inner pages
- Capabilities index + each capability page (from `src/config/capabilities.ts`).
- Approach, Studio.
- Breadcrumbs, related capabilities, sticky mobile CTA bar on capability pages.
**Done when:** every page meets budgets, copy approved, schema validates (Rich Results Test).

## Phase 5: Start-a-project flow
- 4-step form (UX-FLOW.md section 3) with all states, drafts, UTM capture, currency default via `/api/geo`.
- Worker `/api/contact` (ARCHITECTURE.md section 4), Turnstile, honeypot, Resend emails (notification + confirmation templates), rate limiting rule.
- `/start/thank-you`.
**Done when:** e2e tests cover success, validation, server error, offline, rate limit; real emails received on preview test inbox.

## Phase 6: Consent, analytics, ads tracking
- Cookie banner + settings panel, Consent Mode v2, GA4, Google Ads tag, Meta Pixel, Meta CAPI from the Worker.
- Events from SEO-ADS.md section 4.
**Done when:** no tag fires before consent (verified), every event visible in debug tools.

## Phase 7: Legal and SEO
- Privacy, Terms, Cookies pages (drafted per SECURITY.md section 9, flagged for lawyer review).
- Metadata, OG images, sitemap, robots, JSON-LD.
- Insights: MDX setup, article template, nav hidden until first article.
**Done when:** Rich Results Test passes, sitemap valid, legal pages linked in footer and form.

## Phase 8: Hardening and QA
- Security headers + CSP (report-only, then enforce), Observatory and securityheaders scans.
- Cross-browser (Chrome, Safari iOS, Firefox, Samsung Internet, Edge), devices (low-end Android, iPhone, tablet, desktop).
- Accessibility pass (keyboard, NVDA, VoiceOver).
- Performance pass on real mid-range Android over 4G.
- Remove all `TODO_ASK_UZOMA` markers.
**Done when:** every item in DEPLOYMENT.md section 8 and SECURITY.md section 10 is checked.

## Phase 9: Launch
- Production DNS, Search Console, Business Profile, uptime monitor.
- Launch, monitor for 72 hours, fix issues.

## Later (not v1)
- Insights articles cadence
- Scroll-scrubbed frame-sequence demo page (sellable effect)
- Tavnit Institute on `institute.` subdomain
