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
