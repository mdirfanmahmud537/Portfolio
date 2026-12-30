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
  ['Daffodil International University - CGPA 3.70', 'R', 10.5, 6],
  ['Fifth semester completed, entering the sixth semester', 'R', 10.5, 1],
  ['Tongi, Gazipur, Bangladesh', 'R', 10.5, 1],
  ['LinkedIn: https://www.linkedin.com/in/md-irfan-mahmud-bb7316375/', 'R', 10.5, 2,
    'https://www.linkedin.com/in/md-irfan-mahmud-bb7316375/'],
  ['GitHub: https://github.com/mdirfanmahmud537', 'R', 10.5, 1,
    'https://github.com/mdirfanmahmud537'],
  ['Portfolio: https://mdirfanmahmud537.github.io/Portfolio/', 'R', 10.5, 1,
    'https://mdirfanmahmud537.github.io/Portfolio/'],
  ['ABOUT', 'B', 12, 12],
  ['Software Engineering student interested in AI, machine learning and Python.', 'R', 10.5, 4],
  ['Coursework: computer fundamentals, C structured programming, data structures,', 'R', 10.5, 1],
  ['database management systems, software requirements, Java OOP and algorithms.', 'R', 10.5, 1],
  ['PROJECTS', 'B', 12, 12],
  ['Snake Mania - a live snake encyclopedia website', 'B', 10.5, 4],
  ['https://snake-menia.pages.dev', 'R', 10.5, 1, 'https://snake-menia.pages.dev'],
  ['SentinelOps - a website monitoring project', 'B', 10.5, 7],
  ['https://sentinelops-e4b.pages.dev', 'R', 10.5, 1, 'https://sentinelops-e4b.pages.dev'],
  ['ShieldPosture - a simple website security checker', 'B', 10.5, 7],
  ['https://shieldposture.onrender.com', 'R', 10.5, 1, 'https://shieldposture.onrender.com'],
  ['Password Strength Checker - a beginner-friendly password checker', 'B', 10.5, 7],
  ['https://mdirfanmahmud537.github.io/Password-Strength-Checker/', 'R', 10.5, 1,
    'https://mdirfanmahmud537.github.io/Password-Strength-Checker/'],
  ['Banking System (C) - semester 4 capstone project', 'B', 10.5, 7],
  ['SKILLS AND INTERESTS', 'B', 12, 12],
  ['Studied: C, data structures, databases, software requirements, Java OOP, algorithms', 'R', 10.5, 4],
  ['Interests: AI, machine learning, Python', 'R', 10.5, 1],
  ['Tools: Git, GitHub', 'R', 10.5, 1],
  ['EXPERIENCE', 'B', 12, 12],
  ['Content Development - Biopark Coaching (May 2025 - July 2026)', 'B', 10.5, 4],
  ['Tutor - Science, Mathematics and Physics, SSC level (2025 - 2026)', 'B', 10.5, 6],
  ['EDUCATION', 'B', 12, 12],
  ['B.Sc. in Software Engineering - Daffodil International University (2025 - Present)', 'B', 10.5, 4],
  ['CGPA 3.70. Fifth semester completed, entering the sixth.', 'R', 10.5, 1],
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
