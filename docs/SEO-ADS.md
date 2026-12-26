# SEO-ADS.md

Ads are the revenue engine. SEO compounds over time. Both depend on fast, relevant pages.

## 1. Technical SEO
- Unique `<title>` (50-60 chars) and meta description (140-160 chars) per page, generated from `src/config` and page frontmatter.
- Canonical URL on every page; trailing-slash policy fixed in one place.
- `sitemap.xml` and `robots.txt` generated at build. Thank-you page and legal pages: `noindex` for thank-you only.
- Open Graph and Twitter cards per page; OG images generated at build (1200x630) using brand fonts and colours.
- Structured data (JSON-LD):
  - `Organization` (name, logo, url, sameAs, contactPoint) on all pages
  - `ProfessionalService` with `areaServed` (Nigeria + international markets confirmed by Uzoma)
  - `Service` on each capability page
  - `BreadcrumbList` on inner pages
  - `Article` on Insights posts
  - `FAQPage` only where the FAQ is visible on the page
- Semantic HTML, one H1 per page, descriptive link text, image alt text.
- Core Web Vitals budgets (see PROJECT-BRIEF.md section 7) enforced by Lighthouse CI.
- Google Search Console and Bing Webmaster Tools verified via DNS on launch day; submit sitemap.
- Google Business Profile for Tavnit (needs CAC details and address/phone).

## 2. Keyword plan (validate before writing final copy)
Use Google Keyword Planner (inside the Google Ads account) for volumes, Nigeria and international separately.
| Page | Primary theme | Secondary |
|---|---|---|
| Home | software engineering company / systems architecture firm (global wording) | custom software development |
| Software platforms | custom software development | web application development |
| Architecture | software architecture consulting | technical consulting, system design |
| Cloud | cloud infrastructure services | DevOps services, cloud migration |
| Integrations | API integration services | business process automation |
| Rescue | software debugging and repair | legacy system modernisation, fix my app |
| Websites | website development company (+ city) | corporate website design |
Rules: one primary theme per page, natural wording, no stuffing.

## 3. Ad landing pages
- Each capability page is the landing page for its ad group (message match: the ad's promise appears in the H1/hero paragraph).
- Primary CTA visible without scrolling on mobile.
- Same performance budget as everywhere. The 3D appears only on Home; capability pages use a static image or a light motion detail.
- UTM parameters preserved through to the form (stored in `sessionStorage`, sent with the lead as hidden fields, included in the notification email).
- Separate campaigns for Nigeria (NGN default) and international (USD default). Nigeria-specific wording lives on Nigeria-targeted landing pages, not on the global Home hero.

## 4. Conversion tracking (all with consent)
| Event | Trigger | GA4 | Google Ads | Meta |
|---|---|---|---|---|
| `generate_lead` | `/start/thank-you` load after a successful submit (guard against reloads) | yes | primary conversion | `Lead` (Pixel + CAPI, deduplicated with event_id) |
| `begin_lead_form` | first interaction with `/start` | yes | secondary | `InitiateCheckout`-style custom event |
| `whatsapp_click` | any WhatsApp link | yes | secondary | `Contact` |
| `email_click` | mailto links | yes | | |
| `phone_click` | tel links | yes | secondary | `Contact` |
- Enhanced conversions for Google Ads using hashed email (only with consent).
- Value: leave unset or use a fixed nominal value; do not send budget ranges as revenue.

## 5. Launch readiness for ads
- [ ] Domain verified in Google Ads and Meta Business (needs CAC for Meta business verification)
- [ ] Conversions firing in GA4 DebugView, Google Tag Assistant and Meta Events Manager
- [ ] Privacy policy mentions ads measurement
- [ ] Landing pages pass Lighthouse budgets on mobile
- [ ] Negative keyword list started (jobs, free, tutorial, course, internship)
