// Generate assets/cv.pdf: one-page resume with selectable text.
//
// Plain ASCII, uncompressed PDF (no binary streams) so it survives the
// UTF-8-only push path and text stays extractable. Standard Helvetica
// fonts only; no embedded font files. Facts only, kept in sync with
// js/portfolio-data.js. Privacy: location is city-level only -- no phone,
// no email, no home/street address (see TODO in js/portfolio-data.js).
// Run: node scripts/generate-cv.mjs
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const outPath = join(root, 'assets', 'cv.pdf');

// [text, font, size, gapBefore, linkUrl?]  font: B = Helvetica-Bold, R = Helvetica
const LINES = [
  ['MD IRFAN MAHMUD', 'B', 22, 0],
  ['Software Engineering Student', 'B', 13, 4],
  ['Tongi, Gazipur, Bangladesh', 'R', 10.5, 6],
  ['LinkedIn: https://www.linkedin.com/in/md-irfan-mahmud-bb7316375/', 'R', 10.5, 2,
    'https://www.linkedin.com/in/md-irfan-mahmud-bb7316375/'],
  ['GitHub: https://github.com/mdirfanmahmud537', 'R', 10.5, 1,
    'https://github.com/mdirfanmahmud537'],
  ['Portfolio: https://mdirfanmahmud537.github.io/Portfolio/', 'R', 10.5, 1,
    'https://mdirfanmahmud537.github.io/Portfolio/'],
  ['CAREER OBJECTIVE', 'B', 12, 12],
  ['Software Engineering student at Daffodil International University (DIU) building live web', 'R', 10.5, 4],
  ['products and full-stack systems; aiming for higher studies at a reputed international university.', 'R', 10.5, 1],
  ['PROJECTS', 'B', 12, 12],
  ['Snake Mania - Interactive Snake Encyclopedia', 'B', 10.5, 4],
  ['https://snake-menia.pages.dev', 'R', 10.5, 1, 'https://snake-menia.pages.dev'],
  ['Live offline-ready encyclopedia: 4,252 checklist species, 326 fully profiled, source-labelled', 'R', 10.5, 1],
  ['venom data, Leaflet atlas, 22-language i18n. JavaScript, Supabase/PostgreSQL, PWA.', 'R', 10.5, 1],
  ['SentinelOps - Infrastructure Monitoring and Incident Management', 'B', 10.5, 7],
  ['https://sentinelops-e4b.pages.dev', 'R', 10.5, 1, 'https://sentinelops-e4b.pages.dev'],
  ['Live-demo website/API/TCP/DNS monitoring with incidents, alerts, RBAC and audit logs.', 'R', 10.5, 1],
  ['Built with React, TypeScript, Python, FastAPI and PostgreSQL.', 'R', 10.5, 1],
  ['Banking Transaction Management System (C)', 'B', 10.5, 7],
  ['SE 133 capstone: role-based auth, deposits, withdrawals, transfers, file persistence.', 'R', 10.5, 1],
  ['SKILLS', 'B', 12, 12],
  ['Frontend: React, TypeScript, JavaScript, HTML5, CSS3', 'R', 10.5, 4],
  ['Backend and data: Python, FastAPI, PostgreSQL, Supabase, REST APIs', 'R', 10.5, 1],
  ['Programming and CS: C, Data Structures and Algorithms; Java (currently learning)', 'R', 10.5, 1],
  ['Tools: Git, GitHub, GitHub Actions, GitHub Pages, Cloudflare Pages', 'R', 10.5, 1],
  ['EXPERIENCE', 'B', 12, 12],
  ['Content Development - Biopark Coaching (May 2025 - July 2026)', 'B', 10.5, 4],
  ['Produced educational and presentation content, structured study materials and slide decks.', 'R', 10.5, 1],
  ['Tutor - Science, Mathematics and Physics, SSC level (2025 - 2026)', 'B', 10.5, 6],
  ['Personalized guidance and exam preparation for SSC students.', 'R', 10.5, 1],
  ['EDUCATION', 'B', 12, 12],
  ['B.Sc. in Software Engineering - Daffodil International University (2025 - Running)', 'B', 10.5, 4],
  ['CGPA 3.50, 5th Semester.', 'R', 10.5, 1],
  ['HSC (Science) - BAF Shaheen College Dhaka (2023 - 2024), GPA 5.00', 'B', 10.5, 6],
  ['SSC (Science) - Safiuddin Sarker Academy and College (2020 - 2022), GPA 5.00', 'B', 10.5, 6],
  ['LANGUAGES', 'B', 12, 12],
  ['English, Bangla', 'R', 10.5, 4]
];

const esc = (t) => t.replace(/\\/g, '\\\\').replace(/\(/g, '\\(').replace(/\)/g, '\\)');

let y = 790;
const ops = [];
const links = []; // { url, y, size, text }
for (const [text, font, size, gap, linkUrl] of LINES) {
  y -= gap + size + 4; // generous leading: fills the page evenly
  if (linkUrl) links.push({ url: linkUrl, y, size, text });
  ops.push(`BT /F${font} ${size} Tf 56 ${y.toFixed(1)} Td (${esc(text)}) Tj ET`);
}
if (y < 48) throw new Error(`CV content overflows one page (ends at y=${y})`);

const stream = ops.join('\n');
// Objects 1-6 are fixed; link annotations follow, then the info dict.
const annotRefs = links.map((_, i) => `${7 + i} 0 R`).join(' ');
const infoObj = 7 + links.length;
const objects = [
  '<< /Type /Catalog /Pages 2 0 R >>',
  '<< /Type /Pages /Kids [3 0 R] /Count 1 >>',
  '<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] ' +
    `/Resources << /Font << /FB 5 0 R /FR 6 0 R >> >> /Contents 4 0 R /Annots [${annotRefs}] >>`,
  `<< /Length ${stream.length} >>\nstream\n${stream}\nendstream`,
  '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>',
  '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>',
  ...links.map(({ url, y: ly, size, text }) => {
    // Approximate Helvetica text width so the clickable rect hugs the line.
    const width = Math.min(483, Math.ceil(text.length * size * 0.55));
    return `<< /Type /Annot /Subtype /Link /Rect [56 ${(ly - 3).toFixed(1)} ${56 + width} ${(ly + 12).toFixed(1)}] ` +
      `/Border [0 0 0] /A << /S /URI /URI (${esc(url)}) >> >>`;
  }),
  '<< /Title (Md Irfan Mahmud - CV) /Author (Md Irfan Mahmud) ' +
    '/Subject (Software Engineering Student) >>'
];

let pdf = '%PDF-1.4\n';
const offsets = [];
objects.forEach((body, i) => {
  offsets.push(pdf.length);
  pdf += `${i + 1} 0 obj\n${body}\nendobj\n`;
});
const xrefAt = pdf.length;
pdf += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
for (const off of offsets) pdf += `${String(off).padStart(10, '0')} 00000 n \n`;
pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R /Info ${infoObj} 0 R >>\n` +
  `startxref\n${xrefAt}\n%%EOF\n`;

if (!/^[\x00-\x7F]*$/.test(pdf)) throw new Error('PDF must stay plain ASCII');
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, pdf, 'ascii');
console.log('wrote', outPath, pdf.length, 'bytes, content ends at y =', y.toFixed(1));
