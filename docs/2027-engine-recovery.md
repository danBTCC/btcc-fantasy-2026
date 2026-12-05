# 2027 engine versions and recovery

Owner requirement recorded 20 November 2026. Planned architecture, not an implemented restore/replay tool. Existing example publication revision history is only a starting point; it is not full season recovery.

## Preserve every applied version

Keep immutable published-result versions, before/after engine-state snapshots and each run's exact inputs/outputs. Identify event version, predecessor checkpoint, rules/calculation version, frozen roster and category identities/counts, base values, budgets/Boost/team bonuses, selected entries and their locked cost/EP/SLD/repetition inputs. Record who ran/applied the calculation and when. Never calculate a historical replay from today's mutable roster, prices or rules.

Show a human-readable reference such as Event 1 results v1 → preparation run 1 → Event 2 starting state. Support a preserved season-start checkpoint too. Do not delete previous events or overwrite approved run history to correct a mistake.

## Preview recovery before applying it

Admin chooses a safe checkpoint and the corrected results version. Recalculate into a separate candidate run/branch, preserving the currently applied state. Display which later events depend on the checkpoint, what must be replayed and the differences in scores, standings, values, tiers and player budgets. Apply only after explicit review; retain the previous applied version for reversal. Use a guarded atomic activation/version check so concurrent edits, retries or incomplete replay cannot leave half-updated views. Repeated calculation or application must not compound bonuses, points or value movements.

Example: Event 1 v1 was applied, then Event 2 was processed. If Event 2 was entered incorrectly, retain Event 1 v1 as the safe predecessor and rebuild Event 2 from corrected inputs, with any dependent next-event preparation flagged. If Event 1 itself was wrong, publish Event 1 v2 and replay all dependent calculations in order, rather than combining corrected Event 1 state with Event 2 derived from the old version.

## Keep historical facts intact

Never silently change players' submitted selections, historical cutoff times/field sizes, locked entry costs, actual submissions or SLD decisions during recovery. If correcting an earlier event changes a budget/tier/value that players already used at a later cutoff, flag the conflict and require a reviewed league decision about how to treat that history; do not retroactively invalidate entries or reprice them automatically.

Pit Stop Pot draws and actual payments are a separate ledger. Replaying sporting calculations must never draw another winner or repeat a money payment. A needed payout correction is separately reviewed/recorded. Recovery checkpoints supplement the private backups; they do not replace them.

## Required verification before launch

Test recovery from season start and an intermediate event, corrected earlier/later results, dependent replay, repeat/retry idempotency, stale/concurrent apply rejection, preserving locked entries and preventing duplicate monetary actions. Prove that a failed replay leaves the active state intact and that the previous version remains readable/restorable.

## Owner's cutoff boundary — 22 November 2026

Full recovery stops at the **next event's submission cutoff**, not when its submission window first opens. Interpret “next event started” in the owner's examples as that cutoff being reached. Enforce server time `now >= nextEvent.submissionCutoffAt`; do not rely on a browser clock or silently assume an unknown cutoff permits recovery.

- Events 1/2 correct, Event 3 wrong, Event 4 cutoff not reached: allow recovery to the end of Event 2 to rebuild Event 3.
- Same situation after Event 4 cutoff: block full recovery to the end of Event 2, because Event 4's accepted starting conditions are now locked.

## Two separate Admin operations

**Correct and recalculate:** amend only the wrong results, save a new version and preview replacement calculations from the original Event 3 starting checkpoint plus its preserved selections/frozen inputs. Recalculate scores/standings and the dependent next-event values, tiers, budgets and awards. Never feed already-updated budgets/values back in as starting inputs or add new totals on top. Repeated runs of the same inputs must have no additional effect. Corrections to third/fourth must also fix the other driver's occupied position, using the entry swap checks. Revalidate the exact corrected version and compare changes before activation. This is the ordinary route for an isolated mistake; no full reset of entered results is needed.

**Restore safe point and rebuild:** restore end-of-Event-2 active engine state. Clear/deactivate Event 3's active derived outputs and any dependent next-event preparation. Preserve Event 3's submitted driver selections, SLD decisions, original entry snapshots and cutoff-frozen inputs. Retain old results, runs and publication snapshots in audit history; they cease to be current rather than being physically deleted. A new current draft can be rebuilt, explicitly reusing a prior version if desired; the old results must not remain displayed as current after a reset. Pot draws and payment history are never erased or repeated.

Both flows must respect the same boundary if they would recalculate financial/tier/selection conditions already locked for a later event. After the boundary, an exceptional sporting-only correction may be considered separately, but its policy is not yet defined; do not implement a generic rerun that changes locked historic budgets.

Before the boundary, next-event entries may already exist. If replay changes the next event's available budgets, prices or tiers, list affected entries for explicit review/revalidation before cutoff. Do not silently change chosen drivers, accepted costs, mark an entry valid under altered conditions or assume grandfathering. Detailed handling still needs implementation/agreement before applying such a recovery.

Final-event correction deadline remains undecided because there is no next-event cutoff. These are recorded requirements, not completed recovery or engine code.
