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
