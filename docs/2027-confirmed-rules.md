# Confirmed 2027 questionnaire and poll conclusions

Confirmed by the league owner on **31 October 2026**. These conclusions supersede earlier notes describing the listed decisions as pending. They do not make the example scoring/pricing engines production-ready.

| Decision | Confirmed direction |
| --- | --- |
| Minimum budget protection | £9.70 |
| Team of the Weekend bonus | £0.05 |
| Fantasy Team names | Teams choose their own names |
| Form Driver | Remove it; Elite takes over that role |
| SLD premium | +5%, reduced from 2026 |
| SLD and Star Driver pricing | SLD can interact with Star Driver pricing |
| Qualifying groups | Group performance will score in principle |
| Pit Stop Pot | Keep it broadly intact from 2026 |

## Explicit values versus unfinished calculations

The draft configuration records the confirmed amounts and directional flags. As confirmed on 1 November, starting budget is £10.00 and Event 1 Boost is £0.00. Detailed scoring remains unset. **£9.70 is budget protection, not an instruction to start everyone at £9.70.** The £0.05 bonus is not automatically granted to every player at initialisation.

Before live implementation, specify:

- Budget protection is now defined as max(base budget + Budget Boost, £9.70). It does not change the underlying base budget. Exact event processing/snapshot timing still needs implementation.
- How Team of the Weekend is determined, who receives the bonus, how ties are handled and when it is awarded.
- Team-name choice/editing timing and any validation requirements.
- SLD counts normally towards team size, budget and tiers (confirmed 7 November). Pricing is additive against the unrounded original base value, rounding only the final driver price to the nearest penny; SLD remains +5%. The former “SLD overrides all Star pricing” rule must not be carried over.
- The actual qualifying-group points table and how those points combine with the pole/final qualifying result.
- Any specific Pit Stop Pot changes or confirmation of exact contributions/prizes/rollover mechanics before implementing them. “Broadly intact” does not authorise inventing a replacement system.

## Other recorded rules remain in force

The 3–6 driver structure, tier limits, three allocated Elite drivers and ordinary-driver repetition limit remain recorded in `2027-selection-rules.md`. Optional Event 1 SLD choice becomes permanent at the Event 1 lock, including no SLD. Confirmed 7 November: SLD counts normally towards team size, budget and tier minimums/maximums.

Elite P1/P2/P3 premiums of +6%/+4%/+2% were confirmed on 1 November. Event 1 has no tiers; from Event 2 tiers use the immediately previous event’s fantasy points. Forever Forward is included, but its scoring is still to be defined.

## Implementation status

Recorded in the decision log and draft settings; relevant preview help text updated. No live Firebase rules, player budgets, pricing or scores changed. Existing downloaded/browser setup drafts are separate copies and will need review before use; this update does not silently overwrite them.

## 1 November 2026 gameplay decisions

The [owner-supplied full recap](2027-gameplay-recap.md) supersedes earlier provisional wording for the following:

- Start at £10.00 base budget with no Event 1 Boost. Available budget is **max(base + Boost, £9.70)**.
- Retain existing position-based Boost values: Event 2 at 50%, Events 3–10 at 100%. The numeric position table still needs extraction and review from 2026 before implementation; no replacement values have been invented.
- A missed submission earns zero event points and is recorded, with **no budget deduction**.
- Target base-value pool is approximately active drivers × £1.90. Exact individual values await the grid; Elite premiums are excluded from the pool.
- Elite premiums are confirmed at +6%/+4%/+2%; Form Driver is removed.
- Retain Underdog at −20%, eligible from the bottom half of the overall driver championship. Selection is an AI-assisted wildcard reviewed/set by the organiser, not an automatic best-value optimiser.
- SLD **+5% remains**, repetition-exempt, and tracks applicable Elite premiums/Underdog discounts. All adjustments are additive against base. Final-price-only nearest-penny rounding is confirmed; SLD team/tier counting is confirmed normal on 7 November.
- Event 1 has no tiers. From Event 2, tier and Elite ranking use the immediately previous event’s fantasy points as a 2027 trial.
- Ties: sum overall fantasy weekend finishing positions across all prior completed events (lower first), then actual BTCC championship points (higher first), then current fantasy base value (higher first). This supersedes the earlier best-event-finishes/deterministic-fallback wording.
- All active drivers without a previous-event result default to Low, including returning drivers. Reserve no-result drivers within Low’s quota first, then allocate ranked drivers to the remaining places. This replaces the earlier promotion wording. Their opening base value is manually judged. Grid counts outside the supplied 15–24 table and integration of newcomers into that table still need specification.

Store enough event snapshots and calculation inputs to compare 2026’s championship-based tiers with 2027’s previous-event method. The recap’s reported historical modelling figures are supplied rationale, not newly verified findings.

These settings are saved locally; they do not make the existing preview validation or pricing engine complete. Production data, emulator fixture records and downloaded setup drafts have not been overwritten.

## Further clarifications — 1 November 2026

- Underdog eligible count is half the active grid, rounded **up**: 20 → 10; 23 → 12, from the bottom of the actual BTCC championship.
- Event 1 has no Elite premiums or carried-over repetition restrictions. Its team-selection checks are 3–6 drivers and available budget. Optional SLD choice/locking remains separately applicable.
- SLD costs £2.10 at £2 base normally, £2.22 as Elite P1, or £1.70 as Underdog. All percentages use base; no compounding.
- See [selection rules](2027-selection-rules.md) for the clarified cumulative fantasy-weekend tie-break and reserved Low allocation. The 3 November clarification resolves missing history, final alphabetical fallback and forced-Low capacity handling.

Pit Stop Pot figures and payouts are pending separately; the existing broad-retention direction does not confirm them.

## Clarifications — 3 November 2026

- Calculate all pricing modifiers from unrounded base; combine additions/subtractions and round the final selectable/spendable driver price once to nearest £0.01. Do not round premiums separately. Exact half-penny tie direction is not explicitly specified.
- Historical tie-breaks use one common event set for the entire group tied on previous-event fantasy points: include only prior completed events with recorded fantasy weekend positions for every member. No shared events means skip to actual BTCC championship points.
- After actual BTCC points and current base value, use surname, then first name alphabetically.
- Forced-Low drivers consume Low quota before ranking the rest. If forced-Low count exceeds quota, require an admin/manual exception; no automatic tier cascade.
- The whole-group common-history clarification supersedes pairwise comparisons and resolves the multi-driver circular-ranking concern. Keep the original score-tied group’s event set fixed throughout subsequent tie-breaks.

These updates are saved rule/configuration decisions, not completed live pricing or tier-engine enforcement.

## Overall championship scoring — 3 November 2026

Confirmed [overall scoring specification](2027-overall-scoring.md): fixed Race to Pole scale, three dynamic race-position scores using the event grid frozen at submission cutoff, and all applicable category Fastest Lap bonuses (one per category, maximum two per driver per session, including Race to Pole). DNS/DNF/DSQ get zero race-position points; NC retains normal position points. DNF and NC may receive applicable Fastest Lap points.

The draft `rules.scoring.overall` now records these mechanics. This supersedes the general “detailed scoring unset” wording for overall scoring only. Historical event grid size must be stored and never recalculated from today's roster. Specialist scoring and qualifying-group details remain separate. DNS/DSQ score zero for the affected Race to Pole or race session, with no Fastest Lap bonus (subsequently clarified by the owner). No live engine, results or event snapshots changed.

## Standalone championships — 3 November 2026

See [standalone scoring](2027-standalone-scoring.md). Rename the 2027 fantasy qualifying/Wingfoot championship **Race To Pole (R2P)**. R2P and Race 1/2/3 use dynamic full-grid scoring; Manufacturer/Independents/Jack Sears use their own category field size and category finishing position. Freeze all field sizes at submission cutoff and retain historical snapshots. Include relevant Fastest Lap bonuses, with each category bonus worth one point. These calculations never add standalone points back into Overall; Overall R2P retains its fixed positional scale.

Draft configuration and the 2027 championship display label are updated; archived 2026 labels remain preserved. Confirmed 6 November: category championships count R2P plus all three races using each category’s frozen field size for every session. The same Overall per-session DNS/DSQ/DNF/NC rules apply to standalone tables. Forever Forward and qualifying-group details are still separate.

## Team bonus and Forever Forward — 6 November 2026

Each outright winning team gets +5 team points; every tied winning team gets the full +5. Every member of each winning team gets **£0.05 available-budget bonus for the next event only**. Never split it, change base budget or carry it beyond that event. Available budget is now **max(base + Boost + eligible next-event team bonus, £9.70)**. This supersedes earlier base-plus-Boost-only formulas. Winning-team determination and membership snapshot timing remain to be defined before automatic awards.

Forever Forward uses **max(start position − finish position, 0)** for each driver in each of R1/R2/R3, summed over the player's selected drivers, then weekend and season. DNS/DNF/DSQ get zero; NC may score with a valid finishing position. No valid comparable start/finish means no publishable calculation; excluded statuses score zero. R2P and FL bonuses do not contribute to this standalone table.

A local calculation model and Admin Race weekend starting-grid/finish/status inputs now demonstrate calculated player standings using fictional selections. This is an in-memory preview, not persisted results or a connected public season table. The calculation supports multiple event snapshots; production entry persistence, cutoff enforcement and standings publication remain outstanding.

## Pit Stop Pot — confirmed 7 November 2026

The [2027 Pot specification](2027-pit-stop-pot.md) supersedes earlier “figures/payouts pending” notes. Normal-round payouts, jackpot percentages and every-five-round checkpoints are confirmed. Checkpoints replace normal-round processing: full £9.50 plus prior rollover is shared using the existing ladder and checkpoint race ranking. Round 30 leaves zero rollover. Configuration is recorded; payout-engine/publication work remains outstanding. Normal podium ties and fractional-penny jackpot rounding still need detail.

## Driver-value engine — 7 November 2026

[Calibration specification](2027-driver-value-engine.md): preserve the 2026 formula, 10% transfer rate and £0.10 minimum base value. Update the 2027 PPV lookup only, using the event's frozen active grid size. PPV = three dynamic race pools + 70 R2P + 12 field-wide FL points. TDV excludes pricing modifiers and remains the sum of actual base values; £1.90 per driver is the approximate starting target. Config saved; 2027 execution wiring is not yet built. The 2026 engine remains unchanged.

The local selection model now applies a saved SLD’s +5% base premium, additive Elite/Underdog adjustments, normal team/tier counting and repetition exemption. See D48. Server-side submission persistence and enforcement remain to be wired.

### Team of the Weekend scoring and membership — confirmed 22 November 2026

Winner is the team with the highest combined Overall fantasy weekend points from its members, using team membership frozen at that event's submission cutoff. Every tied winner receives the full +5 team points, and every member of those frozen winning teams receives the full 5p for the next event only. Members' individual Overall points do not receive the team +5. Local step 6 now previews this calculation against fictional frozen memberships; real cutoff snapshot creation and applying awards remain to be built.
