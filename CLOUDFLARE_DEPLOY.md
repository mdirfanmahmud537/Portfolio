# Deploy to Cloudflare Workers Static Assets

No database. Static files plus a small contact Worker (src/worker.js). Free plan is enough.

## One-time setup (your PC)
1. Install Node.js 20+ from https://nodejs.org (if not already installed).
2. In the Portfolio repo folder, open a terminal.

## Every deploy
1. Build the minified site into `dist/`:
   ```
   node scripts/build.mjs
   ```
   (It first prerenders the data-driven sections into `index.html`
   via `scripts/prerender.mjs`, then copies `assets/` (including
   `assets/cv.pdf`) from the repo and minifies CSS/JS/HTML.
   If it warns "skip (missing): assets", you are not in the full repo folder.)
2. Log in to Cloudflare (opens browser, first time only):
   ```
   npx wrangler login
   ```
3. Deploy:
   ```
   npx wrangler deploy
   ```
4. Wrangler prints your live URL, like
   `https://portfolio.<your-subdomain>.workers.dev`
   Open it and check Hero, Projects, Skills, Contact on your phone.

## Before each redeploy after editing CSS/JS
Bump the version query in `index.html` (`style.css?v=20261226` → new date),
because `/css/*` and `/js/*` are cached immutably for a year (see `_headers`).
HTML itself always revalidates, so content edits show immediately.

## Optional: custom domain
Cloudflare dashboard → Workers & Pages → portfolio →
Settings → Domains & Routes → Add custom domain. Then update the canonical /
Open Graph URLs in `index.html` and `sitemap.xml` to the new domain.

## Lighthouse check (target 90+ mobile)
Chrome DevTools → Lighthouse → Mobile → Analyze, on the deployed URL
(or https://pagespeed.web.dev). Measure after deploy; if Performance is
under 90, check the LCP element and font loading first.

## Contact form: Turnstile + server validation (one-time activation)

The form posts to `/api/contact` (src/worker.js), which validates input
server-side, checks the request Origin, verifies Cloudflare Turnstile
(including the hostname the token was solved on) and rate-limits per IP.
Web3Forms' free plan rejects server-side submissions, so after those
checks the Worker hands its Web3Forms access key (a public identifier by
design, kept out of the page source as a Worker secret) to that verified
browser session, which submits directly to Web3Forms. Until both secrets
are set the endpoint returns 503 and the page falls back to LinkedIn /
WhatsApp. This is activated: `turnstileSiteKey` in
`js/portfolio-data.js` holds the public Site Key. Never paste the Secret
Key or the Web3Forms access key into chat, code, or docs.

1. Cloudflare dashboard → Turnstile → Add widget. Hostname:
   `portfolio.mdirfanmahmud537.workers.dev` (add your custom domain too,
   if you attach one). Copy the **Site Key** (public) and keep the
   **Secret Key** for step 3.
2. Get a Web3Forms access key at https://web3forms.com (sent to your email).
3. Set the secrets from the repo folder. Each command prompts you to
   paste the value; it is stored by Cloudflare only — never commit it,
   never put it in `wrangler.jsonc` or `js/portfolio-data.js`:
   ```
   npx wrangler secret put TURNSTILE_SECRET_KEY
   npx wrangler secret put WEB3FORMS_ACCESS_KEY
   npx wrangler secret list
   ```
   `secret list` shows names only; expect both names above.
4. In `js/portfolio-data.js` keep `provider: 'worker'`, `endpoint: ''`
   and `accessKey: ''`, and set `turnstileSiteKey: '<public site key>'`
   (the Site Key is public by design). Bump the `?v=` query in
   index.html, rebuild (`node scripts/build.mjs`) and redeploy
   (`npx wrangler deploy`).
5. Test on the Workers URL: the Turnstile widget appears, a real
   submission shows success only after delivery, and
   `curl -s -X POST https://portfolio.mdirfanmahmud537.workers.dev/api/contact -H 'Content-Type: application/json' -d '{}'`
   returns a 400 validation error (not 503) once both secrets are set.
6. Optional hard rate limit: dashboard → your zone/Worker → Security →
   WAF → Rate limiting rule on `/api/contact` (e.g. 5 requests / hour / IP).
   The Worker's built-in Cache-API limit is approximate (per colo).

Note: `/api/contact` only exists on the Workers domain. On GitHub Pages
(github.io) the form cannot deliver, so it shows a clear
"not yet activated on this host" notice with Message on LinkedIn /
Message on WhatsApp fallback buttons, and sends nothing.

## Security headers check (after deploy)
```
curl -sI https://portfolio.mdirfanmahmud537.workers.dev/ | grep -iE "content-security|strict-transport|x-content|x-frame|referrer|permissions"
```
Expect CSP (with frame-ancestors 'none'), HSTS, nosniff, DENY. GitHub Pages
cannot set headers; there the meta CSP in index.html still applies.
