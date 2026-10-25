# 2027 rebuild

See [2027 decisions and agreed changes](2027-decisions.md) for the ongoing record of owner-approved changes, open design choices and implementation status. Update that log whenever a proposal or change is agreed.

## Agreed direction

Build 2027 as a new season alongside the existing 2026 site. Do not reshape or reset the live 2026 records to make them serve 2027.

Keep 2026 available as historical data and as a source of statistics for 2027. Historical statistics must never count towards 2027 playing state or standings.

## What carries forward

- Player accounts and stable player identities.
- Stable driver identities, allowing statistics to be compared across seasons.
- Historical information through explicit, read-only access to the relevant season.

## What starts fresh

- Player budgets and boosts, initialised to the agreed 2027 starting values.
- Player selections and Season Long Driver choices, initially empty.
- Player points in every championship and standings table, initially zero.
- Driver prices and other season settings, initialised to the agreed 2027 starting values.
- Driver points, selection counts and other season accumulators, initially zero.
- Events, results, scoring runs and other season activity, created separately for 2027.

Do not infer 2027 starting values from the closing 2026 records. Starting values and rules still need to be agreed. Historical statistics may inform those decisions without automatically transferring state.

## Proposed data boundary

Use season-scoped records for all competitive state, for example:

```text
seasons/2027
  players/{uid}
  drivers/{driverId}
  events/{eventId}
  submissions/{eventId}/entries/{uid}
  results/{eventId}
  event_scores/{eventId}/players/{uid}
  event_scores/{eventId}/drivers/{driverId}
```

Standings, teams, scoring/value/budget runs, Pit Stop Pot records and season configuration must also belong to an explicit season. The exact schema will be established before implementation.

The existing root-level `players` records mix identity and competitive state. New code must not treat those 2026 budget, boost, SLD or team fields as defaults for 2027. Introduce the identity/profile boundary without breaking existing 2026 readers.

## Build sequence

1. Inventory the existing data, nested collections, page dependencies and scoring rules. Produce a complete 2026 export and verify restoration in an isolated environment before changing production data.
2. Establish the 2027 schema, season configuration and data-access layer. Keep the existing 2026 paths working while the new application is developed separately.
3. Build explicit initialisation for 2027 players and drivers. Re-running initialisation must not overwrite an existing season record or any submitted selections.
4. Build the 2027 player journey: profile/registration, calendar, drivers, budgets, SLD and selection submission, using the agreed rules.
5. Build results entry, scoring, price/budget updates and all standings for 2027. Store the applicable rules version with the season and scoring records.
6. Add historical statistics and a clearly labelled 2026 archive. Preserve historical names, prices and team assignments rather than resolving them from mutable 2027 records.
7. Verify the new application in isolation, then switch the site's default season when it is ready.

Reuse proven presentation and utilities where appropriate. Assess competitive rules independently for 2027; the ideas poll is input to those decisions, not a final specification.

## Required checks before launch

- 2027 initialisation, submissions, administration and scoring cannot write to 2026 records.
- 2026 totals and historical pages remain unchanged after exercising the 2027 workflow.
- Returning players use their existing accounts but receive fresh seasonal state.
- The same driver can have different prices, categories and totals in each year.
- Historical statistics are labelled by season and excluded from current-season totals.
- Security rules enforce season boundaries and archive write protection, including for administrative workflows.
- A failed or repeated initialisation cannot reset an active 2027 season.

## Current status

The 2026 Firestore export has been completed and verified through local emulator restoration; the user has saved local and cloud copies. A draft 2027 configuration and create-only initialisation tool are implemented; see `2027-data-foundation.md`. No production records have been migrated or reset, and no 2027 application or season configuration has been deployed.
