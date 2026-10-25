# Local Firestore backup

This tool reads Firestore using the Admin SDK and writes private files locally. It does not require the managed export service or a Blaze upgrade. Normal read, listing and transfer quotas apply; the safety limit is not an exact billing/read cap. Check remaining daily quota first. Listing large collections can consume quota before the document-path limit is reached.

## Export

Use an existing authorised local credential if available. Otherwise, in Firebase console > Project settings > Service accounts, generate a private key for the intended project. Keep it outside the repository and never share its contents in chat or commit it. Admin credentials are powerful; this script only performs reads in export mode, but the credential itself may permit writes.

From the repository root:

```sh
node tools/backup-firestore.js --project btcc-fantasy-2026 --key '/absolute/path/to/private-key.json'
```

Alternatively omit `--key` to use configured Application Default Credentials.

The output defaults to a new timestamped directory beneath `backups/private/`, ignored by Git. Each directory contains:

- `documents.jsonl`: original document paths and typed field values.
- `manifest.json`: project, times, counts by collection, completion status and SHA-256 checksum.

Only `status: complete` indicates that traversal finished. A failed export remains incomplete; do not use it as your sole backup. Rerun into a new directory. The default limit is 20,000 visited document paths; deliberately increase with `--max-documents` only after reviewing available quota. Do not export while administrators are scoring or editing: this is a sequential read, not a point-in-time snapshot. Questionnaire and voting responses may continue changing; arrange a quiet window or capture a later final copy.

Nested collections beneath missing parent documents are traversed too. Timestamps retain nanosecond precision; references, bytes, geopoints, arrays, maps and special numeric values are preserved. Unsupported types fail the export instead of silently losing information.

## Verify restoration locally

An emulator restoration checks that every saved document can be written and read back with the same typed values. Use an empty demo database; production restore is deliberately unavailable.

Replace the input directory below with the actual output directory:

```sh
npx firebase emulators:exec --only firestore --project demo-btcc-backup-check 'node tools/backup-firestore.js --mode verify-local --project demo-btcc-backup-check --input backups/private/firestore-TIMESTAMP'
```

The emulator requires Java and may need initial downloads. The verifier requires a loopback emulator address, a `demo-` project ID, a valid checksum and complete manifest. It refuses an existing nonempty database. Verification leaves restored private data in the running emulator until it exits; do not expose that emulator to others.

After successful verification, keep a second private copy on another drive or protected storage. A checksum detects file changes; it does not prove that source records were stable during traversal or independently establish source completeness.

## Scope

This backs up Firestore documents, not Firebase Authentication accounts/password hashes, Storage files, indexes, security rules, hosting or IAM settings. Preserve the matching code commit, `firestore.rules`, Firebase configuration and assets separately. Authentication backup needs its own authorised export before any account migration. Do not delete or reset the existing 2026 database based only on this backup.

## Status

Tooling is prepared. A real backup is only created when the export command succeeds with authorised credentials; a restoration is only verified when the local check succeeds.
