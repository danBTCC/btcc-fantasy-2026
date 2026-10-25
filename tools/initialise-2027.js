#!/usr/bin/env node
const fs = require('node:fs');
const path = require('node:path');
const admin = require('firebase-admin');
const { buildFoundation, initialise } = require('./lib/season-foundation');

async function main() {
  const argv = process.argv.slice(2);
  const opts = {};
  for (let i = 0; i < argv.length; i++) {
    const key = argv[i];
    if (key === '--apply') { opts.apply = true; continue; }
    if (!['--config', '--key', '--project'].includes(key) || !argv[i + 1] || argv[i + 1].startsWith('--')) throw new Error('Use --config <file> [--apply --project <id> --key <file>]');
    opts[key.slice(2)] = argv[++i];
  }
  const config = JSON.parse(fs.readFileSync(path.resolve(opts.config || 'data/seasons/2027.json'), 'utf8'));
  const records = buildFoundation(config);
  console.log(`2027 draft: ${config.players.length} players, ${config.drivers.length} drivers, ${records.length} records. Submissions closed.`);
  if (!opts.apply) {
    console.log('Dry run only: no Firebase connection or writes. Starting values may remain unset.');
    return;
  }
  const emulator = process.env.FIRESTORE_EMULATOR_HOST;
  if (emulator) {
    if (!/^(localhost|127\.0\.0\.1):\d+$/.test(emulator) || !opts.project?.startsWith('demo-')) throw new Error('Use a loopback emulator and demo- project ID');
  } else if (opts.project !== 'btcc-fantasy-2026') throw new Error('Explicit --project btcc-fantasy-2026 is required for production');
  const settings = { projectId: opts.project };
  if (!emulator) settings.credential = opts.key ? admin.credential.cert(JSON.parse(fs.readFileSync(path.resolve(opts.key), 'utf8'))) : admin.credential.applicationDefault();
  const app = admin.initializeApp(settings);
  try {
    await initialise(app.firestore(), records);
    console.log('Created draft 2027 records. Existing records were not overwritten.');
  } finally { await app.delete(); }
}
main().catch(err => { console.error(err.message); process.exitCode = 1; });
