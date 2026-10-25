#!/usr/bin/env node
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const admin = require('firebase-admin');
const { encode, decode, canonical } = require('./lib/firestore-backup');

function args(argv) {
  const options = {};
  for (let i = 0; i < argv.length; i += 2) {
    if (!argv[i].startsWith('--') || !argv[i + 1] || argv[i + 1].startsWith('--')) throw new Error('Options require values. See docs/firestore-local-backup.md');
    const key = argv[i].slice(2);
    if (!['mode', 'project', 'key', 'out', 'input', 'max-documents'].includes(key)) throw new Error(`Unknown option: ${key}`);
    options[key] = argv[i + 1];
  }
  return options;
}
async function main() {
  const o = args(process.argv.slice(2));
  const mode = o.mode || 'export';
  if (!['export', 'verify-local'].includes(mode)) throw new Error('Mode must be export or verify-local');
  if (!o.project) throw new Error('--project is required');
  if (mode === 'export' && process.env.FIRESTORE_EMULATOR_HOST) throw new Error('Unset FIRESTORE_EMULATOR_HOST to back up production.');
  if (mode === 'verify-local' && (!/^((localhost|127\.0\.0\.1):\d+|\[::1\]:\d+)$/.test(process.env.FIRESTORE_EMULATOR_HOST || '') || !o.project.startsWith('demo-'))) {
    throw new Error('Verification requires a loopback FIRESTORE_EMULATOR_HOST and a demo- project ID. Production restore is intentionally unsupported.');
  }
  const config = { projectId: o.project };
  if (mode === 'export') config.credential = o.key ? admin.credential.cert(JSON.parse(fs.readFileSync(path.resolve(o.key), 'utf8'))) : admin.credential.applicationDefault();
  const app = admin.initializeApp(config);
  const db = app.firestore();
  try {
    if (mode === 'verify-local') {
      if (!o.input) throw new Error('--input backup directory is required');
      const folder = path.resolve(o.input);
      const manifest = JSON.parse(fs.readFileSync(path.join(folder, 'manifest.json'), 'utf8'));
      const bytes = fs.readFileSync(path.join(folder, 'documents.jsonl'));
      if (manifest.format !== 'btcc-firestore-backup-v1' || manifest.status !== 'complete' || crypto.createHash('sha256').update(bytes).digest('hex') !== manifest.sha256) throw new Error('Incomplete, unsupported or damaged backup');
      const rows = bytes.toString('utf8').split('\n').filter(Boolean).map(JSON.parse);
      if (rows.length !== manifest.documentCount || new Set(rows.map(r => r.path)).size !== rows.length) throw new Error('Document count or uniqueness check failed');
      if ((await db.listCollections()).length) throw new Error('Use an empty emulator database for verification');
      for (const row of rows) await db.doc(row.path).set(decode(row.data, db));
      for (const row of rows) {
        const snapshot = await db.doc(row.path).get();
        if (!snapshot.exists || JSON.stringify(canonical(encode(snapshot.data()))) !== JSON.stringify(canonical(row.data))) throw new Error(`Round-trip mismatch: ${row.path}`);
      }
      console.log(`Verified ${rows.length} documents by restoring and reading back in the local emulator. Source: ${manifest.projectId}`);
      return;
    }
    const max = Number(o['max-documents'] || 20000);
    if (!Number.isSafeInteger(max) || max < 1) throw new Error('--max-documents must be a positive integer');
    const folder = path.resolve(o.out || path.join('backups', 'private', `firestore-${new Date().toISOString().replace(/[:.]/g, '-')}`));
    fs.mkdirSync(folder, { recursive: true, mode: 0o700 });
    const file = path.join(folder, 'documents.jsonl');
    const fd = fs.openSync(file, 'wx', 0o600);
    const manifestPath = path.join(folder, 'manifest.json');
    const manifest = { format: 'btcc-firestore-backup-v1', status: 'incomplete', projectId: o.project, startedAt: new Date().toISOString(), documentCount: 0, visitedPaths: 0, collections: {} };
    const save = () => fs.writeFileSync(manifestPath, JSON.stringify(manifest, null, 2), { mode: 0o600 });
    const hash = crypto.createHash('sha256');
    save();
    try {
      async function walk(collection) {
        manifest.collections[collection.path] = 0;
        // listDocuments includes absent ancestor documents that still have subcollections.
        const refs = await collection.listDocuments();
        for (const ref of refs) {
          if (manifest.visitedPaths >= max) throw new Error(`Safety limit of ${max} document paths reached; backup is INCOMPLETE. Run again into a new directory with a deliberate higher limit.`);
          manifest.visitedPaths++;
          const snapshot = await ref.get();
          if (snapshot.exists) {
            const line = JSON.stringify({ path: ref.path, data: encode(snapshot.data()) }) + '\n';
            fs.writeSync(fd, line); hash.update(line);
            manifest.documentCount++; manifest.collections[collection.path]++;
          }
          for (const child of await ref.listCollections()) await walk(child);
        }
      }
      for (const root of await db.listCollections()) await walk(root);
      manifest.sha256 = hash.digest('hex');
      manifest.completedAt = new Date().toISOString();
      manifest.status = 'complete';
    } catch (err) {
      manifest.error = err.message;
      throw err;
    } finally { fs.closeSync(fd); save(); }
    console.log(`Saved ${manifest.documentCount} documents to ${folder}`);
    console.log('Export complete. Local restoration verification is still required.');
  } finally { await app.delete(); }
}
main().catch(err => { console.error(err.message); process.exitCode = 1; });
