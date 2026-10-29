# 2027 selection rules — working structure

Recorded from the owner's specification on 26 October 2026. This records the intended structure; live selection/scoring enforcement is not implemented yet. The local selection preview now validates this rule set using example data; the prior fixed four-driver demonstration has been replaced.

## Team composition

| Tier | Minimum selected | Maximum selected |
| --- | --- | --- |
| Elite | 0 | 1 |
| High | 1 | 2 |
| Middle | 1 | 2 |
| Low | 1 | 3 |

Overall team size is **3–6 drivers**, subject to the eventual budget and other agreed rules. The overall six-driver cap still applies even though individual tier maxima sum to eight.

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

This is the proposed distribution table. Driver-ranking inputs, tier reassignment timing, tie handling and counts outside 15–24 still need specification. Do not extrapolate a formula from these rows.

The aim is to keep High and Low broad enough for meaningful choices and repetition-rule flexibility, with Middle absorbing most of the uneven distribution.

## Provisional pricing and Form Star relationship

Working Elite premiums are P1 +6%, P2 +4%, P3 +2%. These remain provisional, not enabled production pricing. Define the relevant ranking, premium base, currency rounding and interaction with SLD/other pricing before implementing charges.

Elite is likely to replace the current Form Star Driver concept, pending player-poll results. Do not remove or stack Form Star behaviour on that assumption yet.

## Low maximum of three — supplied rationale

The owner reports testing against 2026 data found more possible combinations and greater six-driver flexibility, little change in who could afford six drivers, and no strong evidence of a dominant three-Low strategy. Players generally needed to restructure their teams to use a third Low. These findings are supplied context; they have not been independently reproduced in this implementation session.

## Outstanding implementation

- Completed locally: replace the old four-driver demonstration with the 3–6, four-tier structure.
- Completed locally: display Elite separately in cards, tier counts and validation.
- Completed locally: validate tier limits and the overall cap together, including Elite not substituting for High.
- Completed with an illustrative history fixture: show an unavailable state for an ordinary driver chosen in both preceding events. Live history integration is still outstanding.
- Integrate Event 1 optional/permanent SLD behaviour and settle its pricing and tier/count treatment.
- Connect authoritative event history and enforce the rules on live writes, not just in the UI.

The draft configuration stores the working selection limits. It remains closed, has no roster or starting budget and does not enable provisional premiums or poll-dependent changes.
