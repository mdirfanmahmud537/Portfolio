# Md Irfan Mahmud — Personal Portfolio

Personal portfolio of Md Irfan Mahmud, Software Engineering student at Daffodil International University (fifth semester completed, entering the sixth, CGPA 3.70), interested in AI, machine learning and Python.

**Live URLs:** https://portfolio.mdirfanmahmud537.workers.dev (Cloudflare Workers, contact form active) · https://mdirfanmahmud537.github.io/Portfolio/ (GitHub Pages mirror, form fallback)

---

## Project Structure

```text
Portfolio/
├── index.html                  # Main semantic HTML5 entry point & SEO metadata
├── 404.html                    # Custom Obsidian Crimson 404 page (/Portfolio/ compatible)
├── robots.txt                  # Search engine crawl directives
├── sitemap.xml                 # Canonical sitemap
├── assets/cv.pdf               # Selectable-text resume PDF (scripts/generate-cv.mjs)
├── _headers                    # Cloudflare security/cache headers
├── src/worker.js               # Contact endpoint (/api/contact, Turnstile)
├── scripts/                    # prerender.mjs, build.mjs, verify.mjs, generate-cv.mjs
├── css/
│   └── style.css               # Obsidian Crimson design system & responsive layout
├── js/
│   ├── portfolio-data.js       # Centralized data config (profile, projects, skills, contact)
│   ├── main.js                 # Safe DOM rendering, IntersectionObserver, filters & form handler
│   ├── hero.js                 # GSAP hero animation (vendored GSAP/Lenis in js/vendor/)
│   └── vendor/                 # Vendored GSAP, ScrollTrigger, Lenis (no CDN)
├── assets/
│   ├── fonts/                  # Self-hosted Latin WOFF2 subsets (Inter, Outfit, JetBrains Mono)
│   └── images/                 # Optimized AVIF/WebP/SVG images, IM monogram favicons & OG cover
├── README.md                   # Project overview and maintenance guide
└── DEPLOYMENT.md               # GitHub Pages deployment & contact service setup guide
```

---

## Key Highlights

- **Obsidian Crimson Design System:** Cohesive dark palette (`#08090C`, `#101217`, `#15171D`, `#FF334F`, `#FF7043`, `#D4B483`, `#F5F5F7`, `#9CA3AF`, `#252830`) with WCAG 2.2 AA contrast.
- **Performance Optimized:**
  - Self-hosted WOFF2 fonts with `font-display: swap` and preloaded critical faces.
  - Preloaded AVIF/WebP hero portrait with explicit dimensions (`width`/`height`).
  - Zero external icon/CSS frameworks — lightweight inline SVGs replace Font Awesome.
  - Zero heavy animated blur orbs or layout-thrashing scroll listeners (`IntersectionObserver` used for ScrollSpy, sticky header, back-to-top, and reveal).
- **Centralized Content Management:** Edit `js/portfolio-data.js`, then run `node scripts/prerender.mjs` — Skills/Projects/Experience/Education are prerendered into `index.html` (marked regions) so content exists without JS, and `js/main.js` re-renders the same markup at runtime. `scripts/build.mjs` runs the prerender automatically; `node scripts/verify.mjs` checks prerender, resume PDF, privacy and contact-form states.
- **Projects:** [Snake Mania](https://snake-menia.pages.dev) · [SentinelOps](https://sentinelops-e4b.pages.dev) · [ShieldPosture](https://shieldposture.onrender.com) · [Password Strength Checker](https://password-strength-checker-3m90.onrender.com) · [Banking System](https://github.com/mdirfanmahmud537/Capstone-Project) · [Academic Work](https://github.com/mdirfanmahmud537/Academic_Work)
- **Honest Contact Delivery:** On Cloudflare Workers the form posts to `/api/contact` (server validation, Turnstile, rate limiting; secrets via `wrangler secret put`). On GitHub Pages (github.io) there is no delivery endpoint, so the form clearly shows it is not yet activated and offers Message on LinkedIn / Message on WhatsApp fallback buttons instead of faking success. Web3Forms/Formspree remain documented alternatives in DEPLOYMENT.md.

---

## Update-on-Build Rule (standing system)

**Whenever anything new is built, shipped, renamed or materially changed, this Portfolio is updated in the same round of work** — no stale names, numbers or dead links.

1. `js/portfolio-data.js` is the single source of truth: add/edit the project entry there (title, badge, description, techStack, features, image, `githubUrl`, `liveUrl`), and refresh `skills` and `stats` to match.
2. Run `node scripts/prerender.mjs` so the prerendered sections in `index.html` match the data (the build does this too), and update the static hero/about/contact copy only when headline facts change (role, semester, CGPA, featured numbers).
3. Verify **every** external link live (live site + repo) before pushing; a renamed repo or moved live URL must be fixed everywhere it appears, including this README.
4. Push, then live-verify the deployed page shows the new entry and working links.

## How to Update Content

Open `js/portfolio-data.js` and edit:

- **`profile`**: Name, university details, location (`Tongi, Gazipur, Bangladesh`), resume file path, and social links.
- **`projects`**: Add a new object to the `projects` array with `title`, `category` (`web`, `systems`, `academic`), `badge`, `description`, `techStack`, `features`, `image`, `githubUrl`, and optional `liveUrl`.
- **`skills`**, **`experience`**, **`education`**: Update any item directly in the corresponding array.

---

## Local Preview

Because the site uses plain HTML, CSS, and JavaScript, any static server works. From the repository root:

```bash
npx serve .
```

Or open with VS Code **Live Server**. For full GitHub Pages subpath testing (`/Portfolio/`) and contact form setup, see [DEPLOYMENT.md](DEPLOYMENT.md).
