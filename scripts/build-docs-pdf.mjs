// Builds one readable Markdown file and one PDF from the learning notes and the decisions log.
// Run with: pnpm docs:pdf
import { readFile, readdir, writeFile } from 'node:fs/promises';
import { marked } from 'marked';
import { chromium } from '@playwright/test';

const learn = (await readdir('docs/learn')).filter((f) => /^\d\d-.*\.md$/.test(f)).sort();
const parts = [
  ['Decisions log', 'docs/DECISIONS-LOG.md'],
  ...learn.map((f) => [
    f
      .replace(/^\d\d-/, '')
      .replace('.md', '')
      .replaceAll('-', ' '),
    `docs/learn/${f}`,
  ]),
  ['Image licences', 'docs/image-licences.md'],
];

const today = new Date().toISOString().slice(0, 10);
let md = `# Tavnit Technologies: decisions and learning guide\n\nGenerated ${today}. Source files live in the \`docs\` folder.\n\n`;
for (const [, file] of parts) {
  const text = (await readFile(file, 'utf8')).replace(/^# /m, '## ');
  md += `\n\n---\n\n${text}\n`;
}
await writeFile('docs/tavnit-decisions-and-learning.md', md);

const body = marked.parse(md);
const html = `<!doctype html><meta charset="utf-8"><style>
body{font:11pt/1.55 "Segoe UI",Arial,sans-serif;color:#222226;max-width:760px;margin:0 auto}
h1{font-size:24pt;margin:0 0 4pt}h2{font-size:16pt;margin:26pt 0 6pt;border-bottom:1px solid #d6d4ce;padding-bottom:4pt;page-break-after:avoid}
h3{font-size:12.5pt;margin:16pt 0 4pt;page-break-after:avoid}code{background:#f2f1ee;padding:1px 4px;border-radius:3px;font-size:9.5pt}
pre{background:#f2f1ee;padding:8pt;border-radius:4px;overflow-wrap:anywhere;white-space:pre-wrap}
table{border-collapse:collapse;width:100%;font-size:9.5pt}td,th{border:1px solid #d6d4ce;padding:4pt 6pt;text-align:left;vertical-align:top}
hr{border:0;border-top:1px solid #d6d4ce;margin:18pt 0}a{color:#8a1c2c}</style>${body}`;
const browser = await chromium.launch();
const page = await browser.newPage();
await page.setContent(html);
await page.pdf({
  path: 'docs/tavnit-decisions-and-learning.pdf',
  format: 'A4',
  margin: { top: '18mm', bottom: '18mm', left: '16mm', right: '16mm' },
  displayHeaderFooter: true,
  headerTemplate: '<span></span>',
  footerTemplate:
    '<div style="font-size:8px;width:100%;text-align:center;color:#6e6b64"><span class="pageNumber"></span> / <span class="totalPages"></span></div>',
});
await browser.close();
console.log('wrote docs/tavnit-decisions-and-learning.md and .pdf');
