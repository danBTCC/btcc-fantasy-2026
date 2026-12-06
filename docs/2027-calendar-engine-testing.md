# Calendar engine review — owner test

6 December 2026. Owner confirmed the saved review works after refresh. The next owner test is applying the saved calendar checkpoint, repeating it and checking reload persistence. Existing fictional engine/recovery rehearsals remain separate.

## Latest test — apply the saved checkpoint

Use the same separate test site and login below. Refresh Admin to load the new controls.

1. In Step4, open Calendar event engine review and click Load calendar events to select the existing saved Donington review.
2. In **Step5**, expand **Apply saved calendar engine review**, then click **Load saved review and checkpoint**.
3. Confirm the reviewed championship total is **153**, then click **Apply reviewed checkpoint**.
4. Click it again: the message should say **Already applied**, with all values unchanged.
5. Refresh, repeat loading in Step4/Step5 and confirm the applied points/budgets still match.

No new results, championship points or grid data need entering. Owner's saved review is retained and was not applied by the agent. This applies a separate calendar engine checkpoint only; connecting next-event preparation, source profiles and player-facing season totals remains further work. It does not change the Pit Stop Pot. Owner application/repeat/reload test pending.

## Open the separate test

- Sign in: http://127.0.0.1:2029/season-2027/account.html?backend=emulator
- Email: admin@example.test
- Password: Example2027!
- Admin: http://127.0.0.1:2029/season-2027/admin.html?backend=emulator#weekend

The lime banner must say **ISOLATED ENGINE TEST**. This project contains fictional drivers, simulated event dates/results and example BTCC championship totals/source links. It is not evidence of official results or a confirmed 2027 grid. It is separate from the main local site on port2028.

Under Race weekend → **4. Preview scoring**, expand **Calendar event engine review**:

1. Click **Load calendar events**. Donington Park/Event1 is selected, and its review should load. Points/source inputs are already supplied for this test.
2. The Overall championship row should show **0 before, 153 weekend, 153 after**. Review the budget table and expand driver values/tiers.
3. Click **Save immutable review**.
4. Refresh or sign out/in. Open the same panel, load events and click **Reload saved review**. Check the figures remain the same.

Saving this review does not apply budgets, driver prices, cumulative points, next-event rosters or Pot payouts. Application is now available separately in Step5 above. Owner confirmed refresh persistence; sign-out/in was not separately reported for this test.

## Implementation

Calendar cutoff records opened after this change preserve engine rule version, starting values, driver engine/PPV table, tier allocation and player budget/Boost rules. Explicit driver first names/surnames are required at participant confirmation and included in the sealed roster. Older snapshots lacking these inputs are blocked, not rewritten or supplied with current/rehearsal defaults.

The engine consumes only the matching published calendar revision. Actual BTCC championship totals are entered separately as a versioned ranking pack, with a source URL. URL validation does not verify the document independently. Republishing requires reconfirming these inputs against the new publication revision.

Event1 starts with zero championship history and agreed fresh player budgets. Later events require a valid applied predecessor checkpoint; calendar checkpoint application now exists, while source/next-event preparation adapters remain outstanding. They retain cumulative Overall, all seven standalone, Forever Forward and team totals, and driver weekend-position history. Preserved base values/budgets/Boost/team bonus must match the prior state; missing data blocks calculation. New/returning-driver and late-player lifecycle exceptions still need their reviewed preparation adapters.

Calculation/saving does not modify source player/driver records. First save preserves an immutable engine-start record. Saved reviews retain exact inputs and outputs/hashes, reload after restart and are idempotent for identical inputs. A result correction recomputes from original starting inputs and creates a separate review; it does not compound the old calculation or delete it. A changed predecessor after start preservation blocks the event chain for review. Next-event cutoff applies to saves; provisional next cutoff is labelled. Final-event correction/recovery policy remains undecided. Proposed next tiers assume the current active grid; actual next-event roster changes must be reviewed separately.

## Automated evidence

276 passing / six pending after this slice. New tests cover Event1 reset, cumulative two-event calculation using an explicitly synthetic applied predecessor, driver history, missing submissions, correction153→138 without compounding, version conflicts/concurrent save once, access/identity/deadline/tampering guards and browser DOM save/reload/sign-out clearing. Production hosting, scheduling and rule deployment were not tested or performed.

Fresh Firestore verification project `demo-btcc-2027-review-9zbyyo` executed concurrent saves once, correction153→138, unchanged original engine-start checkpoint and retained old review; base budget remained1000p and no applied state was created. This project is separate from the owner-facing test.

Owner-facing project `demo-btcc-2027-review-g0ogtj`: verified Auth login through9101, authenticated own-player Firestore read, HTTP review153, published feed, fixture banner/runtime project, asset allowlist and unauthorised/private-file denials. No owner review has been pre-saved or applied. Native browser screenshot verification was unavailable; DOM tests passed. Main owner Alex/Admin records, Test Driver3, calendar events and readiness flags were not changed.

## Local restart information

Main preview remains2028, Firestore8085 and main Auth9099. The separate owner test uses preview2029, its own project in Firestore8085, separate Auth9101/hub4408/logging4508. Main `.firebaserc` remains unchanged. No credentials/private backups are served by either preview.

Start the separate Auth emulator with the repository config, keeping the main emulators running:

```sh
node node_modules/firebase-tools/lib/bin/firebase.js emulators:start --only auth --project demo-btcc-2027-review-g0ogtj --config firebase.2027-review-emulators.json
```

```sh
BTCC_PREVIEW_PORT=2029 BTCC_2027_ENTRY_API=1 BTCC_2027_EMULATOR_PROJECT=demo-btcc-2027-review-g0ogtj FIRESTORE_EMULATOR_HOST=127.0.0.1:8085 FIREBASE_AUTH_EMULATOR_HOST=127.0.0.1:9101 node tools/preview-2027.js
```

If Auth9101 is restarted without import, its test login needs restoration; do not reset Firestore or reseed existing saved reviews. A fresh test can be created with `tools/seed-2027-calendar-engine-test.js` only in a new `demo-btcc-2027-review-*` project, with Auth9101 started for that same project. Seed refuses an existing season and never targets main demo/production. The initial shared-Auth namespace for this test project was unused after finding that the password Auth endpoint serves its emulator's default project; the working preview uses the separate Auth instance. No existing namespaces were deleted.


## Calendar application evidence — 6 December

284 passing/six pending after application work. Exact saved/current review required, current-state compare-and-swap, integrity-checked current ledger/run, original input recomputation, immutable before/after application ledger and repeat idempotence. Current results/ranking/source changes invalidate old application controls. Application/save is locked at next cutoff; final-event changed reapplication is held for an agreed final correction policy. No source driver/player record, cutoff entry, publication or Pot writes.

Fresh Firestore project `demo-btcc-2027-review-880hs3` verified concurrent application once, reload153, corrected application138 from original1000p budget, repeat unchanged, previous complete state retained, source profile unchanged. Owner-facing test project was not applied or reset. Earlier applied checkpoint feeds a second-event test using its actual captured Event1 entry history; no cumulative zero-history substitute. Missing/tampered current application ledger blocks reads/reapplication. DOM tests exercise Step4→Step5 selection, exact load/apply/repeat/reload, stale edits/publications and role clearing.

## Latest owner test — Paddock reads the applied checkpoint

Owner confirmed Step5 application/repeat/refresh preserved **153 points and£10.22**. On the same separate test site, use the navigation to **The Paddock** (refresh once to load updated scripts).

- Season points **153** and championship position **1**.
- **Your season** panel below the entry/target area: **£10.22**, explicitly the next-event budget for Brands Hatch Indy. Expand championship tables to see nine own totals.
- Original locked drivers/entry remain visible. The next budget does not replace the historical entry budget.
- Refresh: figures remain the same.

293 passing/six pending. Source player budget remains1000p, and source profile points are not used as a substitute for applied totals. Own-player GET feed checks canonical cutoff/review/application history and returns no raw run/source/other-player entries. Pending revised publication hides the old next-budget amount until reapplied. Actual owner fixture HTTP verified153/1022p/nine tables, denied anonymous/POST; no state mutation. DOM/service integration verified focus refresh after a separate corrected application153→138 while preserving original entry/profile. Full league season-standings page, account-profile summary and next-event preparation adapter remain separate work. Owner visual Paddock check pending.

## Latest owner test — profile consistency

Owner confirmed the Paddock display remains after refresh. On the same separate2029 site, use the top-right account menu → **My profile**.

Check **153 season points**, **£10.22 next-event budget for Brands Hatch Indy**, and **Driver1 · locked** Season Long Driver. Refresh and confirm they remain. Do not re-enter results or apply the engine again.

296 passing/six pending. Profile reads the same own-player applied summary as the Paddock. Raw source player still has starting1000p/zero source points/null source SLD; those are not used as the actual calendar display. Frozen cutoff supplies the permanent SLD. Loading/error/waiting, pending corrected publication and explicit legacy examples remain distinct. Sign-out clears private profile fields. Read-only HTTP source verified owner153/1022p/Driver1 locked, with no competitive data writes. Profile edits, source/next-event preparation adapters and full cumulative league standings remain separate work. Owner visual/refresh check pending.

## Latest owner test — full season standings

Owner confirmed the profile values are present. Refresh your current separate2029 test page once, then choose **Standings** in the navigation. Alternatively use `/season-2027/standings.html?backend=emulator&view=season` on the same site.

- This should say **Season standings**, with **153 Overall season points** and position **1** for your highlighted row.
- Switch to another championship, then back to Overall; it should return to153 without refreshing.
- Try search and **Find my row**. Refresh and check the same figures remain.

The owner fixture currently contains one player, so one row is expected. No additional data entry or engine application is needed. Event-specific tables remain available from Results; they are separate from cumulative season totals. History/event checkpoint selection and team championship standings remain separate future work.

302 passing/six pending. Automated tests cover three players/ties, nine cached category filters, search preserving true ranks, focus on own row, privacy/sign-out, pending recalculation and two-event accumulation. Actual owner HTTP read verified nine tables/153/rank1, public aliases/no private inputs, anonymous/write denial and unchanged Paddock budget1022p. No competitive data or readiness changes. Owner visual standings/refresh check pending; native screenshot unavailable.

## Latest owner test — next-event preparation draft

Owner confirmed cumulative standings/category points work as expected. On the same2029 test site, refresh Admin and open **Race weekend → Step6 → Calendar next-event preparation**.

1. Click **Load calendar events**, using Donington Park as the source applied event.
2. Check the proposal is **Event2 Brands Hatch Indy**, budget **£10.22**, with **Elite3 / High4 / Middle4 / Low4**. Expand driver values to review the proposed prices/EP.
3. Click **Save next-event draft**.
4. Refresh, load it again and check the same values remain. Re-saving the identical draft should say already saved.

This is a preparation draft using the previous active grid, not confirmation of the next grid or players. It does not open submissions or create selections. The adapter that transfers the reviewed proposal into actual participant confirmation/sealing is the following stage; timetable/real-grid confirmation stays separate. Prior Underdog is not carried; permanent SLD and normal repetition restrictions are shown. No new real data needs entering for this test.

309 passing/six pending; tests cover fresh EP, exact tiers/base/budget/SLD, immutable/concurrent draft persistence, correction1022p→1017p without compounding, linked actual history for repetition, source/access/open/cutoff/tamper guards, Step6 UI save/reload/sign-out. Fresh Firestore project review-khpccl verified draft once/reload with unchanged source1000p and completed applied state. Owner project g0ogtj draft preview read-only verified1022p/tier3-4-4-4; deliberately left unsaved for this test, existing153/1022p remains unchanged. Native screenshot unavailable. Owner draft save/refresh verification pending.

## Owner verification and parked checkpoint — 6 December

Owner confirmed the latest Step6 draft save/refresh test and requested saving/syncing all work for the night. All requested tests through this stage are complete. No further manual test is pending now. Next build stage is the reviewed draft → actual participant confirmation/sealing adapter; this remains unimplemented and does not open submissions automatically.

Tonight's private review backup includes the applied state and saved draft;18 typed Firestore documents were restored/read back separately. See2027-local-connection.md for6December main/review backup and restore paths. Code/tests/decisions are saved in Git; private exports and credentials remain excluded.
