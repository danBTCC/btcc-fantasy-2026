# 2027 overall championship scoring

Confirmed by the owner on 3 November 2026. This is the overall driver fantasy scoring specification; live calculation enforcement remains to be implemented. Specialist championship scoring is separate.

## Race to Pole

| Position | Points |
| --- | --- |
| 1 | 10 |
| 2 | 9 |
| 3 | 8 |
| 4 | 7 |
| 5 | 6 |
| 6 | 5 |
| 7 | 5 |
| 8 | 4 |
| 9 | 4 |
| 10 | 3 |
| 11 | 3 |
| 12 | 2 |
| 13 | 2 |
| 14 | 1 |
| 15 | 1 |
| 16+ | 0 |

## Race 1, Race 2 and Race 3

For frozen event grid size N, normal finishing position P scores **N − P + 1**, for valid positions 1 through N. Thus a 20-driver event awards 20 down to 1; a 24-driver event awards 24 down to 1. Use the same frozen N for all three races.

## Cutoff snapshot

Before submission cutoff, admin may adjust the active roster based on reliable information that a driver will not compete. Freeze the confirmed active driver count at submission cutoff and retain it as historical event data. A later withdrawal never changes the scale. For example, 22 confirmed drivers followed by one withdrawal still means a winning score of 22.

Implementation must persist the event's confirmed grid size and cutoff context. Historical scoring/rebuilds must read that event snapshot, never derive it from the current driver roster. No event has been frozen or scored by this documentation/configuration update.

## Fastest Lap

Each session—Race to Pole, Race 1, Race 2 and Race 3—awards one point for each applicable Manufacturer, Independent and Jack Sears category Fastest Lap. Multi-category drivers may earn more than one category bonus, up to **two points per driver per session**. All such bonuses count toward overall weekend and championship points.

The source/category eligibility data must support the two-point maximum; do not silently discard a third award or invent a priority between categories if inconsistent input is supplied. DNF and NC drivers may receive applicable Fastest Lap bonuses. DNS and DSQ cannot earn Fastest Lap points. A DNS or DSQ makes the affected session’s entire score zero, including Race to Pole, Race 1, Race 2 or Race 3. This applies per session, not as a blanket zero for other sessions in the weekend.

## Race statuses

| Status | Race-position points | Fastest Lap |
| --- | --- | --- |
| DNS | 0 | 0 |
| DNF | 0 | Applicable category bonuses allowed |
| DSQ | 0 | 0 |
| NC | Normal finishing-position points | Applicable category bonuses allowed |

An NC result therefore needs its recorded finishing position. Do not infer DNF solely from classification labels or erase a DNF's eligible Fastest Lap bonus.

## Weekend total

**Race to Pole + Race 1 position points + Race 2 position points + Race 3 position points + all applicable Fastest Lap bonuses.**

This specification does not add qualifying-group points to the overall total. Earlier confirmation that groups will score in principle remains separate pending its exact table and destination. Forever Forward, other specialist scoring, Team of the Weekend rules and Pit Stop Pot payouts are not supplied here.

Fastest Lap bonuses also apply to Race to Pole. Its fixed positional score and applicable category bonuses both contribute to the weekend total. The same category awards, two-point maximum and DNS/DSQ exclusions apply to all four sessions.

## Local implementation — 11 November 2026

`season-2027/overall-scoring.js` now implements the pure session/weekend calculation and selected-driver player aggregation, used in Admin step 4. The shared step 3 editor provides R2P and all three race results, statuses, category FL, source links and starting grids for FF. Changing one result recalculates its relevant previews; FF never asks for another finish.

The current Admin example deliberately includes six fictional drivers against a frozen 22-driver scale. This is a partial UI/calculation fixture and is not publishable. Category eligibility and player picks are fictional. Publication, complete authoritative roster/session validation, stored source validation, event-wide cutoff snapshot creation, authenticated Admin result persistence and public standings updates remain outstanding. Existing 2026 code/data and connected player-entry records are unchanged.

Worked checks cover the 70-point R2P pool, dynamic 22→1 race scale, category FL in R2P, multi-category two-point bonuses, DNS/DSQ zero, DNF FL, NC position+FL, independent driver/player sums and invalid inputs. Example A scores 11+22+1+20=54; B scores 9+23+21+0=53; selecting both gives 107 Overall points, with no specialist totals added.

Update: the D53 standalone slice expanded the local Admin example to a full **22 fictional drivers**, with fixed category snapshots. The previous six-driver partial-fixture note describes the earlier D52 state. Overall uses the same shared results and its original calculations; specialist totals remain independent. Actual event persistence/publication and authentic frozen roster input are still outstanding.
