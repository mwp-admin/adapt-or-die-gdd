// Renders GDD.md to GDD.pdf. Run: node build-pdf.mjs
import { readFileSync } from 'node:fs';
import { marked } from 'marked';
import { chromium } from 'playwright';

// Inline art/ images so the PDF is self-contained.
const body = marked.parse(readFileSync('GDD.md', 'utf8'))
  .replace(/src="(art\/[^"]+\.jpg)"/g, (_, f) => `src="data:image/jpeg;base64,${readFileSync(f).toString('base64')}"`);
const css = `
  body { font: 10.5pt/1.45 -apple-system, "Helvetica Neue", Arial, sans-serif; color: #1d2330; }
  h1 { font-size: 22pt; color: #0b7a8c; margin: 0 0 4pt; }
  h2 { font-size: 14pt; color: #0b7a8c; border-bottom: 2px solid #0b7a8c33; padding-bottom: 2pt; margin-top: 16pt; }
  h3 { font-size: 11.5pt; margin-top: 12pt; }
  table { border-collapse: collapse; width: 100%; margin: 6pt 0; font-size: 9.5pt; page-break-inside: avoid; }
  th, td { border: 1px solid #ccd3dc; padding: 3pt 6pt; text-align: left; vertical-align: top; }
  th { background: #e8f4f6; }
  thead:has(th:empty:first-child) { display: none; }
  pre { background: #f4f6f8; padding: 6pt 8pt; border-radius: 4px; font-size: 8.5pt; white-space: pre-wrap; page-break-inside: avoid; }
  code { font-family: Menlo, monospace; }
  blockquote { margin: 8pt 0; padding: 6pt 10pt; background: #fff7e0; border-left: 4px solid #e0a800; }
  hr { border: 0; border-top: 1px solid #dde; margin: 12pt 0; }
  ul { padding-left: 16pt; }
  p:has(img) { page-break-inside: avoid; }
  img { border-radius: 4px; vertical-align: top; }`;

const browser = await chromium.launch();
const page = await browser.newPage();
await page.setContent(`<!doctype html><meta charset="utf-8"><style>${css}</style>${body}`);
await page.pdf({
  path: 'GDD.pdf', format: 'A4', printBackground: true,
  margin: { top: '16mm', bottom: '16mm', left: '15mm', right: '15mm' },
  displayHeaderFooter: true, headerTemplate: '<span></span>',
  footerTemplate: '<div style="font-size:8px;width:100%;text-align:center;color:#888">Adapt or Die GDD · page <span class="pageNumber"></span> / <span class="totalPages"></span></div>',
});
await browser.close();
console.log('GDD.pdf written');
