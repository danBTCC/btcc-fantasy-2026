# 2027 driver-value engine calibration

Confirmed by the owner on 7 November 2026. Preserve the existing driver-value algorithm; recalibrate its PPV input only. Reviewed against `js/admin/engine.js` (existing 2026 implementation, unchanged).

## Formula retained

- TDV = sum of active drivers' base values, with existing £0.10 minimum.
- PPV = configured theoretical total available Overall fantasy points for the event's frozen active grid size.
- VV = PPV / TDV.
- EP = VV × driver base value.
- d = (GP − EP) / EP, where GP is driver Overall fantasy weekend points.
- Raw change = base value × d × 0.10.
- New base value = existing money-rounding of base + raw change, minimum £0.10.

Use unrounded EP for performance calculations as the existing engine does; display/snapshot rounding must not feed back into the formula. Do not redesign transfer logic, include standalone championship totals in GP/PPV or include Elite/SLD/Underdog adjustments in base TDV.

## 2027 PPV lookup

R2P positional pool = 70. Three dynamic races contribute 3 × N(N+1)/2. Four sessions each allow three field-wide category Fastest Lap points, giving 12. Thus **PPV = 3 × N(N+1)/2 + 70 + 12**.

| Frozen active grid | PPV | Approximate starting TDV |
| --- | --- | --- |
| 15 | 442 | £28.50 |
| 16 | 490 | £30.40 |
| 17 | 541 | £32.30 |
| 18 | 595 | £34.20 |
| 19 | 652 | £36.10 |
| 20 | 712 | £38.00 |
| 21 | 775 | £39.90 |
| 22 | 841 | £41.80 |
| 23 | 910 | £43.70 |
| 24 | 982 | £45.60 |

The approximate TDV target is N × £1.90; runtime TDV remains the sum of actual base values, not a forced target. PPV is available theoretical points, not the total actually awarded after DNS/DNF/DSQ or unawarded bonuses. The field-wide three FL points per session are consistent with the two-point maximum for one driver.

## Historical engine inputs

Use the event cutoff-frozen grid size for the lookup, never today's active driver count. Retain the applicable event roster/base-value inputs and run details so a later roster/value change cannot silently change a historical calculation. Existing 2026 code reads current active drivers; that lookup wiring must be adapted in the separate 2027 implementation. Do not alter 2026's PPV table or historical engine.

The owner reports representative 2026 replay movements were mostly identical with a largest observed difference around £0.01. These are supplied calibration findings, not an independently reproduced replay. All ten supplied PPV entries and the 70-point R2P sum were independently checked arithmetically when recorded.

Rules and configuration are saved. This does not yet implement or execute the separate 2027 value engine, migrate driver prices, or run any live database calculation.

### Confirmed player-budget distinction — 22 November 2026

Driver values use full calculated movement with a £0.10 minimum base value, not a 10p loss cap. Player-budget movement separately caps each selected driver's negative contribution at -£0.10; positive contributions count in full. Retain the 2026 aggregate negative cap of £0.60. Example: four driver losses of £0.20 each cause a £0.40 player-budget loss. This protection is separate from the £9.70 available-budget floor. See D66; player-budget preparation implementation is still pending.
