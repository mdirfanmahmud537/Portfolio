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
├── cv.png                      # Verified resume/CV asset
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
- **Centralized Content Management:** Edit `js/portfolio-data.js` to update profile details, skills, featured projects, timeline entries, or contact settings without touching HTML markup.
- **Verified Featured Projects:**
  1. [Snake Menia](https://mdirfanmahmud537.github.io/Snake-Menia/) — 326-species interactive snake encyclopedia PWA with offline Leaflet atlas and 22-language i18n.
  2. [Banking Transaction Management System](https://github.com/mdirfanmahmud537/Capstone-Project) — 1,538-line C console application for SE 133 Capstone.
  3. [Academic_Work](https://github.com/mdirfanmahmud537/Academic_Work) — Semester-organized university coursework and algorithms in C & Java.
- **Honest Contact Delivery:** Supports Web3Forms or Formspree HTTPS JSON delivery with honeypot spam protection, rate limiting, and explicit email fallback when unconfigured.

---

## How to Update Content

Open `js/portfolio-data.js` and edit:

- **`profile`**: Name, university details, location (`Tongi, Gazipur, Bangladesh`), resume file path, and social links.
- **`projects`**: Add a new object to the `projects` array with `title`, `category` (`web`, `systems`, `academic`), `badge`, `description`, `techStack`, `features`, `image`, `githubUrl`, and optional `liveUrl`.
- **`skills`**, **`experience`**, **`education`**, **`highlights`**: Update any item directly in the corresponding array.

---

## Local Preview

Because the site uses plain HTML, CSS, and JavaScript, any static server works. From the repository root:

```bash
npx serve .
```

Or open with VS Code **Live Server**. For full GitHub Pages subpath testing (`/Portfolio/`) and contact form setup, see [DEPLOYMENT.md](DEPLOYMENT.md).
