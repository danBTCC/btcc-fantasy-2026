# 2027 checkpoint — 25 October 2026

The owner requested that all progress be saved before stopping for the night.

## Resume here

Read `2027-decisions.md` first. It records the agreed product direction and what is implemented versus still pending. Keep it updated when further changes are agreed. The owner reviews usable examples and decides league behaviour; they do not need to prepare technical test data or enter account IDs.

## Saved work

- Verified read-only Firestore backup tooling with typed values, nested collections, checksum and local emulator restoration. The actual 2026 backup was verified: 1,795 documents across 110 collection paths. The owner has local and cloud copies. Private backup files and keys are excluded from Git.
- Separate 2027 data foundation, draft configuration with undecided starting values, and atomic create-only initialisation. No 2027 records written to production.
- Local setup workshop with browser draft saving and JSON import/export.
- Player-facing dashboard, 2026 driver history and 2027 calendar, using a labelled example player.
- Event comparison for an illustrative open Thruxton round, real 2026 driver event results, example picks/spending/SLD, top 6/10/all rankings and missing-history cases.
- Before/after/current standings cards with clearly labelled example figures, rank movement, pre-season and active-season controls, and missing-standings feedback.

The current lime/yellow accent is liked but not final. Move away from 2026's blue-heavy look. The before/after/current section is the latest implemented feature.

## Preview

```sh
BTCC_PREVIEW_PORT=2028 node tools/preview-2027.js
```

Open `http://127.0.0.1:2028/season-2027/index.html` or add `#event-history` for the latest page. The setup workshop is at `/season-2027/setup.html`. Preview processes may need restarting in a future session; the page source is saved independently.

## Validation and limits

The latest relevant test run passed 28 tests, with the emulator-only foundation test skipped outside the emulator. Foundation isolation and repeat-initialisation protection passed in a previous emulator run. The backup restoration was also verified previously. Local HTTP checks passed for the updated preview assets. Browser visual verification was unavailable.

No live site deployment, 2026 database changes or production 2027 initialisation has been performed. Live authentication, event detection, personal history and current standings integration remain outstanding. Game starting values, driver entries/prices and rule changes remain undecided. Preview data must not be mistaken for final rules or real player standings.

This checkpoint is saved locally in Git; nothing has been pushed or published as part of this save.
