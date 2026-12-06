# Latest checkpoint — 6 December 2026

Owner confirmed Step6 next-event draft save/refresh and requested all work saved for the night and GitHub aligned with the VS Code repository. **Park feature work here; resume when asked.**

Latest owner-verified chain: calendar review save/refresh → applied153 points/£10.22 with no duplication → Paddock persistence → profile values present → full season standings/category totals → next-event draft save/reload. 309 passing/six pending, final diff check clean. Known local examples/main2028 and separate fictional review2029 remain separate; no actual season participants/readiness or production data changed.

**Next build task:** transfer the reviewed `calendar_next_event_drafts/event_02` proposal into actual participant confirmation/sealed preparation, rechecking its applied predecessor and live source identities. Current draft is NOT yet consumed by Step1; it does not open entries or update master player/driver records. Changed grids/rebalancing and open-window correction reconciliation need reviewed handling. Calendar recovery, cumulative historical/team views and other unconnected operational tools remain outstanding. No new owner data entry is needed just to resume development.

**Private restore points saved tonight (Git-ignored):**

- Main: `backups/private/2027-local-emulators-2026-12-06-checkpoint` (Auth9099 + main Firestore8085).
- Review: `backups/private/2027-review-emulators-2026-12-06-checkpoint` (separate Auth9101 + review project Firestore). Includes native exports and `portable-firestore` typed JSON backup; all18 review documents restored/read back in a fresh empty local demo namespace. Includes owner's applied state and saved Brands draft. File checksums saved in each checkpoint. Native main export presence/checksums checked; not separately restored tonight. Previous backups retained.

Running previews may remain open: main2028 (session46976), owner review2029 (session19142), Auth9101 (session11815), shared Firestore8085/main Auth9099. Review project `demo-btcc-2027-review-g0ogtj`, test login admin@example.test / Example2027!. Do not seed/reset existing data. Read restore details in `2027-local-connection.md` before restarting emulators; old sessions/ports may be stale in a later run.

All source files, tests, decisions and handover notes are included in tonight's Git checkpoint; private export files/credentials are deliberately excluded. Owner explicitly requested pushing saved local main/history to origin/main. Final Git synchronization is verified separately after commit/push.

---

# 2027 checkpoint — 29 October 2026

The owner requested that work be parked for the night. Save progress and resume only when asked.

## Resume here

Read `2027-decisions.md` first. It contains D01–D22 and subsequent refinements, with approvals distinguished from proposals and live wiring. The agreed workflow is visuals and example interactions first, live integration afterwards. The owner reviews usable previews; they do not need to enter test account IDs or prepare rosters.

## Latest work and feedback

The home dashboard is the current review area. The owner wanted it to be engaging throughout the season and to direct players to every main area, unlike the largely static 2026 home. The new dashboard has five preview moments: picks needed, illustrative entry confirmed, locked/awaiting results, results published and pre-season. These are scenarios, not live state or the user's browser draft.

Latest feedback: News and Pit Stop Pot needed more exposure. They now have prominent paired panels immediately beneath the season metrics and above the entry/rival sections, stacked on mobile. News shows the featured update plus another headline. Pot shows contextual draw/winnings status with a dedicated-page link. The lower duplicate news section was removed. The latest arrangement is saved but not yet explicitly approved by the owner.

The dashboard also includes entry context, championship targets, visible SLD status, 2026 event history, progress/calendar and descriptive destination links. Existing 2026 driver/event-history routes remain available. All 2027 account/competitive data remains illustrative. Live deadlines, submission state, scoring, spoiler preferences and reliable production loading/error behaviour remain integration work.

## Working page status

- **Selection:** owner considers visual design settled. Desktop has sticky right summary; mobile bottom banner is preferred over side tab. Shows spent, remaining, E/H/M/L counts and Predicted Points. Cards show EP, trend, position and Elite base/premium/adjusted price. Review and browser-only example saving work. Implements preview 3–6/tier limits and one repetition example. SLD flow/live locking remains outstanding.
- **Results:** visually settled. Personal result first; separate Players/Drivers views; expanded session points/finishes; quiet predicted-versus-actual line inside Event points; best-result context and championship points in balanced metric cards. Compact championship changes and Pot discovery link to dedicated detail.
- **Standings:** owner approved layout. Search, Find my row, category/event controls, gaps/movement and personal target. Wingfoot is renamed Qualifying for 2027; Forever Forward added. 2026 names/data remain untouched.
- **Pit Stop Pot:** owner approved visual layout. Weekend winnings, highlighted draw cards and distinct pending state. Actual 2027 contribution/prize/draw/rollover rules remain to be finalised.
- **Drivers:** grid and modal profiles with current example championship points, recent sample results and price history. Saved final 2026 history separately shows best/lowest-scoring fantasy weekend and points at equivalent completed-event stage. “Worst finish” was clarified as lowest-scoring fantasy weekend. Missing history is unavailable, not zero. Profile link finds driver in selection without automatically adding them.
- **News:** promising initial owner feedback. Featured update, search/category filters, article dialog, local-only reactions and compact help. Dashboard links open the relevant article.
- **Home:** latest visual proposal still being reviewed; see latest work above.

## Agreed selection structure

See `2027-selection-rules.md`. Team size 3–6; Elite 0–1, High 1–2, Middle 1–2, Low 1–3. Elite is separate from High, always three allocated drivers, and the supplied 15–24 active-driver distribution is recorded. Ordinary drivers cannot be picked three consecutive events. Optional SLD choice belongs to Event 1 only and becomes permanent when Event 1 locks, including no-SLD; retain selected SLD visibility afterwards. SLD pricing and tier/count treatment still need decisions.

Elite premiums 6%/4%/2% are demonstrated in the preview but remain provisional, as does replacing Form Star pending poll results. The draft budget/boost and final roster/prices remain unset. Do not promote example values or fixture allocations to final rules.

## Earlier foundations

The verified 2026 Firestore backup contains 1,795 documents across 110 collection paths. It was restored/read back in an isolated emulator, and the owner has local/cloud copies. Private backups and service-account keys are excluded from Git. Authentication and Storage are not included.

Separate 2027 season paths and atomic create-only initialisation exist, plus a local setup workshop. No live 2027 initialisation, live deployment or changes to 2026 data have been made.

## Preview

```sh
BTCC_PREVIEW_PORT=2028 node tools/preview-2027.js
```

Base: `http://127.0.0.1:2028/season-2027/`

- Home: `index.html#home`
- Selection, Drivers, Results, Standings, Pot, News: corresponding lowercase `.html` files.
- Phone review: `mobile.html?page=home` (also `drivers`, `results`, `standings`, `pot`, `news`). Default mobile page is selection. `?summary=tab` retains the earlier side-tab comparison.
- Setup workshop: `setup.html`.

The allowlisted preview server does not serve private backups or credentials. It may need restarting in a future session. Browser draft/reaction storage is local to the origin and is not included in Git; downloaded draft JSON is the portable copy.

## Validation and limits

Latest checkpoint checks: **80 tests passed**, with one emulator-only test skipped outside the emulator. Foundation isolation/repeat protection and backup restoration passed in earlier emulator runs. Local HTTP checks passed on preview routes. Browser visual/device verification remains outstanding; the owner has reviewed the visible previews.

Nothing is pushed or published as part of this local Git checkpoint. No live Firebase records changed. Live authentication, season data wiring, full admin tools, authoritative validation/scoring and launch verification are still outstanding.

## Build started — 7 November 2026

First gameplay slice: `selection.html?event=1` implements tier-free 3–6 driver selection with base prices, clean repetition state, isolated event draft and shared available-budget formula. Default selection page retains later-event examples. SLD choice is visible but not included in totals pending its counting rule. All roster/prices/metrics remain examples. No live submissions or production changes. Next slices: authoritative event data, selection/cutoff persistence and server validation; scoring/value/tier engines against frozen event inputs. See D46.

## Admin draft persistence — 12 November 2026

Dedicated local Admin account admin@example.test / Example2027! created using seed --with-admin. Connected Admin URL: admin.html?backend=emulator#weekend. Step 3 now saves/reloads raw shared fictional event results to seasons/2027/result_drafts/example-thruxton via admin-only loopback API, with conflict revisions and author/time metadata. Frozen fields/player picks protected server-side. Scoring views recalculate; no publication yet. Alex remains non-admin. D54/local-connection docs cover tests and setup. Next: review/publication integration against authoritative event snapshots; do not publish the fictional fixture as a real event.

## End-of-session checkpoint — 12 November 2026

Owner requested saving all progress and stopping for the night. Latest Admin draft persistence (D54) has passed automated/local emulator checks but **owner review is still pending**, planned for the next session. Resume with that review, not publication.

Review: sign out of Alex; sign in via account.html?backend=emulator using admin@example.test / Example2027!; open admin.html?backend=emulator#weekend; edit step 3 → Save results draft → sign out/in → verify loaded draft. Current previews are on http://127.0.0.1:2028. Emulator Auth 9099, Firestore 8085, demo-btcc-2027 only. Restart commands and fixture setup are in 2027-local-connection.md. Draft changes do not publish scores.

Approved by owner so far: player entry/SLD save and login reload; automatic Paddock updates; shorter-window summary scrolling; shared Overall and seven standalone scoring previews; countdown placement. Preserve agreed layout and rules. Production and original 2026 remain unmodified by execution; additive Firestore rules are undeployed. Further work after Admin approval: authoritative event snapshots, review/publication wiring and account results/standings refresh.

## End-of-session checkpoint — 18 November 2026

Owner requested saving tonight's progress. D54 Admin draft save/reload is now owner-verified: Ash Race 3 DSQ and fictional Alex 201 survived sign-out/in. D55 validation/review/publication is owner-verified: missing required input reported; corrected saved draft reviewed successfully; published revision recognised and retained after refresh. D56 player-facing Results/Paddock are connected to published snapshots. Latest owner test: Admin set Ash DSQ in R2P and R1/R2/R3, fictional Alex became 151; switching back to Alex showed the changes correctly.

**Next: connect the Standings page to published championship totals with automatic updates.** Keep fictional event rankings distinct from actual cumulative season standings and Donington account points. No production or actual account points were changed by publication. The example snapshot is under seasons/2027/example_publications/example-thruxton with immutable per-revision history. Saved drafts are separate and never used as player-results fallback.

Connected URLs on http://127.0.0.1:2028: index.html?backend=emulator#home; results.html?backend=emulator; admin.html?backend=emulator#weekend (all within /season-2027/). Ordinary player alex@example.test / Example2027!; dedicated Admin admin@example.test / Example2027!. Use existing isolated demo-btcc-2027 emulators, or restore latest private export as documented in 2027-local-connection.md. Emulator ports Auth 9099, Firestore 8085. Start preview with BTCC_PREVIEW_PORT=2028 BTCC_2027_ENTRY_API=1 and the two explicit emulator environment variables.

Last complete local suite: 162 passing, six emulator-dependent cases skipped outside their environment. Separate create-only Firestore publication concurrency test passed. Snapshot/read/UI/feed checks cover validation, stale review rejection, idempotency, private draft/author filtering, sign-out clearing, no unpublished fallback and refreshed published results. Latest FF-display correction passed focused UI checks. Browser-controlled visual QA remains unavailable; owner has reviewed the visible workflow.

Do not alter 2026 or deploy without a separate authorised step. Future real-event frozen snapshot/results linkage, actual cumulative standings, budgets/values/tiers and launch validation remain outstanding. Current shared Admin fixture contains a complete fictional 22-driver grid and fictional player entries; it is not the user's real Donington submission.

## Standings slice — 20 November 2026

Connected emulator Standings now reads the existing published example snapshot: standings.html?backend=emulator. Nine player championships, category/search/example-player changes from cached data, gap/rank/find-row behaviour, automatic revision refresh and sign-out clearing. Links from Results and Paddock preserve context. Current snapshot is one fictional event, explicitly labelled event tables; cumulative real-season standings and team points remain outstanding. Owner review of this latest slice is pending.

## Driver preparation slice — 22 November 2026

Standings owner-approved. Independent Race 1 checking-pack test and entry conflict guards owner-approved; see D62–D64 for exact scope and recovery agreement. New step 6 local Admin preview now calculates proposed driver base values and tiers from a preserved fictional starting snapshot and published results. Review at http://127.0.0.1:2028/season-2027/admin.html?backend=emulator#weekend → Prepare the next event → Preview next-event driver preparation → Calculate. It warns if draft revision 7 is newer than the active publication; do not silently publish it. No values/budgets/tiers applied.

Tests: 181 passing, six pending; live local Admin endpoint and ordinary-player denial verified. Preview server running with the new endpoint, Auth 9099 / Firestore 8085 unchanged. Engine input fixture is create-only via seed --with-engine-fixture. Full season checkpoints/recovery, player budget/Boost calculations, applying reviewed engine runs and real-event linkage remain outstanding. Next: owner review this preview, then build player budget/Boost preparation from preserved inputs before enabling any apply/recovery operation. No deployment or production changes.

## Player-budget preview — 22 November 2026

D66 confirms driver full movements versus capped player losses. D67 adds player budgets within the same step 6 Calculate preview. Five fictional players, per-driver expandable contribution details; next base, Boost, target-event-only team bonus, £9.70 top-up and available amount shown separately. Boost position inputs are fixed fictional examples, not real cumulative standings; team eligibility also fictional. No apply button or account writes. Owner review pending. Local server updated and live Admin/player access checks passed. Full suite 185 passing / six pending; config integration focused checks passed. Seed --with-engine-fixture additionally creates (never overwrites) seasons/2027/example_budget_inputs/example-thruxton. Review the same Admin link/step 6 button. Real cumulative ranking/team winner linkage, full checkpoints, apply and recovery remain outstanding.

## Championship-to-Boost preview — 22 November 2026

Owner verified the Ash -31p → player -10p protection for Sam/Jamie/Alex. D68 now adds a table above player budgets: preserved fictional points + published weekend points → total and position, with those calculated ranks feeding Boost. Same totals share a competition rank (preview consistent with current points tables, not owner approval of a final championship tie policy). No fixed-position fallback when championship input missing. Create-only separate input seeded by --with-engine-fixture; existing checkpoints untouched. Full suite 188 passing / six pending, live five-row Boost linkage/repeat/admin-only checks passed. Review same local Admin step 6 Calculate. Next: review this linkage, then team awards and complete run/checkpoint/apply/recovery work. Public Standings remains the labelled single-event example; no real season totals or budgets changed.

## Team winner → next-event bonus preview — 22 November 2026

Owner confirmed combined Overall weekend points and cutoff-frozen memberships. D69 connects Team of the Weekend within existing Admin step 6 Calculate. Expand team summaries for members' contributions. Two explicitly fictional membership snapshots; active publication gives Lime Racing 371 (Sam/Jamie) vs Paddock Racing 319 (Alex/Robin); Taylor unassigned. Budgets now receive calculated 5p awards rather than fixed fixture flags. Full tied awards and winner correction tested; no live draft/publication edited for demonstration. Create-only example_team_inputs seeded via existing --with-engine-fixture. 194 full-suite passing / six pending, focused integration and live Admin/repeat/access checks passed. Nothing applied. Real cutoff snapshot creation, team cumulative standings, reviewed run apply and recovery still outstanding. Owner review pending at same local Admin step 6.

## Saved engine-review versions — 24 November 2026

Team preview now owner-verified. D70 adds Save this engine review and Show saved engine reviews within existing Admin step 6 preview. Owner test: Calculate → Save this engine review → sign out/in or refresh → Show saved engine reviews → Open saved record. Saving twice reuses that record. Historical view is labelled and requires recalculation before saving anything new. Save does not apply values/budgets/points. Uses an immutable record with preserved fictional inputs/publication/output, not yet full-season recovery. Local preview server restarted with new endpoints. No owner test review created automatically.

197 passing / six pending; isolated emulator concurrent-save/history and current-project read/access/stale-save checks passed. Complete apply, real event snapshots, affected-next-event-entry checks and recovery remain future work. Review at http://127.0.0.1:2028/season-2027/admin.html?backend=emulator#weekend. All current fixtures remain fictional and 2026/production untouched.

### D70 review outcome — 24 November 2026

Owner completed Calculate → Save review → refresh/sign out-in → Show saved reviews/Open and confirmed all working. Saved engine-review persistence/reopen is owner-verified. Next planned slice: reviewed-run application to isolated example state, with stale-input and next-cutoff checks, immutable history and replacement rather than cumulative reapplication. Real season state/recovery remains unbuilt; preserve existing saved records and selections.

## Isolated reviewed-run application — 26 November 2026

D71 implements Apply saved run to example state and Show applied example state in Admin step 6. Owner test: Calculate → Save this engine review (or open a saved current review) → Apply saved run to example state → confirm → inspect applied budgets. Click apply again to verify already-applied response; refresh/sign back in and Show applied example state to verify persistence. Stale saved review is rejected; Calculate/Save again if necessary. Existing owner saved reviews were not edited and no owner run was applied by automated checks.

Applies only to separate fictional example state, replacing whole output set. Immutable application before/after record preserves prior example state. Does not alter actual accounts, player submissions, public result publication or Pot ledger. No restore UI/full season recovery yet. Tests 199 passing / six pending plus real isolated emulator concurrency/replacement and local access/stale rejection. Local server restarted. Owner review pending. Next: owner review, then explicit recovery review/restore for this isolated state before broader real-event wiring.

## Isolated example recovery — 26 November 2026

Owner verified D71 apply/repeat/reload. D72 now provides Review recovery of last example application in the same Admin step 6 area. Current owner state has one application, so recovery target is no applied example run. Test: Review recovery → inspect changes → Confirm recovery of example state → confirm dialog → Show applied example state should say no run applied; refresh/show again. Saved reviews and selections remain. Optional: open existing current saved review and apply again, then verify duplicate protection; new application history is retained after recovery.

No owner state restored by testing. Local server restarted. 202 passing / six pending, isolated real emulator concurrency/reapply/recover and current-project Admin review/player denial passed. Recovery affects only example engine state and records its immutable audit; full season recovery/publication reset/real next-event entry review remain unbuilt. Owner review pending.

## Cutoff snapshot rehearsal — 27 November 2026

D73 adds Cutoff snapshot rehearsal in Admin step 2 Check and lock entries. Owner test: Review cutoff snapshot → inspect drivers/categories, entries, prices/budgets and SLD → Freeze rehearsal snapshot → confirm → refresh/sign back in → Review cutoff snapshot again. Should load frozen record with freeze disabled. 22 drivers, four fictional entries, Taylor missing; Sam SLD selected, others no SLD. Simulated past deadline so test does not require moving actual calendar dates. Owner rehearsal remains unfrozen by tools.

Separate Event 1 rehearsal only: no current actual entry locks, no Thruxton fixture changes, not yet consumed by scoring/engine. Next after owner review: connect engine/results to authoritative frozen inputs and build real cutoff lifecycle safeguards rather than claiming delayed reads reconstruct deadline data. New source flag --with-cutoff-fixture is create-only. 206 passing / six pending, isolated emulator concurrent freeze and later-source-change protection verified, local Admin/player access/asset checks passed. Server restarted; owner review pending.

## Frozen record → scoring/value check — 29 November 2026

D74 connects a read-only calculation check to the existing frozen cutoff rehearsal. Admin step 2 → Cutoff snapshot rehearsal → Calculate using frozen snapshot. Shows player event points/Forever Forward/proposed base and available budget; expandable driver GP/EP/value changes and standalone totals. 22 frozen drivers, PPV 841, five player score rows, four budget proposals. Taylor has no entry, so budget not calculated; next-event tiers also outside this slice. Fixed fictional results/rules pack attached now and bound to frozen fingerprint, separate from actual current Thruxton draft/publication and saved engine runs. Does not apply anything.

209 tests passing / six pending; local Admin repeat/read-only/player-denial passed, owner review pending. Server restarted. --with-frozen-calculation-fixture is create-only and requires existing frozen record. Next: finish missing-entry/tier input treatment and integrate authoritative snapshots through the actual saved-run pipeline, with real cutoff lifecycle safeguards. Do not claim this first rehearsal is already the real automatic cutoff engine.

## Complete frozen saved review — 29 November 2026

D75 completes missing-entry budgets and Event 2 tiers and adds persistence. Same Admin step 2 cutoff rehearsal: Calculate using frozen snapshot → check Taylor base £10.00, separate 2p Boost; expand driver values to see proposed tiers (3/6/7/6). Save frozen engine review → refresh/sign out-in → Show frozen engine reviews → Open. Same inputs reuse saved record. Labels fictional ranking inputs explicitly (zero BTCC points, no prior history). New ranking pack create-only via existing --with-frozen-calculation-fixture; frozen snapshot/results remain unchanged.

212 passing / six pending; isolated emulator concurrency/history and local five-budget/22-tier/access/stale checks passed. Owner review not auto-created. Nothing applied. New frozen saved reviews have scoped history and cannot be applied via the old Thruxton flow. Next after owner review: connect complete frozen review to isolated apply/recovery with the same stale-source/cutoff guarantees; then progress real cutoff lifecycle and official result wiring. Avoid claiming these fictional demonstrations are already live-season processing.

## Frozen-review apply/recovery — 29 November 2026

D76 connects complete frozen reviews to isolated application and shared scoped recovery. Admin step 2 cutoff rehearsal → Calculate/Save frozen engine review (or Show frozen engine reviews/Open) → Apply saved frozen review → confirm. Inspect Show applied frozen state; repeat apply should say Already applied without changing values. Refresh/show state verifies persistence. Review frozen-state recovery → inspect differences → Confirm frozen-state recovery → confirm returns to no applied frozen run if first application. Snapshot/selections/reviews remain. Reopen saved review to apply again afterward.

216 passing / six pending; isolated real emulator apply/recovery concurrency/reapply and local read/access/stale checks passed. Owner frozen run not auto-applied. New state/application/recovery collections use example_frozen_engine_*; old Thruxton scope untouched. Local server restarted and asset allowlisted. Owner review pending. Next after owner approval: connect actual official result entry/publication to frozen record and build real cutoff lifecycle safeguards; still no production deployment or real-season recovery claim.

## Frozen results → publication → engine — 29 November 2026

D77 adds Frozen rehearsal results and publication in Step 3, after existing Thruxton editor. Test: Load frozen results → choose Race 3 → change Ash status to DSQ → enter four source links (this is a fictional rehearsal; URL validation is not official verification) → Save frozen results draft → Validate frozen publication → inspect errors/warnings/player points → Publish/confirm. Step 2 frozen calculation refreshes from that publication automatically; it uses published results, never unsaved/saved-only draft. Recalculate/save new engine review before apply; old selected review is cleared and old fingerprints rejected. Published result change never auto-applies budgets.

Client cannot alter frozen driver identity/category/entries; server binds them. Draft/publication histories immutable; next-cutoff publication guard. Saved engine input includes full publication/source provenance. Old Thruxton flow, real user submissions and original fixed packs untouched. No owner draft/publication created by tools. 221 passing / six pending, focused final-provenance checks passed; isolated real emulator concurrent publish/review/apply and local access/asset checks passed. Owner review pending. Still fictional rehearsal; real automatic cutoff capture, official PDF/checking-pack linkage and actual player publication remain future work.

### D77 owner outcome — 29 November 2026

Owner confirmed the frozen results/publication workflow works. New engine apply/recovery after that publication and independent source/PDF verification were not separately reported. Next recommended validation: run one full corrected-weekend rehearsal across publication → reviewed engine application → persistence, keeping submitted selections unchanged and checking that totals/bonuses do not duplicate. Real automatic cutoff lifecycle and real season/player data remain future wiring.

## Full correction rehearsal passed — 29 November 2026

D78: fresh isolated emulator end-to-end baseline/correction/publication/review/application/repeat/reload/recovery/reapply passed ten checks. Full frozen snapshot hash unchanged; earlier history retained. No owner fixture touched. Durable regression test tests/2027-correction-rehearsal.test.js plus helper; report output/reports/2027-corrected-weekend-rehearsal-2026-11-29.md. Fictional Ash DSQ reduced weekend72→51, affected player172→151 and available£10.32→£10.21 once; Taylor unaffected. Full suite222 passing/six pending.

This verifies service/Firestore integration, not real-season launch readiness. Next work should address real cutoff lifecycle/authoritative event linkage and source verification/public player-facing wiring, with explicit scope rather than accumulating more unrelated fixtures. Existing local Admin remains available; owner's current data unchanged.

## Provisional cutoff agreement — 5 December 2026

D79: real calendar retained; all draft event deadlines now explicitly provisional at Sat14:00 UK, to be confirmed per event from timetable after FP2/before qualifying. Event-specific deadline permitted. Config records confirmation required before opening real submissions; implement that gate in the forthcoming real-event setup lifecycle (not built by this metadata update). Do not change existing stored emulator/frozen test deadlines. Qualifying-group scoring flagged review-required for supplied single-group format; no scoring replacement agreed. Next: build real-event preparation/confirmation/open/lock around these statuses without assuming exact session times.

## Real-calendar preparation — 5 December 2026

D80 adds Step 1 → 2027 calendar and event setup. Owner test: Load 2027 calendar → select event → leave unknown FP2/qualifying/source fields blank → Save event preparation → refresh/sign back in and reload. Status should remain PROVISIONAL, submissions closed. Can optionally test an alternate provisional cutoff; no real time should be confirmed without official timetable. Source + FP2/Q needed to confirm; edits reset confirmation. Open remains blocked while season/backend/roster/players unready, with reasons shown. Existing Event 1 local fixture protected from replacement.

228 passing / six pending plus isolated emulator concurrency/confirmation/reload/blocked-opening and current-project readonly access checks passed. No owner draft saved/opened. Header countdown labels provisional deadlines. All actual dates retained; real-player entry backend and automatic real snapshot lock lifecycle are not complete. Next after review: continue real-event readiness/entry and cutoff capture integration, preserving draft/active/frozen distinctions. Production and existing test data untouched. Server restarted with new endpoint/asset.

### D80 owner outcome — 5 December 2026

Owner confirmed event preparation saves across reload. Preparation persistence is owner-verified; this does not verify timetable confirmation, real opening or cutoff snapshot capture. Continue real event lifecycle integration with current local fixtures protected and provisional deadlines unable to open submissions.

## Event drivers/player readiness — 5 December 2026

D81: Step 1 → Load 2027 calendar → Review event drivers and players. Current expected state: no ready real driver/player records; local Alex/Admin test accounts explicitly ineligible; Open submissions disabled. Nothing needs entering now. Donington participant confirmation also protected because existing local test event is open. Choose later event to inspect future planning without changing anything. Source-profile managers are not yet connected, so real confirmations can wait.

Service uses explicit 2027 season confirmation/enrolment status and complete prices/categories/budgets; versioned event roster/enrolment snapshots and fingerprints feed preparation readiness. Source changes invalidate readiness until reviewed again. Confirming does not open, change profiles or replace selections. Backend/season/timetable gates remain. 232 passing/six pending plus isolated real emulator concurrency/stale-price and current-project readonly source exclusion checks passed. No owner list confirmed. Local server restarted. Next after owner review: source driver/player administration and real-entry/cutoff lifecycle, preserving existing test fixtures and all provisional timetable decisions.

## Persistent driver setup — 5 December 2026

D82 connects existing Drivers & pricing form to local season driver records in emulator mode. Owner test: open admin.html?backend=emulator#drivers → add a driver as Pending with price blank → save → refresh/sign back in → verify driver and Not set price remain. 2026 min/max/average cue still visible. First/surname, eligibility and price can wait until confirmation; do not ask owner to price now. Edit reuses stable ID. Confirmation needs full identity/price/categories; event list confirmation still separate. No drivers auto-added by tools.

236 passing / six pending plus isolated emulator duplicate-create/edit/reload/readiness and local access/asset checks passed. Source changes refresh open event-readiness view (when clean) and invalidate stale event list fingerprints. Open local test event and competitive-history records protected. Browser-only drafts preserved and not auto-imported. Season driver editor is preseason-only, not post-launch engine override. Local server restarted. Next after owner review: confirmed player enrolment administration and remaining real entry/cutoff lifecycle; leave unknown prices/grid and official timetable times unset.

### D82 owner outcome — 5 December 2026

Owner verified Test Driver3 pending/unpriced/active revision1 persists after reload. Preserve this owner-created record. Do not treat it as confirmed grid data or auto-price it. Next planned slice is confirmed player enrolment administration, distinct from local test account fixtures, followed by remaining real entry/cutoff lifecycle.

## Player enrolment administration — 5 December 2026

D83 adds Players & teams → Profiles, teams and season membership. Exact existing-account lookup, pending/confirmed participation, active status and season name; budgets/points not editable. New membership £10/0 Boost/zero playing state; existing values retained. No Auth account creation/email/automatic event enrolment. Known local Alex/Admin remain excluded; malformed other-uid not overwritten. Owner can inspect lookup of alex@example.test and see exclusion; real enrolment can wait for real account connection. Do not ask owner to enrol fake players as real participants.

241 passing / six pending, isolated Auth+Firestore concurrent save/reload/readiness and local access/example-exclusion checks passed. No owner player records changed; Test Driver3 preserved. Source changes refresh event readiness and require reconfirmed event list when fingerprint changed. Existing local entry remains separate. Next: owner review, then remaining account registration/linkage/real-event entry and cutoff lifecycle safeguards, keeping unknown grid/prices/timetables pending. Local server restarted with new player endpoint and asset.

### D83 owner outcome — 5 December 2026

Owner verified Alex account lookup and displayed exclusion from real enrolment. Existing revision0 record remains a test fixture. Real enrolment persistence is automated-test verified, not manually reported by owner. Next recommended work: connect real-event entry validation to prepared event drivers/enrolment/deadline, then immutable cutoff capture, retaining real opening gates and preserving the local Event1 example.

## End-of-session checkpoint — 5 December 2026

Owner requested saving progress and stopping for the night. Latest owner-verified work: real-calendar preparation saves across reload; pending/unpriced Test Driver3 revision1 persists; Alex local-account lookup correctly shows exclusion from real enrolment. Do not modify/delete these owner fixtures. Driver/player source administration, event readiness and provisional deadlines now connected locally. Last complete suite: 241 passing / six emulator-environment-dependent pending. No production changes or deployment.

Private Auth/Firestore emulator export saved successfully to backups/private/2027-local-emulators-2026-12-05-checkpoint (Git-ignored). This supersedes 18 November as latest local restore point. Code/docs/reports are being saved in a Git checkpoint. Local preview on 127.0.0.1:2028, Auth9099/Firestore8085 can remain running. If emulators stop, restore the latest export using the instructions in 2027-local-connection.md; never run a fixture refresh/import into production.

Resume with general real-event submission validation against confirmed roster/enrolment/deadline, then actual immutable cutoff capture. Current public entry endpoint still serves the isolated local Event1 test, not the general real-event backend. Keep entryBackendReady false/unset, real submissions closed, provisional14:00 times unconfirmed, and qualifying-group scoring flagged for review. No real grid/prices/players need confirmation yet. Real source/PDF verification, general player publication wiring and full real-season recovery remain separate from the tested fictional engine rehearsals.

## Prepared-calendar entry backend — 6 December 2026

D84 adds /api/2027/prepared-entry?eventId=event_XX and optional Garage preparedEvent mode. Real open action seals context/rules/player inputs and returns Garage link. Backend validates own confirmed enrolment, prepared prices/budgets, dates, full later-tier/Elite/repetition and permanent SLD rules; saves entry revision/history with priced picks. Existing local /event1-entry and default Garage unchanged. Season entryBackendReady remains unset; no real submissions opened.

246 passing/six pending. Isolated Event3 save/reload/concurrency/cutoff tested; owner legacy route available and new unopened routes blocked. No owner data changed. No extra user data/input required for this slice. Next: implement actual calendar event_cutoff_snapshots capture consistent with prepared-event-context.validCutoffSnapshot (schema1/season2027/kind event-cutoff/frozen true/content hash excluding sourceFingerprint/frozenAt/frozenBy), preserving entries/SLD none/selected and prepared inputs. Then wire public Paddock/event discovery. Do not enable real opening before complete cutoff lifecycle/launch checks. Protected existing local Event1 fixture needs deliberate migration, never silent replacement.

## Calendar cutoff capture — 6 December 2026

D85 completes immutable capture for prepared calendar inputs/entries. Local server worker runs at startup/every15s for due open prepared events only; entry API blocks at exact deadline independently. Snapshot stores effective deadline and actual capture time, full sealed prepared inputs, driver/category fields, budgets, entries, missing players, permanent SLD including none, and value pool inputs. Captures transactionally with event lock; subsequent reads use snapshot even if mutable event/latest entry later differs. Shared selection context revalidates each entry. Step2 Calendar event cutoff record is admin read/retry view.

252 passing/six pending; actual isolated Firestore Events1→2 captures drive Event3 SLD/repetition, duplicate capture once, and protected original snapshot. Existing owner Event1 remains the separate local Garage example and is ignored; no owner snapshot created. Local server restarted with worker. User need not test unopened calendar deadlines or enter any extra real data. Production automatic scheduling is not deployed; current worker is a local preview process.

Next: public Paddock/Garage event discovery and route actual calendar snapshots through general result/publication/engine flow. Earlier fixed/frozen fictional rehearsals stay separate until deliberate migration. Real opening remains disabled, official times/prices/grid/player confirmations still pending. Do not enable entryBackendReady or replace the existing local Event1 silently. Stop/restart of preview stops/restarts local worker; private latest emulator export remains 5Dec checkpoint (new isolated tests are not owner fixtures).

## Paddock/Garage connected to prepared calendar — 6 December 2026

D86: both connected pages now GET /api/2027/current-entry. Real accounts follow runtime/current_event written during event open; own entry comes from prepared validation. Garage pins API/event after discovery; Paddock links same event and shows needed/submitted/locked, selections and permanent SLD. Waiting/no-participation states never fall back to fictional roster. Known local Alex/Admin examples alone keep legacy Event1 flow. Source manager/history tests remain separate. No owner events opened; Alex entry read-only verified unchanged.

259 passing/six pending plus isolated Firestore full preparation/open/discovery/save/cutoff and focused UI checks. Local server restarted. Alex can still use usual Paddock/Garage save-return navigation if desired; no extra real-calendar test/input required while unknown drivers/players/times remain pending. Polling visible pages60s plus focus/pageshow; immediate monotonic deadline lock. Prepared real dashboard hides fictional published result card; actual calendar results/publication/engine and production runtime integration remain next work. Latest private owner data export remains 5Dec checkpoint; today's testing used separate projects and did not alter owner submissions.

## Calendar result entry/publication — 6 December 2026

D87 adds Step3 → Calendar event results → Load calendar events → select → Load calendar results. Requires actual calendar cutoff; current owner Event1 remains protected local example, so no ready calendar editor data yet (expected409/capture first). No new manual test/input requested. Rehearsals remain below and separate. Reused configurable results editor preserves old behaviour, adds event-pinned calendar endpoint and unsaved-switch protection.

Calendar data starts blank; frozen roster/categories/grid/players/picks authoritative. Save/validate/publish and immutable per-revision history under calendar_result_*; publication does not apply budgets. Next confirmed cutoff preferred, provisional warned if needed; final-event changed republication blocked pending agreed correction boundary. 263 passing/six pending plus fresh isolated Firestore save/review/publish concurrency/history and local access/legacy preservation checks. No owner draft/publication created; local server restarted.

Next: route calendar publications into general engine review/application with preserved predecessor state and actual ranking inputs, plus calendar player-facing results/standings feed. Do not reuse first-event rehearsal baseline totals or synthetic zero BTCC points as real later-season history. Independent checking-pack/PDF binding and production scheduling/deployment still pending. Real opening gates stay disabled/unconfirmed until readiness is complete.

### 6 December — D88 calendar publication player views

Published-results service now accepts (identity,eventId), route passes authenticated identity plus optional event query. Real accounts default via runtime/current_event; known example accounts retain default example. Calendar reads require matching valid cutoff/publication and return the shared view DTO with example:false, viewerId, eventNumber, frozen picks/EP. Explicit unpublished calendar never falls back. publication-client pins optional URL event. Results/Standings distinguish actual calendar event vs fictional example, default own row; Paddock displays matching calendar publication card/link. 268 passing/6 pending, diff check clean. No owner data mutation or actual calendar publication. General calendar engine review/apply/recovery is still outstanding; require authentic prior state/ranking inputs. No manual test requested for unready real events.

### 6 December — D89 next owner test: calendar engine review/save/reload

User requested all autonomous work until testing required. Completed real-calendar engine model/service and Admin Step4 review UI, preserved engine rules/names on new event contexts, versioned BTCC-points input, cumulative championships/history/predecessor guards, protected budgets, immutable save/read with original engine-start checkpoint and noncompounding correction. Main API /api/2027/admin/calendar-engine?eventId=...&runId=... supports GET, save-ranking/save-review only. Actual calendar apply/recovery/source sync is NOT implemented; previous applied-state reader contract exists for next slice. No owner data/readiness/event mutations.

276 passing/6 pending; separate actual Firestore save-once/correction verification. Main preview2028 session43834; owner test preview2029 session71360; separate test Auth9101 session11815. Owner test project demo-btcc-2027-review-g0ogtj. Account admin@example.test / Example2027!, UIDp/admin true, own season record. Sign-in2029/account.html?backend=emulator; Admin2029/admin.html?backend=emulator#weekend → Step4 Calendar event engine review → Load calendar events →153points →save →refresh/signout/in →load/reload saved review. Test preloaded ranking/results but no saved engine review. Lime fictional test banner. Main Alex/Admin on9099 unchanged. Own test Auth must run with same default project (password endpoint ignores API key project); do not point test client at shared9099. Local project helper allows only main demo or demo-btcc-2027-review-*; test runtime rewrites project/Auth9101 and HTML banner. Separate project data remains on8085. firebase.2027-review-emulators.json persists restart config. Seed test script create-only/new project, refuses main. Tests verified browser SDK Auth + own Firestore read + HTTP feed/review, no screenshot available. See docs/2027-calendar-engine-testing.md for exact scope/restart limitations. Pause for owner's review/save/reload test before application build.

### 6 December — D90 owner refresh passed; next test is Step5 checkpoint application

Owner confirmed review works after refresh. Recorded as refresh verification only. Added apply-review action to calendar engine service, integrity-checked state/application ledger/saved-run reads, optimistic state fingerprint, exact current saved calculation, immutable before/after applications, replacement from original start and idempotent retries. Final changed reapply held pending policy. New calendar-apply-admin.js mounted Step5, listens Step4 saved/current selection; load/show proposed vs applied, apply, retry, refresh. Role-loss/changed inputs/publication invalidates. No source player/driver/profile or next-event preparation/public standings/Pot writes. Full calendar recovery still outstanding. 284 passing/6 pending, real Firestore project review-880hs3 verified apply-once153→corrected138, original1000p start, repeat unchanged/prior preserved. Owner project g0ogtj remains unapplied, saved review retained.

Next owner test: same2029 test site admin@example.test / Example2027!. Refresh Admin → Race weekend → Step4 load calendar events → Step5 Apply saved calendar engine review → Load saved review and checkpoint →153 → Apply reviewed checkpoint → click again Already applied →refresh/reload and compare. No new data entry needed. Detailed scope/evidence in docs/2027-calendar-engine-testing.md. Pause for this test before source/next-event adapter work.

### 6 December — D91 owner application verified; next test is Paddock checkpoint display

Owner confirmed153 points and£10.22 did not double/change on refresh. Added read-only own season-status service/API with preserved-state/run/ledger/cutoff checks, current event applied state or immediate predecessor, no fixture/profile fallback and no raw private inputs. New season-status-client.js (visible60s/focus with auth-generation guards) and paddock-season.js update actual championship position/points/progress, scored hero when same event, explicit next-event budget and collapsed nine own tables. Original locked entry/context untouched. Revised published-but-unapplied results mark pending, hide stale next amount. Next event's selection-needed hero stays intact. Compact panel after home-main-grid preserves prominent News/Pot. Main dashboard renderer emits UI event so cached season metrics survive its1s clock, without extra1s server reads. Known local examples preserve legacy source account display and get no calendar fixture totals.

293 passing/6 pending, integrated service→Paddock correction153→138 focus refresh, original profile1000p/selections unchanged. Owner project g0ogtj HTTP summary153/1022p/nine tables verified read-only; no application/reset/owner-data changes by tools. Main preview2028 session83178; separate owner preview2029 session65769; Auth9101 session11815. Owner next test same2029 Paddock should show153 points, championship1, Your season £10.22 explicitly for next event Brands Hatch Indy; locked picks still visible; refresh same. Native screenshot unavailable. Wait for this visible end-to-end test. Next-event source/preparation adapters, full cumulative league standings, account-profile summary connection and calendar recovery remain outstanding. No real readiness or production changes.

### 6 December — D92 Paddock refresh approved; next test is account/profile consistency

Owner confirmed Paddock figures remain after refresh. Account.html now loads season-status-client before connected-account; connected-account extracts renderSeason helper and uses own applied feed for calendar profiles rather than stale source points/budget. Shared season-status DTO adds own frozen SLD selected/name/locked (null if player absent from current cutoff, no invented reset). Profile shows153 points, position1, next Brands budget£10.22/base/Boost, and Driver1 ·locked. Pending corrections hide old budget values; loading/error/waiting have no source-zero fallback; explicit example response preserves labelled legacy values. Sign-out clears private profile DOM/name/email/form. Name editing stays read-only. Source player/driver data, original locked entry, applied state and readiness unchanged.

296 passing/6 pending; actual2029 own status read verified153/1022p/Driver1 locked. Main preview2028 session70283; owner preview2029 session69967; Auth9101 session11815. Owner next test: same2029 site top-right My profile (or account.html?backend=emulator), check153 points, next-event£10.22 and Driver1 locked SLD, refresh. No new data entry. Await this visual check; no need to rerun engine/apply. Full cumulative league standings, next-event source/preparation adapters and calendar recovery still outstanding. All files/progress saved locally, no production operations.

### 6 December — D93 profile present approved; next test is full-player cumulative Standings

Owner confirmed all values present in profile; no separate profile refresh/sign-out claim. Added fullStandings server-only mode to validated own-status service, GET /api/2027/season-standings, nine player championship tables from applied state. Public stable hashed aliases instead of raw Auth UIDs; no budgets/picks/private engine inputs. Cumulative + movement from pointsBefore; Event1 movementnull. Explicit season view query (backend=emulator&view=season), new season-standings.js, legacy standings-connected skips this mode. Shared SeasonFeed accepts endpoint option. Connected-account navigation chooses season mode for calendar players, preserves example/event routes; profile/Paddock full-season links added. Cached categories/search/Findmyrow, pending recalculation label, private clear on auth/error, return-to-Results championship preserved. Latest applied state only; historical checkpoint selection and team championship view not wired yet.

302 passing/6 pending, three-player tied-score fixture tests and real predecessor/captured-history two-event accumulation. Actual owner HTTP nine tables/own153 rank1/private omission/401+405 verified, Paddock153/1022 unchanged. Owner fixture still one player; no data mutation. Main preview2028 session34602; owner preview2029 session64985; Auth9101 session11815. Next owner check: refresh current2029 page to load nav update → Standings, or standings.html?backend=emulator&view=season. Overall own153/rank1, switch category/back, Find my row, refresh. No new grid/player inputs. Await this test before next-event/source adapters, cumulative historical/team views or calendar recovery. Files saved locally, no production operations.

### 6 December — D94 standings approved; next test is saved next-event preparation draft

Owner confirmed standings/category points all working as expected. Built calendar-next-event-service.js and Admin Step6 calendar-next-event-admin.js. Source event GET/POST /api/2027/admin/calendar-next-event?eventId=... computes proposal from exact applied state/current pub+ranking/cutoff/run/application checks. Fresh next base/TDV/PPV/EP and unchanged-grid tiers, applied player budgets/temporary team-bonus target, permanent SLD, two captured event histories for ordinary repetition (predecessor snapshot fingerprint linked). Clears prior Underdog. Versioned private calendar_next_event_drafts/{nextId} and immutable revisions, exact save idempotence/CAS/tamper guards, regenerated corrected proposal without compounding. Blocks opened/locked/past-cutoff draft replacement. No next event after Event10.

Scope carefully: proposal persistence only; does NOT yet feed actual Step1 roster/enrolment/sealed event, change master players/drivers, confirm participants, open entries, update current runtime reference or mutate applied/public standings/Pot. Reviewed confirmation/changed-grid/real participant adapter is next after draft verification. Same-grid assumption and unknown timetable explicit. No owner original data altered; owner2029 proposal left unsaved for manual test.

309 passing/6 pending, seven focused next-event tests after prior-history guard. Real Firestore review-khpccl concurrent draft save once,1022p/15drivers/Elite3/reload, old1000p source/applied state unchanged. Actual owner HTTP preview Event2 Brands1022p/tier3-4-4-4/permanent SLD verified, applied153/1022 unchanged. Main preview2028 session46976; separate owner preview2029 session19142; Auth9101 session11815.

Next owner test: same2029 Admin → Race weekend → Step6 Calendar next-event preparation → Load calendar events (defaults Donington source) → Event2 Brands,£10.22,Elite3 High4 Middle4 Low4. Save next-event draft, refresh/reload and compare. No participant entry or submissions opening needed. Await this draft test before participant/sealing adapter; do not silently seed actual/main source data. Full calendar recovery and cumulative historical/team views still outstanding. All code/decisions saved locally, no deploy/push/production changes.
