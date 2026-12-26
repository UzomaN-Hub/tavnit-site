# Secrets and accounts (for learning)

A secret is any value that grants access: API keys, tokens, passwords.

- **Never** in the repo, in client code, or in a `NEXT_PUBLIC_` variable.
- **GitHub secrets** (Settings, Secrets and variables, Actions): `CLOUDFLARE_API_TOKEN`, `CLOUDFLARE_ACCOUNT_ID`. Used only by the deploy workflows.
- **Worker secrets** (`wrangler secret put NAME`): `RESEND_API_KEY`, `TURNSTILE_SECRET`, `META_CAPI_TOKEN`. Read by the Worker at runtime.
- **Public keys** (Turnstile site key, GA4 ID, Pixel ID) are not secret. They appear in the page source by design.

## Cloudflare API token

Create it at dash.cloudflare.com, My Profile, API Tokens, Create Token, "Edit Cloudflare Workers" template. Scope it to this account only. Paste it straight into GitHub; do not share it in chat.

## If a secret leaks

Rotate it at the provider first, update the stored copy, redeploy, then review logs. Deleting it from git does not make it safe.
