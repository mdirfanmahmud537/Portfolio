// Static verification for the portfolio (no browser needed).
// Run: node scripts/verify.mjs   (exits non-zero on any failure)
// Checks: prerendered no-JS content, resume PDF, privacy (no published
// email), contact-form states, cache version and CSP for the PDF embed.
import { existsSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const read = (f) => readFileSync(join(root, f), 'utf8');
let failures = 0;
const check = (name, ok) => {
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}`);
  if (!ok) failures += 1;
};

const html = read('index.html');
const main = read('js/main.js');
const hero = read('js/hero.js');
const css = read('css/style.css');
const prerender = read('scripts/prerender.mjs');
const dataSrc = read('js/portfolio-data.js');
const sandbox = { window: {} };
vm.runInNewContext(dataSrc, sandbox);
const data = sandbox.window.PORTFOLIO_DATA;

// Prerendered (no-JS) content present for every data-driven section.
for (const name of ['metrics', 'skills', 'projects', 'experience', 'education']) {
  const region = html.split(`<!-- prerender:${name}:start -->`)[1]?.split(`<!-- prerender:${name}:end -->`)[0] || '';
  check(`prerender region "${name}" has content`, region.trim().length > 100);
}
const escHtml = (v) => v.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
check('all skills prerendered', data.skills.every((s) => html.includes(escHtml(s.name))));
check('all projects + case studies prerendered',
  data.projects.every((p) => html.includes(escHtml(p.title)) && html.includes(escHtml(p.caseStudy.result))));
check('illustration notes prerendered',
  (html.match(/Illustration — not a live screenshot/g) || []).length ===
    data.projects.filter((p) => p.imageKind === 'illustration').length);

// Hero: name+role H1, no decorative PORTFOLIO word, GitHub button.
check('H1 is name + role', /<h1 class="hero2-heading"[^>]*><span class="hero2-name">Md Irfan Mahmud<\/span><span class="hero2-role">/.test(html));
check('decorative PORTFOLIO word removed (html/css/hero.js)',
  !html.includes('hero2-word') && !css.includes('hero2-word') && !hero.includes('hero2-word'));
check('fig-cursors hidden on mobile', /@media\(max-width:760px\)\{[^\n]*\.fig-cursor\{display:none\}/.test(css));
check('hero GitHub button', html.includes('https://github.com/mdirfanmahmud537" target="_blank" rel="noopener noreferrer" class="btn btn-secondary"'));

// Stats: live-project count, not the old C Banking / line-count metrics.
check('stats use 2 Live Projects metric',
  data.stats.some((s) => s.value === '2' && s.label === 'Live Projects') &&
  html.includes('<span class="metric-value">2</span>') && html.includes('Live Projects') &&
  !html.includes('C Banking') && !dataSrc.includes('C Banking'));

// Highlights section removed everywhere (section, nav/footer, data, render).
check('no Highlights section/nav/footer/data/render references',
  !html.includes('#highlights') && !html.includes('highlights-grid') &&
  !('highlights' in data) && !main.includes('renderHighlights') &&
  !prerender.includes('renderHighlights') && !css.includes('highlight-card'));

// Project cards stay short: 2-line description, at most 3 short bullets
// (full detail lives in each case study); render + prerender both slice.
check('project descriptions fit 2 lines (<= 90 chars, CSS clamp)',
  data.projects.every((pr) => pr.description.length <= 90) &&
  css.includes('-webkit-line-clamp: 2'));
check('project bullets max 3 short items, sliced in render + prerender',
  data.projects.every((pr) => pr.features.length <= 3 &&
    pr.features.every((f) => f.length <= 60)) &&
  main.includes('project.features.slice(0, 3)') &&
  prerender.includes('project.features.slice(0, 3)'));
check('no 1,538 line-count metric anywhere', !/1,538/.test(html + dataSrc));

// Resume: PDF everywhere, selectable ASCII text, no private contact data.
check('resumePath is assets/cv.pdf', data.profile.resumePath === 'assets/cv.pdf');
check('download/preview/footer point to assets/cv.pdf',
  (html.match(/href="assets\/cv\.pdf"/g) || []).length >= 4 && !html.includes('cv.png'));
check('dialog embeds PDF with fallback link',
  html.includes('<object class="resume-pdf" data="assets/cv.pdf" type="application/pdf"') &&
  html.includes('Open the resume PDF'));
const pdfPath = join(root, 'assets/cv.pdf');
check('assets/cv.pdf exists', existsSync(pdfPath));
if (existsSync(pdfPath)) {
  const pdf = readFileSync(pdfPath, 'latin1');
  check('PDF is plain ASCII, uncompressed, selectable text',
    /^[\x00-\x7F]*$/.test(pdf) && pdf.includes('(MD IRFAN MAHMUD) Tj') && !pdf.includes('FlateDecode'));
  check('PDF has no email/phone', !pdf.includes('@') && !/1671|wa\.me/.test(pdf));
  check('PDF has LinkedIn + city-level location',
    pdf.includes('linkedin.com/in/md-irfan-mahmud-bb7316375') && pdf.includes('Tongi, Gazipur, Bangladesh'));
  check('PDF is one page', pdf.includes('/Count 1'));
  check('PDF has Snake Mania + SentinelOps live links',
    pdf.includes('https://snake-menia.pages.dev') && pdf.includes('https://sentinelops-e4b.pages.dev'));
  check('PDF has GitHub + portfolio URLs',
    pdf.includes('https://github.com/mdirfanmahmud537') &&
    pdf.includes('https://mdirfanmahmud537.github.io/Portfolio/'));
  check('PDF skills: React/TypeScript/Python/FastAPI/PostgreSQL/C, Java learning',
    ['React', 'TypeScript', 'Python', 'FastAPI', 'PostgreSQL', 'Java \\(currently learning\\)']
      .every((t) => pdf.includes(t)) && /Programming and CS: C,/.test(pdf));
  check('PDF has no MS Word/PowerPoint', !/MS Word|PowerPoint/.test(pdf));
}

// Privacy: no email address published in site files (TODO comments only).
const emailRe = /[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/;
for (const f of ['index.html', 'js/portfolio-data.js', 'js/main.js', 'README.md', 'DEPLOYMENT.md']) {
  check(`no email address in ${f}`, !emailRe.test(read(f).replace('you@example.com', '')));
}
check('email TODO comment present', dataSrc.includes('TODO(owner): no public email'));

// Contact form states: success only on provider acceptance, honest
// unconfigured fallback, generic error with fallback actions.
check('form success state gated on provider acceptance',
  main.includes("body.success === true") && main.includes("body.ok === true") &&
  main.includes('your message has been delivered successfully'));
check('form unconfigured state is honest + fallback',
  main.includes('Direct form delivery is not yet activated') && main.includes('Message on LinkedIn'));
check('form error state with fallback', main.includes('Unable to deliver via the form service'));
check('form endpoint unconfigured by default', data.contactService.endpoint === '');
check('turnstileSiteKey is the public site key', data.contactService.turnstileSiteKey === '0x4AAAAAAHCh1oySImApKL3O');
check('github.io fallback shown upfront with LinkedIn/WhatsApp actions',
  main.includes('not yet activated on this host') && main.includes('Message on WhatsApp'));
check('no cv.png in build copy list, README or deploy docs',
  !read('scripts/build.mjs').includes('cv.png') &&
  !read('README.md').includes('cv.png') &&
  !read('DEPLOYMENT.md').includes('cv.png') &&
  !read('CLOUDFLARE_DEPLOY.md').includes('cv.png') &&
  !existsSync(join(root, 'cv.png')));

// CLS: pin space reserved in CSS, no spacer shift.
check('hero pinSpacing false + reserved pin distance', hero.includes('pinSpacing: false') && css.includes('html.js .hero2-cols{margin-top:calc(clamp(1.5rem,4vw,2.5rem) + 130vh)}') && css.includes('+ 75vh'));
check('social list row reserved', css.includes('.social-list{min-height:44px}'));
// Cache version + CSP.
check('cache version 20261228-1', html.includes('?v=20261228-1') && !html.includes('20261226-7'));
// SVG icons parsed via DOMParser need the SVG namespace or they render blank.
check('iconNode adds SVG xmlns for DOMParser',
  main.includes("'<svg xmlns=\"http://www.w3.org/2000/svg\"'") &&
  main.includes("querySelector('parsererror')"));
check('CSP allows same-origin PDF object + inline script hash in script-src',
  html.includes("object-src 'self'") &&
  /script-src 'self' 'sha256-qOhFsq0QMV2REqNwk5hGH5bZE9SkX6gt6yeyKdYPv\+U='/.test(html));
check('_headers CSP mirrors meta CSP',
  read('_headers').includes("object-src 'self'") &&
  read('_headers').includes("'sha256-qOhFsq0QMV2REqNwk5hGH5bZE9SkX6gt6yeyKdYPv+U='"));

if (failures) { console.error(`\n${failures} check(s) failed`); process.exit(1); }
console.log('\nAll checks passed');
