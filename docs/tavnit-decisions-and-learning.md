# Tavnit Technologies: decisions and learning guide

Generated 2026-12-27. Source files live in the `docs` folder.



---

## DECISIONS-LOG.md

Every locked decision and why. Newest state is what counts. Planning sessions: 11-19 Dec 2026.

## Positioning
- Tavnit is a systems architecture and software engineering company, not a website shop. Must read as a large, established, trustworthy firm.
- Lead with systems, architecture, platforms, cloud, integrations, rescue. Websites are one capability, never the headline.
- automaark.com is the blueprint for tone, structure, section order and scale. Adapt, never copy.
- All copy is written by Claude Code during the build; it asks Uzoma for facts.

## Market and money
- Buyers: Nigerian businesses and foreign clients.
- No prices anywhere. Prices negotiated after contact. Contact form has a budget selector with ranges in NGN or USD (ranges from Uzoma).
- Currency default from visitor country (Cloudflare geo), manual toggle persists.
- Ads (Google first, Meta second) are the revenue engine. Every page is a landing page. Ads budget starts after launch.

## Look
- Fonts: Bricolage Grotesque (display, H1 750), IBM Plex Sans (body), IBM Plex Mono (labels). Matches Automaark minus Instrument Serif, which was dropped as an AI-slop indicator.
- Colors: Paper `#F2F1EE` background, Basalt `#222226` text and dark bands, Oxblood `#8A1C2C` accent (`#D96A7A` on dark). Full tokens in DESIGN.md.
  - Why Paper: Sandstone read as cream (slop indicator); Concrete compared and rejected as too dark for the main background.
  - Why Oxblood: visible but not shouty; Copper compared and rejected.
  - Avoided on purpose: blue accents, aqua/teal (Pantone 2027 Aqua Splash will be everywhere), neon/acid lime, navy+orange.
- Formula from Uzoma's references: two bases + one accent (about 60/30/10); accent only on primary actions.
- Navigation: logo left, centered links (Capabilities, Approach, Studio, Insights), "Talk to us" right. No numbering.

## Hero
- Software-company style with light 3D: the "Layered system" stack (Infrastructure, Backend, Interface, Your product) in stone, aluminium, ceramic and true dark oxblood. Tilts toward the cursor; layers separate with labels on hover/tap.
- The 3D never delays the headline or CTA; static poster fallback.
- Headline follows Automaark's pattern (short declarative phrase, period, separate lines; plain paragraph with search terms; two CTAs; real facts row).
- Rejected: photoreal scroll-scrubbed video hero (product-brand style, heavy). It becomes a separate demo page later to sell the effect to clients.

## Hero update (24 Dec 2026)
- Hero look LOCKED: "design 4", the dark Basalt gradient with oxblood light rising from the corner, copy left, 3D layered system right. Content sections stay on Paper. Approved override of the "no glow" rule, limited to the hero, dark bands and footer.
- Buttons: primary is a solid fill with no border; secondary is a text link with a bottom border only.
- Removed from the hero: founding year (moves to Studio page) and headquarters. Don't lead with Nigeria in global copy, because it can put some foreign clients off; Nigeria stays on Nigeria-targeted pages, local SEO and legal details.
- Uzoma wants bold animation and 3D effects; Claude Code builds them within the performance budgets.
- Rejected for the hero: Mist/Steel/Lime (reads as a generic AI startup), Monestra-style green (new palette, too close to Pantone 2027 aqua), flat Paper hero (kept for content sections).

## Content
- No projects page (client work isn't Tavnit's to publish); "case studies shared on request".
- Real testimonials only, with written permission.
- No fake or mock data anywhere.
- Clean stock photography, graded to the palette, licences recorded.
- Anti-slop rules for design and copy (DESIGN.md section 9, CONTENT.md section 4), from Uzoma's reference list.

## Stack and hosting
- Next.js static export + TypeScript + Tailwind, GSAP + Lenis, React Three Fiber for the hero.
- No backend, no database. Supabase dropped (not needed; free projects pause when inactive). Leads go by email through Resend.
- One Cloudflare Worker for `/api/contact` and `/api/geo`.
- Hosting on Cloudflare, not Vercel: Vercel's free plan forbids commercial use; static export avoids the Next.js-on-Cloudflare adapter, which is not guaranteed on Windows. Confirm Cloudflare plan terms before launch.
- Domain and DNS on Cloudflare (a `.ng` domain would be bought elsewhere, DNS still on Cloudflare). Subdomains planned: `portfolio.`, `institute.`.
- Email: Cloudflare Email Routing for receiving; a mailbox provider (Zoho/Google Workspace) for sending as the domain; Resend for site emails.

## Compliance
- Privacy, Terms, Cookies pages; consent banner with reject as easy as accept; Consent Mode v2; NDPA 2023 + GDPR; CAC details in footer; data deletion route; lawyer review recommended.

## Status of inputs (as of 19 Dec 2026)
- Logo: designer working on it (direction leaning toward the pattern-T mark).
- Domain: being bought.
- CAC registration: to be completed before the project ends.
- Ads budget: after launch.

## Build setup (26 Dec 2026)
- Repo lives at `tavnit-site/`, private on GitHub. Docs and CLAUDE.md are committed with the code.
- Versions: every tool at current stable, pinned exactly. Held back on purpose: TypeScript 5.9 (not 7) and ESLint 9 (not 10), because `eslint-config-next` 16 and typescript-eslint do not support them yet. Revisit when they do. Node 22 (matches the dev machine, supported to April 2027); move to 24 after launch.
- One Worker config at the repo root (`wrangler.jsonc`): static assets from `out/`, the Worker runs first only for `/api/*`. Replaces the separate `worker/wrangler.toml` in ARCHITECTURE.md; the code still lives in `worker/src`.
- Security headers live in `public/_headers` (Next static export ignores `headers()`). CSP starts report-only.
- pnpm 10 blocks install scripts by default, so `pnpm.onlyBuiltDependencies` lists the packages that need them.
- GitHub Actions: CI, CodeQL, preview (per PR), deploy (main). All actions pinned to commit SHAs, default permissions read-only. Preview and deploy stay off until the repo variable `CLOUDFLARE_ENABLED=true` and the Cloudflare secrets exist.
- Dependabot weekly for npm and for Actions.
- Coming-soon page carries only the name; no claims, no contact details until supplied. `robots.txt` blocks all crawling until launch day.

## Contact, repo and process updates (26 Dec 2026)
- Positioning confirmed by Uzoma: the site must read as a large, established firm. Interpreted as: the voice, structure (departments, process, standards) and breadth of capability carry the authority. No invented years, client counts, team sizes or offices, because No fake data still applies.
- Company-first, not founder-first: no personal profile of Uzoma on the site. The Studio page speaks about the company, its principles and its engineering approach.
- No founding year and no location in the hero (reconfirmed).
- Contact: phone and WhatsApp +234 904 522 4918. Email must be on the company domain (domain pending). Reply time: 5 minutes (to be worded carefully, as a response target).
- Budget ranges: Claude drafts them, Uzoma corrects.
- SEO geography: target Nigeria-wide, priority Lagos, Abuja, Port Harcourt, then Enugu, Owerri, Uyo, Kano, Ibadan. Nigeria-targeted landing pages are in scope (see SEO-ADS section 3).
- Articles: 2 to 3 Insights articles at launch, topics proposed by Claude, approved by Uzoma.
- Repo is public during the build (so tooling works: branch protection, secret scanning, CodeQL). It will be switched to private after launch. Planning docs are therefore public until then; they contain no secrets. Commits use the GitHub no-reply address.
- Branch protection on `main`: required checks verify, secrets-scan, analyze; no force-push.
- Private components page is a dev-only route (`page.dev.tsx`), registered only in `next dev` or when `DEV_PAGES=1`. Production builds do not contain the route.

## Phase 2: Home page (26 Dec 2026)
- Headline "We engineer software systems." follows the Automaark hero pattern: short declarative lines, period, no promise. Search terms live in the hero paragraph and the title and meta description.
- Hero reveal is pure CSS (mask reveal), not GSAP. Reason: zero JavaScript cost, headline is in the HTML from the first byte, protects mobile Lighthouse. GSAP is added only when an effect needs it.
- Hero image is an SVG poster of the four-layer stack for now; the 3D scene replaces it in Phase 3.
- Sections that need facts from Uzoma are not rendered: industries served, markets and working model, testimonials.
- Copy rules are enforced by `tests/unit/copy-rules.test.ts` (em dashes, banned words, "not X but Y", prices) on all visitor-facing copy files.
- Lighthouse now runs with mobile settings and scores the median run, not the best run. SEO is a warning until launch because the site is deliberately noindex and Disallow until then.
- Found and fixed in testing: the split headline read as "engineersoftwaresystems" to screen readers and crawlers; real spaces now separate the lines.

## 2026-12-26: Blueprint redesign of Home (branch feat/redesign-blueprint)
- Header is now sticky and always visible (overrides DESIGN.md hide-on-scroll). Transparent over the hero, solid once scrolled.
- Logo interim lockup: "Tavnit" with small tracked "Technologies" beneath, until the designer's logo arrives.
- Side margins widened to a fluid ~124px at 1440; section padding tightened; type scale and weights reduced.
- Hero H1 in Title Case: "We Engineer Software Systems." Websites are mentioned in the hero paragraph and have their own "for growing businesses" section; systems remain the headline.
- "Industries we can serve" list added (supersedes the earlier decision not to list industries), at Uzoma's request.
- Remote section added: reply within 5 minutes, 6am to 10pm West Africa Time, overnight messages answered next morning. One italic word ("remotely") is an accepted exception to the no-italics preference; IBM Plex Sans Italic is loaded for it because Bricolage Grotesque has no italic.
- Button family: rolling-label primary (magnetic), outline with wipe, ink with trailing line, WhatsApp, compact nav button, underline link. No arrows.
- GSAP, ScrollTrigger and Lenis added (loaded after idle, skipped under reduced motion, Lenis on fine pointers only). Reason: motion bar set by Uzoma's portfolio and Aliquot projects.
- Marquee (services row, tools row) has a Pause motion button (WCAG 2.2.2). Tools listed come from Uzoma's portfolio and Aliquot repos only.
- Hero stack is CSS 3D slabs (no WebGL); static under reduced motion.
- sharp added as a dev dependency for the image pipeline (`pnpm images`); photos self-hosted, licences in docs/image-licences.md.
- copy-rules test now scans all of src/components and src/app (excluding dev pages); "real estate" is allowed as an industry name.

## 2026-12-26: Photos and image format
- Four photos on Home, chosen by Uzoma from Unsplash: connected blocks (What we do), salon till (growing businesses), meeting room (how an engagement runs), dual-monitor code setup (full-width band). A fifth (phone call) is spare.
- Format: AVIF first, WebP fallback, in two or three widths per photo. Quality is set high (AVIF 70, WebP 86) because image clarity matters more than the last few kilobytes; each visitor still downloads one file of roughly 80 to 300KB per photo.
- `sizes` attributes state the true display size including crop and parallax zoom, so browsers pick a sharp file on high-density screens. Parallax zoom reduced from 1.16 to 1.08.
- `pnpm images` builds into a temporary folder and swaps it in, so a running site never loses images mid-build.
- `marked` added as a dev dependency (about 40KB, build-time only) for `pnpm docs:pdf`, which produces the decisions and learning guide as Markdown and PDF.

## 2026-12-26: Cursor dot
- A small dot follows the pointer tip on mouse and trackpad devices only. Oxblood on light surfaces, paper on dark ones, with a thin outline so it stays visible over photos. It grows over links and buttons. The system cursor stays visible. Touch devices never see it.

## 2026-12-26: Heading animation
- Every heading (h1, h2 and the smaller section titles) drops in letter by letter, almost together and fast (about 0.5s per letter, 9ms between letters). It is made on the server and animated in CSS, so it plays on load with no script. The Motion layer replays it each time a heading comes back into view. Screen readers receive the plain text. Replaces the earlier hero line slide-up.

## 2026-12-27: Phase 4, inner pages
- Pages added: Capabilities index, six capability pages (one template, content in `src/config/capabilities.ts`), Approach and Studio. Capability pages are also the ad landing pages: each has a search-led title and description, a plain-language intro, who it is for, what we deliver, how the work runs, a short FAQ, related capabilities and a closing call to action. On phones a sticky bar offers "Start a project" and WhatsApp after the first screen.
- Studio is company-first, as agreed: no founder biography, no founding year, no location, no CAC details until supplied. It explains what the name means (Hebrew for pattern or blueprint), the working principles and the remote working model.
- Phones and touch screens get a lighter page: no heading drops, no parallax, no automatic stack spin, and the hero stack stays still. Reason: the Lighthouse mobile run is the performance gate, and phones are where effects cost most.
- Letters drop on the hero headline and section titles; smaller titles drop by whole word to keep the page light.
- Logo link takes its accessible name from its visible text ("Tavnit Technologies, home"), fixing the "label in name" accessibility rule.
- **Confirmed by Uzoma (27 Dec 2026):** code and IP ownership is set out in the written agreement; clients get written updates; provider names are not listed, because Tavnit works with whatever tools the client points to. Pages are worded to invite clients in, with few formal rules on show.
- **Deferred:** BreadcrumbList and Service structured data need the final domain, so they are added in Phase 7 with the rest of the SEO work. Visible breadcrumbs are in place.

## 2026-12-27: Phase 5, start-a-project form and contact endpoint
- Built: four-step form at `/start/` (drafts saved for the visit, "Continue" never disabled, offline retry, every error state), `/start/thank-you/`, and the `POST /api/contact` Worker route (origin check, 16KB body cap, shared zod schema, Turnstile check, honeypot, Resend emails to the team and a confirmation to the client, no personal data in logs). Capability pages open the form with that capability ticked.
- New dependency: `zod` 4.6.7 (pinned), about 60KB in the browser form bundle, shared by the form and the Worker so both enforce identical rules.
- No-JavaScript fallback: a note with WhatsApp and phone links, not a posting form. A plain form post would need the Worker to accept form data and would weaken spam protection. Revisit if wanted.
- Privacy checkbox links to `/privacy/`, which arrives in Phase 7.
- Budget ranges in `src/config/budget.ts` are a **draft for Uzoma to review and correct**.
- Rate limiting is a Cloudflare-side rule (5 a minute per IP on `/api/contact`) or the optional `CONTACT_LIMITER` binding; it is not faked in code.
- Campaign tags (utm_*), landing page and referrer are captured on the first page of a visit and sent with the enquiry.
- **Blocked on Uzoma:** Resend account and key, Turnstile site key and secret, domain and company email (the from-address and allowed origins depend on it), Cloudflare account. Until then the form is tested against mocked responses only; real emails are untested.

## 2026-12-27: Phase 6, consent and analytics
- Banner with Accept all, Reject all and Choose (equal weight), a settings dialog (Necessary always on, Analytics, Marketing) and a "Cookie settings" link in the footer. The choice is kept for six months.
- Google Consent Mode v2 starts denied. Google Analytics, Google Ads and the Meta Pixel scripts are not even requested until the visitor consents to that category, and only when the matching ID is configured (`NEXT_PUBLIC_GA4_ID`, `NEXT_PUBLIC_GOOGLE_ADS_ID`, `NEXT_PUBLIC_GOOGLE_ADS_LABEL_LEAD`, `NEXT_PUBLIC_META_PIXEL_ID`). Tests prove no third-party request is made before a choice.
- Events: `begin_lead_form` (first touch of the form), `generate_lead` (thank-you page, once per real submission), `whatsapp_click`, `phone_click`, `email_click`.
- Meta Conversions API: the Worker sends a `Lead` with a hashed email only when the visitor gave marketing consent, deduplicated with the browser event by an event id. Needs `META_PIXEL_ID` and the `META_CAPI_TOKEN` secret.
- Google Ads enhanced conversions (hashed email) are not built yet: they need the Ads account and conversion label to test properly.
- **Blocked on Uzoma:** GA4, Google Ads and Meta IDs, so nothing can be seen in DebugView or Events Manager yet. The cookie wording is a draft and should match the privacy policy.

## 2026-12-27: Phase 7, legal pages and SEO
- Added Privacy, Terms and Cookie pages, written from what the site actually does (fields collected, providers used, the cookie table). **They are drafts: a lawyer must review them before launch.** Items to confirm: governing law (written as Nigeria), the 24-month enquiry retention, and the registered name, CAC number, address and privacy email, which are marked `TODO_ASK_UZOMA` in the page source and will block the release test until supplied.
- SEO: every page now gets a title, description, canonical and social tags from one helper (`src/lib/page-meta.ts`). `sitemap.xml` and `robots.txt` are generated at build. The thank-you page is noindex.
- Launch switch: the site stays hidden from search engines (robots disallow and noindex) until `NEXT_PUBLIC_INDEXABLE=true` is set for the production build. Set `NEXT_PUBLIC_SITE_URL` to the real domain at the same time; until then canonical links use a placeholder address.
- Structured data: Organization and ProfessionalService on all pages, BreadcrumbList on inner pages, Service and FAQPage on capability pages, FAQPage on Home (only where the FAQ is visible). Only facts we hold: no logo, address, founding date or ratings. "Area served" is Nigeria plus worldwide; confirm.
- Social card `public/og.png` is an interim design in brand colours (`pnpm og` rebuilds it). Replace when the logo arrives.
- Insights (MDX) deferred: the nav link stays hidden until the first article, and the MDX tooling adds a dependency we do not need yet. Add it with the first article.

## 2026-12-27: Phase 8 (part), hardening that does not need a live site
- Added error pages (a page-level one with Reload, WhatsApp and phone, and a plain last-resort one), keyboard tests (skip link, cookie dialog focus, form with keyboard only) and a 404 test.
- Cross-browser: `pnpm e2e:browsers` runs the whole browser suite on Firefox, the Safari engine (desktop) and the iPhone Safari engine as well as Chrome. All pass. One check (skip link) is skipped on Safari because Safari does not Tab to links by default.
- CSP stays in report-only mode on purpose. It should be switched to enforcing only after a preview deployment with the real analytics and spam-check keys shows no violations.
- **Still needs a live site or a person:** Observatory and securityheaders scans, NVDA and VoiceOver passes, a real mid-range Android over 4G, uptime monitor, DNS email records (SPF, DKIM, DMARC) and removal of every `TODO_ASK_UZOMA` marker.



---

## How the pipeline works (for learning)

Code goes from your laptop to the live site in four steps.

1. **Branch and push.** You never commit to `main`. Make a branch, push it, open a pull request (PR).
2. **CI checks the PR** (`.github/workflows/ci.yml`). It installs, lints, type-checks, runs unit tests, builds, runs browser tests with accessibility checks (axe), runs Lighthouse budgets, audits dependencies and scans for leaked secrets. Red means do not merge.
3. **Preview** (`preview.yml`). Each PR gets its own temporary URL so you can look at it before it goes live.
4. **Merge to `main`** runs `deploy.yml`, which builds and publishes to Cloudflare.

## Why each piece exists

| Piece                         | Reason                                                       |
| ----------------------------- | ------------------------------------------------------------ |
| Lint, typecheck               | Catch mistakes before a human sees them                      |
| axe, Lighthouse               | The brief makes accessibility and speed hard limits          |
| `pnpm audit`                  | Known-vulnerable packages block the merge                    |
| gitleaks                      | A leaked key in git history is permanent; catch it at the PR |
| CodeQL                        | GitHub's static security analysis of our code                |
| SHA-pinned actions            | A tag can be moved by an attacker; a commit hash cannot      |
| `permissions: contents: read` | A compromised step can't write to the repo                   |

## Rollback

Cloudflare keeps every deployment. Dashboard, Workers, tavnit-site, Deployments, pick the previous one, Rollback. Or `git revert` the bad commit and merge it.



---

## Secrets and accounts (for learning)

A secret is any value that grants access: API keys, tokens, passwords.

- **Never** in the repo, in client code, or in a `NEXT_PUBLIC_` variable.
- **GitHub secrets** (Settings, Secrets and variables, Actions): `CLOUDFLARE_API_TOKEN`, `CLOUDFLARE_ACCOUNT_ID`. Used only by the deploy workflows.
- **Worker secrets** (`wrangler secret put NAME`): `RESEND_API_KEY`, `TURNSTILE_SECRET`, `META_CAPI_TOKEN`. Read by the Worker at runtime.
- **Public keys** (Turnstile site key, GA4 ID, Pixel ID) are not secret. They appear in the page source by design.

## Cloudflare API token

Create it at dash.cloudflare.com, My Profile, API Tokens, Create Token, "Edit Cloudflare Workers" template. Scope it to this account only. Paste it straight into GitHub; do not share it in chat.

## If a secret leaks

Rotate it at the provider first, update the stored copy, redeploy, then review logs. Deleting it from git does not make it safe.



---

## Why this stack (for learning)

- **Static export.** Every page is a plain file served from Cloudflare's edge. Nothing to crash, patch or pay for at runtime. Fast, which helps Lighthouse, ads Quality Score and SEO.
- **One Worker.** The only server code: the contact form and the country lookup. Small surface, easy to secure.
- **No database.** Leads go to email. Fewer things to protect and nothing that pauses from inactivity.
- **Tailwind with CSS variables.** Colours exist once, in `globals.css`. Components use tokens, never raw hex.
- **Version policy.** Newest stable everywhere, except where a newer major breaks a tool we need (TypeScript 7, ESLint 10 at time of writing). See DECISIONS-LOG.md.



---

## Motion, images and SEO: what we built and why

## Motion

- **GSAP, ScrollTrigger and Lenis** are loaded only after the visitor first interacts (or after 9 seconds). The hero animates in plain CSS, so the first paint never waits for JavaScript. This keeps Lighthouse performance high.
- Everything is skipped when the visitor has "reduce motion" switched on. Smooth scrolling (Lenis) runs only with a mouse or trackpad.
- Only `transform`, `opacity` and `clip-path` are animated. These run on the graphics card and do not slow the page.
- **Headings** drop in word by word together and replay every time the heading comes back into view.
- **The hero stack** is plain CSS 3D (no WebGL). On hover it expands, turns a full circle, then settles. Labels follow each layer's real corner, measured every frame.
- **The marquee** has a "Pause motion" button (WCAG 2.2.2: moving content must be pausable).

## Images

- Photos come from Unsplash and are listed with photographer and photo id in `docs/image-licences.md`.
- Originals live in `assets/images-src/`. Run `pnpm images` to make the website versions in `public/images/`.
- Each photo is exported as **AVIF** (smallest, served first) and **WebP** (fallback), in two or three widths, so a phone downloads a small file and a large screen a sharp one. Quality is set high on purpose.
- The script builds into a temporary folder and swaps it in, so a running site never loses images mid-build.

## SEO rules for images

- Every image has meaningful `alt` text, an explicit width and height (no layout shift), and lazy loading below the fold.
- File names describe the content. Google indexes AVIF and WebP.
- Photos stay below the first screen so the largest paint on mobile is text, which is fastest.

## How to regenerate the PDF

Run `pnpm docs:pdf`. It rebuilds `docs/tavnit-decisions-and-learning.md` and `docs/tavnit-decisions-and-learning.pdf` from the learning notes and the decisions log.



---

## Image licences

All photographs are from Unsplash, chosen and downloaded by Uzoma, and used under the
[Unsplash License](https://unsplash.com/license) (free for commercial use, no attribution required).
Originals (resized to 2000px wide) are kept in `assets/images-src/`; `pnpm images` produces the graded
AVIF and WebP files in `public/images/`.

| File stem | Used in | Photographer | Unsplash photo id |
| --- | --- | --- | --- |
| systems-cubes | Home, "What we do" | Puscas Adryan | RyVudKUDhpY |
| salon-pos | Home, "For growing businesses" | Blake Wisz | GFrBMipOd_E |
| meeting | Home, "How an engagement runs" | Campaign Creators | gMsnXqILjp4 |
| dev-setup | Home, full-width band | Fotis Fotopoulos | 6sAl6aQ4OWI |
| phone-call | Spare, not yet used | Vitaly Gariev | lDEPHBi7QK4 |

Photo page: `https://unsplash.com/photos/<id>`.

Grade applied to every image: saturation 0.9, slightly lifted blacks, so photos sit with the Basalt palette.
Record each new photo here with its licence.

