# Why this stack (for learning)

- **Static export.** Every page is a plain file served from Cloudflare's edge. Nothing to crash, patch or pay for at runtime. Fast, which helps Lighthouse, ads Quality Score and SEO.
- **One Worker.** The only server code: the contact form and the country lookup. Small surface, easy to secure.
- **No database.** Leads go to email. Fewer things to protect and nothing that pauses from inactivity.
- **Tailwind with CSS variables.** Colours exist once, in `globals.css`. Components use tokens, never raw hex.
- **Version policy.** Newest stable everywhere, except where a newer major breaks a tool we need (TypeScript 7, ESLint 10 at time of writing). See DECISIONS-LOG.md.
