# 2027 decisions and agreed changes

This is the project record of decisions agreed with the league owner. Update it when a proposal or change is agreed, distinguishing agreement from implementation and deployment. Example numbers in previews are not approved game rules or starting values.

Entries below were recorded on 25 October 2026 from the rebuild conversation.

## Working process

- Save agreed proposals and changes here as part of the work, rather than relying on chat history alone.
- Keep implementation status current. If a decision changes, record the replacement and why rather than silently losing the earlier agreement.
- The league owner decides how the league should work and gives feedback on usable previews. The developer handles technical implementation, data preparation and tests.
- Use clearly labelled example data while developing. The owner does not need to enter player IDs or test rosters to review a preview.
- Pages, layouts and features can continue to evolve; approval of a preview does not freeze every detail.

## D01 — Build 2027 separately

**Agreed. Foundation implemented locally; no live 2027 deployment.**

Build a fresh 2027 season alongside 2026. Keep existing accounts and stable driver identities, but initialise new seasonal records. Player budgets, boosts, selections, SLD choices and points across every table do not transfer from 2026. Driver competitive values and accumulators also start at their agreed 2027 starting values. Preserve 2026 for historical statistics.

Specific budgets, prices, boost allowances, roster eligibility and 2027 game rules remain undecided. See [rebuild plan](2027-rebuild-plan.md) and [data foundation](2027-data-foundation.md).

## D02 — Preserve 2026 before making live changes

**Agreed. Firestore backup completed and locally verified.**

A custom local Firestore export was restored into an isolated emulator and checked. The owner has saved copies on their computer and in cloud storage. This is a Firestore document backup; Authentication accounts and Storage files are not included. Existing 2026 records remain unchanged.

## D03 — A new visual direction

**Direction agreed; final palette still open. Lime/yellow is in the local previews.**

Move away from the blue-heavy, repetitive look of 2026. The owner particularly likes the current lime/yellow accent and its visibility, but wants the option to explore other colours. Do not treat lime/yellow as a locked final brand decision.

## D04 — Event-specific historical comparison

**Agreed. Local example implemented; live personalisation remains to be built.**

When a 2027 event is open for submissions, the history card should refer to the corresponding 2026 event. For example, an open Thruxton event links to the player's previous Thruxton experience through **View 2026 event stats**.

Show:

- The player's previous driver picks, including their SLD.
- Total spending and individual driver prices where recorded.
- The saved player event total and each driver's contribution.
- The strongest drivers at that event, with top 6, top 10 or all drivers available.

Match circuit and layout explicitly. Explain missing historical prices, no previous entry or no matching event instead of inventing data. Keep historical values separate from 2027 totals and prices.

The current preview uses real 2026 driver event scores and an explicitly illustrative player selection, spending and combined driver score. It is not connected to a signed-in player's history or live open-event detection. The live player total must include the actual saved event scoring outcome, rather than assuming summed driver points equal that outcome.

## D05 — Before, after and current standings

**Agreed. Implemented in the local event comparison preview; live historical/player standings integration remains to be built.**

Add context showing:

- The player's championship position and cumulative points before the historical event.
- Their championship position and cumulative points after that event.
- Their current 2027 championship position and cumulative points, clearly labelled as the current season.
- A plain-language explanation of the historical event points and change in position where the records support it.

The discussed positions and points were illustrative only. The local preview now includes before/after/current cards, an explanation of the historical change in position, a pre-season/season-underway preview control, and a missing-standings scenario. All player standings remain clearly labelled examples. Before 2027 starts, show **Season not started** rather than inventing a position. Missing prior standings must be shown as unavailable; do not assume zero points or a rank when no snapshot exists.

## Next agreed work awaiting implementation

- D05: later connect the preview standings cards to saved historical standings and the authenticated player’s current 2027 standings.
- D04: later connect the comparison to the actual open event and the authenticated player's historical records.

These entries record product intent, not authorisation to publish personal data or change live 2026 records.

## Development update — 26 October 2026

Continued the player-experience prototype with a separate example driver-selection page: driver search/sort, adding/removing picks, a live budget summary, review and browser-only draft saving. This is available for owner feedback; its example £10 budget, four-driver limit, roster and prices are **not agreed league rules**. Real starting values and rules remain undecided. No new product decisions or live data changes are implied by this development update.

## D06 — Mobile selection access and driver-card context

**Agreed on 26 October 2026. Implemented in the local preview; mobile visual verification outstanding.**

Keep the desktop selection summary sticky on the right. The initial mobile proposal used a protruding side tab to open and close the summary without scrolling to the top. **That treatment is superseded by the bottom-banner decision in D07.** The tab displays pick count and remaining example budget. Closing the drawer preserves selections and the page's scrolling context. Provide close button, outside-tap and Escape behaviour with keyboard focus handling.

Add trend, EP and current position to driver-selection cards. Values are illustrative while the data/rules are undecided. For this preview, EP is labelled as expected points, trend demonstrates change in EP since the previous event, and current position demonstrates driver championship rank. Those precise metric definitions remain subject to owner feedback; adding the fields does not approve a particular 2027 calculation formula.

A separate phone-sized preview embeds the selection page at a 390px viewport for desktop review. It is a responsive preview, not a substitute for checking the final site on physical phones.

## D07 — Compare a bottom mobile banner with the side tab

**Agreed on 26 October 2026. Bottom banner selected for mobile; implemented in the local preview.**

Try a fixed bottom banner containing spent, remaining and selected tier counts, opening the full selection summary when tapped. Keep the D06 side-tab version accessible for comparison. The bottom banner is the current default mobile preview and opens a bottom sheet; desktop retains its sticky right summary. Reserve space below the page so the banner does not cover the last content, including phone safe-area padding.

Example High/Middle/Low driver tiers are shown on cards and counted in the banner. They are illustrative groupings, not approved 2027 tier allocations or selection constraints. The owner reviewed both treatments and selected the bottom banner as much better for mobile. This supersedes D06’s side-tab direction. Retain the sticky right-hand summary on desktop. The side-tab preview remains available only as an earlier comparison, not the intended mobile design.

## D08 — Optional SLD choice at Event 1, then permanent

**Agreed on 26 October 2026. Recorded for implementation; selection preview not updated yet.**

Offer the option to choose one Season Long Driver, or no SLD, as part of the Event 1 selection only. Before Event 1 locks, the choice remains editable. When Event 1 locks, the chosen SLD becomes permanent for the season. A player with no SLD at that point cannot add one at a later event.

After the lock, keep the selected SLD clearly visible to that player throughout the season, including later selection pages, as a permanent selection rather than an editable picker. Players without an SLD should see a clear no-SLD status, without a later option to choose one.

The Event 1 lock is the cutoff, not a player's first submission, first login or first event entered. Enforce permanence in the live data/write validation as well as the interface; a hidden picker alone is insufficient.

This decision specifies choice, timing, permanence and visibility. SLD pricing/premium, budget treatment, scoring, how it counts towards driver/tier limits and exceptional circumstances remain to be agreed; do not infer them from the example selection or 2026 rules.

## D09 — 2027 TDA / Elite working selection structure

**Supplied on 26 October 2026. Draft configuration and local selection preview updated; live enforcement remains outstanding.**

Use 3–6 drivers overall: Elite 0–1, High 1–2, Middle 1–2 and Low 1–3. Elite always has three drivers in its allocation, is optional, and does not fulfil the High minimum. Ordinary drivers remain limited to two consecutive event selections. The minimum Elite-containing team is therefore four drivers, with Elite plus High, Middle and Low.

See [2027 selection rules](2027-selection-rules.md) for the supplied 15–24 active-driver distribution table, rationale and outstanding details. Elite P1/P2/P3 premiums of +6%/+4%/+2% remain working ideas. Replacing Form Star remains dependent on poll results. These provisional elements must not be treated as settled pricing or silently enabled.

This supersedes the earlier four-driver demonstration. The local preview now validates 3–6 drivers, Elite 0–1, High/Middle 1–2 and Low 1–3, with separate Elite counts and an example ordinary driver unavailable after two consecutive selections. Its 15-driver allocation, prices, budget and selection history remain illustrative. Initial budgets, actual tier assignments, EP calculations, ranking/reassignment rules, SLD pricing and SLD tier/count treatment remain open.

## D10 — Show the Elite price adjustment explicitly

**Agreed on 27 October 2026. Implemented in the local selection preview.**

When a driver occupies an Elite top-three position, show their original price struck through, the premium percentage, and their adjusted selection price. Owner example: Ash Sutton, £3.10 struck through, +6%, £3.29. The adjusted price must also be used consistently for sorting, spending, remaining budget, selected-driver summaries and review.

The preview now illustrates the provisional P1/P2/P3 rates of 6%/4%/2%, rounded to the nearest penny; it no longer displays Elite at base price alone. This supersedes the earlier preview implementation note that no Elite premiums are applied. The visual treatment is agreed, while final rates, live ranking/reassignment rules and SLD pricing interactions remain provisional. The prototype's explicit Elite tier and example championship position determine the displayed premium; no live reassignment engine or production pricing was introduced.

## D11 — Selection Predicted Points total

**Agreed on 27 October 2026. Implemented in the local preview.**

Show the sum of selected drivers' EP as **Predicted Points** in the desktop/full selection summary and mobile bottom banner. Update it when picks change, including removal, clearing and restored drafts. Include it in the selection review too. Empty selections show zero; missing driver EP makes the total unavailable rather than treating missing EP as zero. Preview EP remains illustrative and is not a guarantee of scored points.

## D12 — Results layout proposal for review

**Requested on 27 October 2026. Local prototype built; final layout awaiting owner feedback.**

The owner found 2026 results buried and messy with three stacked tables. The proposed 2027 layout puts Results in main navigation, opens the latest scored weekend, and starts with the player's event points, event finish, championship position/movement and selected-driver detail. Separate Your result / Players / Drivers controls show one view at a time. Driver rows expand to reveal fantasy points and finishing positions together, rather than stacking separate driver tables. A separate championship view shows cumulative points after the selected event.

The prototype supports earlier weekends and a pending-results state and has a phone-sized preview. Every event result, player/pick and standings figure in this prototype is fictional and labelled. It does not introduce final scoring rules or change the 2026 site. Other championship categories, authoritative result links and live data remain future integration work. The selection-page design was accepted as a working layout; live SLD and other outstanding rule integration remain separate.

## D13 — Results prediction comparison and player session finishes

**Agreed on 27 October 2026. Implemented in the local results preview.**

On Your result, show how many points the player scored above or below their saved pre-event Predicted Points, plus both predicted and actual totals. Handle exact matches and missing predictions explicitly. Live integration must use the prediction saved for that entry/event, not recalculate it from current driver EP after the result.

In expanded Players rows, show fantasy finishing position alongside points in each qualifying/race box. These are rankings among fantasy players by that session's points, not the on-track positions of their selected drivers. Equal session scores share a rank in the preview; live tie policies need to match the league's agreed rules. Driver rows continue to show their on-track finishes.

Current examples show +23 points at Thruxton and −23 at Oulton Park. All figures are fictional.

### D13 layout refinement — 27 October 2026

Owner feedback: the actual-versus-predicted comparison was too prominent. Move it into the Event points metric card as a small supporting comparison (for example, +23 pts vs predicted, with the predicted total beneath). Remove the separate large comparison panel. Preserve above/below/exact/missing handling and an accessible descriptive explanation. Implemented in the local preview; this supersedes the prominent comparison layout, not the underlying D13 feature.

## D14 — Compact discovery of championships and Pit Stop Pot

**Requested on 27 October 2026. Local proposal implemented for review; final balance awaiting owner feedback.**

Results should offer a quick look and a descriptive route to dedicated detail pages without overloading the page. In The bigger picture, keep the overall summary visible and place other championship changes behind “See all championship changes”. Each row shows cumulative points, actual position and movement, linking to that category's full standings. Fantasy Teams appears separately underneath player categories.

Below, show a small Pit Stop Pot card with the player's weekend winnings (if any), draw-complete or pending status and a descriptive link to a dedicated draw page. Do not embed the full pot table on Results. Pending draws are separate from published race scores and must not imply zero winnings.

The prototype now has separate standings and pot pages preserving the selected weekend when following links or returning. All added rankings, category totals, team identity and prizes remain fictional example data, not approved prize rules or actual player outcomes.

### D12/D13 metric-card refinement — 27 October 2026

Owner approved the compact championship/Pot discovery layout, including its mobile presentation. Balance all three personal-result metric boxes with a shared divider and a small supporting statistic. Keep the prediction comparison under Event points. Replace “Among fantasy players” beneath Event finish with a result-history note (new season best, matched season best, previous best, or first recorded result where appropriate). Keep championship movement and show actual cumulative championship points beneath its divider. Implemented with fictional season history; do not claim a best result from current or future events or assume unavailable earlier history is complete.

## D15 — Page visuals and interactions before live wiring

**Agreed on 27 October 2026. Applies across the 2027 rebuild.**

Develop and review each page's visual layout, information hierarchy and example interactions first. Once the working layouts are settled, connect authentication, season-scoped data, authoritative rules and live workflows to their identified places. Continue to label example data and distinguish visual approval from completed live functionality.

The owner considers the Results visual layout settled for now, including the complementary three metric cards and compact championship/Pot discovery. The dedicated standings page is the next visual area to develop. Real data integration, final scoring/tie rules, saved predictions, official result links and real-device verification remain outstanding; visual approval does not imply those tasks are finished.

## D16 — Dedicated standings layout proposal

**Approved as the working standings layout on 28 October 2026, with the category updates in D17.**

Following D15, build the dedicated standings experience with example data first. Lead with the player's (or Fantasy Team's) position, cumulative points and points needed to match the next higher-scoring entry. Show category and after-event selectors, a highlighted personal row, points gaps, position movement, search and a Find my row control. Search must not recalculate ranking among only filtered rows.

On mobile, move the gap beneath each name so the table fits more comfortably. Keep every championship and Fantasy Teams in the category selector, and retain the selected weekend/category in links from Results. Add Standings to the dashboard, selection and Results navigation. Provide a phone-sized preview.

All ranks, gaps and previous positions are fictional fixtures. The points-to-match target must not imply that matching points guarantees overtaking a player under an undecided tie rule. Live ranking, movement history, team membership and final tie policy remain wiring work.

## D17 — Qualifying name and Forever Forward championship

**Agreed on 28 October 2026. Updated in the local previews and fresh-season points categories.**

Rename the 2027 Wingfoot category to **Qualifying**, as the previous name no longer reflects the intended competition. Add **Forever Forward** as a championship for 2027. Both appear in the dedicated standings selector and the compact championship-changes list on Results. Initialise their 2027 points at zero alongside the other championships. Leave 2026 historical naming and records unchanged.

Forever Forward fixture totals, positions and movement are illustrative; its scoring formula and live calculation still need specification. This decision adds the championship, not an inferred scoring system. The owner approved the dedicated standings visual layout with these category adjustments.

## D18 — Pit Stop Pot page visual proposal

**Built on 28 October 2026; approved as the working visual layout on 29 October 2026. Pot rules and operation remain to be finalised.**

Develop the dedicated Pot page after approval of standings, following the visuals-first workflow. Show weekend winnings, awarded-prize total and published-draw count, followed by winner cards with the example player's prizes highlighted. Provide a weekend selector, a distinct pending-draw state and a route back to the same weekend's racing results. Distinguish a completed draw with no personal prize from an unpublished draw.

All prizes, winners and amounts are fictional fixtures. Contribution amounts, draw mechanics, rollover, prize structure and live integration remain undecided. The page does not create entries, conduct draws, collect money or make payments. A phone-sized preview is available.

### D18 owner confirmation — 29 October 2026

The owner confirmed the Pot page works as a visual layout. The remaining product decision is how the Pit Stop Pot will operate in 2027. Example amounts, number/type of draws, eligibility and winners are not approved rules. Finalise contribution, prize allocation, draw mechanics/timing, rollover and publication behaviour before implementing live operation.

## D19 — Drivers page and profiles visual proposal

**Built on 29 October 2026 for review. Final layout awaiting owner feedback.**

Build a searchable/filterable driver grid with example tier, adjusted price, EP, trend and position. Profiles show recent fictional event results, illustrative base-price history and separately labelled final 2026 reference statistics. Do not mix historical totals/prices into 2027 competitive data. Missing matching records are explained rather than filled with inferred results.

A profile links to the selection preview, finding that driver without adding them automatically. Selection constraints still apply. The page reuses the example roster/pricing model so provisional Elite prices agree across previews. A phone-sized preview is available. Final driver entries, prices, allocations, metrics and live integration remain undecided.

## D20 — More historical context in driver profiles

**Agreed on 29 October 2026. Equivalent-stage points and lowest-scoring fantasy event implemented locally.**

Add 2026 points at the same completed-event stage as the current 2027 season. The preview currently illustrates results after Event 5 and therefore labels this “2026 points after 5 events”. Sum only matching 2026 event scores up to that event count. Incomplete event history is unavailable, not assumed zero; historical full-season totals remain separate.

The owner clarified that “worst finish” means the lowest-scoring fantasy weekend, pairing with the existing best-event statistic. Display it as “Lowest-scoring event” using recorded 2026 driver fantasy event totals. Include all tied lowest events and preserve valid zero-point scores. If the number of scored event records does not match the historical driver’s recorded participation count, show unavailable rather than claiming a full-season minimum from incomplete data.

### D19 profile refinement — 29 October 2026

Add current-season championship points to the driver profile beside selection price, EP and current position. Implemented as a fourth metric, using a clearly illustrative 2027 season total from the example model. The mobile profile arranges the four metrics in two columns. Keep this separate from final 2026 points and equivalent-stage 2026 totals; unknown current totals display as unavailable, not zero.

## D21 — News first, then home dashboard

**Requested on 29 October 2026. News visual proposal built for review; dashboard refresh is next.**

The owner identified News and then the home dashboard as the remaining player-facing visual areas to review. News retains announcements, article reactions and compact how-to-play/help from the previous site, with a featured/pinned article, searchable category-filtered updates and a full-article dialog. On mobile the help follows the articles. Example articles are labelled and do not introduce unagreed deadlines, budgets, premiums or Pot rules. Reactions toggle locally in the browser only, not against Firebase or other users.

News is added to player navigation and has a phone-sized preview. Final content, publication and authenticated live reaction wiring remain outstanding. The visual proposal is not yet approved. The home dashboard will be revisited after News feedback.

## D22 — Home dashboard as the league's centre

**Requested and built as a visual proposal on 29 October 2026. Awaiting owner review.**

The owner found 2026 home static and unengaging for most of the season, apart from the late-season features and short news updates. The 2027 dashboard should help players discover the whole site and change according to the current event and personal entry status, rather than rely on weekly copy edits.

The proposal has five explicit preview moments: pre-season, selections open/picks needed, an illustrative confirmed entry, selections locked/results pending, and results published. Each changes the main message, primary/secondary action, entry summary and weekend context. No scenario is a real submission, deadline or reading of the player's saved browser draft.

Supporting sections include championship/season points, a nearby-rival target, visible SLD status, Pot status, event-specific 2026 history, featured/latest news with article links and descriptive routes to Drivers, Results, Standings and the Pot. Calendar remains accessible through season progress and navigation. Pre-season clears scores/ranks/entries and keeps starting values undecided. The confirmed-entry example includes no SLD; a live selected SLD will remain visible when connected.

This is a proposal to review, not final approval of the page, new rules or a production state machine. Account data, authoritative event locks and deadlines, live confirmation, spoiler preferences, scheduled updates and reliable loading/error states still need full integration. Example standings and scenarios are fixtures, not production league records.

### D22 News and Pit Stop Pot exposure — 29 October 2026

Owner requested more dashboard exposure for News and the Pit Stop Pot. Move them into a prominent paired section immediately after the season-summary metrics, before the longer selection and championship-target panels. Show the featured news headline/excerpt plus a second headline, and a Pot card with scenario-specific draw status, winnings where published and a descriptive link to the dedicated page. Stack these panels on mobile. Remove the previous lower duplicate news section. Implemented for review; no new Pot mechanics or live article publication is implied.
