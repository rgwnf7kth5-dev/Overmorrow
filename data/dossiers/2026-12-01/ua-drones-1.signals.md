# ua-drones-1 — signals
Read at 2026-11-28T18:04–18:05Z (METACULUS_TOKEN exported in the shell).

## Markets
- `node scripts/markets.mjs search "russia drones ukraine"` (read 2026-11-28T18:04:56Z): no market on nightly drone counts. Closest, none matching:
  - Manifold "Russia x Ukraine ceasefire in 2026?" 0.044 (vol ~16.9k, liquidity 1000) — https://manifold.markets/HillaryClinton/russia-x-ukraine-ceasefire-in-2026 — does not match.
  - Polymarket "Russian missile or drone impact in an EU country by December 15, 2026?" 0.175 (vol ~665, liquidity ~1.3k) — https://polymarket.com/event/russian-missile-or-drone-impact-in-an-eu-country-byptptpt — does not match.
- `node scripts/markets.mjs search "russia massive strike ukraine"` (read 2026-11-28T18:05:00Z): the same EU-impact markets and long-run Metaculus questions (ceasefire timing, Donbas control); none on nightly counts.
- No bookmaker odds, published models or analysts' forecasts of nightly counts found. Level statements only (facts, in the dossier): Ihnat "up to 200 drones every night" (21 Nov); Zelensky "new large-scale attack … over the coming days" (26 Nov evening).

Conclusion: nothing matches.

## Our earlier figures in this case: ua-nightly-drones
Our own published morning figures; probabilities, so they belong in the signals file.
- 2026-11-25 ua-drones-25: 63% — did not happen (wrong side)
- 2026-11-26 ua-drones-26: 52% — did not happen (wrong side)
- 2026-11-27 ua-drones-27: range 96.8–310, centre 147.8 — measured 113 (inside)
Resolved yes/no claims: 2. We stated 57% on average for the side we favoured and were right 0 of 2 times (Brier 0.334; a coin scores 0.250).
On average the outcome was 57 points more often no than our figures.
The same question (ua-drones): we stated 54% on average for yes; it happened 4 of 14 times.

- Note (not yet in the ledger): ua-drones-28 (night to 27 Nov; centre 140.2, range 86.8–324) should resolve at 155, inside. ua-drones-29 (night to 28 Nov; agents' mean 88.2 / 135.4 / 291) should resolve at 162, inside but above centre. ua-drones-30 (night to 29 Nov; 91.2 / 144.8 / 280) pending. Centres so far: 147.8 vs 113, 140.2 vs 155, 135.4 vs 162 — no consistent side.
