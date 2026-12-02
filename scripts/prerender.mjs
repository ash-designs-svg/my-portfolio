import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { render } from '../dist-ssr/entry-server.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const distHtmlPath = path.join(rootDir, 'dist', 'index.html');
const ssrDir = path.join(rootDir, 'dist-ssr');

const template = fs.readFileSync(distHtmlPath, 'utf8');
const appHtml = render();
const marker = '<div id="root"></div>';

if (!template.includes(marker)) {
  throw new Error(`Could not find ${marker} in dist/index.html`);
}

const prerenderedHtml = template.replace(marker, `<div id="root">${appHtml}</div>`);
fs.writeFileSync(distHtmlPath, prerenderedHtml, 'utf8');
fs.rmSync(ssrDir, { recursive: true, force: true });

console.log(`Pre-rendered homepage HTML into ${distHtmlPath}`);
