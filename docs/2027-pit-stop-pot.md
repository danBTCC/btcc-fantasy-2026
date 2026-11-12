# 2027 Pit Stop Pot

Confirmed by the owner on 7 November 2026. Separate money side-game, not fantasy championship points. Assumptions: 19 players × £0.50 per race round = £9.50; 30 rounds = **£285.00**. These figures depend on that player count; do not silently invent a revised ladder or contribution split if participation changes.

## Normal rounds

| Component | Amount |
| --- | --- |
| Randomly drawn player | £1.00 |
| Fantasy race 1st | £1.50 |
| Fantasy race 2nd | £1.00 |
| Fantasy race 3rd | £0.50 |
| Added to rollover | £5.50 |
| Total | £9.50 |

Add £5.50 to existing rollover **before** evaluating the drawn player's jackpot. Drawn player finishing 1st receives 100% of that jackpot, 2nd 50%, 3rd 25%, otherwise none. Unpaid remainder rolls forward. The £1 draw payment, podium payment and jackpot are additive. Example: drawn 2nd earns £1 draw + £1 podium + 50% jackpot.

## Checkpoints replace the normal round

Rounds **5, 10, 15, 20, 25 and 30** are checkpoints. The owner explicitly confirmed the full **£9.50** from the checkpoint round goes into its payout pot, alongside the existing rollover. There is **no normal £1 draw, podium payment or jackpot trigger** on those rounds. Thus checkpoint pot = prior rollover + £9.50; distribute all of it and reset rollover to zero. This is dynamic, not fixed £25/£50.

Rank using the fantasy result of that checkpoint race, not cumulative season standings. Use this 19-position ladder:

| Position | Percentage |
| --- | --- |
| 1 | 20.0% |
| 2 | 10.0% |
| 3 | 8.0% |
| 4 | 7.0% |
| 5 | 6.0% |
| 6 | 5.6% |
| 7 | 5.2% |
| 8 | 4.8% |
| 9 | 4.4% |
| 10 | 4.0% |
| 11 | 3.6% |
| 12 | 3.4% |
| 13 | 3.2% |
| 14 | 3.0% |
| 15 | 2.8% |
| 16 | 2.6% |
| 17 | 2.4% |
| 18 | 2.2% |
| 19 | 1.8% |

The ladder totals 100%. Ties share combined occupied-position percentages. Existing 2026 allocator in `js/pages/pitstop.js` floors group shares, assigns remaining pennies by largest fractional remainder (then position), and splits each group evenly, assigning spare pennies in its player order. Retain that money-conserving behaviour; do not modify the 2026 implementation. Stable player ordering will need preserving in stored payout inputs.

## Conservation and remaining details

All season contributions must be distributed. Round 30 is the final checkpoint; final rollover must be **£0.00**. Keep separate contribution, draw, podium, jackpot and checkpoint ledger components so totals reconcile exactly in pence. Retain the 2026 guided manual allocation for normal-round podium ties: show the tied finishing groups, let admin allocate their prize totals, require the entire **£3.00** podium pool to be accounted for, then review before saving. Do not automatically invent a tie split. The group amount is the total for the named group, not a full payment for each member. Individual member payment attribution needs explicit review if the new ledger records per-player amounts. Fractional-penny jackpot rounding remains unspecified.

The owner's replay reportedly found one drawn 2nd, two drawn 3rds, no drawn 1sts, three jackpot triggers and slightly more even winnings with all £285 distributable. These are supplied validation findings, not independently reproduced here.

Rules and draft configuration are saved. The current Pot page still contains fictional preview draws; the new payout engine, audit ledger and Admin publication flow are not implemented by this update.

## Retained 2026 round-entry workflow

Reviewed `js/pages/pitstop.js` on 7 November 2026 at the owner's request. Retain the guided sequence: choose round → load corresponding event/race scores → show finishing order → select externally drawn player for normal rounds → calculate → review components/rollover → confirm save. Check prior rounds exist, confirm the active Pot roster, require scores for submitted players, and block accidental overwriting of an already recorded round.

2026 uses shared competition ranks for equal race points (for example 1, 1, 3), not alphabetical sporting tie-breaks. Its normal podium ties are handled with **manual amounts per tied result group**, validated against the whole finishing-prize pool. For 2027 that pool is £3.00, replacing 2026's £4.00. Keep the existing checkpoint combined-percentage/penny allocator separately.

Retain this workflow, adapting the amounts and every-five-round checkpoints to 2027. Do not copy the old winner-takes-all jackpot, 2026 rollover reconstruction, £4.50 contribution or checkpoint condition requiring positive prior rollover: a 2027 checkpoint still distributes its own £9.50 even if prior rollover is zero. Fractional 50%/25% jackpot payouts require new pence handling. This review does not change 2026 code or implement the 2027 UI.

The owner approved retaining this workflow on 7 November 2026. Configure amounts during the build, using the confirmed 2027 figures above as current defaults. Preserve the guided review and tie handling as those settings are introduced.
