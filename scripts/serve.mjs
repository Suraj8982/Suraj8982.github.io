// Serves the finished build locally the way a static host would: npm run preview
import { createReadStream, existsSync, statSync } from 'node:fs';
import { createServer } from 'node:http';
import { extname, join, resolve, sep } from 'node:path';

const root = resolve('dist');
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.png': 'image/png', '.webp': 'image/webp', '.woff2': 'font/woff2', '.woff': 'font/woff', '.pdf': 'application/pdf' };
createServer((req, res) => {
  let file;
  try { file = resolve(join(root, decodeURIComponent(new URL(req.url, 'http://x').pathname))); } catch { file = ''; }
  if (file !== root && !file.startsWith(root + sep)) file = join(root, '404.html');
  if (existsSync(file) && statSync(file).isDirectory()) file = join(file, 'index.html');
  const url = new URL(req.url, 'http://x');
  if (file === join(root, url.pathname, 'index.html') && !url.pathname.endsWith('/') && existsSync(file)) {
    // GitHub Pages sends /flights to /flights/, so do the same here.
    res.writeHead(301, { location: `${url.pathname}/` }).end();
    return;
  }
  const found = existsSync(file);
  if (!found) file = join(root, '404.html');
  res.writeHead(found ? 200 : 404, { 'content-type': types[extname(file)] ?? 'application/octet-stream' });
  createReadStream(file).pipe(res);
}).listen(4180, () => console.log('http://localhost:4180'));
