# 2027 selection rules — working structure

Recorded from the owner's specification on 26 October 2026. This records the intended structure; live selection/scoring enforcement is not implemented yet. The local selection preview now validates this rule set using example data; the prior fixed four-driver demonstration has been replaced.

## Event 1 exception

Confirmed 1 November: Event 1 has **no tiers, no Elite or Elite premium, and no repetition restrictions carried into the event**. Apply the £10 available starting budget, 3–6 driver size, SLD and normal pricing rules without Elite/High/Middle/Low requirements. The existing tiered selection demonstration represents a later event; its Event 1 SLD preview does not yet implement this new no-tier exception.

## Team composition — Event 2 onwards

| Tier | Minimum selected | Maximum selected |
| --- | --- | --- |
| Elite | 0 | 1 |
| High | 1 | 2 |
| Middle | 1 | 2 |
| Low | 1 | 3 |

Overall team size is **3–6 drivers**, subject to the available budget and other agreed rules. The overall six-driver cap still applies even though individual tier maxima sum to eight.

Elite is optional and is a separate tier. An Elite driver does not satisfy the High minimum. The minimum non-Elite team is one High, one Middle and one Low. A team containing Elite needs at least four drivers: one Elite plus one each from High, Middle and Low.

## Repetition

An ordinary driver can be selected for a maximum of **two consecutive events**. A third consecutive event selection is not allowed. This is a consecutive-event restriction, not a two-use limit across the whole season. The permanent SLD choice is governed separately by D08.

Before live implementation, specify how historical selections are evaluated around missed entries, withdrawn drivers and any administrative corrections. Do not invent those edge-case rules.

## Elite and active-driver distribution

Elite always contains three drivers. Rebalance all remaining tiers rather than removing three drivers from an unchanged High allocation.

| Active drivers | Elite | High | Middle | Low |
| --- | --- | --- | --- | --- |
| 15 | 3 | 4 | 4 | 4 |
| 16 | 3 | 4 | 5 | 4 |
| 17 | 3 | 4 | 5 | 5 |
| 18 | 3 | 5 | 5 | 5 |
| 19 | 3 | 5 | 6 | 5 |
| 20 | 3 | 5 | 6 | 6 |
| 21 | 3 | 5 | 7 | 6 |
| 22 | 3 | 6 | 7 | 6 |
| 23 | 3 | 6 | 7 | 7 |
| 24 | 3 | 6 | 8 | 7 |

Select the table row using the **current event’s total active grid, including new and returning drivers**, before reserving forced-Low places. Recalculate allocations when the active grid changes; never retain the previous event’s tier counts and simply append newcomers.

Example: 20 existing active drivers plus two newcomers gives **22 active drivers**, so use **3 Elite / 6 High / 7 Middle / 6 Low**. The newcomers reserve two of the six Low places. Rank the other 20 drivers into **3 Elite / 6 High / 7 Middle / 4 Low**. Every tier exactly meets the 22-driver row; no tier is overfilled. This applies from Event 2 onwards; Event 1 remains tier-free. Forced-Low count exceeding Low capacity still requires the agreed manual exception.

This is the confirmed target distribution. From Event 2, rank by immediately previous-event fantasy points. Ties use cumulative overall fantasy weekend positions across all prior completed events (lowest sum first), then actual BTCC championship points (highest first), then current fantasy base value (highest first). Individual BTCC race finishes are not the input. Counts outside 15–24 remain unspecified.

Any active driver without an immediately previous-event result starts Low, including returning drivers. **Reserve their places within Low’s target quota before allocating the ranked drivers.** Fill Elite, High and Middle to their agreed counts from the remaining previous-event ranking, then fill the remaining Low places. Do not implement a promotion cascade or overfill Middle.

For 20 drivers (3 Elite / 5 High / 6 Middle / 6 Low), two forced-Low drivers occupy two Low places. Rank the other 18 into 3 Elite, 5 High, 6 Middle and the remaining 4 Low places. If forced-Low drivers exceed Low capacity, stop automatic allocation and require an admin/manual exception; do not silently enlarge tiers or discard drivers. Opening base values for new drivers remain manually judged.

### Historical ties and final fallback — confirmed 3 November

For each group of two or more drivers tied on immediately previous-event fantasy points, take the **single intersection of prior completed events with a recorded overall fantasy weekend finishing position for every driver in that group**. Sum each driver’s positions across that same set; the lowest sum ranks highest. Do not perform pairwise intersections or recalculate the shared event set for smaller subgroups after later tie-breaks.

Example: A has E1–E5, B has E2–E5 and C has E3–E5. Compare all three using E3, E4 and E5 only. If the whole group has no shared historical events, skip the historical-position step.

Full ranking sequence:

1. Immediately previous-event fantasy points, highest first.
2. Sum overall fantasy weekend positions across the common history of the entire score-tied group, lowest first; skip if empty.
3. Actual BTCC championship points, highest first.
4. Current unrounded fantasy base value, highest first.
5. Surname alphabetically, then first name alphabetically.

Use explicit surname/first-name fields rather than guessing name boundaries. The shared-history group rule supersedes earlier pairwise wording and resolves the circular-comparison concern.

## Pricing and confirmed Form Driver replacement

Confirmed 1 November: Elite premiums are P1 +6%, P2 +4%, P3 +2%. These are not yet enabled production pricing. All percentage adjustments use the original base value and are added/subtracted, never compounded. Round only the final combined selectable driver price to the nearest £0.01; calculate every modifier from the unrounded base without rounding individual adjustments.

Confirmed on 31 October 2026: remove Form Driver and let Elite replace that role. The 1 November recap subsequently confirmed the 6%/4%/2% Elite rates. SLD premium is confirmed at +5%, and SLD may interact with Star Driver pricing; the interaction is additive from base; rounding is final-price-only to the nearest penny.

## Low maximum of three — supplied rationale

The owner reports testing against 2026 data found more possible combinations and greater six-driver flexibility, little change in who could afford six drivers, and no strong evidence of a dominant three-Low strategy. Players generally needed to restructure their teams to use a third Low. These findings are supplied context; they have not been independently reproduced in this implementation session.

## Outstanding implementation

- Completed locally: replace the old four-driver demonstration with the 3–6, four-tier structure.
- Completed locally: display Elite separately in cards, tier counts and validation.
- Completed locally: validate tier limits and the overall cap together, including Elite not substituting for High.
- Completed with an illustrative history fixture: show an unavailable state for an ordinary driver chosen in both preceding events. Live history integration is still outstanding.
- Integrate Event 1 optional/permanent SLD behaviour and apply the confirmed +5% premium using additive base-value modifiers, and include the SLD in normal team/budget/tier validation.
- Connect authoritative event history and enforce the rules on live writes, not just in the UI.

The draft configuration stores the working selection limits. It remains closed, has no roster and does not implement live pricing/scoring. Starting budget is now £10.00 with £0.00 Event 1 Boost. See `2027-confirmed-rules.md` for the 31 October poll conclusions; see the 1 November recap for subsequent confirmations.

SLD retains its +5% premium and tracks applicable Elite and Underdog adjustments; it remains repetition-exempt. Underdog stays −20% and uses the bottom half of the overall championship as its eligible pool. Pricing composition is additive against base; rounding is final-price-only to the nearest penny. The approximately £1.90 average base-driver value target excludes Elite premiums.

## Confirmed SLD price examples

All adjustments are percentages of the original base value:

- Normal SLD: base × (1 + 0.05).
- Elite P1 SLD: base × (1 + 0.06 + 0.05); £2.00 → **£2.22**.
- Elite P2/P3 SLD: base × (1 + 0.04/0.02 + 0.05).
- Underdog SLD: base × (1 − 0.20 + 0.05); £2.00 → **£1.70**.

Underdog eligibility is the bottom `ceil(active driver count / 2)` of the overall actual BTCC championship: 20 → 10 eligible; 23 → 12 eligible. The organiser uses ChatGPT to choose from that pool.

Event 1 selection validation uses only team size 3–6 and available budget; the optional Event 1 SLD choice and cutoff lifecycle remain separately recorded. The new confirmations are saved configuration, not a claim the selection/tier/pricing engines have already been updated.

## SLD selection counting — confirmed 7 November 2026

An SLD is a normal selected driver: it counts once within 3–6, its full final price counts towards spend, and its current tier counts towards that tier’s minimum/maximum. It is not a separate category or an extra free slot. Its only special selection exemption is repetition. All modifiers use original base, combined additively and rounded once to nearest penny. Normal SLD +5%; Elite SLD +6/+4/+2% plus +5%; Underdog SLD −20% plus +5%. Event 1 has no Elite premium.

The local My Garage model now uses saved SLD identity for pricing/repetition and normal counts, summaries and validation. Changing the optional SLD designation does not automatically add another driver to the team. A team browser draft retains that designation with its picks; actual season persistence and server lock enforcement remain outstanding.
