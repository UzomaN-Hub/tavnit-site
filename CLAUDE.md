# CLAUDE.md: rules for building tavnit

You are building the company website of Tavnit Technologies, a systems architecture and software engineering company. The owner is Uzoma Nwaiwu (founder and CEO).

## Read before any work
1. `docs/PROJECT-BRIEF.md`
2. `docs/BUILD-PLAN.md` (find the current phase)
3. The documents that phase depends on: DESIGN, CONTENT, UX-FLOW, STACK, ARCHITECTURE, SECURITY, SEO-ADS, DEPLOYMENT
4. `docs/DECISIONS-LOG.md` when you need the reason behind a decision

If documents disagree: PROJECT-BRIEF.md wins, then DECISIONS-LOG.md (newest entry), then the specific document.

## Non-negotiable rules
- **Positioning:** Tavnit is a large, established engineering firm. Lead with systems and architecture. Websites are never the headline. Use automaark.com as the blueprint for tone, structure and scale; never copy its wording.
- **No fake data.** No invented clients, numbers, reviews, awards, team members or claims. Ask Uzoma. Use `TODO_ASK_UZOMA` markers for missing facts; they must all be resolved before release.
- **No prices** anywhere. Budget ranges appear only inside the contact form.
- **No database, no backend** beyond the Cloudflare Worker routes in ARCHITECTURE.md. Do not add Supabase, auth or a CMS.
- **Anti-slop:** obey DESIGN.md section 9 and CONTENT.md section 4 every time. Check your output against both lists before finishing a task.
- **No Instrument Serif.** Fonts are Bricolage Grotesque, IBM Plex Sans, IBM Plex Mono only.
- **Colors:** only the tokens in DESIGN.md. Do not add colors.
- **Every interactive element ships with all its states** (default, hover, focus, active, disabled, loading, error, success, empty, offline where relevant).
- **Performance budgets are hard limits.** If a feature breaks them and cannot be fixed, remove the feature and tell Uzoma.
- **Accessibility:** WCAG 2.2 AA.
- **Security:** follow SECURITY.md. Never put secrets in client code or the repo.

## How to work
- Work one phase at a time. Small PRs with clear descriptions.
- Before writing copy, list the facts you need and ask Uzoma in one message.
- Before adding a dependency, state why and its size.
- Explain decisions in plain, simple language. Uzoma prefers direct, concise answers.
- Make minimal, targeted changes; preserve existing patterns.
- Development machine is Windows: keep scripts cross-platform.
- After each phase, report: what was built, how it was verified (tests, Lighthouse numbers, a11y checks), and what Uzoma needs to review.

## Commands (fill in during Phase 0)
- `pnpm dev`, `pnpm build`, `pnpm test`, `pnpm e2e`, `pnpm lint`, `pnpm typecheck`, `pnpm format:check`, `pnpm lhci`
- Worker: `pnpm worker:dev`, `pnpm worker:deploy` (root `wrangler.jsonc`; code in `worker/src`)
