// Writes one ready-made HTML file per page, so text shows before any JavaScript runs
// and search engines and link previews see the right title and description.
import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { pages, render } from '../dist-ssr/entry-server.js';

const site = 'https://suraj8982.github.io';
const template = readFileSync('dist/index.html', 'utf8');
const esc = (s) => s.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;');
function write(file, path, title, description) {
  const html = template
    .replace(/<title>.*?<\/title>/, () => `<title>${esc(title)}</title>\n    <meta property="og:title" content="${esc(title)}" />\n    <meta property="og:description" content="${esc(description)}" />\n    <meta property="og:site_name" content="Suraj Chelani Portfolio" />\n    <meta property="og:type" content="website" />\n    <meta property="og:url" content="${site}${path}" />\n    <meta property="og:image" content="${site}/preview.png" />\n    <meta name="twitter:card" content="summary_large_image" />\n    <link rel="canonical" href="${site}${path === '/' ? '/' : `${path}/`}" />`)
    .replace('name="description" content=""', () => `name="description" content="${esc(description)}"`)
    .replace('<!--app-->', () => render(path));
  mkdirSync(dirname(join('dist', file)), { recursive: true });
  writeFileSync(join('dist', file), html);
}
for (const p of pages) write(p.path === '/' ? 'index.html' : `${p.path.slice(1)}/index.html`, p.path, p.title, p.description);
write('404.html', '/404', 'Page not found, Suraj Chelani', 'This page does not exist.');
rmSync('dist-ssr', { recursive: true });
console.log(`Pre-rendered ${pages.length + 1} pages`);
