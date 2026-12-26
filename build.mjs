// npm run build   -> docs/            the published site, no drafts
// npm run drafts  -> drafts-preview/  local only, with drafts
import { mkdirSync, writeFileSync, rmSync, cpSync } from 'node:fs';
import { makePages } from './pages.mjs';

const drafts = process.argv.includes('--drafts');
const out = drafts ? 'drafts-preview' : 'docs';

// Links are relative, so the site works at any address with no settings.
// They end in index.html so the pages also open straight from disk.
const link = (from, to) => '../'.repeat(from ? from.split('/').length : 0) + (to ? to + '/' : '') + 'index.html';
const asset = (from, file) => '../'.repeat(from ? from.split('/').length : 0) + file;
const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

rmSync(out, { recursive: true, force: true });
const pages = makePages({ drafts, link, asset });
for (const p of pages) {
  const up = '../'.repeat(p.path ? p.path.split('/').length : 0);
  mkdirSync(`${out}/${p.path}`, { recursive: true });
  writeFileSync(`${out}/${p.path ? p.path + '/' : ''}index.html`, `<!DOCTYPE html>
<html lang="${p.lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(p.title)}</title>
<meta name="description" content="${esc(p.description)}">
<meta property="og:title" content="${esc(p.title)}">
<meta property="og:description" content="${esc(p.description)}">
<link rel="icon" type="image/svg+xml" href="${up}favicon.svg">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans:wght@400;500;700&family=Noto+Sans+TC:wght@400;500;700&display=swap">
<link rel="stylesheet" href="${up}style.css">
<script src="${up}theme.js"></script>
</head>
<body>
<a class="skip" href="#main">${p.skip}</a>
${p.body}
</body>
</html>
`);
}
cpSync('static', out, { recursive: true });
console.log(`${pages.length} pages written to ${out}/`);
