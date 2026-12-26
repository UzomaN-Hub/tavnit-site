# How the pipeline works (for learning)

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
