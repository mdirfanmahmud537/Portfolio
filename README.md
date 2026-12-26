# Md Irfan Mahmud — Personal Portfolio

A fast, accessible, static personal portfolio built with semantic HTML5, modern CSS, and Vanilla JavaScript under the **Obsidian Crimson** design system.

**Live URL:** https://mdirfanmahmud537.github.io/Portfolio/

---

## Project Structure

```text
Portfolio/
├── index.html                  # Main semantic HTML5 entry point & SEO metadata
├── 404.html                    # Custom Obsidian Crimson 404 page (/Portfolio/ compatible)
├── robots.txt                  # Search engine crawl directives
├── sitemap.xml                 # Canonical sitemap
├── assets/cv.pdf               # Selectable-text resume PDF (scripts/generate-cv.mjs)
├── profile.jpg                 # Original source portrait
├── css/
│   └── style.css               # Obsidian Crimson design system & responsive layout
├── js/
│   ├── portfolio-data.js       # Centralized data config (profile, projects, skills, contact)
│   └── main.js                 # Safe DOM rendering, IntersectionObserver, filters & form handler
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
- **Verified Featured Projects:**
  1. [Snake Mania](https://snake-menia.pages.dev) ([repo](https://github.com/mdirfanmahmud537/Snake-Mania)) — live encyclopedia covering all 4,252 checklist snake species (326 fully profiled; venom 1,810 / 2,143 / 299 unknown; 3,223 verified photos), offline Leaflet atlas and 22-language i18n.
  2. [SentinelOps](https://sentinelops-e4b.pages.dev) ([repo](https://github.com/mdirfanmahmud537/SentinelOps)) — React + TypeScript / Python + FastAPI infrastructure monitoring and incident management platform. Live demo deployed (Cloudflare Pages + Render + Neon, free tier; backend may take ~1 min to wake).
  3. [Banking Transaction Management System](https://github.com/mdirfanmahmud537/Capstone-Project) — C console banking application for SE 133 Capstone (deposits, transfers, role-based auth).
  4. [Academic_Work](https://github.com/mdirfanmahmud537/Academic_Work) — Semester-organized university coursework and algorithms in C (Java currently learning).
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
