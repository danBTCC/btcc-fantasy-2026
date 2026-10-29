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

## Driver selection experience — 26 October 2026

`season-2027/selection.html` adds an interactive player selection demonstration. It uses a separate, clearly labelled example £10 budget, four-driver limit and eight illustrative driver prices/entries. These are developer-selected preview fixtures, not agreed 2027 values and not copied into the real draft configuration.

Players can search/sort, add/remove picks, see remaining budget, review a valid example, save it in local browser storage and reload it. Invalid or over-budget examples cannot be reviewed/saved. Saved examples are scoped to a versioned example event and never become submissions. Clearing removes both in-page picks and the saved example draft. Unsaved changes trigger a navigation warning. SLD, Star Driver and boost controls remain deferred until rules are agreed. There is no Firebase connection.

The model and UI tests cover integer-pence spending, count and budget limits, invalid saved data, searching without losing picks, review and browser-draft persistence. The 2027 starting configuration remains unset, and the pre-season dashboard still correctly states that live selections are closed.

## Mobile selection summary and driver context

Below 850px, the existing summary becomes an off-canvas right drawer accessed through a fixed lime tab. The same summary DOM is used on desktop and mobile; there are no duplicate selections or budget calculations. The closed drawer is inert, and the open drawer provides modal semantics, a focus loop, Escape/outside-tap/close controls and body scroll locking. The native review dialog can open above it. Desktop retains the sticky summary.

`season-2027/mobile.html` embeds the selection preview in a 390px iframe for owner review from a desktop browser. Real-device and browser visual checks remain outstanding. Driver cards include illustrative EP, EP change and championship rank. These do not modify the unagreed live season settings.

## Mobile summary comparison

The bottom banner is now the default mobile selection treatment: spent, remaining and illustrative selected High/Middle/Low tier counts, with an expandable bottom-sheet summary. The `?summary=tab` selection URL preserves the side-tab/right-drawer variant. `mobile.html` offers both options for review. Selection state, storage and review logic are shared between them. Tier allocations are preview fixtures only; there are no agreed tier limits.

## Selection tier rules — 26 October 2026

The previous four-driver demonstration is replaced by validation of 3–6 drivers, Elite 0–1, High 1–2, Middle 1–2 and Low 1–3. Elite is separate from the compulsory High tier. There are 15 illustrative drivers allocated 3 Elite / 4 High / 4 Middle / 4 Low, matching the supplied distribution for 15 active drivers. The £10 budget, prices, allocations, metrics and history remain examples. No Elite percentage premium is applied.

Cards explain unavailable drivers and exhausted tier limits. Adam Morgan provides a static example of two prior consecutive ordinary-driver selections; choosing him is rejected by the model as well as disabled in the UI. There is no live-history fetch yet. The same model checks tier and overall limits on review and save. A sidebar shows per-tier requirements, and mobile tier counts are ordered E/H/M/L. The draft key and saved payload version are now v2 so earlier four-driver examples are not silently carried into the new prototype.

SLD locking/selection, its count/tier treatment and its pricing are not implemented here. Those must be settled before enforcing a permanent SLD alongside these event picks.

## Elite price presentation — 27 October 2026

Elite cards now show the base price struck through, a percentage badge and the adjusted price. The demonstration uses provisional 6%/4%/2% rates for Elite positions 1/2/3 and rounds integer-pence prices to the nearest penny. Ash Sutton's example £3.10 becomes £3.29. The model retains the base separately and computes the selection price once from it, avoiding compounded premiums. Sorting, budget validation, mobile totals and review all use that adjusted price. Non-Elite cards retain their ordinary price.

This replaces the earlier base-price-only Elite preview; it does not settle production pricing or change Firebase. Tests cover all three premiums, no premium outside the applicable Elite positions, visual strike-through and consistent adjusted costs through review.

## Results prototype — 27 October 2026

`season-2027/results.html` is the proposed results experience, using entirely fictional fixtures from `results-data.js`. It defaults to the highest-numbered scored example, with Your result / Players / Drivers views, expandable session scores and driver finishing positions, player highlighting, event switching, an upcoming-event empty state and separate cumulative standings. Driver and player event totals are computed from consistent example session values. No score calculation policy is inferred for production.

Both selection and the dashboard link to Results in main navigation. The phone preview is `mobile.html?page=results`. Tests cover default event, totals/ranks, view switching, detail visibility, championship navigation and pending-event stale-data removal. No live Firebase access or historical source changes are made.

## Results context additions — 27 October 2026

The personal results view compares an explicit example pre-event predicted total with actual event points, supporting above/below/exact/missing states. Player session boxes now include fantasy finishing ranks computed from all players' points in that session; ties share rank and skip subsequent positions. On-track driver finishes remain separate in driver detail. Production integration must snapshot predictions with entries and use authoritative player event/session scoring and the final tie policy.

## Compact championship and prize discovery

The overall callout on Results contains closed-by-default championship changes with links to `standings.html?event=…&category=…`. The individual category snapshots and full example standings agree on the sample player's points/rank. Fantasy Teams is separated beneath player categories. The small Pot card links to `pot.html?event=…`, with complete and pending fixtures. Both dedicated pages share `results-detail.js` and preserve weekend context via query parameters when returning to Results. Detail pages contain explicitly fictional complete tables/draw fixtures; they are not populated from live collections or private exports.

## Dedicated standings experience — 28 October 2026

`standings.html` now uses its own `standings.js` and `standings.css`, replacing the basic standings branch of the shared detail-page renderer. Pot still uses `results-detail.js`. Standings supports category/event selectors, overview metrics, ranking gaps, movement, search and Find my row, with responsive gap placement. The shared result fixtures and per-category snapshots remain the source of the illustrative data. Previous order is generated coherently around the fixture's previous personal rank; it is not derived from real historical results.

The next-target metric states points needed to match the next strictly higher-scoring entry, not to guarantee a position gain. Missing prior position produces unavailable movement. Pending events clear the table and hide overview cards. Search retains full-table ranks. URL context survives category/event changes and return links to Results. `mobile.html?page=standings` is the phone-sized preview. Automated tests cover these interactions, ties, unknown links and pending data; controlled browser visual verification remains outstanding.

## Dedicated Pot experience — 28 October 2026

`pot.html` now uses dedicated `pot.js`/`pot.css` rather than the earlier shared detail renderer. The page displays weekend personal winnings, aggregate published prizes, draw count, winner cards and own-prize highlights based on example winner IDs. Event changes preserve the return link to Results and clear stale cards and amounts on pending/unavailable events. Zero personal winnings on a completed draw remains distinct from no published winnings. No real prizes or transactional actions are connected. `mobile.html?page=pot` provides a phone-sized preview. Tests cover the fictional sums, highlights, completed/pending/no-win/unavailable states and event context.

## Drivers experience — 29 October 2026

`drivers.html` / `drivers.js` / `drivers.css` provide a grid and modal profiles. Filters combine search and tier; sorting covers position, EP, prices and names. Example 2027 metrics/prices come from the selection model; recent fictional scores come from the Results fixtures. Each profile's historical section reads the immutable final 2026 snapshot by stable driver ID and handles no matching record explicitly. Illustrative price history is labelled and does not affect pricing calculations.

Selection links use `selection.html?driver=…`, which pre-fills search without adding a pick, replacing a saved draft or changing budgets. Profiles close with native dialog behaviour and restore focus. Drivers is now discoverable from the main player-preview navigation. `mobile.html?page=drivers` provides the phone-sized review surface. Tests cover filtering/sorting, Elite price consistency, profile history separation, missing records, close focus and selection routing. Browser visual verification remains outstanding.

## News preview — 29 October 2026

`news.html`, `news.js`, `news.css` and `news-data.js` add a labelled example news feed. One featured update is separate from the remaining articles, but all participate in search/category filters. Full articles use a native dialog and restore focus on close. Four familiar reaction types are retained as local examples, with one reaction per article, switching/removal and versioned browser persistence. No publication, messaging or Firebase writes occur. Help text uses the recorded working selection/SLD decisions and explicitly leaves outstanding settings undecided. `mobile.html?page=news` is available for review.

## Home dashboard proposal — 29 October 2026

The original static `page-home` section is replaced by a dedicated dashboard presentation using `dashboard.js`/`dashboard.css`. Existing driver history, event-history comparison and calendar routes remain in `index.html` under `player.js`. Dashboard assets reuse the selection model, Results fixtures and News fixtures. Five preview moments demonstrate changing calls to action and personal snapshots; these are explicit in-memory scenarios, not inferred live state or local-draft submission status.

Latest-result points, prediction difference, championship gap and Pot winnings reuse the scored Results fixture. The pre-weekend view uses illustrative before-event personal figures and an example nearby-rival group; the separate live standings integration remains outstanding. An illustrative confirmed selection uses the model's adjusted prices and EP. Pre-season has zero points, no position and no entry. The archive/venue card is hidden pre-season, and there is no editable late-season SLD control.

News links use `?article=…` and the News page opens that article without changing reactions. Preview moments write no selections or account records. `mobile.html?page=home` provides the phone-sized review. Tests cover each moment, state clearing, CTA destinations, shared result totals and article routing. Browser visual verification remains outstanding.
