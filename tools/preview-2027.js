#!/usr/bin/env node
// Serve only the workshop assets; never serve private backups or credentials.
const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const files = {
  '/season-2027/event-history.js': ['season-2027/event-history.js', 'text/javascript'],
  '/data/season-stats/2026-event-reference.json': ['data/season-stats/2026-event-reference.json', 'application/json'],
  '/season-2027/index.html': ['season-2027/index.html', 'text/html'],
  '/season-2027/player.js': ['season-2027/player.js', 'text/javascript'],
  '/season-2027/player.css': ['season-2027/player.css', 'text/css'],
  '/js/data/driver-season-snapshots.js': ['js/data/driver-season-snapshots.js', 'text/javascript'],
  '/images/btcc-calendar-2027.png': ['images/btcc-calendar-2027.png', 'image/png'],
  '/': ['season-2027/setup.html', 'text/html'],
  '/season-2027/setup.html': ['season-2027/setup.html', 'text/html'],
  '/season-2027/setup.js': ['season-2027/setup.js', 'text/javascript'],
  '/season-2027/setup.css': ['season-2027/setup.css', 'text/css'],
  '/tools/lib/season-foundation.js': ['tools/lib/season-foundation.js', 'text/javascript'],
  '/data/seasons/2027.json': ['data/seasons/2027.json', 'application/json'],
  '/favicon.svg': ['favicon.svg', 'image/svg+xml'],
};
const port = Number(process.env.BTCC_PREVIEW_PORT || 2027);
if (!Number.isInteger(port) || port < 1024 || port > 65535) throw new Error('Invalid preview port');
http.createServer((req, res) => {
  const pathname = new URL(req.url, 'http://localhost').pathname;
  if (pathname === '/') { res.writeHead(302, { Location: '/season-2027/index.html' }); res.end(); return; }
  const entry = files[pathname];
  if (!entry || !['GET', 'HEAD'].includes(req.method)) { res.writeHead(404); res.end('Not found'); return; }
  res.writeHead(200, { 'Content-Type': entry[1].startsWith('image/') ? entry[1] : `${entry[1]}; charset=utf-8`, 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' });
  if (req.method === 'HEAD') res.end(); else fs.createReadStream(path.join(__dirname, '..', entry[0])).pipe(res);
}).listen(port, '127.0.0.1', () => console.log(`2027 player preview: http://127.0.0.1:${port}/season-2027/index.html`));
