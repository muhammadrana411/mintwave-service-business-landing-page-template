// Optional local static-file viewer. It reads files and never processes submissions.
import http from 'node:http';
import { readFile, stat, realpath } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = fileURLToPath(new URL('../dist/', import.meta.url));
const types = { '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8', '.svg': 'image/svg+xml',
  '.woff2': 'font/woff2', '.txt': 'text/plain; charset=utf-8' };

http.createServer(async (request, response) => {
  response.setHeader('Cache-Control', 'no-store');
  response.setHeader('X-Content-Type-Options', 'nosniff');
  if (!['GET', 'HEAD'].includes(request.method)) {
    response.writeHead(405, { Allow: 'GET, HEAD' });
    response.end();
    return;
  }
  try {
    const pathname = decodeURIComponent(new URL(request.url, 'http://localhost').pathname);
    if (pathname.split('/').some(part => part.startsWith('.'))) throw new Error('Unavailable');
    let file = path.resolve(root, '.' + pathname);
    if (pathname === '/') file = path.join(root, 'index.html');
    else if (!path.extname(file)) file = file.replace(/\/$/, '') + '.html';
    const canonical = await realpath(file);
    if (!canonical.startsWith(root) || !(await stat(canonical)).isFile()) throw new Error('Unavailable');
    const type = types[path.extname(canonical)];
    if (!type) throw new Error('Unavailable');
    const bytes = await readFile(canonical);
    response.writeHead(200, { 'Content-Type': type, 'Content-Length': bytes.length });
    response.end(request.method === 'HEAD' ? undefined : bytes);
  } catch {
    const bytes = await readFile(path.join(root, '404.html'));
    response.writeHead(404, { 'Content-Type': types['.html'], 'Content-Length': bytes.length });
    response.end(request.method === 'HEAD' ? undefined : bytes);
  }
}).listen(4173, '127.0.0.1', () => {
  console.log('Template preview: http://127.0.0.1:4173/');
});
