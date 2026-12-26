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
const dataSrc = read('js/portfolio-data.js');
const sandbox = { window: {} };
vm.runInNewContext(dataSrc, sandbox);
const data = sandbox.window.PORTFOLIO_DATA;

// Prerendered (no-JS) content present for every data-driven section.
for (const name of ['metrics', 'skills', 'projects', 'experience', 'education', 'highlights']) {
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

// Hero: name+role H1, PORTFOLIO decorative, GitHub button.
check('H1 is name + role', /<h1 class="hero2-heading"[^>]*><span class="hero2-name">Md Irfan Mahmud<\/span><span class="hero2-role">/.test(html));
check('PORTFOLIO word is aria-hidden decoration', html.includes('<p class="hero2-word" aria-hidden="true">'));
check('hero GitHub button', html.includes('https://github.com/mdirfanmahmud537" target="_blank" rel="noopener noreferrer" class="btn btn-secondary"'));

// Stats: capstone described by what it does, not line count.
check('stats use C Banking metric', data.stats.some((s) => s.value === 'C Banking') && html.includes('C Banking'));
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

// Cache version + CSP.
check('cache version 20261226-6', html.includes('?v=20261226-6') && !html.includes('20261226-5'));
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
