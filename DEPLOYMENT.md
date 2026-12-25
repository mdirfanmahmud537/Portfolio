# Deployment & Maintenance Guide

## 1. GitHub Pages Deployment

This repository is preconfigured for static hosting on GitHub Pages at:
`https://mdirfanmahmud537.github.io/Portfolio/`

All asset paths in `index.html`, `css/style.css`, and `js/portfolio-data.js` are relative (`assets/...`, `css/...`, `js/...`, `cv.png`), so they resolve cleanly under the `/Portfolio/` base path.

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

Choose either free static-site provider below:

### Option A: Web3Forms (Recommended — Free Tier)

1. Visit https://web3forms.com/ and enter `mdirfanmahmud537@gmail.com` to receive your public **Access Key** via email.
2. Open `js/portfolio-data.js` and update `contactService`:
   ```js
   contactService: {
     provider: 'web3forms',
     endpoint: 'https://api.web3forms.com/submit',
     accessKey: 'YOUR_PUBLIC_ACCESS_KEY_HERE'
   }
   ```
   *(Note: Web3Forms Access Keys are public identifiers designed for client-side HTML/JS forms, not secret tokens.)*

### Option B: Formspree (Free Tier)

1. Create a free account at https://formspree.io/ and create a new form pointing to your email.
2. Copy your form endpoint (`https://formspree.io/f/YOUR_FORM_ID`).
3. Open `js/portfolio-data.js` and update `contactService`:
   ```js
   contactService: {
     provider: 'formspree',
     endpoint: 'https://formspree.io/f/YOUR_FORM_ID',
     accessKey: ''
   }
   ```

Until one of these is configured, submitting the form displays an honest status notice with **Message on LinkedIn** and **Message on WhatsApp** fallback buttons (no fake success).

---

## 3. Updating Your Resume (`cv.png` or PDF)

1. To keep using an updated `cv.png`, replace `cv.png` in the repository root.
2. To switch to a PDF resume (e.g., `Md_Irfan_Mahmud_Resume.pdf`), place the PDF in the root or `assets/docs/`, then update:
   - `profile.resumePath` and `profile.resumeDownloadName` in `js/portfolio-data.js`
   - The `href` / `download` attributes on the resume links in `index.html`.
