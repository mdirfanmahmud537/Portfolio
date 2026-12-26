// Prerender data-driven sections into index.html (no-JS / SEO content).
//
// js/portfolio-data.js stays the single source of truth. This script loads
// it, renders Skills / Projects / Experience / Education / Highlights (and
// the metrics strip) to the same markup js/main.js builds at runtime, and
// replaces the marked regions in index.html:
//   <!-- prerender:skills:start --> ... <!-- prerender:skills:end -->
// Run after every portfolio-data.js edit:  node scripts/prerender.mjs
// scripts/build.mjs runs it automatically before copying to dist/.
// Idempotent: running it twice produces no further change.
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const sandbox = { window: {} };
vm.runInNewContext(readFileSync(join(root, 'js/portfolio-data.js'), 'utf8'), sandbox);
const data = sandbox.window.PORTFOLIO_DATA;
if (!data) throw new Error('PORTFOLIO_DATA not found in js/portfolio-data.js');

const esc = (v) => String(v ?? '')
  .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
  .replace(/"/g, '&quot;');

// Same allow-list as safeUrl() in js/main.js.
function safeUrl(url) {
  if (typeof url !== 'string') return '#';
  const trimmed = url.trim();
  if (!trimmed || trimmed.startsWith('//')) return '#';
  if (/^(https:|mailto:|tel:)/i.test(trimmed)) return trimmed;
  if (/^[a-z][a-z0-9+.-]*:/i.test(trimmed)) return '#';
  return trimmed;
}

// Same hard-coded icons as ICONS in js/main.js.
const ICONS = {
  github: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/></svg>',
  external: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>'
};

const link = (cls, href, label, icon, iconFirst) => {
  const inner = iconFirst
    ? `${ICONS[icon]}<span>${esc(label)}</span>`
    : `<span>${esc(label)}</span>${ICONS[icon]}`;
  return `<a class="${cls}" href="${esc(safeUrl(href))}" target="_blank" rel="noopener noreferrer">${inner}</a>`;
};

function renderMetrics() {
  return data.stats.map((stat) => [
    '          <div class="metric-item">',
    `            <span class="metric-value">${esc(stat.value)}</span>`,
    `            <span class="metric-label">${esc(stat.label)}</span>`,
    '          </div>'
  ].join('\n')).join('\n');
}

function renderSkills() {
  const categoryNames = {
    programming: 'Programming & CS',
    tools: 'Tools & Workflow',
    softskills: 'Core Strengths'
  };
  return data.skills.map((skill) => [
    `          <article class="skill-card reveal" data-category="${esc(skill.category)}">`,
    `            <div class="skill-top"><span class="skill-badge">${esc(categoryNames[skill.category] || skill.category)}</span></div>`,
    `            <h3>${esc(skill.name)}</h3>`,
    `            <p class="skill-focus">${esc(skill.focus)}</p>`,
    `            <p class="skill-detail">${esc(skill.detail)}</p>`,
    '          </article>'
  ].join('\n')).join('\n');
}

function projectPicture(image) {
  const img = `<img src="${esc(safeUrl(image.fallback))}" alt="${esc(image.alt)}" width="${esc(image.width)}" height="${esc(image.height)}" loading="lazy" decoding="async">`;
  if (!image.avif && !image.webp) return img;
  const sources = [];
  if (image.avif) {
    const srcset = image.avif2x
      ? `${safeUrl(image.avif)} 640w, ${safeUrl(image.avif2x)} 960w` : safeUrl(image.avif);
    sources.push(`<source type="image/avif" srcset="${esc(srcset)}" sizes="(max-width: 768px) 92vw, 380px">`);
  }
  if (image.webp) {
    const srcset = image.webp2x
      ? `${safeUrl(image.webp)} 640w, ${safeUrl(image.webp2x)} 960w` : safeUrl(image.webp);
    sources.push(`<source type="image/webp" srcset="${esc(srcset)}" sizes="(max-width: 768px) 92vw, 380px">`);
  }
  return `<picture>${sources.join('')}${img}</picture>`;
}

function renderProjects() {
  return data.projects.map((project) => {
    const lines = [
      `          <article class="project-card reveal" data-category="${esc(project.category)}">`,
      `            <div class="project-media">${projectPicture(project.image)}`
    ];
    if (project.imageKind === 'illustration') {
      lines.push('              <span class="project-image-note">Illustration — not a live screenshot</span>');
    }
    lines.push(
      '            </div>',
      '            <div class="project-body">',
      `              <span class="project-badge">${esc(project.badge)}</span>`,
      `              <h3>${esc(project.title)}</h3>`,
      `              <p class="project-desc">${esc(project.description)}</p>`,
      '              <ul class="project-features">',
      ...project.features.map((feat) => `                <li>${esc(feat)}</li>`),
      '              </ul>'
    );
    if (project.caseStudy) {
      const rows = [['Problem', project.caseStudy.problem], ['My role', project.caseStudy.role],
        ['Challenge', project.caseStudy.challenge], ['Result', project.caseStudy.result]]
        .filter(([, text]) => text)
        .map(([term, text]) => `                  <dt>${esc(term)}</dt><dd>${esc(text)}</dd>`);
      lines.push(
        '              <details class="case-study">',
        '                <summary>Case study</summary>',
        '                <dl class="case-study-list">',
        ...rows,
        '                </dl>',
        '              </details>'
      );
    }
    lines.push(
      `              <div class="tech-tags">${project.techStack.map((t) => `<span class="tech-tag">${esc(t)}</span>`).join('')}</div>`,
      '              <div class="project-actions">',
      `                ${link('btn btn-secondary btn-sm', project.githubUrl, 'GitHub', 'github', true)}`
    );
    if (project.liveUrl) {
      lines.push(`                ${link('btn btn-primary btn-sm', project.liveUrl, project.liveLabel || 'Live Demo', 'external', false)}`);
    }
    lines.push('              </div>', '            </div>', '          </article>');
    return lines.join('\n');
  }).join('\n');
}

function renderTimeline(items, titleKey, orgKey, textKey) {
  return items.map((item) => [
    '              <article class="timeline-card reveal">',
    `                <span class="timeline-period">${esc(item.period)}</span>`,
    `                <h4>${esc(item[titleKey])}</h4>`,
    `                <span class="timeline-org">${esc(item[orgKey])}</span>`,
    `                <p>${esc(item[textKey])}</p>`,
    '              </article>'
  ].join('\n')).join('\n');
}

function renderHighlights() {
  return data.highlights.map((item) => {
    const lines = [
      '          <article class="highlight-card reveal">',
      `            <span class="highlight-badge">${esc(item.badge)}</span>`,
      `            <h3>${esc(item.title)}</h3>`,
      `            <span class="highlight-issuer">${esc(item.issuer)}</span>`,
      `            <p>${esc(item.description)}</p>`,
      '            <div class="highlight-footer">',
      `              <span class="highlight-meta">${esc(item.meta)}</span>`
    ];
    if (item.url) {
      lines.push(`              ${link('highlight-link', item.url, item.linkLabel || 'View', 'external', false)}`);
    }
    lines.push('            </div>', '          </article>');
    return lines.join('\n');
  }).join('\n');
}

const regions = {
  metrics: renderMetrics(),
  skills: renderSkills(),
  projects: renderProjects(),
  experience: renderTimeline(data.experience, 'role', 'organization', 'description'),
  education: renderTimeline(data.education, 'degree', 'institution', 'details'),
  highlights: renderHighlights()
};

const indexPath = join(root, 'index.html');
let html = readFileSync(indexPath, 'utf8');
for (const [name, content] of Object.entries(regions)) {
  const start = `<!-- prerender:${name}:start -->`;
  const end = `<!-- prerender:${name}:end -->`;
  const pattern = new RegExp(
    `(${start.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})[\\s\\S]*?(${end.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`
  );
  if (!pattern.test(html)) throw new Error(`Missing prerender markers for "${name}" in index.html`);
  html = html.replace(pattern, `$1\n${content}\n          $2`);
}
writeFileSync(indexPath, html);
console.log('prerendered:', Object.keys(regions).join(', '));
