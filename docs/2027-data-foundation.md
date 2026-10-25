# 2027 data foundation

## Current implementation

`data/seasons/2027.json` is the draft starting configuration. It deliberately contains no player roster or driver roster yet. A returning player's ID must be their existing Firebase Authentication UID; a returning driver's ID must match their historical driver ID. Names are season snapshots, not live references to 2026 profile records.

All new playing data belongs beneath `seasons/2027`. Existing root-level collections remain the 2026 application data. The foundation does not move, reset or change them. Future 2027 readers must use explicit season paths and must not fall back to root-level competitive fields.

The season document stores configuration, schema/rules versions, draft status and `submissionsOpen: false`. Its subcollections will contain players, drivers, events, submissions, results, event scores, teams, standings, processing runs and Pit Stop Pot records. Empty Firestore collections are not created in advance.

Each player starts with configured budget/boost values, zero deductibles and points, no team or SLD, and no selections. Drivers start with explicitly configured opening prices, tiers/categories, zero points and selections, and no Star Driver adjustment. Expected points remain unset pending the 2027 calculation rules. Standings points categories are overall, Wingfoot, manufacturer, independent, Jack Sears and races 1–3; additional 2027 championships need their own explicit definition. Separate standings documents are not populated until their rebuild logic is implemented.

Money uses whole pence to avoid fractional currency rounding. `null` means undecided, not zero and not a value to copy from 2026. Initialisation permits unset fields only because this is a closed draft. Opening submissions will require separate validation of complete rules, starting values and rosters; that workflow is not implemented yet.

## Preview

```sh
node tools/initialise-2027.js
```

This validates the configuration and prints record counts without connecting to Firebase. To prepare a roster, make a private copy under `backups/private/` and use `--config path/to/file.json`. Do not commit real player rosters.

Player configuration records use `{ "id": "existing-auth-uid", "name": "Player name" }`.

Driver configuration records use `{ "id": "stable-driver-id", "name": "Driver name", "openingPricePence": null, "tier": null, "categories": null }`. Categories, when agreed, are arrays using `M`, `I`, and `JS`. No driver entry or eligibility is inferred from participation in 2026.

Only allowlisted identity and starting fields are used: old budgets, points, SLDs and selection counts in input records are ignored.

## Create records

Writes require an explicit `--apply` flag. Initialisation uses one atomic batch with create-only preconditions: if any destination record already exists, the whole operation fails. It cannot reset or update an existing season. The initial batch is limited to 400 records. Subsequent player enrolment and roster management require separate workflows.

For an empty local emulator:

```sh
FIRESTORE_EMULATOR_HOST=127.0.0.1:8080 node tools/initialise-2027.js --config backups/private/2027-draft.json --apply --project demo-btcc-2027
```

For a deliberate production initialisation after reviewing the private configuration:

```sh
node tools/initialise-2027.js --config backups/private/2027-draft.json --apply --project btcc-fantasy-2026 --key '/absolute/path/to/private-key.json'
```

No production initialisation has been run. Existing database rules limit these new paths to administrators through their existing catch-all; no new public read or player write access is added. Player-facing permissions, archive enforcement and rule tests must be implemented before connecting the 2027 UI. Admin SDK scripts bypass security rules, so their path restrictions remain essential.

## Validation

`tests/season-foundation.test.js` checks reset behaviour, unset settings, configuration validation and season-path restrictions. Its emulator test checks that a root-level 2026 player is unchanged, repeat initialisation preserves new selections, and a conflicting batch cannot create a partial new roster.

## Local setup workshop

Run `node tools/preview-2027.js` and open <http://127.0.0.1:2027/season-2027/setup.html>.

The preview serves only workshop assets, never private backups. The separate screen supports starting values, player and driver rosters, JSON import/export, and a preview of generated records. It uses the same validation and builder as the initialiser. It contains no Firebase SDK or database connection.

Drafts save in browser local storage on this origin; they do not edit the repository configuration. Download `btcc-2027-draft.json` to keep a portable copy, and save it under `backups/private/` before using the CLI's `--config` option. Switching browser or port creates a separate browser draft. Importing replaces the local draft after confirmation. Save starting-value edits before downloading. Roster changes save immediately; remove and re-add a row to revise it. Real player details must remain private.

The CLI remains the only way to create Firestore records. This screen cannot initialise or open the live season.

## Player experience preview

`season-2027/index.html` is the separate player-facing prototype. It shows a labelled example player, zero championship points, undecided budget/boost values, no assigned team or SLD, and closed selections. It does not connect to Firebase, read private rosters, or load the workshop's browser draft. This lets the league owner review the player experience without entering data or accepting unagreed rules.

The driver-history page reads the existing immutable final 2026 driver snapshot and supports searching and sorting. Historical prices and drivers are explicitly labelled as 2026 reference information, not the confirmed 2027 roster. The calendar uses the existing 2027 image; fantasy deadlines remain unconfirmed.

The preview server now opens the player page by default; `/season-2027/setup.html` remains available separately. Use `BTCC_PREVIEW_PORT=2028 node tools/preview-2027.js` if the original setup preview is still running on port 2027. UI tests cover navigation, example-state labelling, disabled submissions, historical search/sort, and unavailable-data feedback. Browser visual verification remains outstanding because no controlled browser was available in this session.

## Event comparison preview

The home card now links to `#event-history` for an illustrative open Thruxton round. The page shows an example selection, SLD flag, illustrative spending, summed driver points and the top 6/10/all drivers for the matched 2026 event. The scenario selector demonstrates no previous entry and no matching event. Individual race and qualifying fantasy points come from the 2026 export.

`data/season-stats/2026-event-reference.json` contains only allowlisted driver event results and event identifiers from the supplied export. It does not contain player identities, private responses or real player selections. The sample selection and prices are explicitly illustrative; its summed driver points are not an official player event total and exclude bonuses/penalties.

`season-2027/event-history.js` matches by explicit circuit ID and layout, refusing ambiguous matches. For the live implementation, the currently open 2027 event must supply those keys; personal history must resolve the signed-in player's UID against a protected historical source. No live open-event detection or authentication is connected yet. Missing prices or unmatched drivers produce unavailable totals, rather than zero. Real player summaries must use saved player event totals rather than reconstructing them from driver points alone.

Automated tests cover matching, missing data, public-data field coverage, totals, top-driver limits, scenario changes and failed loads. Browser visual QA is still unavailable in this session.

## Before, after and now

The event comparison includes illustrative 2026 standings before and after Thruxton, saved example event points and an explanation of movement in rank. A separate 2027 card defaults to “Season not started”; a preview control shows an example active-season position and points. Missing historical positions or totals remain unavailable while known current-season data can still be shown. No example ranks or totals are real player data or approved game settings.

The shared standings helper requires the expected season on each snapshot. It never substitutes 2026 totals for 2027 or assumes a missing snapshot is zero. Tests cover season isolation, missing snapshots, zero points, gains/losses/unchanged ranks and the UI scenario controls. Live personal standings integration is outstanding.
