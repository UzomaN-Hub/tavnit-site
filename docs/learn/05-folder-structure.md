# The folder structure

**What this note is for.** When you open the project, you see many folders. This note says what each one is for and why it exists, so you can find things without asking.

**The one-line idea.** The website is built from small files with one job each. Words live in one place, design pieces in another, rules for the contact form in another, and tests in their own folder. That way a change to one thing rarely breaks something else.

**The two halves of the project.**

1. **The site** (what visitors see). Built by Next.js (the tool that turns our files into web pages) into plain files in the `out` folder.
2. **The Worker** (the small program that runs on Cloudflare). It receives the contact form, runs the spam check and sends the emails.

Everything else is either a test, a setting, a script that helps us, or a note for you.

---

## The top level (the project's front door)

| Item            | What it is and why it exists                                                                                                 |
| --------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| `src/`          | All the website code. The biggest folder. Explained below.                                                                   |
| `worker/`       | The Cloudflare Worker: the only "backend". Explained below.                                                                  |
| `public/`       | Files served exactly as they are: images, the social-share picture, the security headers file and the security contact file. |
| `tests/`        | Automatic checks that protect the site from mistakes. Explained below.                                                       |
| `scripts/`      | Small helper programs we run by hand, such as shrinking images or building the learning PDF.                                 |
| `assets/`       | Original, large source photos, before we shrink them for the web. They are not shipped to visitors.                          |
| `docs/`         | The plans, rules and learning notes (this folder).                                                                           |
| `.github/`      | Instructions for GitHub's robots: running checks on every change, and deploying.                                             |
| `out/`          | The finished website, created by a build. Never edit it by hand. It is thrown away and rebuilt each time.                    |
| `node_modules/` | Other people's code the project uses. Huge, automatic, and never edited.                                                     |
| `test-results/` | Leftovers from the last test run, such as failure screenshots. Thrown away freely.                                           |

### Settings files at the top level

| File                                  | What it does                                                                                                                                 |
| ------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------- |
| `package.json`                        | The project's ID card: its name, the list of tools it uses, and shortcut commands such as `pnpm build` and `pnpm test`.                      |
| `pnpm-lock.yaml`                      | The exact version of every tool, so every machine builds the identical site. Never edit by hand.                                             |
| `wrangler.jsonc`                      | Settings for the Worker: its name, the domains it serves, the form rate limit and which images/files it serves. Private values are not here. |
| `next.config.mjs`                     | Settings for Next.js, such as "build a plain static site".                                                                                   |
| `tsconfig.json`                       | Rules for TypeScript, the typed version of JavaScript that catches mistakes before they reach visitors.                                      |
| `eslint.config.mjs`                   | Rules for the code checker that spots careless code.                                                                                         |
| `.prettierrc.json`, `.prettierignore` | Rules for neat, consistent code formatting.                                                                                                  |
| `postcss.config.mjs`                  | Connects Tailwind, the styling tool, to the build.                                                                                           |
| `vitest.config.ts`                    | Settings for the quick unit tests.                                                                                                           |
| `playwright.config.ts`                | Settings for the browser tests, which run on desktop and phone sizes.                                                                        |
| `lighthouserc.json`                   | The speed and quality targets a page must meet before a change can merge.                                                                    |
| `.nvmrc`, `.npmrc`                    | Which Node version the project uses, and package-manager settings.                                                                           |
| `.gitignore`                          | A list of things Git must never save, such as `node_modules`, build output and **private keys**. This is how secrets stay out of the repo.   |
| `.dev.vars`                           | Private settings for testing on your own computer. It is in `.gitignore` and never leaves the machine.                                       |
| `CLAUDE.md`, `AGENTS.md`              | The rules any assistant must follow when working on this project: positioning, no fake data, design rules.                                   |

---

## `src/`: the website itself

### `src/app/`: the pages

In Next.js, **each folder is a web address.** The folder name becomes the URL, and the `page.tsx` file inside is that page.

| Path                                        | The page it makes                                                                                                |
| ------------------------------------------- | ---------------------------------------------------------------------------------------------------------------- |
| `page.tsx` (top)                            | The home page, `/`.                                                                                              |
| `layout.tsx`                                | The frame around every page: fonts, the header, the footer, the consent banner.                                  |
| `approach/`                                 | `/approach/`. How we work.                                                                                       |
| `capabilities/` and `capabilities/[slug]/`  | `/capabilities/` and one page per service. The brackets mean "one template, many pages".                         |
| `nigeria/` and `nigeria/[city]/`            | `/nigeria/` and one page per city, built from one template.                                                      |
| `studio/`                                   | `/studio/`. About the studio.                                                                                    |
| `start/` and `start/thank-you/`             | The contact form, and the page shown after sending.                                                              |
| `privacy/`, `terms/`, `cookies/`            | The legal pages.                                                                                                 |
| `not-found.tsx`                             | The 404 page for addresses that do not exist.                                                                    |
| `error.tsx`, `global-error.tsx`             | What visitors see if something breaks.                                                                           |
| `robots.ts`, `sitemap.ts`                   | Tell search engines what they may read, and list every page. Robots says "stay out" until we switch indexing on. |
| `icon.svg`, `favicon.ico`, `apple-icon.png` | The small icon in browser tabs, bookmarks and phone home screens.                                                |
| `dev/components/`                           | A hidden page (not linked, not indexed) that shows every button and field in every state. Our tests use it.      |

### `src/components/`: reusable building blocks

Think of these as Lego bricks. Pages are assembled from them.

| Folder    | What is inside                                                                                                                               |
| --------- | -------------------------------------------------------------------------------------------------------------------------------------------- |
| `home/`   | The sections of the home page: hero, capabilities, process, testimonials, FAQ, closing call to action and the rest.                          |
| `layout/` | Things on every page: header, footer, menu, cookie banner (`ConsentManager`), the animation engine (`Motion`), the logo, and the cursor dot. |
| `pages/`  | Pieces shared by inner pages: page headers, the legal-page layout, the sticky WhatsApp button.                                               |
| `start/`  | The contact form (`StartForm`) and the event that records a finished request for advertising.                                                |
| `seo/`    | `JsonLd`, which gives search engines a machine-readable description of the company.                                                          |
| `ui/`     | The smallest parts: buttons, text fields, checkboxes, alerts, the image component. Each has all its states (hover, focus, error and so on).  |

### `src/config/`: the words and facts

This is the **most useful folder for you.** Copy, lists and facts are kept here, away from the layout code, so they can change without touching the design.

| File                          | What it holds                                                                             |
| ----------------------------- | ----------------------------------------------------------------------------------------- |
| `site.ts`                     | Company name, email, phone, domain, WhatsApp link. Change it once and every page updates. |
| `capabilities.ts`             | The services: names, descriptions, what each includes.                                    |
| `cities.ts`                   | The Nigerian cities that have their own pages.                                            |
| `countries.ts`                | The country list on the form.                                                             |
| `budget.ts`                   | The budget ranges shown only inside the form. There are no prices anywhere else.          |
| `faq.ts`                      | Questions and answers.                                                                    |
| `nav.ts`                      | The menu links.                                                                           |
| `principles.ts`, `process.ts` | The principles and the working steps on the home page.                                    |
| `testimonials.ts`             | Your three client quotes, word for word.                                                  |
| `seo.ts`                      | Page titles, descriptions and search settings.                                            |

### `src/lib/`: the logic

Small programs that are not visual.

| File                | What it does                                                                                                                                                |
| ------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `contact-schema.ts` | The rules for the contact form: what counts as a valid email, phone and so on. The website and the Worker **both** use it, so the rules can never disagree. |
| `consent.ts`        | Remembers the visitor's cookie choice for 30 days.                                                                                                          |
| `analytics.ts`      | Sends visit and lead events to Google and Meta, but only after the visitor agrees.                                                                          |
| `attribution.ts`    | Remembers which advert or search brought a visitor, so we can tell what works.                                                                              |
| `jsonld.ts`         | Builds the company description for search engines.                                                                                                          |
| `page-meta.ts`      | Builds each page's title, description and social-share details.                                                                                             |

### `src/styles/`

`globals.css` holds the design tokens (our colours Paper, Basalt and Oxblood, and the fonts), and the spacing and animation rules.

---

## `worker/src/`: the only backend

It runs on Cloudflare and does one job: handle the contact form.

| File         | What it does                                                                                                                                        |
| ------------ | --------------------------------------------------------------------------------------------------------------------------------------------------- |
| `index.ts`   | The entrance. Sends `/api/contact` and `/api/geo` to the right place, and passes everything else to the site files.                                 |
| `contact.ts` | The guard. Checks the request comes from our site, is the right shape, passes the spam check, is not over the rate limit, then triggers the emails. |
| `email.ts`   | Writes and sends two emails through Resend: the notification to you and the confirmation to the client.                                             |
| `geo.ts`     | Tells the page which country the visitor is in, so the form can suggest their country.                                                              |

---

## `tests/`: the safety net

| Folder  | What it checks                                                                                                                                                                                                 |
| ------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `unit/` | Fast checks of single rules. Examples: the form rules, the Worker, the security headers, the writing rules (no banned words or invented facts), the SEO settings, and that no `TODO_ASK_UZOMA` marker is left. |
| `e2e/`  | "End to end": a real browser opens the site like a visitor, clicks, fills the form, tabs with the keyboard, and checks accessibility, on desktop and phone sizes.                                              |

Nothing merges unless all of these pass. That is why the email bug was caught in a test added afterward, and now cannot come back unnoticed.

---

## `public/`: files served as they are

| Item                       | Purpose                                                                             |
| -------------------------- | ----------------------------------------------------------------------------------- |
| `_headers`                 | The security headers sent with every page (the content security policy and others). |
| `.well-known/security.txt` | Tells security researchers where to report a problem.                               |
| `images/`                  | The optimised photos, in several sizes and modern formats.                          |
| `og.png`                   | The picture shown when the site is shared on WhatsApp, LinkedIn and so on.          |

## `scripts/`: helpers run by hand

| File                  | What it does                                                                   |
| --------------------- | ------------------------------------------------------------------------------ |
| `optimize-images.mjs` | Shrinks the big photos in `assets/` into the sizes in `public/images/`.        |
| `make-og.mjs`         | Draws the social-share picture.                                                |
| `build-docs-pdf.mjs`  | Builds the learning PDF from these notes. Run it with `pnpm docs:pdf`.         |
| `static-server.mjs`   | A small local server used to preview the built site.                           |
| `e2e-browsers.mjs`    | Runs the browser tests on Firefox, Safari's engine and an iPhone size as well. |

## `.github/`: the robots

| File                       | What it does                                                                                                                   |
| -------------------------- | ------------------------------------------------------------------------------------------------------------------------------ |
| `workflows/ci.yml`         | On every proposed change: checks code quality, runs the tests, builds the site, runs Lighthouse, and scans for leaked secrets. |
| `workflows/codeql.yml`     | GitHub's security scanner for the code.                                                                                        |
| `workflows/preview.yml`    | Uploads a private preview version of each proposed change, so it can be looked at before it goes live.                         |
| `workflows/deploy.yml`     | Publishes the site to `tavnittech.com`. It only runs on the main branch, and only when deploys are switched on.                |
| `dependabot.yml`           | Asks for monthly updates to the tools we use.                                                                                  |
| `pull_request_template.md` | The checklist shown when proposing a change.                                                                                   |

## `docs/`: the notes

| Item                                          | What it is                                                                                                      |
| --------------------------------------------- | --------------------------------------------------------------------------------------------------------------- |
| `PROJECT-BRIEF.md`                            | What the company is and what the site must achieve. It wins if documents disagree.                              |
| `BUILD-PLAN.md`                               | The phases of the build.                                                                                        |
| `DESIGN.md`, `CONTENT.md`, `UX-FLOW.md`       | How it looks, how it reads and how visitors move through it.                                                    |
| `STACK.md`, `ARCHITECTURE.md`                 | The tools and how the pieces connect.                                                                           |
| `SECURITY.md`, `SEO-ADS.md`, `DEPLOYMENT.md`  | Protection, search and advertising, and going live.                                                             |
| `DECISIONS-LOG.md`                            | Every decision and its reason, newest last.                                                                     |
| `image-licences.md`                           | Where each photo came from and its licence.                                                                     |
| `learn/`                                      | These learning notes.                                                                                           |
| `tavnit-decisions-and-learning.md` and `.pdf` | All the learning notes and the decisions log combined into one readable file. Regenerated with `pnpm docs:pdf`. |

---

## Where do I change X?

| I want to change…                        | Go to…                                                               |
| ---------------------------------------- | -------------------------------------------------------------------- |
| Phone, email or company name             | `src/config/site.ts`                                                 |
| A service description                    | `src/config/capabilities.ts`                                         |
| A FAQ answer                             | `src/config/faq.ts`                                                  |
| A client quote                           | `src/config/testimonials.ts`                                         |
| Add a Nigerian city page                 | `src/config/cities.ts`                                               |
| Colours or fonts                         | `src/styles/globals.css`                                             |
| The contact form fields                  | `src/components/start/StartForm.tsx` and `src/lib/contact-schema.ts` |
| The emails clients receive               | `worker/src/email.ts`                                                |
| The logo (when the designer delivers it) | `src/components/layout/Logo.tsx` and the icon files in `src/app/`    |
| Legal wording                            | `src/app/privacy/`, `src/app/terms/`, `src/app/cookies/`             |
| Security headers                         | `public/_headers`                                                    |

**A habit worth keeping.** Never change a file just to "see what happens" on the live site. Change it on a branch, let the tests run, and merge only when they pass.
