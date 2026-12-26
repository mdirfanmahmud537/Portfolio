// Generate assets/cv.pdf: one-page resume with selectable text.
//
// Plain ASCII, uncompressed PDF (no binary streams) so it survives the
// UTF-8-only push path and text stays extractable. Standard Helvetica
// fonts only; no embedded font files. Content is transcribed from the
// owner's CV. Privacy: location is city-level only -- no phone, no email,
// no street address (see TODO in js/portfolio-data.js).
// Run: node scripts/generate-cv.mjs
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const outPath = join(root, 'assets', 'cv.pdf');

// [text, font, size, gapBefore]  font: B = Helvetica-Bold, R = Helvetica
const LINES = [
  ['MD IRFAN MAHMUD', 'B', 22, 0],
  ['Software Engineering Student', 'B', 13, 4],
  ['Tongi, Gazipur, Bangladesh', 'R', 10.5, 6],
  ['LinkedIn: https://www.linkedin.com/in/md-irfan-mahmud-bb7316375/', 'R', 10.5, 2],
  ['CAREER OBJECTIVE', 'B', 12, 16],
  ['Motivated Software Engineering student at Daffodil International University (DIU) aiming to', 'R', 10.5, 4],
  ['build a strong foundation in software development, data science and emerging technologies,', 'R', 10.5, 1],
  ['and to enhance technical and analytical skills through academic and practical work. Aspiring', 'R', 10.5, 1],
  ['to pursue higher studies at a reputed international university and to contribute to', 'R', 10.5, 1],
  ['innovative, impactful technology.', 'R', 10.5, 1],
  ['EXPERIENCE', 'B', 12, 16],
  ['Content Development - Biopark Coaching (May 2025 - July 2026)', 'B', 10.5, 4],
  ['Produced educational and presentation content, structured study materials and slide decks.', 'R', 10.5, 1],
  ['Tutor - Science, Mathematics and Physics, SSC level (2025 - 2026)', 'B', 10.5, 6],
  ['Personalized guidance and exam preparation for SSC students.', 'R', 10.5, 1],
  ['EDUCATION', 'B', 12, 16],
  ['B.Sc. in Software Engineering - Daffodil International University (2025 - Running)', 'B', 10.5, 4],
  ['CGPA 3.50, 5th Semester.', 'R', 10.5, 1],
  ['Higher Secondary Certificate (HSC), Science - BAF Shaheen College Dhaka (2023 - 2024)', 'B', 10.5, 6],
  ['GPA 5.00.', 'R', 10.5, 1],
  ['Secondary School Certificate (SSC), Science - Safiuddin Sarker Academy and College (2020 - 2022)', 'B', 10.5, 6],
  ['GPA 5.00.', 'R', 10.5, 1],
  ['SKILLS', 'B', 12, 16],
  ['Programming: C, Java', 'R', 10.5, 4],
  ['Data Structures and Algorithms', 'R', 10.5, 1],
  ['MS Word, PowerPoint', 'R', 10.5, 1],
  ['EXPERTISE', 'B', 12, 16],
  ['Problem Solving, Content Development, Negotiation, Critical Thinking, Networking', 'R', 10.5, 4],
  ['LANGUAGES', 'B', 12, 16],
  ['English, Bangla', 'R', 10.5, 4],
  ['PROJECT', 'B', 12, 16],
  ['Banking Transaction Management System (C)', 'B', 10.5, 4],
  ['Console application for account management, deposits, withdrawals and transactions.', 'R', 10.5, 1]
];

const esc = (t) => t.replace(/\\/g, '\\\\').replace(/\(/g, '\\(').replace(/\)/g, '\\)');

let y = 790;
let linkedinY = 0;
const ops = [];
for (const [text, font, size, gap] of LINES) {
  y -= gap + size + 4; // generous leading: fills the page evenly
  if (text.startsWith('LinkedIn:')) linkedinY = y;
  ops.push(`BT /F${font} ${size} Tf 56 ${y.toFixed(1)} Td (${esc(text)}) Tj ET`);
}
if (y < 48) throw new Error(`CV content overflows one page (ends at y=${y})`);

const stream = ops.join('\n');
const objects = [
  '<< /Type /Catalog /Pages 2 0 R >>',
  '<< /Type /Pages /Kids [3 0 R] /Count 1 >>',
  '<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] ' +
    '/Resources << /Font << /FB 5 0 R /FR 6 0 R >> >> /Contents 4 0 R /Annots [7 0 R] >>',
  `<< /Length ${stream.length} >>\nstream\n${stream}\nendstream`,
  '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>',
  '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>',
  `<< /Type /Annot /Subtype /Link /Rect [56 ${(linkedinY - 3).toFixed(1)} 470 ${(linkedinY + 12).toFixed(1)}] ` +
    '/Border [0 0 0] /A << /S /URI /URI (https://www.linkedin.com/in/md-irfan-mahmud-bb7316375/) >> >>',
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
pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R /Info 8 0 R >>\n` +
  `startxref\n${xrefAt}\n%%EOF\n`;

if (!/^[\x00-\x7F]*$/.test(pdf)) throw new Error('PDF must stay plain ASCII');
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, pdf, 'ascii');
console.log('wrote', outPath, pdf.length, 'bytes, content ends at y =', y.toFixed(1));
