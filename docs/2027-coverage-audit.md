# 2026 → 2027 coverage audit

Reviewed 30 October 2026. This is a source-code audit of the current 2026 implementation against the local 2027 previews. It is not a live production-data, security or real-device acceptance audit. No site or database changes were made as part of the review.

## Main finding

The main player destinations now have visual previews, including Admin. We have not missed another obvious main navigation tab, but there are useful features inside the old pages that have not yet been designed or carried forward. Detailed admin tooling also remains largely unbuilt, not merely disconnected.

Follow D15: finish the missing visual/interaction journeys before authoritative live integration. This report identifies gaps and recommendations, not approval to carry every 2026 rule into 2027.

## Coverage by destination

| 2026 area | 2027 coverage | Remaining work |
| --- | --- | --- |
| Home and late-season battles | The Paddock: scenario-based actions, personal context, rivals, prominent News/Pot, event history and destination links | D23 combined last-results/next-selection presentation is not yet reflected in the manual scenario preview. Automatic event/account transitions await wiring. Final-round and season-complete states need design. |
| Submit / selection | My Garage: tier/count/budget checks, Elite premium display, EP total, repetition example, mobile summary, review and local draft | Event 1 SLD choice and permanent display; actual submission receipt, edit/resubmit and missed/locked/no-entry cases; personalised budget/boost/deductions; final price-rule interactions. |
| Player information within Submit | Account preview: name, team, position/points and no-SLD fixture | Full personal season summary, championship journey, events entered/missed, wins/podiums, average/best scores, selection history and budget history. |
| Sign-in / registration | Header controls and example sign-in/profile states | Real sign-in, new-player registration, password-reset flow, account errors and season enrolment. Current reset/register actions are explanatory placeholders. |
| Drivers | Search/tier filters, adjusted prices, EP/trend/position, current points in profile, recent example results and historical 2026 context | Current selection counts/popularity, points per selection, on-track best/lowest classified race finishes, podiums, fastest laps and richer season history. Decide which belong in expandable profile detail rather than the main grid. |
| Results | Personal summary, prediction comparison, player/session ranks, drivers' points and finishes, championship/Pot discovery | Official result source links; live/provisional/partial results presentation; final scoring/ties; actual SLD/adjustments; data/error/privacy/spoiler behaviour. |
| Standings | Player championships plus Fantasy Teams, personal target, gaps/movement, search and Find my row | Real data, final ties, accessible live updates; any additional driver-championship presentation beyond current driver positions; team membership/member contributions. Qualifying rename and Forever Forward category are present, not their live engines. |
| Pit Stop Pot | Dedicated visual with weekend totals, winners, personal highlights, pending state | Final 2027 draw rules; applicable rollover/current pot, season winnings leaderboard and full round history. Preserve 2026 Pot history without copying 2026 mechanics into 2027 automatically. |
| News / How to Play | Featured/searchable articles, categories, reactions, compact help | Final full rules/help reference, actual publishing and authenticated reactions. Sample News dates/content are not a real publication feed. |
| Season Stats | Some driver history and venue/event comparisons | Full player season-review archive is missing from the 2027 experience. Existing 2026 Season Stats covers championship journey, sessions, picks, SLD/Star Drivers, budget, consistency, specialist tables, teams and Pot earnings. |
| Player Vote / questionnaire | Mentioned in Admin records area; original pages retained in 2026 | New player-facing voting/feedback UI only if needed. Existing 2027 rule vote is still in the original site; no replacement has been designed. Private responses must remain protected. Do not assume a permanent navigation tab is required. |
| Admin | Grouped overview, example workflow, submission tracker, role-state examples and publication-review dialog | Detailed event/results forms, driver/player management, team assignment, scoring/pricing/budget/EP runs, rebuilds, exception handling, News/Pot publishing, exports, private reports and trophy tools. Almost all operational controls are intentionally disabled. |

## Recommended remaining visual work

1. **Personal season area.** Give players a useful home for their championship journey, past event entries, selections and budget/boost history. Suggested access is from My Profile and The Paddock, rather than adding another crowded top-level tab without review.
2. **Event 1 SLD journey.** Preview no-SLD, selecting/changing before cutoff, permanent selected SLD after cutoff and permanent no-SLD. Keep budget/tier treatment undecided until agreed; do not import 2026's +10% automatically.
3. **Budget detail.** Restore visibility of base budget, boost, deductions and available spending money, with a compact breakdown in My Garage/profile. Whether penalties/deductions operate the same way in 2027 is still a rule decision.
4. **Archive / season review.** Design an obvious route to the preserved 2026 season and complete player statistics, separate from 2027 live totals. Include final results/standings, teams and Pot history. Driver snapshots and a fictional personal event comparison are not a complete browsable archive.
5. **Team detail and extra driver stats.** Consider expandable information for team membership, member contributions, driver popularity, race best/worst, podiums and fastest laps. These existed in 2026 but are not all visible in current previews.
6. **Lifecycle and help states.** Complete the combined previous-results/next-entry dashboard, season start/end, no previous season/new player, no entry, empty categories, loading/failure and spoiler presentation. Add final rules/help as a dedicated readable reference when rules are settled.
7. **Detailed admin workspaces.** Review concrete input/review forms within the approved groups, including clear target season/event and correction/rebuild history. A grouped menu is not a functional replacement for the existing admin tools.

## Things intentionally awaiting decisions

- Starting budgets/boost allowances and how deductions or missed-submission penalties should work.
- SLD pricing, scoring and how it counts towards driver/tier limits; its Event 1 timing/permanence is agreed.
- Final Elite premiums and their interaction with SLD or other adjustments.
- Whether Form Star is replaced and whether/how Underdog/community voting continues.
- Tier ranking, reassignment timing, tie handling and Event 1 treatment. The old 2026 instructions explicitly gave Event 1 free choice; do not silently assume that old exception or a replacement without an explicit 2027 decision.
- Forever Forward scoring and the final qualifying system.
- Pot contribution, prizes, draw/rollover mechanics and exceptional payouts.
- Fantasy Team membership/captains/team-selection features, award rules and feedback/voting plans.

## Data and integration findings

- Root-level 2026 competitive collections are still used by the old application; the new foundation targets `seasons/2027`. No live migration has occurred.
- The verified Firestore backup is useful for recovery, but Authentication accounts, Storage assets, deployed indexes/permissions and other project configuration require separate handling when applicable. Copies of local rules/config are not proof of deployed state.
- Example identities need a deliberate mapping before importing real data. The preview uses `dan-lloyd`, while the final driver snapshot uses `daniel-lloyd`. `mikey-pearson` has no matching 2026 snapshot; this may correctly represent a different/new entrant. Do not fuzzy-match identities or treat absence as zero history.
- Browser drafts are not submitted teams. The example account role/status and Admin role selector are not access control. Signed-out pages still show labelled Alex fixtures.
- Dashboard moments and separate page fixtures are demonstration contexts, not a consistent live event state machine. D23 requires separate completed-event and upcoming-event identifiers.
- The public historical reference includes allowlisted driver event fields only. Never publish the raw full-history export, backup directory, service key or private questionnaire/vote responses as archive assets.

## Navigation / maintainability observations

- The 2027 top navigation now has many destinations and differs slightly by page. Finalise a consistent desktop/mobile navigation pattern, potentially placing historical/help/profile links in secondary navigation, without hiding the primary journeys again.
- The theme comparison bar, role examples and manual dashboard controls are review tools and should not become normal player controls unless specifically requested.
- The 2027 tests currently run via explicit Mocha commands; the default `npm test` scripts do not include the new `2027-*.test.js` or foundation suites. Add a clear project test command/CI coverage before wiring work.
- The mobile preview wrapper has grown as per-page inline branches, and the former shared `results-detail.js` still contains superseded standings/Pot rendering. Consolidate this duplication when stabilising the previews.
- Duplicate older source/test files with ` 2` names should not be treated as separate features to migrate.

## Checks performed

- Reviewed original navigation, Submit/player season panels, Drivers, Results, standings, Season Stats, News, Pot, post-season hub and the principal Admin managers/engine controls.
- Compared them with current 2027 HTML/JS and D01–D27.
- Checked **222 static local HTML references** for source-file existence: none missing. This is not a runtime/API or complete URL/hash-route check.
- Ran current 2027, foundation and existing-site regression suites: **93 passing, one emulator-only test skipped**. This does not prove live parity, permissions, scoring correctness or browser/mobile accessibility.

## Suggested next step

Review a **personal season-history area**, reachable from the account/profile and The Paddock, then the Event 1 SLD journey. These fill the clearest player-facing gaps without disturbing the layouts already reviewed. Decide the final archive navigation alongside that work.

## Progress since this audit — 31 October 2026

- Personal season-history visual (progress, picks and budget snapshots) is implemented and owner-approved; it still uses fictional data.
- Event 1 SLD lifecycle preview is implemented for review, with permanent selected/no-SLD after simulated cutoff; live pricing/count integration remains open.
- A public 2026 archive now exposes the existing full player season reviews, final player/specialist/team/Pot-earnings tables, frozen driver stats and event driver points. Detailed original individual entries, official results and full Pot round history are not yet migrated. Private export/backup data remains unserved.
- Confirmed 31 October poll decisions are in `2027-confirmed-rules.md`; those supersede pending-policy statements in the dated audit above without resolving every calculation detail.
