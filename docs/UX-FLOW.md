# UX-FLOW.md

## 1. Sitemap
```
/                         Home
/capabilities             Capabilities index
/capabilities/[slug]      One page per capability (also ad landing pages)
/approach                 How an engagement runs
/studio                   The company
/insights                 Articles index (hidden from nav until 1+ article)
/insights/[slug]          Article
/start                    Start a project (contact flow)
/start/thank-you          Confirmation (conversion page)
/privacy  /terms  /cookies
/404  (not found)   error boundary (500)
```
Footer on every page: capabilities list, company links, legal links, contact email, WhatsApp, CAC registration details, cookie settings link, copyright.

## 2. Key journeys
**A. Google Search ad visitor (high intent)**
Search "custom software development company Nigeria" → ad → `/capabilities/software-platforms?utm_...` → reads, sees approach summary and testimonial → "Start a project" → `/start` (capability pre-selected from referring page) → submits → `/start/thank-you` (conversion fires).

**B. Meta ad visitor (lower intent, mobile)**
Instagram/Facebook ad → capability page or home → either WhatsApp button (click tracked) or `/start`.

**C. Organic / referral browser**
Home → Capabilities → Approach → Studio → Start a project.

**D. Returning visitor**
Remembered currency choice, remembered cookie choice, any unsent form draft restored with a notice.

## 3. Start-a-project flow (/start)
Multi-step on one page, progress shown as "Step 2 of 4" text (no numbered section styling elsewhere). All steps keyboard and screen-reader friendly.

1. **What do you need?** Multi-select chips of capabilities + "Not sure yet". Pre-selected from `?capability=` param.
2. **About the project.** Textarea "Describe what you need" (required, 30-3000 chars, counter), timeline select (ASAP, 1-3 months, 3-6 months, flexible), optional link (existing site/app).
3. **Budget.** Currency toggle NGN / USD (default from visitor country, persists), range chips (ranges supplied by Uzoma, stored in `src/config/budget.ts`), plus "Not sure yet".
4. **Your details.** Full name, work email, company (optional), country, phone/WhatsApp (optional, with country code), how did you hear about us (optional), consent checkbox (privacy policy link, required), Cloudflare Turnstile (invisible/managed).
Submit → button shows loading state, form locked.

### States
| Situation | Behaviour |
|---|---|
| Field invalid | Inline message under field with icon, field outlined error colour, focus to first invalid on submit, error summary at top |
| Step incomplete | "Continue" stays enabled; pressing it shows what is missing (no disabled-button dead ends) |
| Draft | Saved to `sessionStorage` on change; restored on return with "We restored your answers" + "Start over" |
| Submitting | Button spinner + "Sending", inputs read-only, double submit blocked |
| Success | Redirect to `/start/thank-you` (conversion event), shows what happens next, expected reply time, WhatsApp link |
| Server/network error | Inline error banner: what happened + "Try again"; answers kept; alternative "Email us" (prefilled mailto) and WhatsApp |
| Offline | Warning banner "You're offline. Your answers are saved and will send when you reconnect." Auto-retry on `online` event, once |
| Spam check failed | "We couldn't verify this submission. Please try again." Turnstile refreshes |
| Rate limited (429) | "Too many attempts. Please wait a minute and try again." |
| JS disabled | Plain single-page HTML form fallback that posts to the same endpoint |

## 4. Global states
- **Route loading:** subtle top progress bar, no full-screen spinners.
- **404:** plain message, search-free, links to Home, Capabilities, Start a project.
- **500 / error boundary:** apology without blame, "Reload" and contact email.
- **Insights empty:** link hidden from nav; if visited directly, "Articles are on the way" with link to Capabilities (no fake posts).
- **Images failing:** neutral block with alt text.
- **3D unavailable:** static image (see DESIGN.md section 7).

## 5. Cookie consent flow
- First visit: bottom banner, does not block content. Buttons of equal prominence: "Accept all", "Reject all", "Choose". No pre-ticked boxes.
- "Choose" opens a panel: Necessary (always on), Analytics (GA4), Marketing (Google Ads, Meta Pixel). Save.
- Choice stored for 6 months, then asked again. "Cookie settings" link in footer reopens the panel.
- No analytics or marketing tags load before consent (Google Consent Mode v2 defaults to denied).

## 6. Mobile specifics
- Primary CTA visible in the first viewport on every landing page.
- Sticky bottom bar on capability pages after scrolling past the hero: "Start a project" + WhatsApp icon button (labelled).
- Forms use correct input types (`email`, `tel`, `url`) and autocomplete attributes.
