# Race 1 second-check report — revision 6

**Outcome: differences found — not cleared for processing.** This is a deliberate fictional test, not an official motorsport adjudication or a stored Admin approval.

## Scope and binding

- Checking pack: 2027-example-thruxton-check-r6-4dfc258db8ba.json
- Saved draft revision: 6
- Content fingerprint (independently verified): `4dfc258db8baf3bfac6bc53562471b3c9bd12ae19ac60b98d13dbc88d8e9cf20`
- Reference: 2027-thruxton-race1-reference-r5.pdf, one page, fixed fictional revision-5 Race 1 reference.
- Reference PDF SHA-256: `2d1b2435bd4a0be3448f3fed64096a3519706833f7a162993b408910f0e65d28`
- Scope: Race 1 only. R2P, Race 2 and Race 3 are not evidenced by this PDF and were not checked.
- Compared all 22 PDF rows visually and via extracted table text to matching named pack entries. No ambiguity in these fixture names.

## Input discrepancies

| Driver | Field | PDF reference | Revision 6 entered |
| --- | --- | --- | --- |
| Mikey Doble | Manufacturer FL flag | None | Awarded |
| Gordon Shedden | Independent FL flag | None | Awarded |
| Chris Smiley | Finish | 11 | 3 |
| Example driver 20 | Status | FINISHED | DNS |
| Example driver 22 | Finish | 22 | 21 |

17 driver entries match across the checked input fields. All 22 names, category memberships and starting positions match. Ash's DSQ and retained ignored M flag match the reference and were not counted as discrepancies.

## Internal conflicts

- Finish 3 assigned to Chris Smiley and Dan Cammish.
- Finish 21 assigned to Example driver 21 and Example driver 22.
- Independent FL assigned to Tom Ingram and Gordon Shedden. The reference awards I/JS to Tom; Manufacturer has no effective winner because Ash is DSQ.

These conflicts independently block publication. One valid winner per category/session and distinct classified finishing positions are required.

## Consequences of the entered changes

Illustrative individual Overall Race 1 contributions, before resolving invalid shared classification/FL:

- Mikey Doble: 16 → 17 (+1 FL).
- Gordon Shedden: 14 → 15 (+1 FL).
- Chris Smiley: 12 → 20; FF 0 → 2.
- Example driver 20: 3 → 0 because DNS.
- Example driver 22: 1 → 2; FF 0 → 1.

FF changes are consistent with the new entered finishes; that arithmetic consistency does not make the source inputs correct. Final event/player totals are not approved while conflicts remain.

## Next action

For this fixed-reference test, correct the five discrepancies to the PDF baseline, save and export a new pack. Recheck the new revision/fingerprint; do not reuse this report as approval for a later draft. No site results, publication or engine state changed during this check.
