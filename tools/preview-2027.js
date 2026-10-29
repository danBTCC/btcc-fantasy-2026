#!/usr/bin/env node
// Serve only the workshop assets; never serve private backups or credentials.
const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const files = {
  '/season-2027/dashboard.js': ['season-2027/dashboard.js', 'text/javascript'],
  '/season-2027/dashboard.css': ['season-2027/dashboard.css', 'text/css'],
  '/season-2027/news.html': ['season-2027/news.html', 'text/html'],
  '/season-2027/news.js': ['season-2027/news.js', 'text/javascript'],
  '/season-2027/news-data.js': ['season-2027/news-data.js', 'text/javascript'],
  '/season-2027/news.css': ['season-2027/news.css', 'text/css'],
  '/season-2027/drivers.html': ['season-2027/drivers.html', 'text/html'],
  '/season-2027/drivers.js': ['season-2027/drivers.js', 'text/javascript'],
  '/season-2027/drivers.css': ['season-2027/drivers.css', 'text/css'],
  '/season-2027/pot.js': ['season-2027/pot.js', 'text/javascript'],
  '/season-2027/pot.css': ['season-2027/pot.css', 'text/css'],
  '/season-2027/standings.js': ['season-2027/standings.js', 'text/javascript'],
  '/season-2027/standings.css': ['season-2027/standings.css', 'text/css'],
  '/season-2027/standings.html': ['season-2027/standings.html', 'text/html'],
  '/season-2027/pot.html': ['season-2027/pot.html', 'text/html'],
  '/season-2027/results-detail.js': ['season-2027/results-detail.js', 'text/javascript'],
  '/season-2027/results.html': ['season-2027/results.html', 'text/html'],
  '/season-2027/results.css': ['season-2027/results.css', 'text/css'],
  '/season-2027/results.js': ['season-2027/results.js', 'text/javascript'],
  '/season-2027/results-data.js': ['season-2027/results-data.js', 'text/javascript'],
  '/season-2027/mobile.html': ['season-2027/mobile.html', 'text/html'],
  '/season-2027/selection.html': ['season-2027/selection.html', 'text/html'],
  '/season-2027/selection.js': ['season-2027/selection.js', 'text/javascript'],
  '/season-2027/selection-model.js': ['season-2027/selection-model.js', 'text/javascript'],
  '/season-2027/selection.css': ['season-2027/selection.css', 'text/css'],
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
