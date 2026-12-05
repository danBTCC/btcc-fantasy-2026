# Official-result PDF inspection and proposed comparison scope

Reviewed 20 November 2026 at the owner's request. Source: `/Users/dan_btcc/Desktop/Official Results PDF.pdf`. One page, visually inspected and text extracted with macOS PDFKit. The PDF itself has not been copied into the public site or committed. This is source-format assessment, not verification of the fictional Admin entries or approval to run an engine.

## What this example contains

2026 BTCC Round 28 classification, Brands Hatch GP, 11 October 2026. Header explicitly says AMENDED; print timestamp 12:50. Footer says provisional until judicial/technical matters conclude. Table includes car number, driver name, M/I class, class position (PIC), laps, elapsed time, best lap, lap on which achieved, starting-grid position (GRD), and positions changed. Penalty notes identify already-applied time penalties. There are 20 numbered classified finishes plus Charles Rainford NC and two DNF entries (Aron Taylor-Smith and Gordon Shedden).

Examples checked visually: Tom Ingram starts 2nd/finishes 1st (+1 FF); Ashley Sutton starts 11th/finishes 5th (+6 FF); Aiden Moffat starts 1st/finishes 4th (negative movement, zero FF under agreed rules). Explicit FL section: Manufacturer Josh Cook 1:30.337; Independent Aiden Moffat 1:30.375. These are document observations, not 2027 point calculations.

## Reliable comparisons and required exceptions

- Match event/year/session/round and document amendment/print identity before any entry check. This is Round 28 in 2026, not the 2027 Donington test event.
- Compare numbered finishes, entered statuses and classified-row GRD starting positions. Use final amended classification, not lap times to reconstruct order or reapply printed penalties.
- Preserve explicit DNF even for Gordon Shedden's zero laps; do not infer DNS just from laps.
- Charles Rainford is NC with no numbered finishing place. Do not silently infer 21st from his row location. Agreed NC scoring requires a valid position; report unresolved without a specified rule/authoritative input.
- NC/DNF rows do not supply GRD positions here. A separate official starting-grid source is needed where those starts must be checked; mark unverified, not mismatch, if absent.
- M/I and PIC support category checks, but Jack Sears eligibility/FL is not explicit. Require a separately confirmed event eligibility snapshot and an appropriate award/source check. Do not treat missing JS information as zero or verified.
- Race classification does not prove the fantasy cutoff-frozen active grid/category counts. Compare those against their saved event snapshot separately.
- Names differ from fantasy labels: Ashley/Ash Sutton, Daniel/Dan Rowbottom, Daryl DE LEON/DeLeon; accents/spelling variations also occur. Prefer confirmed car-number/driver-ID mapping plus reviewed aliases; never silently fuzzy-match an ambiguous replacement driver. Do not assume a car number always identifies the same person across events.
- Extracted plain text interleaves right-hand columns after the main rows. Table coordinates/visual inspection matter; simple whitespace splitting is not a trustworthy import/checker.

## Suggested second-check workflow

Attach official session PDF(s) plus a saved Admin draft revision/export. Create a comparison report with matched, mismatch and not-evidenced fields, including source page/row evidence. Retain source identity/hash, document version, checked draft revision and checking method/time. A changed draft or superseding amended PDF invalidates the previous check. Track unverified items explicitly; an AI summary alone must not auto-approve publication or financial replay. User final review remains required.

This example strongly supports a second-pair-of-eyes check, but it cannot verify every field on its own. Need other session formats (R2P/qualifying and grid documents) before designing a dependable general parser. Start with assisted comparison to an export, then integrate upload/report into Admin once scope is established. No live scores, drafts or engine state were modified by this inspection.

## Starting-grid example and fantasy JS FL — 20 November 2026

Owner supplied `/Users/dan_btcc/Desktop/Pre round starting grid.pdf` and clarified that separate starting grids exist for every race, and JS FL is a fantasy-created award. Visually inspected/extracted the one-page grid. It is **2026 Round 30**, Brands Hatch GP, printed 15:18 on 11 October; the previous classification example was **Round 28**. These are format examples, not a matching race pair. A checker must reject mismatched rounds/year/session instead of comparing them.

The grid contains positions 1–23, with small grid-position numbers distinct from bold car numbers and driver names, arranged bottom-to-top in two staggered columns. Examples specific to Round 30: car 5 Ashley Sutton grid 7; car 99 Charles Rainford grid 16; car 52 Gordon Shedden grid 23. This format can provide positions independently of whether the later classification supplies GRD for an NC/DNF row. It does not prove the driver actually took that position if a later official grid amendment/pitlane-start change supersedes it; flag disagreement with final result GRD rather than silently choose one.

JS FL should not be demanded as an official award on these sheets. Proposed check: use the separately confirmed event JS-eligibility snapshot plus eligible drivers' official valid best laps; report/check the fantasy award under agreed status/valid-lap rules. Do not invent JS eligibility from M/I labels or silently create new tie/eligibility rules. Owner clarified origin of the award, not every derived-award edge case.

Parsing scope is deliberately limited to required evidence: event/session identity and document version, driver/car mapping, start, finish/status, explicit FL and eligible best-lap data. Ignore speeds, gaps, car model/team descriptions unless needed to resolve identity. Keep manual entry independent from the comparison; a suggested import and its self-check are not a second independent source. No PDF copied to public assets, no result entries changed, and no automated importer/checker implemented by this inspection.

## Matching Round 28 grid supplied — 20 November 2026

Owner corrected the format sample by supplying `/Users/dan_btcc/Documents/Round 28 Starting Grid.pdf`. Visually inspected the one-page **2026 Round 28 GRID (15 Laps) — AMENDED**, Brands Hatch GP, printed Saturday 10 October 17:48. It matches the round/year/circuit of the previously inspected Sunday Round 28 amended classification. Earlier Round 30 sample remains a format-only example, not a paired source.

Matched the 23 car numbers/driver identities across the two sheets. All 20 explicit GRD starting positions on the numbered classified-result rows agree with the corresponding grid. This was a manual visual transcription/comparison, not output from a finished importer. The matching grid additionally establishes starts for Charles Rainford (12), Aron Taylor-Smith (8) and Gordon Shedden (14), which the NC/DNF result rows omit.

Concrete paired examples: Tom Ingram 2 → 1 (one positive position gained); Josh Cook 3 → 2 (one); Ash/Ashley Sutton 11 → 5 (six). NC Rainford still has no numerical finish on the result sheet; the grid supplies his start but does not resolve his finishing-position scoring. DNF and JS-eligibility caveats remain unchanged. No 2027 Admin entry comparison or engine approval has been performed, and no race data changed.
