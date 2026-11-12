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
