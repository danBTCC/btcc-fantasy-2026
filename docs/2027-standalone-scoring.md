# 2027 standalone championship scoring

Confirmed by the owner on 3 November 2026. These are separate calculations from the [Overall Fantasy Championship](2027-overall-scoring.md). Recorded specification; live scoring enforcement remains outstanding.

## Names and fields

Rename the 2027 fantasy Wingfoot/Qualifying championship **Race To Pole (R2P)**. The internal 2027 `qualifying` key may remain for compatibility; display the new name. Preserve the archived 2026 WingFoot name. The owner's reason is to distinguish the fantasy championship from the real-world award; no external factual verification is implied here.

| Standalone table | Eligible field for its scale |
| --- | --- |
| Race To Pole (R2P) | Full confirmed active grid |
| Race 1 | Full confirmed active grid |
| Race 2 | Full confirmed active grid |
| Race 3 | Full confirmed active grid |
| Manufacturer | Confirmed Manufacturer-eligible drivers |
| Independents | Confirmed Independent-eligible drivers |
| Jack Sears | Confirmed Jack Sears-eligible drivers |

Each table uses **N − P + 1** for valid eligible-field positions 1 through N. For categories, P is position among eligible category drivers, not absolute full-grid position. Examples: 22 active drivers → 22 down to 1 in full-grid tables; six Jack Sears eligible → six down to one in Jack Sears; 14 Manufacturer eligible → 14 down to one; nine Independents → nine down to one.

## Historical field sizes

Freeze full active grid and each category's eligible field size at the same submission cutoff. Store these counts and supporting eligible driver identities historically per event. Later withdrawals or eligibility/roster changes must not alter historical scales. Do not recalculate past fields from the live driver list. No event snapshot has been created by this specification update.

## Fastest Lap

Standalone tables include relevant Fastest Lap bonuses. Manufacturer Fastest Lap adds one in Manufacturer; Independent Fastest Lap adds one in Independents; Jack Sears Fastest Lap adds one in Jack Sears. R2P and Race 1/2/3 include their applicable session Fastest Lap scoring. The existing all-session FL decision includes R2P.

Confirmed 6 November 2026: Manufacturer, Independents and Jack Sears each total **R2P plus Race 1, Race 2 and Race 3**. Use the same frozen category-size dynamic positional scale in all four sessions, including R2P. Standalone R2P uses dynamic scoring, not Overall’s fixed R2P scale. The Overall DNS/DSQ/DNF/NC rules also apply to all standalone tables. The category-specific bonus is one point; full-grid tables' applicable session awards should remain distinguishable from category-only bonuses.

## Separation from Overall

Standalone totals never feed additional points into Overall. For a 22-driver grid, the R2P winner earns 22 positional points in standalone R2P and 10 positional points in Overall; applicable bonuses are calculated within each independently. Do not add the standalone 22 to Overall or sum specialist table totals to reconstruct Overall.

Qualifying-group performance and Forever Forward are not defined by this specification. Their separate outstanding decisions remain open. Pit Stop Pot is separate and pending.

## Standalone status handling — confirmed 6 November 2026

- **DNS / DSQ:** zero for the affected session, including all Fastest Lap points. Other sessions remain unaffected.
- **DNF:** zero positional points; retain applicable Fastest Lap bonuses.
- **NC:** normal recorded finishing-position points, plus applicable Fastest Lap bonuses. Category tables use category-relative position.

Apply this to R2P and all three races. Manufacturer, Independents and Jack Sears sum their four separately calculated session scores; each uses its own cutoff-frozen category field size throughout the weekend. Overall and standalone calculations remain independent.

## Local calculation build — 11 November 2026

The seven standalone models now run in `season-2027/standalone-scoring.js`, using the same event draft as Overall. The Admin step 4 championship selector switches between their driver/player totals. Four full-grid tables each use only their own session; the three category tables sum all four sessions and count only their matching FL bonus. Equal totals share competition ranks.

The Admin calculation fixture now supplies a complete fictional 22-driver field with fixed category identities/counts (14 Manufacturer, 8 Independents, 6 Jack Sears). This enables category-relative rank calculation without guessing missing drivers' finishes. Full classifications and frozen category snapshots are required; a partial roster or inconsistent eligibility blocks standalone scoring. Status changes do not shrink the cutoff field size. All entries, categories and player picks in this screen are examples; nothing is saved/published to an actual championship. Production snapshots, persistence and published standings remain future slices.

This implementation supersedes earlier general “live calculation enforcement remains outstanding” wording only for the pure local calculation model; it does not imply server/publication wiring is complete. Forever Forward and Pit Stop Pot specifications were subsequently confirmed in their own documents.
