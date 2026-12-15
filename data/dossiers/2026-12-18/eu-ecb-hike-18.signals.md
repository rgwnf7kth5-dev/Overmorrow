# eu-ecb-hike-18 — signals

## Markets (`node scripts/markets.mjs search`)
- "ECB rate December" (read 2026-12-15T17:55:55Z): Polymarket event "ECB Interest Rates: December 2026" (https://polymarket.com/event/ecb-interest-rates-december-2026), trading closes 2026-12-17T11:59Z:
  - "Will the ECB announce a 25 bps increase at the December 2026 meeting?" Yes 0.9985 — volume 116,956, liquidity 48,222. **Matches the claim** (same meeting, same size of move; settles on the ECB announcement).
  - "no change" Yes 0.0015 (volume 182,365, liquidity 96,241); "50+ bps increase" Yes 0.0005 (volume 77,529); "25 bps decrease" Yes 0.001; "50+ bps decrease" Yes 0.0005.
- "ECB deposit rate" (read 2026-12-15T17:55:20Z): Polymarket February 2027 meeting "no change" Yes 0.90 (volume 17,511, liquidity 2,392); March 2027 meeting "no change" Yes 0.49 — later meetings, not this claim.
- "European Central Bank hike" (read 2026-12-15T17:55:30Z): the same December event; nothing else.
- Metaculus: only long-dated questions (highest ECB deposit rate before the next recession; negative rate before 2033) — no match. Kalshi, Manifold: nothing returned.

## Market-implied probabilities quoted in the press
- Morningstar, 8 Dec (https://global.morningstar.com/en-gb/economy/will-ecb-raise-interest-rates-again-2027, read 2026-12-15T17:56:38Z): "Derivatives markets imply a 93% chance that the ECB will raise its deposit rate by 0.25 percentage points to 2.75% at its Dec. 17 meeting. They also suggest a 54% chance of an increase of the same size" in March and about 61 bp of cumulative tightening by October 2027.
- ING, 15 Dec (https://think.ing.com/articles/december-ecb-cheat-sheet-fx-concerns-re-enter-the-room/): "A fully telegraphed 25bp hike"; "only about 80% of another hike is priced in" for 2027.
- MUFG, 11 Dec: the hike "is fully priced in by market participants".
- Reuters poll story, 9 Dec: a March hike to 3.00% is "in line with market pricing".
- Board question eu-ecb-hike-december (data/watchlist.json), our last figure 0.92 on 8 Dec (0.93 on 1 Dec, 0.91 on 24 Nov); the board asks about any hike, the claim about exactly 25 bp.

## Published models
- None found.

## Our earlier figures in this case: ecb-policy
Our own published morning figures; probabilities, so they belong in the signals file.
- 2026-10-30 eu-ecb-hold-29: 97% — happened (right side)
- 2026-10-30 eu-ecb-unanimous-29: 79% — happened (right side)
Resolved yes/no claims: 2. We stated 88% on average for the side we favoured and were right 2 of 2 times (Brier 0.022; a coin scores 0.250).
On average the outcome was 12 points more often yes than our figures.
