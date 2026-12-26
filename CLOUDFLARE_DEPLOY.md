# Deploy to Cloudflare Workers Static Assets

No database, no Worker script — static files only. Free plan is enough.

## One-time setup (your PC)
1. Install Node.js 20+ from https://nodejs.org (if not already installed).
2. In the Portfolio repo folder, open a terminal.

## Every deploy
1. Build the minified site into `dist/`:
   ```
   node scripts/build.mjs
   ```
   (It copies `assets/` and `cv.png` from the repo and minifies CSS/JS/HTML.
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
   `https://md-irfan-mahmud-portfolio.<your-subdomain>.workers.dev`
   Open it and check Hero, Projects, Skills, Contact on your phone.

## Before each redeploy after editing CSS/JS
Bump the version query in `index.html` (`style.css?v=20261226` → new date),
because `/css/*` and `/js/*` are cached immutably for a year (see `_headers`).
HTML itself always revalidates, so content edits show immediately.

## Optional: custom domain
Cloudflare dashboard → Workers & Pages → md-irfan-mahmud-portfolio →
Settings → Domains & Routes → Add custom domain. Then update the canonical /
Open Graph URLs in `index.html` and `sitemap.xml` to the new domain.

## Lighthouse check (target 90+ mobile)
Chrome DevTools → Lighthouse → Mobile → Analyze, on the deployed URL
(or https://pagespeed.web.dev). Measure after deploy; if Performance is
under 90, check the LCP element and font loading first.
