# be-budget-resign-1 — signals
Read at 2026-11-28T18:04Z.

## Markets
- `node scripts/markets.mjs search "Belgium government"` (read 2026-11-28T18:04:12Z): Polymarket "Belgium snap election called by December 31?" Yes 0.11 / No 0.89, volume ~$43.9k, liquidity ~$6.9k. Does not match: it is about an election being called by 31 Dec, not about a resignation being offered on Monday. Kalshi "Will Prime Minister of Belgium be the first to leave office?" price 0, volume 0 — no information.
- `node scripts/markets.mjs search "Belgium election"` (read 2026-11-28T18:04:17Z): the same Polymarket snap-election market.
- `node scripts/markets.mjs search "De Wever"` (read 2026-11-28T18:04:06Z): only Manifold "Belgium rail privitized by EOY 2033?" — irrelevant.
- No bookmaker odds and no published models found.

Conclusion: no market matches the claim; the snap-election market (0.11 by 31 Dec) is background only.

## Forecast board
- data/watchlist.json question be-dewever-out (King accepts resignation or new PM by 31 Dec) — a different outcome; not the same question as this claim.

## Our earlier figures in this case: be-budget-crisis-2026
- 2026-11-24 be-demo-24: range 12933–108921, centre 42700 — measured 50000 (inside)
- 2026-11-24 be-king-24: 5% — did not happen (right side)
Resolved yes/no claims: 1. We stated 95% on average for the side we favoured and were right 1 of 1 times (Brier 0.003; a coin scores 0.250).
