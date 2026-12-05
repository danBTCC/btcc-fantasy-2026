# Corrected-weekend rehearsal — 29 November 2026

PASS: service/Firestore integration in a new isolated demo emulator project. Fictional results and test source URLs only. No owner fixture, production data or actual account changed. This is not official PDF verification or browser/manual approval.

Scenario: publish a fictional baseline, apply its engine review, change Ash Sutton Race 3 to DSQ, save/review/publish correction, reject the old run, apply the corrected run twice, reload, recover the preceding output state, then reapply.

Ash weekend points: 72 → 51. Corrected Race 3 score: 0.

| Player | Event points before → after | Proposed base before → after | Available before → after |
| --- | --- | --- | --- |
| Sam | 172 → 151 | £10.27 → £10.16 | £10.32 → £10.21 |
| Jamie | 172 → 151 | £10.27 → £10.16 | £10.32 → £10.21 |
| Alex | 172 → 151 | £10.27 → £10.16 | £10.32 → £10.21 |
| Robin | 172 → 151 | £10.27 → £10.16 | £10.32 → £10.21 |
| Taylor | 0 → 0 | £10.00 → £10.00 | £10.02 → £10.02 |

Verified:

- Saved draft did not affect published calculation
- Publication did not auto-apply budgets
- Stale old run rejected
- Correction applied from original frozen inputs
- Repeat application did not duplicate outputs
- Fresh service reload preserved applied state
- Earlier saved review remained unchanged
- Recovery restored earlier outputs without changing publication
- Reapplication after recovery reproduced corrected outputs once
- Full frozen snapshot including selections remained unchanged

Full frozen-snapshot hash before/after: 49fedf2578c1b849e82331937e167da80571fce79d08515de67e8bcc0a7b7299

Remaining limits: real cutoff capture, full season recovery, independent PDF evidence and real account/public standings wiring are separate work.
