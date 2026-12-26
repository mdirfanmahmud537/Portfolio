// Zero-dependency build: copies the site into dist/ and minifies CSS/JS/HTML.
// Run from repo root:  node scripts/build.mjs
import { cpSync, existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { execFileSync } from 'node:child_process';

const root = process.cwd();
// Regenerate prerendered sections from js/portfolio-data.js first, so
// dist/index.html can never drift from the single source of truth.
execFileSync(process.execPath, [join(root, 'scripts/prerender.mjs')], { cwd: root, stdio: 'inherit' });
const dist = join(root, 'dist');
rmSync(dist, { recursive: true, force: true });
mkdirSync(dist, { recursive: true });

const copy = ['index.html', '404.html', 'robots.txt', 'sitemap.xml', '_headers', 'cv.png', 'css', 'js', 'assets'];
for (const item of copy) {
  const src = join(root, item);
  if (existsSync(src)) cpSync(src, join(dist, item), { recursive: true });
  else console.warn('skip (missing):', item);
}

const minCss = s => s.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\s+/g, ' ')
  .replace(/\s*([{}:;,>])\s*/g, '$1').replace(/;}/g, '}').trim();
const minHtml = s => s.replace(/<!--(?!\[)[\s\S]*?-->/g, '').replace(/>\s+</g, '><').trim();
// Conservative JS minify: strip block comments + blank lines only (no token rewriting).
const minJs = s => s.replace(/\/\*[\s\S]*?\*\//g, '').replace(/^\s*\n/gm, '').trim();

for (const [file, fn] of [['css/style.css', minCss], ['index.html', minHtml], ['404.html', minHtml],
                          ['js/main.js', minJs], ['js/hero.js', minJs], ['js/portfolio-data.js', minJs]]) {
  const p = join(dist, file);
  if (!existsSync(p)) continue;
  const before = readFileSync(p, 'utf8');
  const after = fn(before);
  writeFileSync(p, after);
  console.log(file, before.length, '->', after.length);
}
console.log('dist ready');
