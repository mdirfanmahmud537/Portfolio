# Deployment & Maintenance Guide

## 1. GitHub Pages Deployment

This repository is preconfigured for static hosting on GitHub Pages at:
`https://mdirfanmahmud537.github.io/Portfolio/`

All asset paths in `index.html`, `css/style.css`, and `js/portfolio-data.js` are relative (`assets/...`, `css/...`, `js/...`, `assets/cv.pdf`), so they resolve cleanly under the `/Portfolio/` base path.

### Deploy Steps

1. Commit and push changes to the `main` branch:
   ```bash
   git add .
   git commit -m "Upgrade portfolio to Obsidian Crimson v2"
   git push origin main
   ```
2. In GitHub, open **Settings → Pages**.
3. Under **Build and deployment**, set **Source** to **Deploy from a branch**.
4. Select branch **`main`** and folder **`/ (root)`**, then click **Save**.
5. Wait 1–2 minutes for the Pages build to finish, then verify:
   - `https://mdirfanmahmud537.github.io/Portfolio/`
   - `https://mdirfanmahmud537.github.io/Portfolio/404.html`
   - `https://mdirfanmahmud537.github.io/Portfolio/robots.txt`
   - `https://mdirfanmahmud537.github.io/Portfolio/sitemap.xml`

---

## 2. Activating the Contact Form (Free, GitHub Pages Compatible)

The contact form in `js/main.js` validates inputs, checks a hidden honeypot field, enforces a cooldown, and **only shows a success message when the configured service accepts the submission**.

**On GitHub Pages (github.io) the form cannot deliver mail:** the preferred
`worker` provider posts to same-origin `/api/contact`, which exists only on
the Cloudflare Workers host (see [CLOUDFLARE_DEPLOY.md](CLOUDFLARE_DEPLOY.md)).
So on github.io the form immediately shows a clear notice that direct
delivery is not yet activated on this host, with **Message on LinkedIn** and
**Message on WhatsApp** buttons (the Direct Channels cards beside the form
link to the same places), and submitting sends nothing — no fake success.
`turnstileSiteKey` in `js/portfolio-data.js` holds the public Site Key
(safe to publish); the Secret Key exists only as a Worker secret.

To activate delivery on GitHub Pages itself instead, choose either free static-site provider below:

### Option A: Web3Forms (Recommended — Free Tier)

1. Visit https://web3forms.com/ and enter your email address to receive your public **Access Key** via email. (No email address is published in this repo; keep it that way unless you decide otherwise.)
2. Open `js/portfolio-data.js` and update `contactService`:
   ```js
   contactService: {
     provider: 'web3forms',
     endpoint: 'https://api.web3forms.com/submit',
     accessKey: 'YOUR_PUBLIC_ACCESS_KEY_HERE',
     turnstileSiteKey: ''
   }
   ```
   *(Note: Web3Forms Access Keys are public identifiers designed for client-side HTML/JS forms, not secret tokens. The CSP `connect-src` already allows `https://api.web3forms.com`.)*

### Option B: Formspree (Free Tier)

1. Create a free account at https://formspree.io/ and create a new form pointing to your email.
2. Copy your form endpoint (`https://formspree.io/f/YOUR_FORM_ID`).
3. Open `js/portfolio-data.js` and update `contactService`:
   ```js
   contactService: {
     provider: 'formspree',
     endpoint: 'https://formspree.io/f/YOUR_FORM_ID',
     accessKey: '',
     turnstileSiteKey: ''
   }
   ```
   Also add `https://formspree.io` to the CSP `connect-src` in both
   `index.html` (meta CSP) and `_headers` — it is intentionally absent
   while the Worker provider is in use, so the policy stays tight.

Until one of these (or the Cloudflare Worker) is configured, the form displays an honest status notice up front and on submit, with **Message on LinkedIn** and **Message on WhatsApp** fallback buttons (no fake success).

---

## 3. Updating Your Resume (`assets/cv.pdf`)

The resume is a selectable-text PDF at `assets/cv.pdf`, generated from the
transcribed CV content in `scripts/generate-cv.mjs` (plain ASCII,
uncompressed). It intentionally contains no phone, email or street address.

1. Edit the content lines in `scripts/generate-cv.mjs`, then run
   `node scripts/generate-cv.mjs`.
2. `profile.resumePath` in `js/portfolio-data.js` and the resume links in
   `index.html` already point to `assets/cv.pdf`; keep them in sync if the
   path ever changes. `assets/cv.pdf` is the only resume file.
