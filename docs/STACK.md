# STACK.md

| Area | Choice | Why |
|---|---|---|
| Framework | Next.js (latest stable, App Router), **static export** (`output: 'export'`) | Fast static pages, SEO, no server to run or pay for |
| Language | TypeScript, `strict: true` | Safety |
| Styling | Tailwind CSS v4 with CSS variables from DESIGN.md | Tokens in one place |
| Package manager | pnpm | Fast, strict |
| Fonts | `next/font/google`: Bricolage Grotesque, IBM Plex Sans, IBM Plex Mono | Self-hosted, no layout shift |
| Motion | GSAP (+ ScrollTrigger, SplitText), Lenis | GSAP and its plugins are free |
| 3D | three, @react-three/fiber, @react-three/drei (hero only, dynamic import, `ssr: false`) | Light interactive 3D in React |
| Articles | MDX files in repo (`@next/mdx`), statically built | No CMS or database needed |
| Forms | react-hook-form + zod (shared schema client and server) | Validation once, used twice |
| Form endpoint | One Cloudflare Worker route `/api/contact` | The only server code in v1 |
| Email | Resend (lead notification to Tavnit + confirmation to client) | Simple API, domain verification |
| Spam | Cloudflare Turnstile | Free, privacy friendly |
| Images | Pre-optimised at build with `sharp` script to AVIF/WebP + `srcset` (static export cannot use `next/image` optimisation; use `unoptimized` with our own pipeline) | Fast images without a server |
| Analytics | GA4 with Consent Mode v2; Cloudflare Web Analytics (cookieless) | Insight with consent |
| Ads tracking | Google Ads conversion tag; Meta Pixel; Meta Conversions API sent from the Worker (only with marketing consent) | Accurate lead tracking |
| Testing | Vitest (unit), Playwright (e2e + smoke), axe-core (a11y), Lighthouse CI (budgets) | Quality gates |
| Lint/format | ESLint (next + jsx-a11y), Prettier | Consistency |
| Hosting | Cloudflare (Workers static assets or Pages) | Free commercial-friendly tier (confirm terms), DNS, email routing, WAF in one place, Lagos edge location |
| Monitoring | Cloudflare analytics + free uptime monitor (UptimeRobot or Better Stack); optional Sentry free tier for client errors | Know when something breaks |

## Not in the stack (v1)
- No database (no Supabase). Leads go to email.
- No CMS, no auth, no FastAPI backend.
- Revisit when Tavnit Institute starts (separate app, separate subdomain).

## Version policy
- Pin exact versions in `package.json`. Renovate or Dependabot opens update PRs weekly.
- Node: current LTS. Document it in `.nvmrc` and `package.json#engines`.
- Development happens on Windows: avoid tools that need bash-only scripts; use cross-platform npm scripts.
