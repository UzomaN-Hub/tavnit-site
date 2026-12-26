# Tavnit Technologies: Project Brief

Read this first. Every other document in `/docs` expands one part of it.

## 1. The company
- **Name:** Tavnit Technologies ("tavnit" is Hebrew for pattern / blueprint).
- **Founder and CEO:** Uzoma Nwaiwu.
- **What Tavnit is:** a systems architecture and software engineering company.
- **What it does:** designs, builds, rescues and runs software systems: platforms and web applications, system architecture, cloud infrastructure, integrations and automation, debugging and recovery of failing systems, and websites as one capability among many.
- **Future:** Tavnit Institute (tech courses) will launch later as a separate app on its own subdomain. Not part of this build.

## 2. Positioning (non-negotiable)
- Tavnit must read as an established, large, trustworthy engineering firm. Never as a small website shop.
- Lead every page with systems, architecture and engineering. Websites are never the headline.
- **Blueprint:** https://www.automaark.com. Follow its tone, scale, section order and structure. Adapt it. Never copy its wording.

## 3. Audience
- Businesses in Nigeria.
- Foreign clients (UK, US, Canada, Europe and others).
- Decision makers: founders, operations heads, CTOs, product owners.

## 4. Business goal
- Generate qualified project enquiries (leads). Paid ads (Google Search first, Meta second) and SEO send traffic.
- Every page is a landing page. Every decision is judged by: does it help a visitor trust Tavnit and start a conversation?

## 5. Scope of v1
Pages:
- Home
- Capabilities (index) + one page per capability
- Approach (how an engagement runs)
- Studio (the company, founder, principles)
- Insights (articles; hidden from nav until the first article is published)
- Start a project (contact flow) + Thank you page
- Legal: Privacy, Terms, Cookies
- 404 and error pages

Out of scope for v1:
- Projects / portfolio page (client work is not ours to publish; "case studies shared on request, some under NDA")
- Any price, "starting from" figure or price list
- Database, user accounts, CMS, admin panel
- Tavnit Institute
- Scroll-scrubbed video (photoreal frame-sequence) effect. It becomes a separate demo page later.

## 6. Pricing rule
No prices anywhere. Prices are negotiated after contact. The contact form includes a budget selector that shows ranges in NGN or USD. Uzoma supplies the ranges.

## 7. Success criteria
- Mobile (mid-range Android, 4G): Largest Contentful Paint under 2.5s, layout shift under 0.1, interaction delay under 200ms.
- Lighthouse 95+ on Performance, Accessibility, Best Practices, SEO for every page.
- WCAG 2.2 AA.
- securityheaders.com grade A or A+.
- Every lead event tracked (with consent) in GA4, Google Ads and Meta.
- Zero fake data, zero AI-slop patterns (see DESIGN.md and CONTENT.md).

## 8. Facts Claude Code must ask Uzoma for (never invent)
- Final domain and logo files
- CAC registration number and registered address
- Contact email addresses, phone and WhatsApp number
- Markets served (for Studio page and schema; not shown as a hero fact)
- Founding year (2026 unless told otherwise; shown on Studio page only)
- Testimonials (name, role, company, photo, link, written permission)
- Budget ranges in NGN and USD
- Industries served
- Any claim, number or credential before it appears on the site

## 9. Document map
| File | Covers |
|---|---|
| PROJECT-BRIEF.md | This summary |
| DESIGN.md | Colors, type, layout, motion, 3D hero, states, anti-slop design rules |
| CONTENT.md | Voice, page structure, copy rules, SEO wording |
| UX-FLOW.md | Sitemap, journeys, contact flow, every state |
| STACK.md | Tools and libraries, with reasons |
| ARCHITECTURE.md | Folder structure, rendering, data flow, contact pipeline |
| SECURITY.md | Headers, secrets, spam, cookies, privacy law, compliance |
| SEO-ADS.md | Technical SEO, keywords, tracking, ad landing pages |
| DEPLOYMENT.md | Cloudflare, domains, email, CI, environments, launch |
| BUILD-PLAN.md | Phases, order of work, acceptance criteria |
| DECISIONS-LOG.md | History of every decision and why |
| ../CLAUDE.md | Rules for Claude Code |
