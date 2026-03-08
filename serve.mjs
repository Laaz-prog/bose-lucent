import http from 'http';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PORT = 3000;

const MIME = {
  '.html': 'text/html',
  '.css':  'text/css',
  '.js':   'text/javascript',
  '.png':  'image/png',
  '.jpg':  'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.svg':  'image/svg+xml',
  '.ico':  'image/x-icon',
  '.mp4':  'video/mp4',
  '.webm': 'video/webm',
};

http.createServer((req, res) => {
  // Strip query string, decode %20 spaces, default to index.html
  const parsedUrl = new URL(req.url, 'http://localhost');
  const rawPathname = parsedUrl.pathname === '/' ? '/index.html' : parsedUrl.pathname;
  const pathname = decodeURIComponent(rawPathname);

  // Build OS-native file path (handles Windows backslashes)
  const relative = pathname.replace(/^\//, '').split('/').join(path.sep);
  const filePath = path.join(__dirname, relative);

  const ext = path.extname(filePath).toLowerCase();
  const contentType = MIME[ext] || 'application/octet-stream';

  fs.readFile(filePath, (err, data) => {
    if (err) {
      res.writeHead(404, { 'Content-Type': 'text/plain' });
      res.end('404 Not Found: ' + filePath);
      return;
    }
    res.writeHead(200, { 'Content-Type': contentType });
    res.end(data);
  });
}).listen(PORT, () => {
  console.log(`Bose Lucent dev server → http://localhost:${PORT}`);
});
