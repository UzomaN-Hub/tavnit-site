# Tavnit Technologies website

The company website for [Tavnit Technologies](https://tavnittech.com), a systems architecture and software engineering company.

It is a static site built with Next.js, plus one small Cloudflare Worker that receives the contact form, runs the spam check and sends the emails. There is no database and no other backend.

## What is inside

| Part      | What it is                                                                                                     |
| --------- | -------------------------------------------------------------------------------------------------------------- |
| `src/`    | The website: pages (`app`), building blocks (`components`), words and facts (`config`), logic (`lib`), styles. |
| `worker/` | The Cloudflare Worker: contact form handling, spam check, rate limit, email sending.                           |
| `public/` | Files served as they are: images, security headers, `security.txt`.                                            |
| `tests/`  | Unit tests (Vitest) and browser tests (Playwright, with accessibility checks).                                 |
| `docs/`   | Project plans, rules, the decisions log and learning notes.                                                    |

A full tour of every folder and file is in [`docs/learn/05-folder-structure.md`](docs/learn/05-folder-structure.md).

## Stack

- Next.js 16 (App Router, static export), React 19, TypeScript (strict)
- Tailwind CSS v4
- Cloudflare Workers (site files and API), Turnstile (spam check), Resend (email)
- Vitest, Playwright and axe, Lighthouse CI
- pnpm 10, Node 22

## Run it on your computer

```bash
pnpm install
pnpm dev            # the site at http://localhost:3000
```

To try the contact form locally, copy `.dev.vars.example` to `.dev.vars` (it is ignored by Git) and fill in test values, then run `pnpm worker:dev` in a second terminal.

## Commands

| Command             | What it does                                |
| ------------------- | ------------------------------------------- |
| `pnpm dev`          | Start the site for development              |
| `pnpm build`        | Build the static site into `out/`           |
| `pnpm start`        | Serve the built site locally                |
| `pnpm lint`         | Check code quality                          |
| `pnpm typecheck`    | Check types for the site and the Worker     |
| `pnpm format:check` | Check formatting (`pnpm format` fixes it)   |
| `pnpm test`         | Unit tests                                  |
| `pnpm e2e`          | Browser tests on desktop and phone sizes    |
| `pnpm lhci`         | Lighthouse speed and quality gate           |
| `pnpm worker:dev`   | Run the Worker locally                      |
| `pnpm docs:pdf`     | Rebuild the combined learning guide and PDF |

## Changing content

Copy, services, FAQ, cities, quotes and contact details live in `src/config/`, apart from the layout code. Edit there first. Writing rules (no invented facts, no banned phrases) are checked by `tests/unit/copy-rules.test.ts`.

## How changes reach the live site

1. Work on a branch and open a pull request.
2. GitHub runs the checks: lint, types, tests, build, Lighthouse, a secret scan and CodeQL.
3. When they pass, the change is merged into `main`.
4. A merge to `main` deploys to `tavnittech.com` through the workflow in `.github/workflows/deploy.yml`.

## Secrets

No keys or tokens are stored in this repository or in the site's code.

- The Worker's private values (spam-check secret, email key, addresses) are stored as Cloudflare Worker secrets.
- Deploy credentials are stored as GitHub secrets.
- Public settings (site address, analytics IDs, the spam-check site key) are GitHub variables.

More detail is in [`docs/SECURITY.md`](docs/SECURITY.md) and [`docs/learn/02-secrets-and-accounts.md`](docs/learn/02-secrets-and-accounts.md).

## Security

To report a problem, see [`public/.well-known/security.txt`](public/.well-known/security.txt).

## Documentation

- [`docs/PROJECT-BRIEF.md`](docs/PROJECT-BRIEF.md): what the company is and what the site must do
- [`docs/DECISIONS-LOG.md`](docs/DECISIONS-LOG.md): every decision and its reason
- [`docs/learn/`](docs/learn/README.md): plain-language learning notes

## Licence

Copyright Tavnit Technologies. All rights reserved. Photographs are used under their own licences, listed in [`docs/image-licences.md`](docs/image-licences.md).
