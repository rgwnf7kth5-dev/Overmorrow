# il-eisenkot-gov-7 — signals (covers il-eisenkot-gov-7 / -ext-7 / -other-7)

## Markets (node scripts/markets.mjs search, METACULUS_TOKEN set in the shell only)
- `search Eisenkot` (read 2026-12-04T17:51:56Z): nothing matches — unrelated (Polymarket "Will Benjamin Netanyahu be TIME Person of the Year 2026?").
- `search Eisenkot extension` (read 2026-12-04T17:53:27Z): nothing matches — TIME Person of the Year markets only. No market on a mandate extension found.
- `search Israel government formed` (read 2026-12-04T17:52:49Z): closest is Polymarket "Next Israeli government formed by December 6, 2026?" https://polymarket.com/event/next-israeli-government-formed-by — Yes 0.0115 (price re-read 17:53:31Z: 0.0115), volume ~274k, liquidity ~57k, closes 2026-12-07T04:59Z. Rules text not returned by the tool; "formed" in this series very likely means sworn in / Knesset confidence vote, not the designate's notice to the President. Does NOT match: our gov claim resolves on the notice, and the vote can come up to 7 days later (bloc targets Monday 7 Dec). Same series: "by December 15" Yes 0.66 (vol ~277k, liq ~35k); "by December 31" Yes 0.855 (vol ~313k); "by February 28, 2027" 0.92; "by June 30, 2027" 0.94. Context only.
- Same search: Polymarket "Will exactly 1 Israeli legislative election occur before a government is formed?" Yes 0.905; "Will no Israeli government be formed after the 2026 Knesset election?" Yes 0.229 (liq ~3.5k). Context only.
- `search Israel coalition` (read 2026-12-04T17:52:56Z): Polymarket "Israel Election: Yashar and Likud in coalition?" Yes 0.105; "next governing coalition … Yashar + Together + YB + Democrats?" Yes 0.262; "+ Ra'am" 0.063; "+ Shas + UTJ" 0.0645; Manifold "Will Benjamin Netanyahu still be Prime Minister at the end of 2026?" 0.195. None matches the question, deadline or settlement.
- `search Israel prime minister` (read 2026-12-04T17:53:03Z) and `search Israel election` (read 17:53:19Z): Polymarket "Will Gadi Eizenkot be the next Prime Minister of Israel?" Yes 0.896 (vol ~13.4M); Kalshi KXISRAELPM-26OCT27-GEIZ Yes 0.88; Netanyahu 0.097 / Kalshi 0.04. Long-horizon, do not match.
- `search Netanyahu prime minister` (read 2026-12-04T17:52:20Z): same PM markets, no match.
- Summary: no market matches any of the three claims. The nearest, "formed by December 6", settles on a different act (formation, likely sworn-in) and its low price is consistent with no investiture vote by Sunday — it says nothing about a notice or an extension.

## Bookmakers / published models / other forecasters
- None found. No news report quoting prices. No published model on the notice/extension question.

## Our earlier figures in this case: il-coalition
Our own published morning figures; probabilities, so they belong in the signals file.
- 2026-11-11 il-speaker-11: 3% — did not happen (the event did not take place in the window) (right side)
- 2026-11-11 il-speaker-request-11: 46% — happened (wrong side)
- 2026-11-18 il-speaker-18: 92% — happened (right side)
- 2026-11-18 il-speaker-67-18: 11% — did not happen (right side)
- 2026-11-30 il-utj-30: 37% — did not happen (the event did not take place in the window) (right side)
- 2026-12-02 il-coalition-1: 20% — happened (wrong side)
- 2026-12-02 il-coalition-2: 6% — did not happen (right side)
Resolved yes/no claims: 7. We stated 81% on average for the side we favoured and were right 5 of 7 times (Brier 0.156; a coin scores 0.250).
On average the outcome was 12 points more often yes than our figures.

(case-ledger run 2026-12-04T17:49Z.)
