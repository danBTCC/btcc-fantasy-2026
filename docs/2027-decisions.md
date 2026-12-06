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

## D23 — Automatic timed and personalised home dashboard

**Agreed on 30 October 2026. Behaviour recorded; live wiring and combined-state preview update outstanding.**

The “Try a weekend moment” dropdown is a development/review tool only. Players must not need to select their dashboard state. The live home must respond automatically to published results, the active event's submission window/cutoff and the signed-in player's actual submitted entry.

- Once results are submitted and ready for player publication, combine the latest-results content with the next event's selection-open content. These are concurrent contexts, not mutually exclusive whole-page states: the latest results concern the completed event, while selection concerns the next event.
- While selection is open, a player without a submitted team sees the picks-needed prompt.
- After that player submits their team, automatically show their confirmed-entry presentation. A browser-only saved draft is not a submitted team.
- At the event cutoff, automatically show the locked/awaiting-results presentation, overriding the open/submitted presentation. Preserve whether that player actually entered; do not imply a missed entry was submitted.
- When the new results are published, refresh the completed-event summary and return to the combined results/next-selection view when there is another event open. Do not invent a next event at season end.

Latest results and upcoming entry must retain separate event identifiers throughout the page so the previous event's points, prizes and standings are never labelled as the next event's outcomes. Submission confirmation must use authoritative saved-entry state, and lock enforcement needs server-side validation; a local device clock or visual state alone is insufficient. Unprocessed results must not be presented as completed player scoring.

Keep the approved compact personal summaries, News and Pit Stop Pot exposure through these transitions. This decision supersedes treating the five preview moments as the production state machine. Consistent with D15, record the intended behaviour now and implement authoritative live timing/account wiring after visual review.

## D24 — Racing-style names for home and selection

**Agreed on 30 October 2026. Updated in the local navigation and page titles.**

Call the home dashboard **The Paddock** and the driver-selection area **My Garage**. Keep Drivers, Results, Standings and News plainly named for discoverability. Existing routes and example/preview labels remain unchanged; naming does not imply live functionality. Applies to 2027 only.

## D25 — Site-wide sign-in and account access

**Agreed on 30 October 2026. Site-wide account UI implemented as a local visual preview; live authentication remains outstanding.**

Use the top-right header account area for sign-in and account access across the player-facing site. The owner prefers this to the 2026 placement on Submit alone. Signed-out players should see a clear Sign in action; signed-in players should see their initial/name with access to their profile and signing out.

The current A / Alex display is an example, not an authenticated account. Existing Firebase accounts are to be retained for returning 2027 players. Preview sign-in/profile states before connecting live authentication, following the visuals-first workflow. Do not require a duplicate 2027 account.

### D25 account preview implementation — 30 October 2026

Shared top-right account controls now appear on all seven main player pages. The example signed-in menu links to My profile and signs out of the preview; signed-out state shows Sign in and preserves a safe local return destination. The account page previews disabled email/password fields, a labelled demo sign-in action, a profile with an editable example display name, Fantasy Team/season context and sign-out. Password-reset and new-player links explain that their real flows will be connected later; no email is sent.

State and the example name save only in local browser storage. These controls do not authenticate, protect routes, change Firebase sessions or bind fictional Alex results to a real account. Other preview pages continue to show fictional Alex data even when signed out or using a different example display name. No passwords are accepted or stored. A phone-sized account preview is available. Owner visual review is pending.

## D26 — Compare three colour directions before live wiring

**Requested on 30 October 2026. Three local themes prepared for review; no final palette chosen.**

The owner wants a distinct feel from 2026 and agreed to compare colour directions now that the main player layouts exist. Provide Lime/charcoal (current/default), Amber/charcoal (warmer surfaces) and Red/graphite (coral-red accents and restrained burgundy surfaces). Keep layout, example data and rules unchanged for comparison.

A side-by-side comparison page and a shared preview switcher are available across all player pages, the account page and phone-sized preview wrapper. Changing theme updates panels, borders, buttons and highlights as well as the accent, with a local browser preference and same-origin window synchronisation. These are design-preview controls, not a decision to offer player-selectable themes at launch. Lime remains the default pending feedback. Main text/button/accent pairs were checked for WCAG AA normal-text contrast; full visual/device QA remains outstanding.

### D26 colour feedback — 30 October 2026

After comparing the themes, the owner continues to prefer **Lime / charcoal** because the lime stands out against the dark surfaces. Amber is disliked and ruled out as the preferred direction. Red feels darker and recedes into the background rather than providing the same visual impact.

Keep Lime / charcoal as the working/default visual direction. Preserve its clear distinction between bright actions/key figures and quieter supporting panels. The comparison tools can remain for reference; this feedback does not request additional palettes or a player-facing theme preference feature at launch.

## D27 — Admin tab and organised control workspace

**Requested on 30 October 2026. Local visual proposal built; admin layout awaiting owner review.**

Add the missing Admin tab. Review the existing 2026 tools and group the 2027 workspace into Overview, Race weekend, Drivers & pricing, Players & teams, News & Pot, Season settings, and Records & reports. Preserve visibility of submission tracking, results/scoring review, roster and player management, pricing/EP, content, Pot, exports, votes/questionnaires and trophy tracking rather than lose them in the rebuild.

The prototype has an example event workflow, fictional submission tracker and read-only publication review. All live write/scoring/publish tools are disabled. Role-preview controls demonstrate administrator, signed-out and no-access presentations but do not grant permissions or read private data. The Admin tab is visible across preview pages to support review; the live site must show and authorise it only for verified administrators, backed by server/security-rule checks. The existing 2026 Admin remains unchanged.

### D27 owner feedback — 30 October 2026

The owner prefers the new grouped Admin layout, describing the previous version as a patchwork. Keep the organised task-based structure as the working direction. This approves the layout direction, not the completeness of individual tools, workflow policy or live access/write implementation.

## D28 — Coverage audit against the 2026 site

**Requested and completed on 30 October 2026. Findings saved; recommendations await owner prioritisation.**

See [2027 coverage audit](2027-coverage-audit.md) for the source-level comparison of original features with current previews. Main tabs are represented, but personal season history, budget/boost detail, full archive access, Event 1 SLD interactions, some driver/team detail and detailed operational admin screens remain incomplete. Rules-dependent features must not be copied automatically from 2026. Distinguish missing visual work from later live wiring.

The audit found no missing source targets among 222 static local HTML references and recorded 93 passing checks with one emulator-only test skipped. It did not inspect production data or verify live/browser behaviour. Suggested next visual work is personal season history followed by Event 1 SLD, subject to the owner's preference.

## D29 — Fill the coverage-audit gaps, starting with personal season history

**Authorised on 30 October 2026. Personal season visual preview built for review; subsequent audit items remain outstanding.**

The owner asked to continue with the coverage-audit recommendations. Work proceeds as reviewable visual slices under D15. First add personal season history through the profile/account menu and The Paddock rather than another primary navigation tab. Show championship journey, entered/missed events, best finish, wins/podiums, average event points, past picks and budget/boost/deduction history. Include a before-first-result state and distinguish missed entries from valid zero-cost teams.

The prototype uses five fictional events with consistent personal cumulative points ending at 604. The earlier standalone Oulton Park cumulative fixture was corrected to 248 before / 420 after its 172-point result, so the personal timeline proceeds into Thruxton's 420 before / 604 after. This changes example data only. The final 2026 archive remains separate and unbuilt beyond current driver/event references.

SLD choice/locking visuals are next, followed by remaining archive, driver/team detail and detailed Admin work. These remain subject to owner review and outstanding rule decisions; completing the personal history page does not complete the audit checklist or authorise copying 2026 rules into 2027.

### D29 personal history approval — 30 October 2026

The owner confirmed the personal season-history preview works well. Keep its progress, past-picks and budget-history layout as the working design. Live player data, final budget rules and archive integration remain outstanding. Event 1 SLD visuals are the next audit item.

## D30 — Confirmed questionnaire and poll conclusions

**Locked by the owner on 31 October 2026. Recorded in draft configuration and current rules reference; live calculations remain unimplemented.**

- £9.70 minimum budget protection.
- £0.05 Team of the Weekend bonus.
- Teams choose their own names.
- Remove Form Driver; Elite takes over that role.
- SLD premium reduced to +5%.
- SLD can interact with Star Driver pricing.
- Qualifying group performance will score in principle.
- Keep the Pit Stop Pot broadly intact.

See [confirmed rules](2027-confirmed-rules.md) for explicit values, unresolved calculation details and implementation status. This supersedes earlier pending poll/Form Driver and SLD-premium notes. The minimum protection is not a starting budget; the team bonus is not an initial boost for everyone. Do not invent the budget-floor timing/basis, bonus recipient/tie rules, additive/compounded SLD adjustment order, qualifying points table or final Pot variations.

Elite's provisional 6%/4%/2% premiums, SLD tier/count treatment, other scoring details and actual roster/prices are not confirmed by this message. Existing decisions on SLD timing, tiers and repetition remain intact. No production data changed.

## D31 — Event 1 SLD lifecycle visual preview

**Built on 31 October 2026 as the next D29 audit slice. Owner review pending.**

Add the optional Event 1 choice, save-example action, cutoff and later-event permanent presentation to My Garage. The normal later-event example starts with permanent no-SLD. `?sld=event1` opens a fresh Event 1 example. After simulated cutoff, both a saved driver and saved no-SLD are immutable, remain visible and cannot be reopened by changing the preview stage. A clearly labelled fresh-example reset exists only for review.

The last saved example choice is used at cutoff, not an unsaved picker change. All controls are local in-memory simulations, not real submissions or real lock enforcement. The confirmed +5% premium is explained; no final combined Star Driver/Elite price or SLD tier/count/EP/budget contribution is invented. The choice is therefore deliberately separate from the existing example team totals until those rules are agreed. The selected/permanent status is also visible in the sticky/mobile full summary. No actual account, local driver draft or Firebase record is changed.

## D32 — Browse the preserved 2026 season from the rebuilt site

**Built on 31 October 2026 as the next authorised audit slice. Visual review pending.**

Add an archive destination, linked from the account menu, personal season history and The Paddock rather than another primary tab. It exposes the existing public final standings/player season-review file, immutable driver snapshot and allowlisted driver event reference. Include overall/specialist/team/Pot-earnings tables, all 19 player reviews, final driver statistics and ten events' recorded driver fantasy points.

Retain 2026 WingFoot and Form Driver labels, prices and totals; do not rewrite them for 2027's rules. Reuse the existing published Season Stats content through an archive-scoped renderer, with the eleven player-review sections collapsed for readability. The original 2026 renderer, data files and live site remain unchanged.

This is a browsable archive of those published statistics, not a public database backup or a claim that every original 2026 screen has been migrated. Raw individual entry history, official finishing-order/source links and full round-level Pot history still need separately reviewed sources/integration. No raw full-history export, private questionnaire/vote response or service credential is exposed. The verified backup remains private and separate.

## D33 — First account wiring slice, emulator only

**Implemented 31 October 2026 after owner authorised continuing into wiring.**

Keep the existing visual previews and introduce an explicit localhost-only `?backend=emulator` mode. Use Firebase SDK sign-in/sign-out, stable Auth UID and separate `seasons/2027/players/{uid}` reads. Never fall back to 2026 player budgets, boosts, selections or points. Unset starting values remain visibly unconfigured; missing enrolment is explicit. All competitive writes stay closed. Other page content remains fictional.

The new additive own-record Firestore rules are local and undeployed. Real production account connection, enrolment, profile writes and submissions remain future slices. Verified three SDK emulator integration tests, 16 existing rules tests and 111 preview/model/regression tests. See [local connection instructions](2027-local-connection.md) for the review URL, fictional account, scope and commands.

## D34 — Core gameplay recap and starting values

**Confirmed by the owner on 1 November 2026**, with explicit clarification that **SLD premium is +5%**. The full supplied recap is saved in [2027-gameplay-recap.md](2027-gameplay-recap.md); updated current references are [confirmed rules](2027-confirmed-rules.md) and [selection rules](2027-selection-rules.md).

Start players at £10.00 base and £0.00 Event 1 Boost. Protect available budget using max(base + Boost, £9.70), without raising the underlying base balance. Retain position-based Boost values with 50% Event 2 strength and full strength Events 3–10. Missed submissions score zero and are recorded, with no financial penalty.

Confirm approximately £1.90 average underlying base driver value; final individual prices wait for the grid. Confirm Elite +6%/+4%/+2%, excluded from that base-value pool. Retain Underdog −20%, eligible from the bottom half of the overall driver championship, as an AI-assisted wildcard rather than automatic optimisation. SLD is repetition-exempt and retains +5% while tracking applicable premiums/discounts.

Event 1 has no tiers; normal 3–6 size, budget, SLD and pricing rules still apply. From Event 2, use previous-event fantasy points for all tiers/Elite as a 2027 trial. Preserve the supplied 15–24 active-driver distribution. Tie-break using best event finishes, then championship points, then deterministic fallback. New drivers start Low for their first fantasy event with manually judged initial base values.

Draft configuration records these settings. No production or existing emulator records were changed. Existing selection visuals/engines still need the no-tier Event 1 exception and other newly confirmed mechanics implemented. Outstanding details include exact Boost position values carried from 2026, price adjustment order/rounding, SLD tier/count treatment, exact tied-finish comparison/fallback and newcomer/distribution edge cases. Earlier provisional Elite and unset starting-budget notes are superseded. Detailed scoring, Team of the Weekend award/tie rules, qualifying-group points and exact Pot mechanics remain pending.

## D35 — Admin driver value references

**Requested and added locally on 1 November 2026.** When entering a driver name in Admin → Drivers & pricing, show their lowest, highest and average 2026 value from the owner's supplied 27-driver table. Label provenance and note that part-season averages cover fewer events. Match normalised full names, offer known-name suggestions and explicitly show no reference for unknown drivers; never substitute another driver's values.

A browser-only grid draft retains entered names and leaves every 2027 opening price null. Show the draft's target base-value pool as driver count × £1.90, excluding Elite premiums. Historical averages are visual cues only, never automatically assigned prices. Actual 2027 roster/pricing writes remain unconnected. The organiser will price the confirmed grid later.

Pit Stop Pot figures and payouts remain pending the owner's separate work; do not infer them from the broad retention decision.

## D36 — Additive SLD pricing and tier clarifications

**Confirmed by the owner on 1 November 2026.** All modifiers use original base value and add/subtract: SLD +5%, Elite +6/+4/+2%, Underdog −20%. £2 Elite P1 SLD costs £2.22; £2 Underdog SLD costs £1.70. No compounding. Rounding remains unspecified.

Underdog pool is bottom ceil(active drivers / 2) of actual BTCC championship. Every active driver without a previous-event result starts Low, including returners. Restore excess Low by promoting highest-ranked Low to bottom Middle, repeating as needed.

Tier tie-breaks supersede earlier wording: sum overall fantasy weekend finishing positions across every prior completed event (lower first), actual BTCC points (higher first), current base fantasy value (higher first). Never use individual BTCC race finishes for the first tie-break. Missing historical positions, complete residual ties and cascading Middle/upper-tier overflow remain unresolved; do not invent behaviour.

Event 1 has no tiers, Elite, Elite premium or carried-over repetition restrictions. Team-selection checks are 3–6 and available budget. Existing optional Event 1 SLD choice/lock remains recorded separately. Config and current rule references updated; live engines and production data unchanged.

## D37 — Rounding, common history and reserved Low quota

**Confirmed 3 November 2026.** Use unrounded base for every modifier; combine all additions/subtractions, then round the final driver price once to nearest £0.01. Never round individual premiums. Half-penny tie direction remains unstated.

For tied drivers, compare cumulative overall fantasy weekend finishing positions only for prior completed events with recorded positions for both. Skip to actual BTCC points if no common history. After BTCC points and current base value, use surname then first name alphabetically. Pairwise common-history comparisons may be non-transitive across a larger tied group; multi-driver cycle/group policy needs review before implementing automatic sorting.

Reserve forced-Low drivers within the agreed Low quota before allocating ranked drivers. Example: 20 active, two forced Low → rank others into 3 Elite / 5 High / 6 Middle / 4 Low. Supersedes D36’s promotion process. If forced-Low drivers exceed quota, require an admin/manual exception; never invent a cascade. Configuration/current rules updated only; production and live enforcement unchanged.

## D38 — Shared history for the entire score-tied group

**Confirmed 3 November 2026.** Supersedes D37’s pairwise history wording and resolves its circular-comparison concern. Group drivers by equal immediately previous-event fantasy points. For each whole group, calculate one intersection of prior completed events where every member has a recorded overall fantasy weekend finishing position. Compare each member’s cumulative positions using exactly that same set (lowest first). If empty, skip this step. Do not recompute pairwise or for later subgroups.

Then use actual BTCC championship points descending, current fantasy base value descending, surname ascending and first name ascending. Example A:E1–E5, B:E2–E5, C:E3–E5 → all use E3–E5. Rules/configuration updated; automatic tier enforcement remains unimplemented.

## D39 — Allocation follows the current active grid size

**Clarified by the owner on 3 November 2026.** Choose the predefined distribution row from the current event's active driver total, including newcomers/returners, before reserving forced-Low places. Do not keep prior tier counts and append new drivers. Example: 20 existing plus two newcomers → 22-driver row, 3 Elite / 6 High / 7 Middle / 6 Low. Reserve two Low places; allocate the other 20 as 3 / 6 / 7 / 4. All quotas are respected. Event 1 stays tier-free; forced-Low over-capacity remains a manual exception and grid sizes outside the table remain unspecified.

## D40 — Overall fantasy championship scoring

**Confirmed by the owner on 3 November 2026.** Record Race to Pole positions 1–15 as 10,9,8,7,6,5,5,4,4,3,3,2,2,1,1; 16+ gets zero. Race 1/2/3 normal position points use N−P+1, where N is confirmed active grid size frozen at submission cutoff for the whole event. Persist that historical count; later withdrawals/current roster changes must not alter it or historical rebuilds.

Each applicable Manufacturer/Independent/Jack Sears Fastest Lap is one point, maximum two per driver per race; include bonuses in weekend/overall totals. DNS/DNF/DSQ get zero race-position points. DNF can retain Fastest Lap. NC keeps normal finishing-position points and applicable Fastest Lap. DNS/DSQ Fastest Lap treatment remains unstated; do not infer it from the race-position rule.

Save detailed specification in 2027-overall-scoring.md and draft rules.scoring.overall. Overall weekend total is Race to Pole + three race-position scores + all applicable Fastest Lap bonuses. Qualifying-group and specialist tables remain separate/pending; Pit Stop Pot remains pending. This update records rules/config only, not completed scoring enforcement or event snapshot creation.

### D40 clarification — DNS and DSQ session totals

The owner confirmed that DNS and DSQ earn no points in the affected session: Race to Pole, Race 1, Race 2 or Race 3. Race-position and Fastest Lap components are both zero. This resolves D40's previously unspecified DNS/DSQ bonus treatment. Apply per affected session; do not erase other session scores. DNF/NC treatment remains as specified. Configuration and current scoring references updated; live enforcement remains outstanding.

### D40 clarification — Race to Pole Fastest Lap

The owner confirmed Fastest Lap bonuses also apply to Race to Pole. Apply the same category awards and maximum two bonus points per driver per session across R2P, R1, R2 and R3. DNS/DSQ still zero the affected session including Fastest Lap. Count each applicable session's bonuses once in the overall weekend total. Draft configuration now explicitly lists all four bonus-bearing sessions; live scoring enforcement remains outstanding.

## D41 — Independent standalone championship calculations

**Confirmed by the owner on 3 November 2026.** Rename 2027 Wingfoot/Qualifying table Race To Pole (R2P), retaining internal qualifying key and archived 2026 labels. Seven standalone tables: R2P, R1, R2, R3, Manufacturer, Independents, Jack Sears. Use dynamic N−P+1 scoring: full-grid frozen N for the first four, each category's frozen eligible N and category-relative position for the other three. Persist event cutoff field sizes; never rebuild them from today's roster.

Include relevant session Fastest Lap bonuses; each category FL adds one in its own standalone category table. Keep all calculations independent of Overall; standalone R2P winner earns N positional points while Overall earns the fixed 10. Never add standalone totals to Overall. Full specification saved in 2027-standalone-scoring.md and draft config. Category session aggregation and standalone status treatment still need explicit detail. No scoring engine or production data changed.

### D41 clarification — Category sessions and standalone statuses

**Confirmed by the owner on 6 November 2026.** Manufacturer, Independents and Jack Sears each total R2P plus all three races. Apply each category’s frozen eligible-field-size dynamic scale to every session, including R2P. Standalone R2P remains dynamic; Overall R2P retains its fixed scale.

The same per-session status rules apply throughout standalone scoring: DNS/DSQ zero the affected session including FL; DNF gets no positional points but may retain applicable FL; NC gets normal recorded positional points and applicable FL. Other sessions are unaffected. Draft configuration and current scoring references updated; scoring engine enforcement remains outstanding.

## D42 — Full team bonuses on ties and Forever Forward

**Confirmed 6 November 2026.** Winning/tied teams each receive full +5 team points. All members receive +£0.05 available budget for the next event only, without changing base budget or carrying further. Calculate max(base + Boost + target-event team bonus, 970 pence). Target event must be explicit; no splitting. Winning-team scoring basis and membership snapshot timing remain unspecified.

Forever Forward: positive start-minus-finish gains only, R1/R2/R3, sum selected drivers then weekend and season. DNS/DNF/DSQ zero; valid NC can score. Add starting-grid fields with finishes/statuses in local Admin Race weekend, plus calculated example player standings. Shared pure model handles multi-event aggregation and event-scoped budget bonus. No live Firebase results or existing public standings fixtures overwritten; publication wiring remains future work.

### D42 correction — integrate grid entry into the results workflow

**Owner feedback, 7 November 2026.** Remove the separate bottom-of-page Forever Forward tool. Starting positions belong within step 3, Enter official results. Finishes and statuses are entered once in the shared race results draft and consumed by Forever Forward, never requested again in a separate tool. Put calculated standings in step 4, Preview scoring. Keep race selection compact; leave unentered starting grids blank instead of copying finishing positions. Clearly distinguish incomplete input from valid zero points. The local example uses one in-memory event results draft; production persistence/publication is still outstanding. Event switching must not display Thruxton results under another event.

## D43 — Confirmed 2027 Pit Stop Pot structure

**Confirmed 7 November 2026.** Full specification: 2027-pit-stop-pot.md. At assumed 19 contributors, each of 30 rounds contributes £9.50, total £285. Normal rounds pay drawn £1, podium £1.50/£1/£0.50 and add £5.50 to rollover before drawn-position jackpot (100%/50%/25% for 1st/2nd/3rd). Components add independently.

Checkpoints every five rounds use the supplied 19-position 100% ladder and checkpoint race ranking. Owner explicitly answered that checkpoint rounds put the **full £9.50** into the checkpoint pot, replacing normal draw/podium/jackpot processing. Add existing rollover, distribute all with retained 2026 tie/penny allocation, reset to zero. Round 30 closes all remaining funds.

Draft configuration updated; no production or 2026 code changed. Replay findings are owner-supplied, not reproduced. Normal podium ties and jackpot fractional-penny rounding remain unspecified; do not invent these in a payout engine. Changed participant counts also require reviewed allocation settings.

### D43 implementation direction — retain the 2026 guided workflow

**7 November 2026:** owner asked to reuse the successful 2026 round/tie approach. Reviewed js/pages/pitstop.js. Keep round selection, automatic event/race result lookup, externally drawn-player selection, outcome/review/confirm-save flow, missing-prior-round/score checks and duplicate-save blocking. Keep shared competition ranks. Normal podium ties use the existing guided manual allocation per tied result group, validated against the full 2027 £3 podium pool (2026 used £4); no automatic split invented. Checkpoint combined-percentage and penny allocation remains separate. Per-player attribution within manually allocated groups needs review for a detailed ledger; fractional jackpot penny rounding remains unspecified.

Adapt the new amounts, partial jackpots and checkpoints explicitly; do not copy old rollover logic or skip a checkpoint just because previous rollover is zero. Review recorded in 2027-pit-stop-pot.md; 2026 unchanged.

### D43 workflow approved

**7 November 2026:** owner confirmed retaining the 2026 guided Pit Stop workflow. Keep choose round → load corresponding race results → select externally drawn player on normal rounds → calculate → review → confirm/save, including the existing normal-round manual tie allocation and checkpoint tie/penny handling. Configure payout amounts during the 2027 build using the recorded figures as current defaults. This approval does not discard the agreed 2027 jackpot/checkpoint structure or authorise live payouts.

## D44 — Retain driver-value formula, recalibrate PPV

**Confirmed 7 November 2026.** Keep existing TDV, VV=PPV/TDV, EP=VV×base, d=(GP−EP)/EP and 10% transfer formula, with unchanged £0.10 minimum. Exclude price modifiers from TDV. Update only the 2027 PPV lookup to 442/490/541/595/652/712/775/841/910/982 for grids 15–24. Use the event's cutoff-frozen active grid size; retain historical base/roster inputs for repeatability.

PPV is theoretical Overall scoring pool: three triangular race pools + fixed R2P 70 + all-session FL 12. Approximate starting TDV is N×£1.90; actual TDV remains the existing sum of base values. All supplied PPV entries checked against formula. Owner's replay/£0.01 movement findings recorded as supplied, not reproduced. Existing js/admin/engine.js formula reviewed and left unchanged. Draft config/current reference updated; separate 2027 execution wiring remains outstanding. See 2027-driver-value-engine.md.

## D45 — Previous league champions on The Paddock

**7 November 2026:** owner requested the previous-winners banner from the 2026 homepage plus Steve 2026. Retrieved original names/years from index.html immediately before commit 940243d: Vicky (2023), Olly (2024), Steve (2025). Add Steve (2026) as explicitly supplied by the owner. Display a compact responsive champions banner on the 2027 homepage, latest champion accented in lime. Original 2026 site unchanged.

D45 placement adjustment: owner requested a higher position. Move the champions banner directly below the main homepage hero, before season progress and personal metrics.

D45 final placement: at the owner’s request, place the champions banner above the main “Thruxton is calling” hero box.

## D46 — First gameplay build slice: Event 1 My Garage

**7 November 2026: owner requested commencing the 2027 build.** Implement a separate Event 1 selection context (`selection.html?event=1`) with 3–6 drivers and available-budget validation, no tiers/Elite premiums or carried-over repetition checks. Preserve later-event selection behaviour and isolate browser drafts by event. Connect Event 1 available budget through the shared base + Boost + target-event team bonus calculation, applying the £9.70 floor after additions. Current agreed starting inputs are £10/£0/£0; roster/prices/EP are illustrative, not confirmed grid data or live player records.

Open the existing optional SLD choice in Event 1 mode. Keep its inclusion in pick/budget totals pending team-size/tier-count clarification; do not imply a saved browser draft is a completed official submission. Entry persistence, cutoff enforcement and production integration remain outstanding. Verified 118 local tests (four emulator-dependent cases skipped), including new Event 1 model/UI checks and existing later-event regression checks.

## D47 — Owner-supplied 2027 calendar

**7 November 2026:** record ten event dates and rounds in data/seasons/2027.json, as supplied by the owner. Event 1 Donington Park 10–11 April; Event 2 Brands Hatch Indy 8–9 May; Event 3 Snetterton 29–30 May; Event 4 Oulton Park 12–13 June; Event 5 Thruxton 24–25 July; Event 6 Knockhill 7–8 August; Event 7 Croft 14–15 August; Event 8 Donington Park GP 11–12 September; Event 9 Silverstone 25–26 September; Event 10 Brands Hatch GP 9–10 October. Three consecutive rounds per event, 1–30. Dates are Europe/London calendar dates. Fantasy opening/cutoff timestamps and frozen scoring fields remain unset; do not derive cutoff times from race dates.

Add a readable calendar table alongside the existing calendar image and Event 1 venue/dates to My Garage. Checked weekend dates and complete 1–30 round coverage. Config event metadata is not yet materialised as Firestore event documents; no live event schedule was opened or changed.

### D47 submission cutoff confirmed

**7 November 2026:** owner confirmed 14:00 on the Saturday of every event. Interpret as Europe/London local time, consistent with the UK calendar. All ten 2027 dates fall in BST, so their explicit stored cutoffs are 14:00 +01:00 (13:00 UTC). Populate submissionCutoffAt for each configured event and record recurring local-time policy. Calendar and Event 1 labels updated. Opening times remain unset. Configuration does not itself implement server-side locks, grid snapshots or live event writes.

## D48 — SLD counts normally; integrated selection calculation

**Confirmed 7 November 2026.** SLD counts once towards 3–6, full budget spend and its current tier min/max; no separate category. Only normal repetition is exempt. Retain +5% original-base premium with additive Elite +6/+4/+2 or Underdog −20, rounding final price once. Event 1 has no Elite premium.

Implement local shared driver pricing and saved SLD identity in My Garage. Recalculate cards, summary, budget, EP/count/tier validation on saving SLD choice, and retain identity with the event browser draft. Never auto-add an extra driver solely by choosing its designation. Saved choice governs pricing; unsaved chooser changes remain labelled. Cutoff simulation still uses its last saved choice. Authoritative season persistence and server cutoff validation remain outstanding. Supersedes prior unresolved SLD counting notes.

### D48 local selection review approved

**11 November 2026:** owner checked the current My Garage/SLD implementation and reported no issues. Retain the reviewed selection behaviour as the working baseline. This is approval of the current local experience, not verification of unbuilt live persistence or server cutoff enforcement. Next build slice is account-linked Event 1 entry persistence and cutoff validation in the isolated local Firebase environment.

## D49 — Account-linked local Event 1 persistence and cutoff

**11 November 2026:** owner authorised continuing after approving the selection experience. Implement an explicitly enabled localhost entry endpoint backed only by demo-btcc-2027 Auth/Firestore emulators. Derive UID from verified token; load that player's 2027 budget and event roster; validate/reprice picks and SLD server-side; transactionally create/update own Event 1 entry. Reject unknown/duplicate/over-budget/invalid-sized entries, unexpected request fields, stale revisions and saves outside the event window. Cutoff is server time >= configured cutoff, never a client-clock authorisation decision.

My Garage emulator mode loads/saves/reloads the account entry, isolates browser drafts, labels local fixture data, hides SLD stage simulation and shows locked saved entries. Sign-out/account change clears loaded picks and requires reload. Production event openings remain unset; the seed tool's named local fixture has an explicit review window and fictional roster. No production data/2026 records changed and direct browser competitive writes remain closed. Documentation: 2027-local-connection.md. Future work includes dashboard account state, event-wide grid snapshot and later-event permanent SLD wiring; do not imply those are complete.

### D48/D49 correction — SLD picker reserves its normal team slot

**11 November 2026:** owner found choosing an SLD did not appear in the selected team and its main card remained freely selectable. Saving the Event 1 SLD choice now adds that driver once to the same selected-driver IDs; an already-selected driver is not duplicated. Summary/review identify SLD and charge its adjusted price. Its Event 1 card shows SLD selected; change/clear the designation through the SLD control before removing that pick. A full six-driver team rejects adding a seventh via SLD and leaves the saved designation intact. Event 1 validation also requires a designated SLD to be in the team's IDs, closing the equivalent API gap. Clearing the designation leaves the driver as an ordinary removable pick. Existing saved entries are not rewritten automatically. Later-event compulsory-selection policy is not inferred by this Event 1 UI correction.

### D49 owner verification — SLD and account persistence

**11 November 2026:** owner confirmed the corrected SLD selection works and the sign-out/sign-in test also passes. Retain this as the reviewed local account-entry baseline. This confirms the tested local save/reload journey; production deployment, dashboard integration and later-event lifecycle remain outstanding.

### D46 visual correction — shorter desktop windows

**11 November 2026:** owner reported sticky selection summary sticking partly off-screen in a non-maximised browser. Desktop summary previously had no viewport height constraint. At widths above 850px, cap its border-box height at viewport minus 40px (20px top/bottom clearance) and enable internal vertical scrolling. Keep sticky positioning and existing mobile sheet rules. Make summary keyboard-focusable for scroll access and provide visible focus indication. No selection/calculation change.

## D50 — Account-connected Paddock entry status

**11 November 2026:** owner authorised connecting the dashboard after approving the sticky-summary fix. In explicit emulator mode, hide the manual weekend-moment selector and load the same authenticated Event 1 endpoint as My Garage. Automatically derive picks needed, submitted, closed/not-open or locked (with/without an entry). Show account name, own stored 2027 points, saved driver IDs/names, SLD, total spend and saved Predicted Points; never substitute the fictional Thruxton entry or championship positions.

Refresh on focus, visibility/pageshow and periodic polling; advance the cutoff display from server time using monotonic elapsed time. Clear own entry data immediately on sign-out/account change and discard stale responses. Load errors remain unavailable, never misreported as no submission. Preserve the agreed homepage layout/champions banner; leave other news/Pot/result destinations labelled as examples until their account data is wired. Ordinary preview mode retains visual scenario controls for design review. No live production or 2026 changes.

### D50 owner verification — saved edits appear without manual refresh

**11 November 2026:** owner verified sign-in → Paddock shows submitted entry/picks → My Garage driver swap/save → return to Paddock shows the changed selection without manual refresh. Approved this account-to-dashboard journey and specifically valued automatic freshness compared with 2026. Carry that expectation into subsequent 2027 wiring: refresh relevant data after successful writes and on returning to views, without requiring the player to reload the page. This is a design/behaviour requirement for future slices, not a claim all existing preview pages are already connected or updated in real time.

## D51 — Shared header next-cutoff countdown

**11 November 2026:** owner requested countdown between league branding and account/profile so it appears across pages. Add to the eleven shared player/Admin headers, showing next scheduled venue and days/hours/minutes/seconds, linking to Calendar. On narrow screens it occupies a compact second header row. Derive remaining time from server clock plus monotonic elapsed time, refresh schedule/time on focus/visibility/pageshow and periodically, and move to the next scheduled cutoff after the previous one passes. No next deadline shows no cutoff scheduled; clock/load failure shows unavailable rather than a fabricated countdown.

In emulator entry mode the server merges configured dates with stored event cutoff metadata so My Garage and header respect the same event deadline. Expose only event names/IDs/cutoff timestamps in the loopback schedule response, no account or entry data. Ordinary preview uses configured dates. This is the next cutoff, not an assertion that the next event is open for submissions. Use the agreed Saturday 14:00 Europe/London deadlines. Selection acceptance remains server-enforced. No production deployment or 2026 changes.

## D52 — Shared results entry and Overall scoring preview

**11 November 2026:** owner authorised starting the results/scoring section. Extend the established step 3 results editor with R2P and R1/R2/R3, category FL checkboxes, finishes/statuses, race starting grids and one source link per session. Keep the same draft for Overall and Forever Forward; no duplicate finish entry or separate bottom-of-page tool.

Add a shared pure Overall scorer for fixed R2P scale, frozen-grid race scale, relevant FL bonuses and per-session DNS/DSQ/DNF/NC behaviour. Validate known statuses, finite valid classified positions, duplicate classified places, eligible/nonduplicate FL awards and maximum two per driver per session. Prevent duplicate category FL winners and unknown/duplicate selected drivers. Preview driver and player session/weekend totals separately from all specialist calculations.

Keep the existing six-driver fictional Thruxton fixture and frozen 22-driver example scale clearly labelled as partial; this is not the real Donington event, authoritative roster or complete event validation. Missing all-grid results/source information must block publication in the future publisher. Overall previews do not require starting grids; FF waits for its race grids. Publishing remains disabled; no results persistence, public standings or account points are changed in this slice. Completed live entry/cutoff features remain separate. See 2027-overall-scoring.md for current implementation status.

### D52 owner verification — shared scoring and zero statuses

**11 November 2026:** owner confirmed changing a result updates both driver and player scores, and subsequently confirmed the suggested DNS/DSQ zero-session check works too. Retain the reviewed shared Overall calculation behaviour. This verifies the local partial fixture only; publication/persistence and standalone championship calculations remain separate build work.

## D53 — Seven standalone calculations from the shared results draft

**11 November 2026:** owner authorised continuing after verifying Overall result/status updates. Add R2P, Race 1/2/3, Manufacturer, Independents and Jack Sears to the step 4 championship selector, with separate player and driver views. Reuse step 3 results; never add specialist totals into Overall. Full-grid tables use the frozen full-grid dynamic scale and applicable session FL. Category tables rank eligible classified drivers within each session and use their frozen category size, summing R2P and all three races with only the matching category FL. Retain DNS/DSQ zero, DNF FL and NC classified-position behaviour.

Expand the formerly partial six-driver fixture with 16 explicitly fictional example drivers to provide a complete 22-driver classification. Freeze example category IDs/counts once: Manufacturer 14, Independents 8, Jack Sears 6. Do not recalculate those counts after statuses change. Category engine rejects incomplete full roster or inconsistent eligibility snapshots; shared invalid classification/FL data blocks preview rather than guessing missing positions. Editing a finish into another driver's occupied position is invalid until the corresponding results are corrected.

All data remains fictional, in-memory, and unpublished. This supersedes D52's partial-fixture limitation for the current local calculation example only; no actual event cutoff snapshot, result persistence, public championship update or Admin authorisation flow has been completed by this slice. Pure model and UI checks verify independent calculations, snapshots, category-relative ordering, FL/status treatment and switching back to unchanged Overall totals.

### D53 owner review approved

**12 November 2026:** owner reviewed the seven standalone championship calculation previews and confirmed all good. Retain the shared result-entry/championship-selector experience as the approved working baseline. The review concerns the fictional local calculation example, not unbuilt authenticated results persistence or publication. Next slice: save/reload a shared Admin results draft, then validate and review before any local publication wiring.

## D54 — Authenticated local Admin draft persistence

**12 November 2026:** owner authorised continuing after approving standalone scoring. Extract the fictional shared results fixture into a browser/Node module, and add a dedicated emulator-only Admin draft endpoint. Store only `seasons/2027/result_drafts/example-thruxton`, with raw shared results/source fields, revision, savedBy, savedAt and status draft. No scores/public standings/published results are written.

Require verified current Admin claims for read/save; the preview access selector cannot grant persistence access. Use a separate named local administrator fixture (admin@example.test), leaving Alex's player permissions intact. Server rejects stale revisions and frozen roster, category field, player pick or identity changes. Drafts may retain incomplete entries/temporary duplicate positions during editing; scoring preview still validates them. Missing source links are allowed in a draft, not a statement of publication readiness.

Integrate save/reload controls into step 3. Preserve unsaved edits on request failures; confirm before discarding edits on reload; snapshot pending saves so edits made during a save are not falsely marked saved. Refresh saved data on returning only when no unsaved edits exist. Clear/disable workspace on Admin session loss; server checks apply to every request. Separate Admin sign-in required for review; production and 2026 unchanged.

Verified 151 local tests, including service permission/schema/revision checks and UI fresh-page restore. Real emulator HTTP test verified save, reload after fresh login, simultaneous revision conflict, ordinary-player 403 and anonymous 401; previous example draft restored afterwards. Publishing/review wiring and real-event data integration remain the next slice.

### Session parked — 12 November 2026

Owner asked to save everything and stop for the night. D54 Admin draft save/reload awaits the owner's test next session. Automated checks are not a substitute for that pending review. Save a local Git checkpoint; no push or deployment requested.

### D54 owner verification — Admin draft survives sign-out/sign-in

**18 November 2026:** owner changed Ash Sutton to DSQ in Race 3, observed Alex's preview total change from 222 to 201, saved the draft, signed out and back in, and confirmed both Ash's Race 3 DSQ and Alex's recalculated 201 remained. This verifies the reviewed local shared-results draft save/reload journey and recalculation from persisted inputs. Admin draft review is approved; no results have been published by that save. Next slice is validation/review and explicit local publication, with fictional test data kept separate from the actual 2027 season.

## D55 — Server validation/review and isolated example publication

**18 November 2026:** owner authorised proceeding after verifying Admin save/reload (Ash Race 3 DSQ, Alex 201). Connect step 5 review to the saved server draft/revision. Require valid HTTP(S) source links for four sessions, complete frozen roster/category inputs, valid classifications/FL and nonmissing comparable FF grids; reject duplicate recorded starting positions. Show validation issues and FL notices. Saving unfinished work remains allowed separately.

Only a valid saved revision gets an explicit Confirm publish example action. Server recomputes Overall, seven standalone tables and FF, verifies a digest of the reviewed saved record, rechecks permissions/revision/validation, and transactionally stores a published-example snapshot plus per-revision history under seasons/2027/example_publications/example-thruxton. No actual event results, standings, account points/budgets/values or Pot data are modified. Repeating/concurrent confirmation is idempotent; existing history is not overwritten. Auth loss closes/clears review; editing invalidates client confirmation. Unsaved edits must be saved before review.

Add clearly labelled fictional starting-grid and source-link helpers inside step 3 to make local review practical; they require explicit clicks, preserve finish/status/FL inputs, and do not verify official sources. This does not permit actual 2027 publication from a fictional fixture. A separate real-event publisher/player results integration remains future work.

Verified pure/UI checks for blocked incomplete drafts, no review writes, explicit publication, stale review rejection, standalone/FF snapshot content and unchanged player data. Real transaction test passed in a uniquely named create-only emulator project; no existing local fixture data was deleted. The running user's saved draft was only reviewed, not published or overwritten during setup.

### D55 owner verification — incomplete-input review and successful revalidation

**18 November 2026:** owner left official result source links and FL inputs blank, observed validation report missing information, then completed the inputs, saved and successfully ran Validate and review example again. Record the validation/review journey as checked. Required source links block publication; unawarded FL categories are currently notices, not blockers by themselves. Owner has not yet explicitly confirmed pressing the final publish button or reloading published metadata; do not record publication as verified from this report.

### D55 owner verification — published example survives refresh

**18 November 2026:** owner confirmed the review displayed “This revision is already published” and that publication remained after refreshing. This completes owner verification of the local example validation/review/explicit-publication persistence journey, including recognition of an already-published revision. Approval applies to the isolated fictional snapshot only; actual season publication and player-facing published-result integration remain unbuilt.

## D56 — Published snapshot reads in Results and The Paddock

**18 November 2026:** owner requested connecting the approved local publication to player-facing views. Add a read-only authenticated endpoint for only seasons/2027/example_publications/example-thruxton. Expose published scores, fixture driver/player data and revision/time, not the raw draft, source links or publisher identity. Never read result_drafts as a fallback. Older published snapshots' driver FF contributions are derived only from their immutable published race inputs; no current draft/account data is used.

In connected Results, show the published example revision with Overall, seven standalone categories and FF; personal fixture selection is explicitly labelled fictional and defaults to fixture Alex, never mapped to the signed-in Alex Local Test UID/name. Expand player/driver session breakdowns from the snapshot. Do not invent cumulative championship standings or Pot winnings. Preserve ordinary design-preview mode separately.

Paddock shows a compact published-example card/link while retaining the signed-in player's Donington Event 1 entry state and own stored points. It must not pretend the fictional Thruxton publication scores that Donington entry. Both views refresh on return/focus/visibility and periodic polling; unchanged revisions preserve expanded Results rows. Sign-out clears the displayed result data; empty/error states do not substitute fixtures or unpublished drafts.

Verified model/UI/feed checks including snapshot-only reads, metadata filtering, source separation, revision updates, preserved expanded rows, account/data isolation and stale in-flight responses after sign-out. Live local HTTP check: ordinary player login can read published revision 4, fictional Alex 205 and Ash Race 3 DSQ; anonymous requests and POST writes denied. The latest published points include the owner's subsequent input changes; they are read directly, not hardcoded to the earlier 201 draft check. No production or actual account points/standings changed.

### D56 owner visibility check

**18 November 2026:** owner confirmed they can see the connected published Results view and Paddock card. Record visibility as checked. Automatic refresh after a further publication has not yet been explicitly verified by the owner; do not infer that broader test from this acknowledgement.

### D56 owner verification — Admin-to-player published update

**18 November 2026:** owner signed out of Alex, signed in as Admin, changed Ash Sutton to DSQ for R2P and all three races, and observed fictional Alex's total become 151. After running validation again and switching back to Alex, all changes appeared correctly in the connected player-facing views. Record the end-to-end Admin-to-player published update journey as passed. The reported sequence confirms the updated published result was visible; do not infer changes to actual Donington account points or any production data. The fixture player and account identity remain separate.

### Session saved — 18 November 2026

Owner requested saving progress after successful Admin-to-player published-result testing. Record D54–D56 owner checks as completed, save code/docs in a local Git checkpoint, and export current isolated emulator state privately. Resume with Standings integration; no further build work, push or deployment requested this turn.

## D57 — Readiness and opening-window targets

**18 November 2026:** owner is comfortable with the rough remaining-build estimate and wants everything finished/ready 3–4 weeks before the season, with actual player/driver confirmations following as available. Event 1 cutoff is Saturday 10 April 2027, 14:00 Europe/London. Target software readiness is **13–20 March 2027**, using fictional data for full-season rehearsal so confirmations need not block completion. Open first submissions roughly **27 March–3 April 2027**, 1–2 weeks before the first cutoff, after confirmed roster/prices/player setup is checked.

These are planning windows, not an automatic deployment or an exact submission-opening decision. Do not set submissionOpensAt, publish or open the real season from this agreement alone. Keep the final exact opening date and operational checks for later confirmation. Late real-world grid changes should be manageable through Admin; core software readiness should not depend on predicting announcements.

## D58 — Connected published event Standings

**20 November 2026:** owner resumed with the agreed next slice: connect Standings. Add an explicit emulator-mode view using the same read-only published snapshot/feed as Results and Paddock. Display Overall, R2P, R1/R2/R3, Manufacturer, Independents, Jack Sears and Forever Forward player tables. Category switching/search/example-player selection operate entirely on the loaded publication without new network requests. Keep existing layout, gaps, shared competition ranks and find-row interaction.

Label the current data as fictional **published event tables**, not cumulative real-season standings. Fixture Alex is not the signed-in Alex Local Test account; use a labelled example-player selector. Previous-event movement is unavailable and not invented. No Fantasy Teams totals are supplied by this publication. Publish/revision refresh preserves category/search/player context, while unchanged revisions preserve table DOM/focus. Loading, unpublished, unavailable and signed-out states clear/hide rows without a scenario fallback.

Connect links from Results and Paddock to these tables, preserving selected championship/player on navigation back to Results. Keep ordinary design preview mode separate. This slice does not aggregate multiple real events, update actual accounts, change the scoring engine or deploy production. Verify cached category switching, published-score matches, search/rank preservation, tied ranks, find-row focus, new revisions and sign-out clearing.

### D58 owner review approved

**20 November 2026:** owner reviewed connected Standings and confirmed it is working fine. Retain the published event table experience as the approved local baseline. This approval does not imply cumulative multi-event season aggregation, actual-account standings or team standings are complete.

## D59 — Versioned engine checkpoints and safe recovery

**20 November 2026:** owner requested preserving previous state and rerunning from a known safe event/version after describing destructive/manual Firestore repairs needed in 2026. Treat this as a requirement for the event-to-event engine, before it applies live changes. Preserve immutable results and engine runs, exact frozen inputs, before/after state and predecessor/rules versions. Preview replay and diffs on a separate candidate, flag downstream dependencies, and activate only a reviewed complete version. Never compound awards/movements on retries or delete old events as a correction process.

Locked submissions/costs/cutoffs and already-used later-event conditions must not be silently rewritten. Corrections affecting already-played events require explicit reviewed treatment. Pot draws/payments stay separate and are never repeated by sporting replay. Current example publication snapshots are not yet full recovery. See 2027-engine-recovery.md; tool/build and recovery tests remain outstanding.

## D60 — Official PDF second-check investigation

**20 November 2026:** owner supplied an official result PDF to assess the proposed second-pair-of-eyes workflow before engine approval. Inspected its sole page visually and extracted text: 2026 Round 28, Brands Hatch GP, 11 October, AMENDED classification, printed 12:50 with provisional footer. Contains numbered finishes, explicit NC/DNF, car numbers, M/I classes/PIC, GRD starts for classified rows, lap times, M/I FL and penalty notes. JS eligibility/award is not explicit, NC has no numbered finish, and NC/DNF rows lack starting grids. Frozen fantasy cutoff fields are not established by the race sheet. Require mismatch/unverified distinctions, reviewed identity aliases and source/draft version binding; never silently infer missing fields or treat PDF inspection as engine approval.

Save detailed findings in 2027-results-pdf-review.md. This is format assessment only, not a comparison to the current fictional Admin draft or an implemented PDF upload/checking service. No PDF copied into public assets; no results/state changed.

### D60 starting-grid PDF and JS FL clarification

**20 November 2026:** owner supplied starting-grid example and confirmed grids exist for every race; JS FL is fantasy-created, so absence of an explicit official JS award is expected. Inspected one-page Round 30 2026 grid (car/driver/grid position); previous classification PDF was Round 28, so they must not be paired for a real comparison. Use event/round/version validation and confirmed identity mapping before matching data. Separate grid evidence can address missing classified-sheet starts, subject to later amendments/start changes. Propose checking fantasy JS FL from confirmed JS eligibility plus official valid best laps; do not infer eligibility or new tie policies. Detailed notes appended to 2027-results-pdf-review.md. No site data or rules were silently changed.

### D60 matching Round 28 pair checked

**20 November 2026:** owner supplied the correct Round 28 starting grid. Visually inspected amended 2026 Round 28 grid and compared it with the earlier amended Round 28 classification. All 20 displayed classified-row GRD values agree; the same 23 driver/car identities appear. Grid supplies the otherwise omitted starting positions for Rainford 12, Taylor-Smith 8 and Shedden 14. NC numerical finishing-position ambiguity remains. Record as evidence of feasible document comparison, not an implemented parser, a 2027 entry validation or engine approval. Detailed notes saved in 2027-results-pdf-review.md.

## D61 — Saved-results checking-pack download

**20 November 2026:** owner approved the proposed independent second-check workflow and requested its first implementation. Add Download checking pack next to Save/Reload results draft in connected Admin step 3. Export an authenticated server-read JSON of the saved revision only, not unsaved browser edits or player/account data. Require Admin, an existing saved revision and exact revision match; reject stale versions. Unsaved edits disable the button, and edits/auth changes during a request prevent a stale download.

Pack includes entered per-session finishes/statuses, race starts, FL categories, derived FF labelled as calculated from entries, driver identities/eligibility, frozen counts/IDs, source references, saved revision/time, rule/calculation fingerprints and content fingerprint. Repeated export time does not alter content identity. Exclude tokens, credentials, actor UID and player entries. Mark not_checked and owner approval required; export never approves, publishes or runs an engine. Report must cite the exact revision/fingerprint and distinguish matched/difference/not_evidenced.

Current pack is explicitly fictional 2027 Thruxton, not the actual 2026 Round 28 evidence supplied for format assessment; official event/round/date, car-number and reviewed-alias metadata remain unconfigured in the fixture. Do not silently match it to those PDFs. Automatic PDF parsing/upload, report import/approval storage and an engine check gate remain future work. No saved results changed by export. Model/UI tests cover fingerprint integrity/stability, saved corrections, permissions/stale revisions, no private data and unsaved-edit blocking.

### D61 downloaded pack inspected

**20 November 2026:** owner supplied downloaded checking pack `2027-example-thruxton-check-r5-929176995994.json`. Parsed the actual file and independently recomputed its content hash; it matches fingerprint 92917699599487796fbee01667b77fae3ab7e5e78b4cc362511b6c92f30560eb. Saved draft revision 5, 22 driver records, four sessions, frozen 14/8/6 category counts, all required classified race starts present, and Ash DSQ in all four sessions are included. Verification remains not_checked; this is pack-format/content integrity review, not official-result correctness approval.

Real-check prerequisites remain: actual event/round/date and driver number/alias metadata, and matching official evidence. Entered sources in this sample are the league homepage, not individual result-document references. Raw DSQ rows retain entered finish/FL values, which the scorer ignores under zero-session rules; a comparison must preserve that distinction rather than award those bonuses. No source file/site records changed by inspection.

## D62 — Fixed Race 1 PDF reference for deliberate error test

**20 November 2026:** owner requested a PDF matching current Race 1 test inputs, then plans to change entries and send a new checking pack to demonstrate discrepancies. Created `output/pdf/2027-thruxton-race1-reference-r5.pdf` from the supplied downloaded revision-5 pack (fingerprint 92917699599487796fbee01667b77fae3ab7e5e78b4cc362511b6c92f30560eb). One-page clearly fictional baseline, not an official timing document. Shows 22 driver names, category, grid, raw entered finish/status/FL flags, derived FF and race points. Explicitly marks Ash's DSQ retained FL flag as ignored; effective M FL absent, I/JS Tom Ingram.

Rendered and visually inspected the PDF, then independently checked all 22 extracted rows against the JSON and shared Overall scorer. Source file and site results unchanged. Keep this PDF fixed; future comparison is limited to Race 1 and this fixture baseline. Other sessions are not evidenced by it. User should save altered entries/export a new pack; no publication or engine run is needed for the discrepancy test. No comparison outcome is pre-approved.

### D62 deliberate error comparison — revision 6

**20 November 2026:** owner supplied revision-6 pack and fixed Race 1 reference PDF. Verified fingerprint 4dfc258db8baf3bfac6bc53562471b3c9bd12ae19ac60b98d13dbc88d8e9cf20, extracted/re-rendered the uploaded PDF and compared all 22 Race 1 rows. Five input discrepancies: added M FL for Mikey Doble, added I FL for Gordon Shedden, Chris Smiley finish 11→3, Example driver 20 FINISHED→DNS, Example driver 22 finish 22→21. Internal conflicts: duplicate finish 3 (Chris/Dan), duplicate finish 21 (Examples 21/22), duplicate I FL (Tom/Gordon). All grids/categories match; 17 driver entries otherwise unchanged. Ash DSQ/ignored raw M flag matches baseline. No green light; no site data changed. Detailed report saved at output/reports/2027-race1-check-r6.md, scoped to Race 1 only. Other sessions not checked against this single-race PDF.

## D63 — Prevent structural result-entry conflicts before saving

**21 November 2026:** owner identified, through the deliberate PDF comparison, that actual result entry should prevent duplicate finishing positions and multiple FL winners per category. Add immediate UI conflict feedback and shared server checks: classified FINISHED/NC positions must be unique per session, and only one scoring FL winner per Manufacturer/Independent/Jack Sears category is allowed (at most three across the field; at most two for one driver).

Typing can temporarily leave an incomplete/conflicting field, but Save is disabled until conflicts are resolved. On committing an occupied finish, offer an explicit confirmed swap of the two drivers' finishes if safe; cancellation restores the prior entry. Reject a status change that would create a duplicate classified position. A second category FL selection is rejected with the current winner named; clear it first to move the award. Setting DNS/DSQ clears FL awards and disables those controls; legacy excluded raw flags are ignored for scoring, not silently migrated on load.

Server rejects duplicate classified finishes/category awards even if the browser is bypassed. This supersedes D54's allowance for saving temporary duplicate positions; blank unfinished fields remain saveable. Existing saved invalid test draft is not silently changed: display conflicts and require correction before another save. Checking-pack reads still permit forensic export of the existing saved record. Unique but incorrect entries still require the independent PDF comparison; these guards are not source verification.

Verified entry-model/UI/server checks, including cancel/confirm swap, valid three-category distribution, dual-category driver FL, DSQ clearing and continued unfinished drafts. No production or 2026 changes.

### D63 owner verification — conflict list displays correctly

**21 November 2026:** owner confirmed the existing deliberate-error draft shows exactly the intended conflicts before saving: duplicate Independent FL (Tom Ingram/Gordon Shedden), duplicate finish 3 (Chris Smiley/Dan Cammish), and duplicate finish 21 (Example drivers 21/22). Record display/recovery guidance as owner-verified. Do not infer that the owner has corrected the draft or rechecked it against the PDF yet.

### D62 corrected pack comparison — revision 7

**22 November 2026:** owner supplied revision-7 checking pack. Content fingerprint c4d8eb9fdc89019762f4d6f91a8acdc3a3c8d718a1fa2dd884db6b96cc74aa8e verified. Confirmed PDF unchanged by SHA-256 before reusing its visually reviewed/extracted table. All 22 Race 1 entries match names/categories/starts/raw finishes/statuses/FL flags; recalculated race points and FF match. All five revision-6 discrepancies corrected; no duplicate classified positions or scoring FL winners. Ash's DSQ/ignored raw flag matches baseline. Outcome: no discrepancies in checked Race 1 fields, not blanket engine approval. Report saved output/reports/2027-race1-check-r7.md. Other sessions not checked; no site state changed.

### D62 owner approval — second-check proof of concept successful

**22 November 2026:** owner called the deliberate-error/correction comparison a success. Approved proof of concept: fixed fictional Race 1 reference → exported saved revision 6 → five discrepancies and structural conflicts identified → corrected saved revision 7 → all 22 Race 1 entries matched. Retain independent comparison with explicit revision/fingerprint/scope. This does not imply production PDF parsing, imported report approvals, whole-weekend verification or actual official-result validation are implemented. Resume the event-to-event engine/checkpoint build with this comparison workflow recorded as the working approach.

## D64 — Recovery ends at next cutoff; ordinary corrections replace calculations

**22 November 2026:** owner set full recovery boundary to the next event's submission deadline. Before Event 4 cutoff, an Event 3 error may be recovered to end of Event 2; at/after Event 4 cutoff it may not. This supersedes the earlier proposed boundary at submission opening. “Started” in these examples is interpreted as the stated cutoff, not first submitted entry or first race time.

Full recovery removes Event 3 results/derived engine state from active use while preserving its submitted selections and original entry/cutoff inputs. Preserve old results/runs/publications as inactive audit versions, not hard-deleted data. Keep real money/draw ledger intact. A smaller result error should use corrected-results/recalculate: start from the original event checkpoint, recompute all affected outputs once, preview diffs and replace the active version. Never apply deltas to already-mutated current budgets/values or duplicate totals/bonuses. Same boundary applies when a correction would affect later locked financial/selection conditions.

Pre-cutoff next-event entries affected by changed conditions must be identified for reviewed treatment, not silently invalidated/repriced. Post-boundary sporting-only correction policy and final-event deadline remain undecided. Draft config and recovery specification updated; recovery UI/engine and its tests remain unbuilt. See 2027-engine-recovery.md.

## D65 — First next-event driver preparation preview

**22 November 2026:** implemented local Admin step 6 read-only driver preparation. Uses an immutable, create-only fictional event-start input snapshot and the published example results, never the unsaved/saved draft. Shows original/proposed base value, movement, GP/EP and proposed Elite/High/Middle/Low allocation. Warns when saved and published revisions differ. Uses frozen grid PPV, original TDV/unrounded EP, unchanged 10% value movement and £0.10 floor. Repeating the preview does not compound changes. Tier construction reserves forced-Low places within the current grid allocation and uses whole tied-group common history.

The example starting values, zero BTCC points and empty earlier history are explicitly fictional. The named predecessor is a fixture reference, not a complete recoverable season checkpoint. Next-cutoff boundary evaluation is included, but applying values, player budgets/Boost, affected-entry review, full recovery and real-event snapshots remain unbuilt. No production or player conditions updated.

Validation: 181 passing / six environment-dependent pending in the full local suite; live emulator Admin GET returned 22 drivers, PPV 841, applied=false and a stable repeat fingerprint; ordinary player rejected with 403. Owner visual review pending.

## D66 — Retain separate driver movement and player loss protection

**22 November 2026:** owner confirmed retaining the 2026 behaviour after checking js/admin/engine.js. Driver base values reflect the full engine movement, subject to the £0.10 minimum value; there is no £0.10 per-event driver loss cap. For player budget movement, each selected driver's negative contribution is capped at -£0.10, while positive contributions count in full. Thus four selected drivers each falling £0.20 reduce the player's base budget by £0.40, not £0.80. The existing aggregate negative cap is £0.60 (consistent with six selections). This is separate from the £9.70 available-budget floor. Carry this distinction into the forthcoming player-budget preparation; the driver preview remains unchanged.

## D67 — Read-only player-budget preparation in Admin step 6

**22 November 2026:** added pure integer-pence budget preparation to the existing next-event preview. For each fictional player show original base, protected driver movement, proposed base, Boost, target-event team bonus, protection top-up and available budget. Expand driver contributions to see raw movement versus player-applied movement. Loss cap 10p per selected driver / 60p total; gains full; no permanent inclusion of Boost, team bonus or minimum-budget top-up. Team 5p only for its target event. Retained 2026 Boost ladder (positions 1–18: 0,1,2,3,4,5,6,7,8,10,12,14,15,16,17,18,19,20 pence; positions 18+ use 20p), zero Event 1, half Event 2 with legacy penny flooring, full thereafter. Config now records the ladder and loss caps.

Separate create-only fictional budget inputs preserve original driver starting checkpoint. Example base budgets, fixed championship-position inputs and team-bonus eligibility are explicitly fictional; this does not calculate real cumulative standings or determine actual team winners. Source fingerprint includes budget inputs. Repeated previews do not compound; all operations remain read-only apart from explicit fixture creation. No actual account balances, submitted entries, publications or 2026 data changed.

Validation: full suite 185 passing / six pending; focused five budget/UI checks passed after config integration. Live emulator Admin returns five stable fictional budget proposals with applied=false; ordinary player gets 403. Owner visual review pending. Next: connect reviewed cumulative standings/team awards and complete preserved run inputs before implementing apply/recovery.

### D67 owner verification

**22 November 2026:** owner observed Ash Sutton's -£0.31 driver movement being limited to -£0.10 player-budget contribution for Sam, Jamie and Alex, and approved continuing. This verifies the visible loss-cap example, not every budget/Boost/team calculation.

## D68 — Calculated championship position feeds the Boost preview

**22 November 2026:** step 6 now adds the published Overall player event total once to separate preserved pre-event championship points and ranks the resulting totals. Those positions replace the fixed budget fixture positions when calculating Boost. Display shows before points, event points, after points and position. Pre-event points are explicitly fictional (not reconstructed actual history). Same points share competition rank, consistent with existing points-table display; ID sorting is display-only and never changes Boost for equal totals. This is preview behaviour, not a newly owner-approved season championship tie-break rule.

Prior-points input is create-only in example_championship_inputs/example-thruxton, scoped to the same event/predecessor. Missing/duplicate/invalid player totals or scope mismatch block calculation rather than falling back to fixed ranks. Fingerprint includes prior points and published player totals. Repeated preview/corrections start from preserved points, not a prior calculation. No public Standings, account balances, publication or entry changes. Team awards remain fictional inputs, not calculated winners; real cumulative linkage, full checkpoint/apply/recovery remain outstanding.

Validation: 188 passing / six environment-dependent pending. Live local endpoint returned five championship rows, all Boost positions matched calculated ranks, repeat results identical, applied=false; ordinary player denied 403. Owner visual review pending.

### Team award foundation — winner policy awaiting clarification

**22 November 2026:** owner approved proceeding with team-bonus work. Added a pure reviewed-winner award function: all winning/tied teams get +5, each member gets 5p explicitly targeted at the next event; duplicate/cross-team membership and unknown winners rejected. Three focused tests pass, including ties and repeat/no-mutation. No automatic winner selection, fixture seed, UI connection or actual awards applied in this slice yet.

Inspection found 2026 team standings sum members' points using live player team assignments. Asked owner whether 2027 Team of the Weekend should sum members' Overall weekend points using cutoff-frozen membership. This exact scoring/membership rule remains pending the answer; do not infer confirmation from the prior direction to continue. Existing step 6 team bonuses remain labelled fictional fixture inputs until integration.

## D69 — Confirmed team winner basis and connected award preview

**22 November 2026:** owner explicitly confirmed highest combined members' Overall weekend points, with membership frozen at the event submission cutoff. Local Admin step 6 now computes team scores from published player totals and a separate create-only fictional membership snapshot. Shows team/member contributions, winning teams and +5 team points; all tied winners get full awards. Every winning member's target-next-event 5p feeds the budget preview before minimum protection. Replaces fixed fixture bonus flags; if no team snapshot exists, no team bonus is included and UI says so. Duplicate membership, scope mismatch and missing published member results block calculation. Unassigned players do not create a team or receive awards.

The seeded two teams/memberships are fictional cutoff-snapshot examples, not actual frozen live memberships. Current published example: Example Lime Racing 371 vs Example Paddock Racing 319; calculated 5p for Sam/Jamie, none for Alex/Robin/Taylor. Do not change published results merely to demonstrate a tie; automated tests cover full tied awards and corrected winner replacement. Fingerprint includes team inputs; repeat remains read-only. No team standings, individual Overall points, real account budgets or publications updated. Real cutoff membership capture and applying team points/bonuses remain outstanding.

Validation: 194 passing / six pending in full suite; ten focused team/championship/UI integration checks passed after wiring. Local endpoint verified team bonus matches every budget row, stable repeated result, applied=false, ordinary player denied 403. Owner visual review pending.

### D69 owner verification — team preview

**24 November 2026:** owner confirmed the connected team calculation/bonus preview is working and approved proceeding to saved engine-run reviews.

## D70 — Immutable saved engine-review versions

**24 November 2026:** Admin step 6 now offers Save this engine review and Show saved engine reviews. Save recalculates server-side within the same Firestore transaction that reads preserved inputs/current publication, checks the exact reviewed fingerprint and next-cutoff boundary, then creates an immutable content-addressed record in seasons/2027/example_engine_runs. Complete driver/budget/championship/team inputs are required. Preserves all those starting inputs, the published example snapshot, calculation version, output review, source revision/fingerprint and saving Admin/time. Same inputs reuse the existing record; changed source requires Calculate again. Algorithm changes must increment calculation version before new saves.

History lists latest 20 saved reviews and can reopen their preserved calculations after reload/sign-in. Historical display explicitly labels its cutoff status as recorded, and cannot be re-saved without calculating current inputs. Role loss clears both review and history. Admin-only read/save endpoints; no client-supplied calculated amounts accepted. Save writes only the isolated engine-review collection. No active values, tiers, budgets, scores, entries or Pot money changes.

Scope: this is a self-contained saved calculation/review for the existing fictional event, not a complete season checkpoint, applied engine run, production backend or recovery tool. Applying reviewed outputs, carrying real entry/cutoff snapshots, next-event affected-entry review and actual full-season restoration remain outstanding. Saving an old published revision when a newer draft exists retains the visible warning and uses only that publication.

Validation: full suite 197 passing / six pending; isolated new emulator project verified two concurrent saves create one review and history reloads it without changing existing fixtures. Local current-project history GET and stale fingerprint rejection verified; ordinary player denied history. No owner test review was created automatically. Owner review pending.

### D70 owner verification — save and reopen review

**24 November 2026:** owner confirmed completing steps 1–4: calculate preview, save engine review, refresh or sign out/in, show saved reviews and reopen. Reported all working. Mark this persistence/reopen journey owner-verified. This does not verify applying a run, full season recovery, concurrent-save behaviour by the owner or duplicate-save behaviour beyond automated checks; those are separate scopes.

## D71 — Apply a reviewed run to isolated example state

**26 November 2026:** owner approved proceeding after verifying saved-review persistence. Local Admin now offers Apply saved run to example state (enabled after saving/opening a review) and Show applied example state. Explicit confirmation describes first application/replacement and account isolation. Server recalculates from current inputs/publication in the apply transaction, checks fingerprint, saved run scope/calculation/output compatibility, complete inputs and the next-cutoff boundary. Requires caller's observed prior active run ID; changed active state blocks replacement.

Application atomically creates an immutable record in example_engine_applications/{runId}, preserving before/after example state, and replaces example_engine_state/example-thruxton. Whole calculated driver/tier/championship/team/budget outputs are replaced, never incremented onto already-changed outputs. Reapplying the active run returns already-applied without another write. Previously applied/superseded runs cannot be applied again through this endpoint. Saved engine reviews remain unchanged. Only these example application/state paths are written; real accounts, submissions, starting inputs, result publications, cumulative public standings and Pot ledger remain untouched.

Scope remains isolated fictional state. This is not real-season application or full recovery: prior state is preserved, but no restore button exists yet; real cutoff/entry snapshot linkage, affected next-event entries and complete season checkpoint restoration remain future work. Old saved reviews may be reopened; stale ones must be recalculated/saved before apply. Historical cutoff labels remain as recorded, while apply always checks server time.

Validation: 199 passing / six pending. UI checks cover confirmation cancel/accept, repeat message, state display and sign-out clearing. Unit checks cover stale/unsaved/tampered/non-admin/at-cutoff rejection, replacement and immutable history. Fresh isolated emulator project verified concurrent apply once and corrected replacement with prior state retained. Local current-project endpoint access/stale-apply checks passed; no owner review applied by testing. Owner review pending.

### D71 owner verification — apply/repeat/reload

**26 November 2026:** owner completed application test steps 1–5 (calculate/save, apply/confirm, inspect, repeat, refresh/show state) and confirmed values remained the same. Mark isolated apply repeat protection and reload persistence owner-verified.

## D72 — Review and restore the preceding isolated example state

**26 November 2026:** owner approved continuing with recovery. Admin step 6 now offers Review recovery of last example application. It previews current/target available budgets, expandable driver values/tiers and championship totals, then requires Confirm recovery of example state plus confirmation. Undo restores the immediately preceding application's preserved before-state. If the first application had no before-state, it returns to no applied example run; it does not invent baseline applied balances.

Admin-only recovery transaction checks exact current application history, fictional event scope, preserved inputs, server time before the earliest current/saved next cutoff, and a review fingerprint over current/target state/deadline. Changed state/inputs reject stale recovery. Atomically records an immutable example_engine_recoveries record and replaces only example_engine_state. Saved reviews, applications, selections, input snapshots, drafts, publications and Pot money remain untouched. Repeat/concurrent restore cannot perform the same recovery twice. Reapplication after recovery uses a new immutable application record tied to the recovery ID; the original application is retained. Earlier applied states may be recovered in sequence while in bounds.

Scope: this is recovery of isolated fictional engine outputs only, not full season recovery or clearing active published event results. Real cutoff snapshots, next-event affected selections and wider event/season state remain future wiring. No owner state restored by automated testing.

Validation: 202 passing / six pending; focused UI checks cover review/confirm, no-applied-state display and role-loss clearing. Unit tests cover first/earlier-state recovery, reapply/recover cycles, preserved selections/history, stale token and exact cutoff/non-admin rejection. New isolated emulator project verified concurrent restore once plus reapply/recover. Current owner project Admin review and player denial verified read-only; target currently no applied example run. Owner review pending.

### D72 owner feedback — 27 November 2026

Owner reviewed the recovery slice and reported “that adds up good.” Record positive feedback on the recovery review. This response does not explicitly confirm completing every restore/refresh step, so do not mark the full recovery persistence journey owner-verified without that evidence.

## D73 — First cutoff snapshot rehearsal in entry-locking step

**27 November 2026:** owner approved starting cutoff snapshots. Added local Admin step 2 (Check and lock entries) Cutoff snapshot rehearsal, separate from the current Thruxton/actual Event 1 fixtures. Review shows 22 fictional active drivers, frozen category IDs/counts (14 M / 8 I / 6 JS), base prices, four selections and one missing entry, budgets, final selectable per-pick prices, entry revisions/timestamps, memberships and permanent Event 1 selected/no-SLD choices. Records Event 1 rules (3–6, no tiers/Elite premium, +5% SLD, £9.70 protection); validates entry uniqueness, active selections, within-budget pricing and submission time strictly before cutoff.

Source is a create-only fictional staged rehearsal with a simulated past deadline (26 November 14:00 UK), not reconstructed historic live data. Admin freeze transaction requires deadline reached and reviewed fingerprint unchanged, then creates immutable example_cutoff_snapshots/rehearsal. Repeated/concurrent freeze reuses that record. Reads thereafter use the frozen snapshot even if editable source changes. No real Event 1 submission, Thruxton input, driver grid, team assignment or existing engine checkpoint modified. Seed --with-cutoff-fixture creates only the separate rehearsal source.

Scope: snapshot foundation and persistence rehearsal, not real scheduled cutoff capture, admin post-cutoff configuration locks, atomic real entry/roster capture, later-event tier/repetition snapshotting or scoring/engine consumption. Those remain to be wired. No owner rehearsal frozen automatically.

Validation: 206 passing / six pending; UI verifies placement in step 2, freeze/reload and role-loss clearing. New isolated emulator verified concurrent freeze once and unchanged frozen roster/entries after later setup edit. Local Admin GET/asset and ordinary-player denial passed; owner fixture remains unfrozen for review. Owner review pending.

### D73 owner feedback — 29 November 2026

Owner reported cutoff rehearsal was OK and approved the next linkage. Existing frozen rehearsal record confirmed present by local reads; it was not re-frozen or modified for this work. Do not infer every manual review step from the brief feedback.

## D74 — Scoring and value/budget check consumes the frozen rehearsal

**29 November 2026:** added Calculate using frozen snapshot to Admin step 2 cutoff rehearsal. Read-only calculation reads only example_cutoff_snapshots/rehearsal and a separate fixed result/rule pack bound to that snapshot fingerprint. Uses snapshot drivers/eligibility/grid/category sizes and player selections/names, not editable setup/current rosters. Overall, seven standalone tables, Forever Forward, driver GP/EP/base-value movements, frozen team membership awards and submitted players' budget proposals are calculated. Event 1 totals supply Event 2 half-strength Boost. Existing value formula is shared through valuesOnly mode, not duplicated.

Rule/result pack is a create-only fictional calculation fixture attached now, not a claim all engine rules were captured at the earlier simulated cutoff. Results are from a fixed fictional complete grid, not official PDFs/current Thruxton draft. Input/result identity mismatch blocks. Taylor is shown with zero event points for missing entry; missing-entry budget processing and next-event tiers are explicitly excluded. No tier guesses from missing BTCC/ranking inputs. Current Thruxton results, saved runs/applications, actual submissions and public standings untouched; nothing saved/applied/published by calculation. Rehearsal remains separate from real event lifecycle and existing engine-run application route.

Seed --with-frozen-calculation-fixture requires the existing frozen record and never overwrites an existing pack. Admin endpoint GET only; ordinary player denied. Validation: 209 passing / six pending; focused UI/model tests include frozen-source consumption, ignored editable setup, mismatched roster/binding failure, repeatability and sign-out clearing. Live endpoint verified 22 drivers, PPV 841, five player scores/four budget proposals, repeat unchanged, applied=false. Owner review pending.

### D74 owner feedback — 29 November 2026

Owner could see the frozen calculation and approved proceeding with missing-entry/tier completion and saved-review linkage. This records visibility/continuation, not an independent validation of every score.

## D75 — Complete frozen review: missed entries, Event 2 tiers and persistence

**29 November 2026:** frozen rehearsal now calculates all five player budgets. Missing entry explicitly supplies no picks and zero driver-budget movement; base budget stays unchanged, while normal next-event Boost/team bonus/protection remain separate. Existing non-missing budget outputs remain unchanged. Taylor's example: base £10.00 unchanged, Event 2 half-strength Boost 2p. No missed-entry penalty invented (configured policy is zero).

Added separate create-only fictional ranking pack bound to the frozen fingerprint: explicit first/surnames, zero example BTCC points, no earlier weekend history, configured tier populations and next-example cutoff. Uses the existing shared driver preparation/tie logic to produce all Event 2 tiers from Event 1 scores. Example allocation 3 Elite / 6 High / 7 Middle / 6 Low. Ranking inputs cannot override frozen identities/base prices. Existing frozen snapshot and fixed results/rules pack never overwritten.

Admin step 2 Calculate using frozen snapshot now offers Save frozen engine review and Show frozen engine reviews. Save transaction recalculates server-side, checks reviewed calculation fingerprint and next cutoff, and immutably preserves frozen snapshot, result/rule pack, ranking pack and complete outputs in example_frozen_engine_runs. Concurrent/repeat save reuses one content-addressed version. Scoped existing history reader opens these reviews separately from prior Thruxton records. Historical view labels preserved outputs and requires current calculation to save again. New calculation version frozen-rehearsal-v2 prevents silently treating older partial outputs as equivalent.

Scope: complete saved calculation for the frozen fictional rehearsal, not yet routed through apply/recovery or official-results publication. No real account/selection/public standings changes. Earlier Thruxton application/recovery remains separate and unchanged. Real automatic cutoff lifecycle and later-event authoritative inputs still outstanding.

Validation: 212 passing / six pending. Model/UI checks cover missed-entry base, complete allocation, save/reopen, unchanged source data, scoped history and stale/cutoff/access rejection. New isolated emulator verified complete review concurrency/history. Local Admin returned five budgets/22 assignments, Taylor base1000/Boost2, applied=false; stale save409 and player denial. No owner review auto-saved/applied. Owner review pending.

### D75 owner feedback — 29 November 2026

Owner could see the complete frozen-review slice and explicitly approved connecting it to apply/recovery. This records visibility and authorisation, not full manual persistence verification.

## D76 — Frozen review through isolated apply and recovery

**29 November 2026:** added Apply saved frozen review, Show applied frozen state and Review frozen-state recovery within cutoff rehearsal. Saving/opening a complete frozen review enables apply. Confirmation precedes the write. Recalculates from frozen snapshot/result-rule/ranking packs, verifies exact fingerprint, saved inputs/outputs/version/status, next cutoff and observed state fingerprint. Whole five-player/22-driver output set (Overall, standalone, Forever Forward, values, tiers, awards, budgets) replaces example_frozen_engine_state/rehearsal. Repeat active run is idempotent. Immutable example_frozen_engine_applications records preserve before/after state.

Shared recovery service now supports explicit frozen-rehearsal scope with separate state/run/application/recovery paths. Recovery review shows budgets and expandable driver values/tiers before confirmation; exact state/history/token and earliest saved/current next cutoff checks apply. Restores prior applied frozen state, or no applied run after first application. Reapplication after recovery records a new immutable application. Snapshot, frozen entries/prices, source packs, saved reviews, earlier Thruxton state/history, real accounts/publications and Pot records are untouched. Old Thruxton UI/service retain their default scope. Unknown history/recovery scopes reject rather than selecting another state.

Scope remains fictional isolated engine state, not a public results publication or full real-season recovery. Source packs are fixed testing inputs; actual official result editing and automatic real cutoff capture remain future integration. No owner frozen run applied/recovered by automated checks.

Validation: 216 passing / six pending; focused apply/UI checks after final status guard passed. Tests cover repeat/concurrent apply, current-state fingerprint, corrected replacement from original budgets, prior restoration, reapply, cutoff/access rejection, scoped isolation and sign-out clearing. New isolated emulator verified concurrent apply/recovery once and subsequent reapply. Local owner-project state/UI asset/access/stale-apply checks passed read-only. Owner review pending.

### D76 owner feedback — 29 November 2026

Owner responded “OK, thats fine” to the connected frozen apply/recovery workflow. Record positive feedback; the brief response does not explicitly confirm completing each apply/repeat/refresh/recovery step, so keep the exact manual verification scope distinct from automated test coverage.

## D77 — Frozen result entry/publication feeds the frozen engine

**29 November 2026:** owner approved proceeding to frozen official-result-entry/publication linkage. Added Step 3 Frozen rehearsal results and publication editor (R2P/three sessions, start/finish/status, eligible category FL, four source URLs). Roster, categories, frozen grid/player picks assembled server-side from immutable cutoff snapshot; client sends only raw ID/session rows and source URLs. Shared validator/scorer now accepts explicit expected frozen fixture while old Thruxton defaults remain unchanged. Duplicate classified finishes/category awards block save; incomplete drafts may save, full publication validation rejects missing source links/required results/starts. DNS/DSQ clears/disables FL in this editor. No fuzzy driver identity import or PDF approval implied.

Draft revision CAS and immutable per-save history under example_frozen_result_drafts. Review checks the exact saved revision/fingerprint; explicit confirmed publication creates immutable per-revision example_frozen_result_publications history plus active pointer. Repeated/concurrent publication reuses the same version. Source links are format validation only, not independent official-result verification. Publication blocked at next example cutoff; wider post-cutoff sporting correction remains undecided.

Frozen calculation/apply now consumes the current matching publication once present, otherwise retains the clearly labelled fixed pack before first publication. No draft fallback. Effective calculation pack includes published raw results, revision and publication fingerprint; saved new review also preserves full publication including sources. New publication changes engine fingerprint and stales old saved review; does not auto-apply/alter existing state. Local publication event refreshes frozen calculation display without page reload and clears selected old run. Initial fixed results/rules, snapshot, selections, existing runs/applications, real accounts, old Thruxton/public results and Pot records untouched.

Scope is still the separate fictional frozen rehearsal, not real season official results/public player standings or automatic real cutoff capture. Independent checking-pack/PDF workflow is not yet linked to this new editor. Existing Step 3 Thruxton editor remains available and separate.

Validation: 221 passing / six pending; eight focused checks passed after adding full publication provenance to saved inputs. Tests cover result edits/draft isolation/source validation, roster/duplicate/access/stale rejection, immutable publication, new engine review/apply/recovery from publication, editor placement/status/scoring/source input and sign-out clearing. New isolated emulator verified concurrent publish once and resulting review/application. Owner-project GET loaded 22-driver unsaved draft revision0/no publication; ordinary player denied and asset available. Owner results not saved/published by tools. Owner review pending.

### D77 owner verification — 29 November 2026

Owner reported “that works” after the frozen result edit/save/validate/publish test instructions. Record owner approval of the visible frozen results-to-publication workflow. Do not infer a separate new engine application/recovery test or independent official-source verification from this response.

## D78 — Complete corrected-weekend integration rehearsal

**29 November 2026:** owner authorised the end-to-end correction rehearsal. Added a reusable integration scenario and regression test. Executed against a fresh isolated demo Firestore emulator project, not owner fixtures: publish baseline → save/apply complete frozen review → save correction without changing published/applied outputs → publish correction → reject old engine run → save/apply replacement → repeat/reload → recover preceding applied outputs → reapply corrected review. Ten explicit checks passed, including unchanged full frozen-snapshot hash (entries/prices/SLD/memberships), preserved earlier saved review, no duplicated outputs and publication retained during engine-state recovery.

Fictional scenario changes Ash Race 3 to DSQ: driver weekend 72→51; Sam/Jamie/Alex/Robin event totals 172→151. Their proposed bases £10.27→£10.16 and available amounts £10.32→£10.21. Taylor stays zero event points, £10.00 base, £10.02 available. These figures describe separate test data, not current owner account state. No owner publication, applied state, selection or production data changed.

Report: output/reports/2027-corrected-weekend-rehearsal-2026-11-29.md. Full suite 222 passing / six pending. Service/Firestore integration verification is distinct from manual browser review, official PDF verification, real cutoff capture or full real-season recovery; those are not established by this rehearsal.

## D79 — Provisional, event-confirmed cutoff times

**5 December 2026:** owner agreed to build against the existing 2027 event calendar while confirming session/cutoff times later. Working cutoff remains 14:00 Saturday Europe/London, explicitly provisional, with an event-specific editable deadline. Timing principle: after second practice, before qualifying starts. Official timetable must be checked and the individual deadline confirmed before real submissions open. Once locked, preserve that deadline and its frozen inputs; later calendar edits must not alter historic snapshots. Supersedes the earlier treatment of every 14:00 deadline as final.

Draft config now marks all ten event cutoffs provisional/unconfirmed and records the confirmation requirement. This is configuration/specification only: the real-event opening gate/editor is forthcoming, not claimed implemented. Existing local emulator fixtures, countdowns, submissions and frozen rehearsal snapshots were not changed. Build can proceed with provisional times.

Owner supplied revised practice/qualifying/R2P format. Previously confirmed qualifying-group scoring now flagged for review because a single group is described; no replacement scoring or silent deletion agreed. Existing scoring flag retained with review-required status until a decision is made. No official timetable verification or precise new session times inferred.

## D80 — Real-calendar preparation, cutoff confirmation and opening gates

**5 December 2026:** owner approved continuing against the existing calendar with provisional times. Added Admin Step 1 2027 calendar and event setup. Lists all ten real dates/rounds. Preparation stores cutoff UK time (14:00 initial), optional unknown FP2 end/qualifying start/timetable source/opening local datetime. Draft saves do not require unknown session times. Confirm requires a source URL and cutoff strictly after FP2/before qualifying; this records administrator confirmation, not independent verification of the linked timetable. Edits reset confirmation to provisional. UK time conversion handles GMT/BST and rejects nonexistent local times.

Preparation lives in event_preparations with revision CAS and immutable per-revision audit. Does not modify existing active events when saving/confirming. Opening is separately server-gated on confirmed timetable, opening window arrived/not past cutoff, ready season/versioned rules, explicit real-entry-backend readiness, confirmed event roster/prices/eligibility/tiers and enrolment. Existing local test events and locked/frozen events are protected. Opened/locked or cutoff-passed preparation cannot be rewritten through this interface. Positive fully-ready opening branch is tested only with isolated fixtures; owner state remains closed. No confirmed real timetable, roster or backend-ready flags invented.

Shared countdown now explicitly labels provisional deadlines (including accessible label), using active calendar/event data rather than unpublished planning edits. Current local Event 1 entry and all frozen rehearsals unchanged. UI can save provisional preparation now; confirmation/open remain unavailable until actual details/prerequisites are provided.

Scope: real-date planning and readiness controls, not completed general real-player entry backend, roster/enrolment managers, close/reopen amendments, automatic real cutoff snapshot capture or deployment. Entry backend readiness remains false/unset so the opening action cannot bypass the missing wiring. Actual event-by-event immutable locking is next lifecycle work.

Validation: 228 passing / six pending; tests cover UK conversion, ten-event listing, provisional save/confirm/reset, opening prerequisites, stale/access/at-cutoff protection, protected local event, isolated ready-open branch, UI placement/save/confirmation/open blocked and sign-out clearing. Fresh emulator project verified concurrent edit rejection, confirmation reload and no active-event write on blocked opening. Local Admin returned ten events, provisional14:00/canOpen=false; player denied and asset available. No owner preparation saved by tools. Owner review pending.

### D80 owner verification — preparation persistence

**5 December 2026:** owner confirmed event preparation remains saved after reload. Mark preparation save/reload owner-verified. Confirmation, opening real submissions and automatic cutoff capture were not reported tested and remain separate scopes.

## D81 — Confirmed season drivers/players feed event readiness

**5 December 2026:** owner approved linking event driver/player readiness. Step 1 calendar now offers Review event drivers and players. Admin-only service reads seasons/2027/drivers and /players, displays readiness issues and allows explicit event list confirmation from eligible current season records. No placeholder participants created. Known local example account IDs and localTestAccount/fictional records excluded. Driver confirmation requires explicit confirmationStatus=confirmed, active season2027 identity, base price and canonical/recognised category eligibility; Event 2+ also requires tier. Player confirmation requires enrolmentStatus=confirmed, matching UID, active season2027 name and valid budget/Boost. Existing source-record creation/confirmation managers remain separate future work.

Confirmed event rosters/enrolments store normalized source snapshots/fingerprints, IDs and immutable per-revision audit, with revision conflicts. Canonicalises M/I/JS without changing source docs. Requires a calibrated grid size (currently15–24), with exact tier counts for later events. No writes to source profiles, budgets, actual event/open state or submitted entries. Participant confirmation blocked once event is open/locked/past cutoff, including the existing open local Donington test fixture.

Preparation GET/open now rereads confirmed source records and rejects missing/unverified or changed lists, including changed price/eligibility/enrolment; stored snapshot itself must match its source fingerprint. Confirmation does not bypass timetable/season/backend readiness gates. This supersedes D80's test-only assumed confirmed roster documents: confirmation must now come from matching current source records.

Current owner emulator: zero ready drivers, zero ready real players; two local test accounts excluded; canOpen=false. This is expected while real confirmations/prices wait. No owner lists confirmed by tools. This is readiness wiring, not complete driver/player profile administration, real entry backend or automatic real cutoff capture. Existing local fixture must be deliberately migrated later, not overwritten.

Validation: 232 passing / six pending; ten focused checks passed after final source-integrity guards. Tests cover exclusion/incomplete data, versioned confirmations, changed-source invalidation, protected open events, positive isolated source-confirmed opening and UI controls/sign-out. Test helper now accurately supports collection reads. New isolated emulator verified concurrent confirmation conflict and stale-price blocking. Local read-only counts/access checks passed. Owner visual review pending.

### D81 owner visibility feedback — 5 December 2026

Owner supplied the readiness screen (zero ready, local Alex/Admin excluded, malformed other-uid rejected). Confirmed this was expected and owner approved proceeding. This verifies visibility of pending/ineligible explanations, not confirmation of real participants.

## D82 — Persistent preseason 2027 driver setup

**5 December 2026:** Drivers & pricing now saves the existing form/list to local emulator seasons/2027/drivers instead of browser-only drafts when backend=emulator. Default visual-only mode retains its browser draft unchanged. Keep 2026 low/high/average cue as reference; never autofill price or carry playing state. Supports pending drivers with price null/categories incomplete, explicit first/surname, optional price, eligibility, active status and confirmation. Confirmed requires identity names, price>=10p and eligibility; event confirmation/open remains separate. New records have zero points/selections, no tiers/EP and stable generated IDs.

Server Admin-only save with revision conflicts, duplicate-name/identity-key protection and immutable per-driver revision history. Rename retains ID and old identity keys. Preseason source editing restricted to draft season, with competitive-history/open/locked-event protections. No hard delete; inactive/pending status retained in history. Editing a source can stale existing event confirmations, requiring review; ready event view refreshes on local saved-driver event without manual reload. No owner drivers added by tools.

Browser-only drafts not auto-imported; existing local-storage data preserved. Connected form clearly identifies local 2027 season persistence. Source setup is not event pricing/engine override after launch, actual driver confirmation/pricing on owner's behalf, real-player enrolment, production backend or deployment.

Validation: 236 passing / six pending. UI verifies reference cue, unpriced pending save, fresh page reload, save notification and sign-out clearing. Service tests cover confirmation requirements, stable identity/history, readiness linkage, duplicates/stale/access/client competitive-field rejection and used-driver protection. Fresh isolated emulator verifies concurrent same-name creation once, edit/reload and confirmation readiness. Local GET/asset/player denial passed; owner list remains empty/editable. Owner review pending.

### D82 owner verification — pending driver persistence

**5 December 2026:** owner added Test Driver3, saw “2027 price: Not set · pending · active · revision 1” and confirmed it remains after reload. Mark pending/unpriced driver create/reload owner-verified. This record remains pending and is not evidence of a confirmed real-grid participant. Do not delete or alter it automatically; confirmation/pricing, edits and event enrolment are separate tests.

## D83 — Existing-account 2027 player enrolment administration

**5 December 2026:** owner approved player enrolment work. Players & teams → Profiles, teams and season membership now looks up an existing Auth account by exact email (or stable UID for editing), then saves pending/confirmed active season participation. Lookup does not create accounts, write membership or send email. Admin can choose season display name; no client budget/points/team/SLD controls. New season membership starts from agreed season/config values (£10/zero Boost currently), zero points/selections, no SLD/team. Existing valid 2027 playing values are preserved; inconsistent/partial records are not overwritten/reset.

Server verifies account existence/disabled state, shared local-example policy, season draft status, revision CAS and source identity. Rejects local examples, unknown/disabled accounts, competitive-field injection and edits to players with competitive history or open/locked event membership. Immutable per-revision player history. Confirmation feeds current event candidate readiness; event list confirmation/open remains separate. Event opening now records enrolled player IDs so later source edits can detect use. Local source-change notification refreshes clean event-readiness view without page reload.

Known local Alex/Admin excluded. Malformed other-uid remains uneditable/ineligible; no cleanup or placeholder account created. Source emails remain in Auth/lookup response, not new season records. Existing real-account reuse will need the production adapter; current API still strictly local emulators. No registration/invitation, teams assignment, post-launch late-enrolment exception or real submission backend supplied here.

Validation: 241 passing / six pending. Tests cover exact account lookup, pending save/reload/confirmation, zeroed new state, unchanged existing budget, event readiness, stale/access/test/disabled/missing/inconsistent/used-player protections, and UI role clearing. Fresh isolated Auth/Firestore project verified concurrent enrolment once, confirmation and readiness without email. Owner project verified Alex lookup excluded and ordinary player denied read/write access; no owner account/profile/enrolment changed. Owner visual review pending.

### D83 owner verification — local account exclusion

**5 December 2026:** owner looked up Alex Local Test (alex@example.test), saw the explicit local-test exclusion and existing revision0 season record, then approved the result. Mark account lookup/exclusion display owner-verified. No real-player enrolment save/confirmation or registration was reported tested; keep those scopes separate. Preserve existing test account and selections.

## D84 — Prepared-calendar submissions and later-event validation

**6 December 2026:** owner approved resuming event submissions/cutoff work. Added a separate authenticated prepared-entry endpoint and opt-in Garage ?preparedEvent=event_XX mode. Opening an actual ready event now seals a versioned context/fingerprint: roster/prices, enrolled player budget/Boost/team-bonus inputs, rules, dates and enrolled IDs. Preparation offers a prepared Garage link only for this path. Existing Event1 local-example endpoint/fixtures and default Garage remain unchanged.

Server checks season/backend readiness, confirmed/open event window, sealed context integrity, own UID/current 2027 participation and event enrolment. Calculates spend/EP/SLD and modifiers from prepared inputs, never client totals/current unprepared budget. Revision CAS plus immutable per-entry versions; entry stores priced picks and context fingerprint. Existing entry under a different context is blocked for reviewed treatment, not overwritten. Save blocked exactly at server cutoff; GET preserves saved selection. This is time-based entry locking, not yet aggregate immutable cutoff capture.

Later-event rules validate tier population/Elite ordering; ordinary repetition uses previous two locked event snapshots, permanent SLD uses Event1 snapshot. Required prior snapshots must have correct schema/year/event/frozen state and verified content fingerprint. Missing/invalid history blocks rather than guessing. Permanent SLD counts normally and must be included, cannot change, remains repetition-exempt; missing SLD driver requires explicit admin exception. UI supports later tiers/permanent SLD and server-clock-based deadline; default local UI stays compatible. Prepared EP uses frozen-rule PPV/current prepared base TDV. Event1 remains tier-free.

Real submissions remain disabled (entryBackendReady unset, real confirmations/timetable incomplete). No readiness flag, enrolment, roster, owner entry or frozen state changed by tools. Paddock still uses the existing local example; general real-event automatic discovery and aggregate cutoff capture remain next wiring. Prior-history test snapshots are synthetic, not claims actual calendar events were run.

Validation: 246 passing / six pending. New server/UI tests cover own UID, prepared-budget/price recalculation, history/version save/reload, early/exact cutoff, changed-context/local-example protection, permanent SLD plus additive Elite pricing, repetition, tier visibility and missing history. Fresh isolated Firestore emulator verified Event3 concurrent save once/reload411p/exact cutoff. Local current-project old Garage remains200; prepared reuse of local example/unopened Event2 blocked409. No owner entries altered. Final fingerprint-history guard covered by full suite. Owner review not required to supply extra real data for this backend slice.

## D85 — Immutable calendar cutoff capture and local deadline worker

**6 December 2026:** owner approved continuing with actual calendar cutoff snapshots; no extra manual input needed. Added event_cutoff_snapshots/event_XX capture for opened, confirmed, sealed prepared-calendar events. Atomic transaction revalidates full prepared input/entry identities, revisions, server submission timestamps within window, prices, budget, EP, team/tier/repetition and permanent SLD against shared prepared selection logic. Captures prepared event, rules, driver base/EP and grid/category IDs/counts, PPV/TDV/VV, player budget/team inputs, accepted entries/priced picks, missing players and locked selected/no-SLD choices. Existing snapshot must pass fingerprint integrity and is never replaced from changed live data.

Snapshot creation and event locked/closed marker commit together. Captures can occur at/after server cutoff, never before; effective deadline retained separately from materialisation time. Regular entry saves stop at exact cutoff independent of capture timing. Locked prepared entry reads trigger capture fallback and thereafter use own frozen entry/prepared inputs instead of mutable latest pointers; unexpected different/tampered histories fail closed. Previous two actually captured snapshots now drive later repetition/SLD as tested across Events1/2/3. Shared selection-context extraction avoids divergent capture pricing logic.

Local-only preview worker starts on server startup, checks every15seconds, captures due prepared events and retries reported failures; ignores existing local example/rehearsal records. Restart after deadline can capture unchanged sealed inputs and validated pre-cutoff submissions, not reconstruct arbitrary edited historic data. Production scheduling/hosting adapter is not deployed; requires separate implementation. Server exposes stop hook for worker. Admin step2 Calendar event cutoff record reads preserved record and offers guarded due capture retry. All capture/status routes admin-only; prepared player fallback captures server-side only after own event validation.

Existing local Event1/current owner calendar events were not captured. Real submissions remain gated, unknown prices/player confirmations/session times unchanged. Actual general results/publication/engine consumption and public event discovery must still be routed from these new calendar snapshots; earlier frozen rehearsal remains separate.

Validation: 252 passing / six pending; focused final UK timestamp rendering check passed. Tests cover early denial/concurrent creation once, missing/no-SLD capture, root mutation ignored after freeze, invalid submissions/context failure, worker delay/legacy exclusion, access/UI and actual captured multi-event history. New isolated real Firestore project captured Event1 once, worker captured Event2, Event3 rejected third normal repetition and accepted permanent SLD/valid411p team. Local current-project Admin status/read and player denial/legacy Garage checks passed; no owner event captured. No user manual test requested while real events unready.

## D86 — Shared prepared-event discovery for Paddock and Garage

**6 December 2026:** owner explicitly requested connecting Paddock/Garage to prepared calendar events. Added authenticated read-only current-entry endpoint. Real player discovery follows runtime/current_event (created atomically on actual event opening), delegates to authoritative prepared entry and returns pinned Garage/API URLs. Pointer cutoff status updated only for its own event, so late capture cannot replace a newer active reference. Opening another event while an earlier submission window is still open is rejected. No scanning whole calendar/snapshot collections per player refresh.

Known local-example accounts alone use the existing Event1 example route, explicitly labelled. Pending participation/no opened event/not enrolled for active event produce waiting states with no fictional selection fallback. Invalid/unavailable data remains an error rather than pretending no submission. Existing Alex entry and legacy API preserved. No owner calendar event opened or pointer manually created.

Paddock renders current event number/name/deadline, picks needed/submitted/locked, saved picks and permanent SLD from this response. Links pin Garage to the same event. Default connected Garage discovers current event then pins writes to its returned entry API; an active event change cannot retarget unsaved picks. Waiting Garage hides example roster and watches for a ready event while preserving session boundaries. Local example result card stays separate and hidden for prepared/waiting real contexts. Predicted totals format to at most one decimal for display; stored precision unchanged. Refresh on navigation/focus and periodic visible-page refresh, with monotonic server-time locking and sign-out clearing. Discovery polling60s (previous15s), pauses hidden-page polling; one active reference avoids repeated full scans.

Scope: local-emulator connected pages; production adapter/deployment and general real-calendar results/publication/card wiring still outstanding. Alex remains on labelled local example because real calendar events/participants/times not ready. No user extra data entry or manual fixture conversion needed.

Validation: 259 passing / six pending; focused final display checks passed. Tests cover shared prepared URL/own entry, explicit example isolation, waiting states, pending/un-enrolled identity privacy, event-number/tier/SLD display, save→return→locked lifecycle, default Garage discovery/pinned save and pointer updates not clobbering newer events. Fresh isolated Firestore project executed actual preparation/open→reference→discovery→save→cutoff capture. Current owner API verified exact same Alex saved entry on example route, no prepared event opened. Owner visual review pending; new real-calendar path tested in isolation.

## D87 — Calendar results entry and immutable publication from actual cutoff records

**6 December 2026:** owner approved general calendar results/publication. Admin Step3 now offers Calendar event results with the real ten-event selector. Reused the existing result editor as a configurable component and the existing bound-results server validation/scoring. Calendar mode requires a valid immutable event_cutoff_snapshots/event_XX record; initial R2P/race results and grids are blank (never imported from rehearsals). Drivers, identity/categories, grid/category counts and player selections come only from that event's locked record.

Admin can enter start/finish/status/category FL and four source links, save with revision conflicts/immutable draft history, validate saved scores and explicitly publish. Calendar drafts/publications have separate calendar_result_drafts and calendar_result_publications namespaces/history. Source URLs are format validation, not independent official evidence. Existing frozen/Thruxton rehearsals remain unchanged. Client cannot change frozen fields, duplicate finishes/FL awards block save, incomplete data/sources block publication. Editor pins endpoint to chosen event, protects unsaved event switches and clears on role loss.

Corrections remain bounded by next event's confirmed active/preparation cutoff when present; otherwise existing provisional calendar cutoff is used with explicit review warning until confirmed (next submissions cannot open unconfirmed). Final event has no agreed correction boundary: first publication is supported, changed republication after it is blocked pending that decision. No policy for post-boundary sporting-only changes invented. Publishing creates scores/history only; no budget/profile/selection/engine application writes.

Scope: calendar-specific Admin result/publication workflow now connected to actual cutoff snapshots. General calendar engine review/apply/recovery and public calendar Results/Standings/Paddock results display still need wiring; the earlier frozen rehearsal engine continues using its own source. Independent calendar checking-pack/PDF evidence linkage remains future work. No actual owner calendar event opened/captured or owner results saved/published by tools.

Validation: 263 passing / six pending. Tests cover blank templates, frozen roster/entry scoring (isolated example153 points), missing cutoff/access/tampering/duplicate/stale errors, next-cutoff guard and final-event correction hold, immutable histories and UI selected-event/discard/publish/role clearing. Existing rehearsal tests pass with shared editor. Fresh isolated Firestore project verified capture→blank entry→save/review→concurrent publish once/history. Local current-project calendar GET correctly409 before cutoff, ordinary player403, existing rehearsal200/asset available. No user manual input/testing needed while calendar events unready.

## D88 — Published calendar results on player pages

**6 December 2026:** connected the authenticated published-results feed to explicit calendar event IDs and, for real season accounts, the current prepared event reference. Known local accounts retain the labelled fictional example by default. No opened/current calendar event, missing publication or draft-only event returns empty rather than substituting fictional scores. Published calendar records must match their valid immutable cutoff fingerprint; frozen selections and EP are restored from that cutoff, never a live profile or edited draft. Feed omits source links, author, review token and raw draft metadata.

Results and event tables now render calendar event names/numbers, published scores and frozen picks, defaulting to the signed-in player's row. Category changes use the loaded publication. Revision refresh/sign-out handling retained. These remain event tables, explicitly not cumulative season totals. The Paddock permits the matching calendar publication card/link while keeping unrelated/fictional publications out of prepared-event views. Real scoring/budget/price engine application is not triggered by reading or publishing results.

Validation: 268 passing / six pending; git diff --check clean. New service tests cover blank/draft isolation, frozen picks/EP, publish then correction visibility, private metadata removal, invalid identity/event and tampered cutoff. Browser DOM tests cover actual-calendar labels, own-player selection and event links, alongside existing fictional-view regression tests. Tests used in-memory isolated event fixtures; no owner calendar event, result, entry, readiness flag or account changed. No new owner manual test required. General calendar engine review/apply/recovery remains next; it must use preserved starting/prior-event state and real ranking inputs, never the rehearsal's zero-history fixture.

## D89 — Calendar engine calculation and immutable saved reviews

**6 December 2026:** owner requested continuing autonomously until a concrete manual testing point. Added Calendar event engine review in Race weekend Step4. New server calculation uses valid calendar cutoff, exact published result revision, preserved engine rules and a separate saved actual-BTCC-points ranking input/source. No missing points/name/history is filled from the fictional fixtures. Participant readiness now requires explicit first/surname and seals them; new opened event contexts preserve engine/start/budget rules. Old snapshots are not migrated silently.

Event1 uses zero season championship history and agreed fresh budgets/Boost. Later calculations require valid applied predecessor state, accumulate Overall/seven standalone/Forever Forward/team totals, retain inactive prior totals and common weekend-position history, and verify starting base prices/budgets/Boost/team bonus against it. Budget Boost uses cumulative championship position rather than weekend position. Missing entries score zero with no driver-value budget movement. Team awards use cutoff membership; no teams recorded means no invented award. Next-roster preview assumes unchanged active grid. Final event creates no next-event selection budget; final correction/recovery deadline remains undecided.

Admin can save/read an immutable exact review, including inputs/hashes and preserved original engine start. Concurrent identical saves create once. Republishing requires reconfirmed BTCC input revision. Corrections calculate from original inputs, preserve previous reviews, and do not compound. Changed predecessor blocks the preserved event chain pending review. No actual calendar apply/recovery or source-account/driver writes supplied in this slice; applied-state reader is the contract for that following stage. Existing rehearsal apply/recovery remains intact.

Reached owner test point: separate fictional project/demo on2029 with lime ISOLATED ENGINE TEST banner, pre-entered roster/results/championship points. Test153 before save, save immutable review, refresh/signout/in, load/reload saved review and compare. Detailed link/steps/restart info in 2027-calendar-engine-testing.md. Existing owner local site2028, Alex/Admin selections, Test Driver3 and real readiness flags unchanged. No production operations.

Validation: 276 passing/six pending; meaningful browser DOM and model/server tests. Independent real Firestore project verified concurrent save once, original153→corrected138, original base1000p and engine-start unchanged, old review retained and no applied state. Owner-facing separate Auth9101 + Firestore read + HTTP review/feed153, correct runtime project/banner, allowlisted assets and denied private/unauth reads verified; its review deliberately unsaved for owner testing. No native screenshot available. Owner manual save/reload verification pending; pause here before connecting calendar application.

### D89 owner verification — refresh persistence

**6 December 2026:** owner reported “that works fine after refresh” in response to the calendar saved-review test. Mark save/refresh/reload owner-verified. Sign-out/in was not separately reported in this message. Proceed to calendar checkpoint application; preserve existing saved review/test data.

## D90 — Apply the exact saved calendar review to a preserved checkpoint

**6 December 2026:** after owner confirmed refresh persistence, continued to checkpoint application. Admin Step4 emits only the selected saved/current review to Step5's Apply saved calendar engine review. Step5 loads saved outputs and current applied values for comparison, then explicitly applies. Unsaved edits, event/publication changes, role loss or stale requests clear/disable controls. A repeated application reports Already applied without changes. Existing owner saved review is preserved and deliberately not applied by tools.

Server action apply-review verifies current publication/ranking/calculation, exact immutable saved review and preserved start, next-cutoff boundary and expected active-state fingerprint. Stores calendar_engine_state/event_XX with complete derived prices/tiers, all championship totals, driver history, budgets/team awards and session results, plus immutable calendar_engine_applications before/after ledger/fingerprint. Reads/retries validate current checkpoint against its application ledger and saved run. Concurrent identical apply writes once; corrections replace from original pre-event inputs, do not compound, and retain prior applications/reviews. Later-event calculation can use the actual predecessor checkpoint. At final event, first apply/retry is supported; changed replacement is blocked pending final correction policy.

Scope: applies the derived calendar checkpoint only. Does not update season driver/player source documents, next-event roster/enrolment, current entry contexts, player-facing cumulative standings or Pot ledgers. Those adapters and full calendar recovery are subsequent work, not implied complete. Source identities/readiness/owner selections unchanged; no production actions.

Validation: 284 passing/six pending. Server/DOM tests cover exact apply/reload/retry, concurrency, correction153→138, original1000p base, two-event cumulative application using captured predecessor entry history, access/stale/injected/tampered state/history/deadline guards and Step5 selection/role clearing. Independent real Firestore project demo-btcc-2027-review-880hs3 verified apply-once, reload, correction, repeat unchanged and preserved previous state. Owner project2029 kept unapplied for next test: load review in Step4; Step5 load/apply/reapply; refresh/load and compare153 and budgets. No new user inputs needed. Pause for that owner test.

### D90 owner verification — application/repeat/refresh

**6 December 2026:** owner confirmed “153 pts and £10.22 didn't get doubled or changed after refresh”. Mark first application, repeat idempotence and applied checkpoint refresh persistence owner-verified. Proceed to read-only Paddock championship/next-event budget connection; preserve this applied checkpoint.

## D91 — Read-only applied championship and next-budget connection to Paddock

**6 December 2026:** following owner verification of153 points/£10.22 with no doubling after refresh, connected Paddock to the applied calendar checkpoint through authenticated own-player GET /api/2027/season-status. Selects current prepared event's applied checkpoint, or immediately previous event when the next selection window is current. No scans over all historical collections and no fallback to fictional scoring or mutable profile points. Verifies cutoff, saved run, application ledger and applied outputs before returning a restricted own-player summary; omits raw source links, roster/picks, engine inputs and other players' entries. Known Alex/Admin examples remain separately labelled; waiting/un-enrolled/missing-history/invalid-source cases do not substitute a test score.

Paddock championship position/points/progress and scored-weekend hero now reflect the checkpoint. Compact Your season panel after the entry/target grid shows explicitly next-event available budget and components, plus collapsed nine championship totals. News/Pot exposure and champions banner remain in their agreed positions. Existing target panel uses applied gaps when available. Original locked entry, spent/EP/SLD and prepared event context are unchanged. Metrics link to the actual compact summary; links to event tables are explicitly labelled event tables, not cumulative full-league standings.

If results are republished before recalculation, last applied season points are labelled pending and stale next-budget amount is hidden. Opening the next event keeps its selection-needed hero; previous scored event does not replace it. Visible60s/focus/navigation refresh; entry renderer's clock reapplies cached summary without fetching each second. Sign-out/generation guards clear/discard private or late responses. No application, source profile/driver update, event opening, readiness change or Pot write performed.

Validation:293 passing/six pending. Own-only waiting/isolation, current/previous checkpoint, pending corrected publication, immutable sources/history and method/access guards; DOM/integration tests exercise applied153/£10.22 alongside original locked entry, actual correction153→138 refreshed on focus with profile base still1000p, stale amount hiding and sign-out/late response clearing. Actual owner project's HTTP feed verified153/1022p/nine tables and denied anonymous/POST access, without altering checkpoint. Native screenshot verification unavailable. Owner manual Paddock review pending: same2029 test site,153 season points, position1, £10.22 labelled for Brands Hatch Indy, original entry still visible, refresh persistence. Pause at this visible end-to-end test before next-event preparation/source adapters and full cumulative standings/recovery work.

### D91 owner verification — Paddock refresh

**6 December 2026:** owner confirmed “that stays after refresh” for the Paddock checkpoint display. Mark applied season totals/next-budget Paddock refresh owner-verified. Proceed to consistent account-profile display; sign-out/in and other unconnected pages are not implied tested by this confirmation.

## D92 — Profile uses the same applied points, next budget and frozen SLD

**6 December 2026:** connected the account page's Your season section to the existing own-player season feed. Actual calendar profiles now show applied season points/position and explicitly next-event available/base budget/Boost/any team bonus or protection, rather than stale raw source profile amounts. Shared feed now also returns the own frozen cutoff SLD selected/name/locked state. If own participation is absent in that cutoff, SLD is unknown/null rather than falsely reset to no SLD. Profile shows permanent choice from the snapshot; no changes to selection/SLD logic or prices.

Pending revised results label last applied points and hide stale budget components. Loading/error/waiting does not substitute source zeros or fixture totals. Explicit local account examples preserve their labelled original source values. Sign-out clears cached season DOM, display name/email/form values. Existing profile/name editing remains disabled. No source player/driver, budget, applied run, selection, readiness or production writes; next-event preparation adapter remains outstanding.

Validation:296 passing/six pending. New DOM tests verify153/£10.22/frozen Driver1 locked SLD while source remains0points/1000p/null SLD, pending amount hiding, loading/error/legacy separation and sign-out clearing; existing Auth/account tests pass. Actual owner project HTTP source verified153/1022p/Driver1 locked and account feed asset, read-only. Owner profile visual/refresh verification pending: same2029 test site → top-right My profile →153 points, next-event£10.22, Driver1 locked →refresh compare. Main local examples and user's applied checkpoint preserved. Native screenshot not available. Pause at this test; full cumulative league standings, next-event/source adapters and calendar recovery still separate work.

### D92 owner verification — profile presence

**6 December 2026:** owner confirmed all requested applied points, next-event budget and locked SLD are present in My profile. Mark profile display owner-verified. Profile refresh/sign-out/in was not separately reported in this message. Proceed to full-player cumulative standings, preserving the same applied checkpoint.

## D93 — Full-player cumulative season standings, separate from event tables

**6 December 2026:** after owner confirmed profile values present, connected full-player standings for Overall, R2P, Races1–3, Manufacturer, Independents, Jack Sears and Forever Forward to the same validated applied calendar checkpoint. Read-only authenticated GET /api/2027/season-standings reuses the source/run/ledger integrity checks. Returns only names, stable public row aliases, season/event points, shared rank and previous position/movement; no raw Auth UID, player money, selections, email, driver/engine inputs or source URLs. Confirmed but not-yet-scored participants can view tables without inventing an own score. Known local examples retain their separate event-example route.

Season mode is standings.html?backend=emulator&view=season. Normal Standings navigation from connected calendar accounts now sets this mode; profile/Paddock also link explicitly. Existing links with event IDs retain event tables and Results links preserve the selected championship. Default old event route remains available for compatibility. No season/event points mixing or 2026 data transfer. Latest applied event only; historical checkpoint selector and team championship view remain separate future wiring.

All nine tables load once per feed refresh. Championship changes, search and Find my row use cached data; ties retain shared rank under filtering. Movement uses actual pre-event cumulative totals and is unavailable for Event1 rather than invented. Own row highlighted, gaps relative to leader, next higher-total target. Visible60s/focus refresh and new application/publication revision tokens; stale published correction explicitly marks last applied totals pending. Auth/error/waiting clears private rows/metrics without fixture fallback. Existing visual-only previews and event tables remain unchanged.

Validation:302 passing/six pending. Tests use a separate three-player tied-score fixture, own alias/privacy assertions, real two-event application proving prior153 plus latest weekend totals, pending/canonical guards, cached nine-category/search/Findmyrow/refresh/sign-out behaviour and legacy event-table regressions. Owner project's actual HTTP feed verified nine tables, own153/position1, no private fields, anonymous/POST denial; Paddock153/1022p unchanged. No owner roster/participants/snapshot/run/application/readiness/profile writes. Native screenshot unavailable. Owner next test: refresh same2029 site, Standings navigation → cumulative season table, own row153/position1; switch category/back Overall, Find my row and refresh. One-player owner fixture is expected; no further data entry. Pause for this visible test.

### D93 owner verification — standings and category totals

**6 December 2026:** owner confirmed the requested standings flow is working/showing as expected and different categories show their different point totals. Mark cumulative standings/category display owner-verified. The owner fixture contains one player, so multi-player tie/gap/movement behaviour remains automated verification, not an owner-tested live league.

## D94 — Saved next-event preparation proposal from the applied checkpoint

**6 December 2026:** continued with Admin Race weekend Step6 Calendar next-event preparation. GET/POST /api/2027/admin/calendar-next-event?eventId=event_XX reads the completed event's applied checkpoint and builds a private next-event proposal. Requires valid cutoff/application/run history and exact currently applied published/ranking inputs. For Event3 onwards, repetition uses both captured previous selection histories, with predecessor snapshot fingerprint linkage; permanent SLD is exempt. Changed publication/ranking must be applied first, rather than silently using an old engine source.

Uses applied next base prices and tier/Elite ordering. Recalculates EP from proposed next TDV/theoretical PPV; does not reuse completed-weekend EP or premium-adjusted prices. Players use applied base/Boost/temporary targeted team bonus/protection/available budget, with immutable SLD choice and blocked ordinary drivers. Prior Underdog designation is cleared; next Underdog remains a separate manual choice. Values are copied/reviewed, not incremented on save. Same-grid assumption is explicit; changed/new/returning/departing grid rebalancing and next participation still require reviewed confirmation.

Versioned calendar_next_event_drafts/event_XX plus immutable revisions bind source state, snapshot, run, ranking/publication and target-rule fingerprint. Concurrent identical save creates once. Corrected source regenerates proposal from original applied outputs; stale fingerprints/revisions or tampered records fail, old draft preserved. Cannot replace opened/locked/past-cutoff next-event inputs. Final calendar event has no successor. Role loss/source-change clears private UI and disables stale saves.

Scope: saves a preparation proposal only. Does not confirm participants, set readiness, open submissions, create selections, update master player/driver records or mutate the completed checkpoint/standings/Pot. Feeding reviewed proposals into actual event roster/enrolment/sealing remains the next adapter; it is not implied completed by draft persistence. Existing Step1 participant/timetable confirmation remains separate. Main owner accounts, source budgets and old selections remain unchanged.

Validation:309 passing/six pending, with seven focused next-event tests after predecessor-history guard. Tests cover fresh EP/tier/base/budget proposal, save/reload/concurrent-once, corrected draft1022p→1017p without compounding, actual two-event repetition history/SLD exemption, source/access/tamper/injection/open/deadline/final-event guards and Step6 save/reload/role-loss/stale-response UI. Fresh real Firestore project demo-btcc-2027-review-khpccl verified one saved revision/concurrent retry,1022p,15drivers/Elite3, no submissions/roster opened and unchanged original1000p source/applied checkpoint. Owner project read preview verified Event2 Brands1022p/3-4-4-4/locked SLD; its draft left unsaved for owner test, applied153/1022p unchanged. Native screenshot unavailable.

Owner next test: same2029 Admin → Race weekend → Step6 Calendar next-event preparation → Load calendar events (source Donington) → review Brands Hatch Indy/£10.22/Elite3 High4 Middle4 Low4, save draft, refresh/load and compare. Draft does not open entries. No new data entry or actual participants needed. Pause at this proposal review before the confirmation/sealing adapter.

### D94 owner verification and night checkpoint — 6 December 2026

Owner confirmed the next-event draft test (“yep, that is a confirm”), then requested all work saved for the night and GitHub synchronized with the VS Code repository. Mark next-event proposal save/refresh/reload owner-verified. No automatic participant confirmation/opening is implied. Stop feature work after saving/syncing; resume with the reviewed proposal → actual participant/sealing adapter when asked.

Final validation309 passing/six pending and clean diff formatting. Main Auth/Firestore native emulator backup saved privately for6December; separate review Auth/Firestore backup also saved, plus portable typed Firestore copy containing18 documents restored/read back in a new empty local demo namespace. File checksums preserved; earlier private backups retained and all exports/credentials Git-ignored. No production credential/data access or manual deployment performed. Owner explicitly authorized GitHub synchronization of all saved local work/history.
