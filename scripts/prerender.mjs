// Turns the built app into real HTML pages: the homepage and one page per case study.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { renderHome, renderCase, renderNotFound, work, SITE } from '../dist-ssr/entry-server.js';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
// Load the main font early, so text doesn't jump when it arrives.
const font = fs.readdirSync(path.join(dist, 'assets')).find((f) => /^anek-latin-latin-standard-normal.*woff2$/.test(f));
if (!font) throw new Error('Prerender: main font file not found');
const template = fs
  .readFileSync(path.join(dist, 'index.html'), 'utf8')
  .replace('<meta name="viewport"', `<link rel="preload" href="/assets/${font}" as="font" type="font/woff2" crossorigin />\n    <meta name="viewport"`);

const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const swap = (html, find, value) => {
  if (!find.test(html)) throw new Error(`Prerender: ${find} not found in index.html`);
  return html.replace(find, (_, a, b) => `${a}${value}${b}`);
};
const fill = (html, body) => swap(html, /(<div id="root">)(<\/div>)/, body);

for (const w of work) {
  const url = `${SITE}/work/${w.id}`;
  const image = SITE + w.final.src;
  let html = template;
  html = swap(html, /(<title>)[^<]*(<\/title>)/, esc(w.metaTitle));
  html = swap(html, /(<link rel="canonical" href=")[^"]*(")/, url);
  html = swap(html, /(<meta property="og:url" content=")[^"]*(")/, url);
  for (const key of ['name="description"', 'property="og:description"', 'name="twitter:description"'])
    html = swap(html, new RegExp(`(<meta ${key} content=")[^"]*(")`), esc(w.metaDescription));
  for (const key of ['property="og:title"', 'name="twitter:title"'])
    html = swap(html, new RegExp(`(<meta ${key} content=")[^"]*(")`), esc(w.metaTitle));
  for (const key of ['property="og:image"', 'name="twitter:image"'])
    html = swap(html, new RegExp(`(<meta ${key} content=")[^"]*(")`), image);
  for (const key of ['property="og:image:alt"', 'name="twitter:image:alt"'])
    html = swap(html, new RegExp(`(<meta ${key} content=")[^"]*(")`), esc(w.final.alt));
  html = html.replace(/\s*<meta property="og:image:(width|height)"[^>]*>/g, '');
  html = html.replace(/(<script type="application\/ld\+json">)[\s\S]*?(<\/script>)/, (_, a, b) => {
    const author = { '@type': 'Person', name: 'Ashdeep Kaur Sehmbi', url: `${SITE}/` };
    const data = {
      '@context': 'https://schema.org',
      '@graph': [
        { '@type': 'CreativeWork', name: w.title, headline: w.metaTitle, description: w.metaDescription, url, image, author, inLanguage: 'en-CA' },
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE}/` },
            { '@type': 'ListItem', position: 2, name: w.client, item: url },
          ],
        },
      ],
    };
    return a + JSON.stringify(data).replace(/</g, '\\u003c') + b;
  });
  const dir = path.join(dist, 'work', w.id);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'index.html'), fill(html, renderCase(w.id)));
}
fs.writeFileSync(path.join(dist, 'index.html'), fill(template, renderHome()));

let lost = swap(template, /(<title>)[^<]*(<\/title>)/, 'Page not found | Ashdeep Designs');
lost = lost.replace(/\s*<link rel="canonical"[^>]*>/, '\n    <meta name="robots" content="noindex" />');
fs.writeFileSync(path.join(dist, '404.html'), fill(lost, renderNotFound()));

const urls = ['/', ...work.map((w) => `/work/${w.id}`)];
fs.writeFileSync(
  path.join(dist, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls
    .map((u) => `  <url><loc>${SITE}${u}</loc></url>`)
    .join('\n')}\n</urlset>\n`
);
fs.rmSync(path.join(root, 'dist-ssr'), { recursive: true, force: true });
console.log(`Pre-rendered ${urls.length} pages`);
