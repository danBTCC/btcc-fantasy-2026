# 2027 local account connection

First wiring slice, 31 October 2026. No production connection or deployment.

The normal previews retain their fictional browser-only account. Add `?backend=emulator` to use real Firebase Auth and Firestore SDKs against local emulators. This mode runs only on localhost, uses project `demo-btcc-2027`, and never falls back to production. SDK assets are served locally from installed dependencies.

## Try it

Start the emulators (Java 21+ required):

```sh
npx firebase emulators:start --config firebase.2027-emulators.json --only auth,firestore --project demo-btcc-2027
```

In another terminal, create the fictional fixture:

```sh
FIRESTORE_EMULATOR_HOST=127.0.0.1:8085 FIREBASE_AUTH_EMULATOR_HOST=127.0.0.1:9099 node tools/seed-2027-emulator.js
BTCC_PREVIEW_PORT=2028 node tools/preview-2027.js
```

Open <http://127.0.0.1:2028/season-2027/account.html?backend=emulator>.

Use **alex@example.test** / **Example2027!**. These are fictional local credentials. Do not use a real account password. The fixture uses a stable Auth UID and creates only missing foundation documents. Emulator data is temporary and can be recreated with the fixture command.

## Connected scope

- Sign-in/sign-out with tab-session persistence; header reflects emulator identity.
- Read season metadata at `seasons/2027` and own player record at `seasons/2027/players/{auth.uid}`.
- Explicit missing-season, missing-enrolment and loading/error states.
- Starting budget/boost remain unset; points begin at zero. No root 2026 player data supplies defaults.
- Other pages still show fictional preview content. Profile editing, registration, password reset and competitive submissions are not connected.
- Admin navigation uses the emulator token claim; operational Admin controls remain preview-only.

The additive `firestore.rules` change is **undeployed**: signed-in users may get 2027 metadata and their own record. Other-player reads, collection listing and player competitive writes remain denied. Existing admin privileges remain as before.

## Verification

```sh
npm run test:2027
npm run test:2027:emulator
npm run test:rules
```

Verified 31 October: 111 preview/model/regression tests passed (four emulator-dependent tests skipped outside their dedicated environments); three Firebase SDK integration tests passed in the Auth/Firestore emulators; all 16 existing rules tests passed. Connected UI also checked with jsdom, and all runtime/SDK assets returned HTTP 200. Browser visual testing of this new mode remains outstanding.

Next: separate enrolment/starting-value configuration and server-enforced submission lifecycle. Production auth/data configuration and rule deployment require a separate reviewed step. This slice does not copy real players, reset 2026, enable live submissions or implement pending scoring rules.

## Account-linked Event 1 entries — 11 November 2026

Open <http://127.0.0.1:2028/season-2027/selection.html?event=1&backend=emulator> after signing in with the fictional local account. This mode loads only the authenticated player's own emulator entry; it does not import the browser-only draft. Save/edit/reload persists at `seasons/2027/submissions/event_01/entries/{uid}`. Server recalculates price/EP from the event fixture and available budget from the player's 2027 record, and checks 3–6 unique known drivers plus saved SLD price. A revision precondition prevents stale edits overwriting a newer entry.

Start the existing local preview with the entry endpoint explicitly enabled:

```sh
BTCC_PREVIEW_PORT=2028 BTCC_2027_ENTRY_API=1 FIRESTORE_EMULATOR_HOST=127.0.0.1:8085 FIREBASE_AUTH_EMULATOR_HOST=127.0.0.1:9099 node tools/preview-2027.js
```

Both emulator environment variables must match those exact loopback ports. The endpoint has no production fallback or credential file. It verifies an emulator Auth token, derives UID from that token, requires matching 2027 membership and an explicitly enabled local Event 1 fixture, and only reads/writes within 2027. Direct browser competitive writes remain denied by Firestore rules. POST accepts only pick IDs, SLD ID and revision; no client prices, budgets or player UID.

The seed tool now creates the fictional Event 1 roster and explicit local-test opening window. `--refresh-entry-fixture` deliberately replaces only that named local event fixture with current config/example roster, retaining saved entries; use only for local review. Missing budget/Boost on the named Alex fixture are filled from confirmed start values. Real production opening dates remain unset. The local test window is open now and uses the real configured 10 April 2027 14:00 BST cutoff.

Server transaction time enforces cutoff at `now >= submissionCutoffAt`. Rejected edits leave the prior entry and SLD intact. A missing entry remains missing after cutoff; it cannot be submitted late. The UI disables editing and shows the saved entry as locked, but server checks remain authoritative. Simulated SLD cutoff/reset controls are hidden in this mode. Future events must use the locked Event 1 SLD identity when implemented; that cross-event integration is not completed here.

Verified: model/server/UI checks, four real Firebase SDK/transaction integration tests (including concurrent stale edits and exact cutoff), and HTTP sign-in/save/edit/reload with authoritative price recalculation and anonymous denial. Test HTTP account was removed afterward. Dashboard state integration, event-wide grid freeze job, audit/version history, later-event submissions and deployment remain future work. No production or 2026 data changed.

## Connected Paddock — 11 November 2026

Open <http://127.0.0.1:2028/season-2027/index.html?backend=emulator#home> using the same local account. The moment dropdown is hidden. Account entry data drives picks-needed/submitted/not-open/locked states. Saved picks, SLD, spend and saved prediction load from the same endpoint as My Garage; no fixture entry is substituted. Before results wiring, no fictional personal championship position, rival scores or Pot winnings are shown as account data.

Focus/visibility/pageshow refresh and 15-second polling pick up saved edits. A one-second display update uses server time plus monotonic elapsed time to cross cutoff without depending on browser wall-clock settings. Authentication changes clear entry content; failures show unavailable. Cutoff acceptance still belongs to the entry server. News and other destination pages retain labelled examples. Default URLs without emulator mode remain the visual-scenario preview.

Six connected-dashboard checks cover needed/submitted/closed/locked states, missed entry, sign-out clearing and load failure, alongside existing dashboard design regression tests. Browser visual inspection of the new connected state is still outstanding; controlled browser availability was unavailable in this environment during the preceding slice.

## Saving Admin results drafts — 12 November 2026

Seed the named local administrator fixture (loopback emulators only):

```sh
FIRESTORE_EMULATOR_HOST=127.0.0.1:8085 FIREBASE_AUTH_EMULATOR_HOST=127.0.0.1:9099 node tools/seed-2027-emulator.js --with-admin
```

Sign out of Alex and sign in at the local Account page using **admin@example.test / Example2027!**. This is a separate fictional administrator; Alex retains ordinary player access. Open <http://127.0.0.1:2028/season-2027/admin.html?backend=emulator#weekend>.

In step 3, Open results entry → make changes → Save results draft. Sign out/in or reopen the page: the saved event draft loads, including starting grids, finishes, statuses, category Fastest Laps and source links. Reload saved draft asks before discarding unsaved changes. Clean drafts also refresh on returning to the page. Saved drafts recalculate every local scoring view from the same data.

The endpoint `/api/2027/admin/results-draft` is available only with the explicitly enabled local entry server described above. It verifies token and current Auth user Admin claims on every request; UI role selection cannot grant access. Draft revisions stop stale sessions overwriting newer saves. Writes are restricted to the named fictional results draft; base roster, frozen counts, categories and player selections are server-validated against the test fixture. This is not the actual Donington event or an import from live 2026.

Unfinished results can be saved even while scoring validation blocks a preview. Draft save is not publication; no player points, driver values, published results or standings are modified. Full-source/frozen-event validation and review/publish integration remain future work. Draft survives sign-out/reload while emulators run; emulator restart/export durability is separate from this feature and is not a backup guarantee.

## Saved local emulator checkpoint — 12 November 2026

An Auth/Firestore emulator export was saved privately at `backups/private/2027-local-emulators-2026-11-12-checkpoint` when the session was parked. This preserves the local test accounts and stored test entries/drafts at that moment. It is ignored by Git and separate from the verified 2026 production Firestore backup.

If the local emulators are no longer running, restore this local state when starting them:

```sh
npx firebase emulators:start --config firebase.2027-emulators.json --only auth,firestore --project demo-btcc-2027 --import backups/private/2027-local-emulators-2026-11-12-checkpoint
```

Then start the entry-enabled preview with the environment variables documented above. Do not import this fixture export into a production project. Owner review of Admin draft save/reload remains pending.

## Example validation and publication — 18 November 2026

Continue with the dedicated local Admin account and the same connected Admin URL. In step 3, save current edits; in step 5 select **Validate and review example**. It validates the saved revision on the server and lists missing sources/grids or invalid results. Nothing is published by review or draft saving.

For this fictional fixture only, step 3's **Fictional test inputs** disclosure can explicitly set the three starting grids from the example driver order and fill blank source links with example.test references. It does not alter race statuses/finishes/FL, and it is not official-source verification. Save again before review. This is useful for the previously saved DSQ test without typing all 66 starting positions manually.

After validation passes, the dialog shows the saved revision, recalculated Overall player totals, scope and FL notices. **Confirm publish example revision …** saves only an isolated example snapshot, all scoring outputs and frozen inputs with author/time/revision metadata. It writes the latest example pointer plus immutable per-revision history, under `seasons/2027/example_publications/example-thruxton`; it never adds fictional points into account or actual championship tables. The page displays the published example revision afterward; a later reload can read that metadata. Repeated confirmation cannot double-count or republish the same snapshot; saved edits require a new review. Missing FL awards are reported rather than fabricated.

Endpoint `/api/2027/admin/publication` uses the existing loopback-only token/current-claim checks. Publication is a transaction over the saved draft, reviewed digest and latest example pointer; historical snapshots cannot be overwritten through it. Authentication loss clears review and prevents confirmation. Actual event cutoff snapshots, real entry/result linkage, player-facing published-result reads and production deployment remain future work.

Automated review/publication checks pass. The Firestore concurrency test uses a fresh randomly named demo project with create-only fixture records and no cleanup deletions, to avoid touching existing local test data. Owner approval of the review/publish experience is pending.

## Viewing the published example — 18 November 2026

Use either local player or Admin login and open `results.html?backend=emulator`. The page reads the saved publication via `/api/2027/published-results` (GET only, authenticated). Choose the explicitly fictional player and championship to view published totals, picks and session breakdowns. Alex in this fixture is not the signed-in Alex Local Test player identity. No actual season ranking, Pot award or account point change is inferred from it.

The Paddock at `index.html?backend=emulator#home` includes a published-results card and link. Its Donington account entry status remains independent of fictional Thruxton results. The shared read feed refreshes on focus, pageshow, visibility and every 15 seconds while visible. Unchanged revisions do not rebuild expanded result rows. Only a new explicit Admin publication changes these views; a saved draft alone does not.

The read endpoint strips raw draft/source/publisher metadata. Publication absence remains not published, loading failures remain unavailable, and sign-out clears result content. FF driver contributions for earlier snapshots come from their published starting/finishing/status inputs; all displayed player totals use saved publication outputs. Real-event linkage and cumulative player-facing standings remain future work.

## Latest private checkpoint — 18 November 2026

Tonight's Auth/Firestore emulator state was exported to `backups/private/2027-local-emulators-2026-11-18-checkpoint`, preserving the latest tested DSQs, saved draft and published snapshots. This is the latest restore point; the 12 November export remains separately available. Both are ignored by Git.

When the local emulators are stopped, restore the latest checkpoint with:

```sh
npx firebase emulators:start --config firebase.2027-emulators.json --only auth,firestore --project demo-btcc-2027 --import backups/private/2027-local-emulators-2026-11-18-checkpoint
```

Do not start another instance on occupied ports or import into production. Resume work with the connected Standings page; Admin and published Results/Paddock journeys have now been checked by the owner.
