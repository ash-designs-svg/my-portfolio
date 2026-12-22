// Turns the built app into real HTML pages: the homepage and one page per case study.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { renderHome, renderCase, work, SITE } from '../dist-ssr/entry-server.js';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8');
const manifest = JSON.parse(fs.readFileSync(path.join(dist, '.vite/manifest.json'), 'utf8'));
const caseFiles = {
  'nmcd-internship': 'NmcdCaseStudy',
  'the-dynasty-shop': 'DynastyShopCaseStudy',
  'botanicus-art-ensemble': 'BotanicusCaseStudy',
  'sharrae-lyon': 'SharraeLyonCaseStudy',
};

const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const swap = (html, find, value) => {
  if (!find.test(html)) throw new Error(`Prerender: ${find} not found in index.html`);
  return html.replace(find, (_, a, b) => `${a}${value}${b}`);
};
const fill = (html, body) => swap(html, /(<div id="root">)(<\/div>)/, body);

for (const w of work) {
  const chunk = manifest[`src/cases/${caseFiles[w.id]}.jsx`];
  const styles = (chunk.css || []).map((c) => `<link rel="stylesheet" href="/${c}">`).join('');
  const url = `${SITE}/work/${w.id}`;
  const image = SITE + (w.after || w.image).src;
  let html = template;
  html = swap(html, /(<title>)[^<]*(<\/title>)/, esc(w.metaTitle));
  html = swap(html, /(<link rel="canonical" href=")[^"]*(")/, url);
  html = swap(html, /(<meta property="og:url" content=")[^"]*(")/, url);
  for (const key of ['name="description"', 'property="og:description"', 'name="twitter:description"'])
    html = swap(html, new RegExp(`(<meta ${key} content=")[^"]*(")`), esc(w.summary));
  for (const key of ['property="og:title"', 'name="twitter:title"'])
    html = swap(html, new RegExp(`(<meta ${key} content=")[^"]*(")`), esc(w.metaTitle));
  for (const key of ['property="og:image"', 'name="twitter:image"'])
    html = swap(html, new RegExp(`(<meta ${key} content=")[^"]*(")`), image);
  for (const key of ['property="og:image:alt"', 'name="twitter:image:alt"'])
    html = swap(html, new RegExp(`(<meta ${key} content=")[^"]*(")`), esc((w.after || w.image).alt));
  html = html.replace(/\s*<meta property="og:image:(width|height)"[^>]*>/g, '');
  html = html.replace('</head>', `${styles}<link rel="modulepreload" href="/${chunk.file}"></head>`);
  const dir = path.join(dist, 'work', w.id);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'index.html'), fill(html, await renderCase(w.id)));
}
fs.writeFileSync(path.join(dist, 'index.html'), fill(template, renderHome()));

const urls = ['/', ...work.map((w) => `/work/${w.id}`)];
fs.writeFileSync(
  path.join(dist, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls
    .map((u) => `  <url><loc>${SITE}${u}</loc></url>`)
    .join('\n')}\n</urlset>\n`
);
fs.rmSync(path.join(root, 'dist-ssr'), { recursive: true, force: true });
fs.rmSync(path.join(dist, '.vite'), { recursive: true, force: true });
console.log(`Pre-rendered ${urls.length} pages`);
