# Signals — us-funding-main-12

## Markets
Commands (METACULUS_TOKEN exported; read 2026-12-09T19:08:58Z–19:10:10Z):
- `node scripts/markets.mjs search government shutdown December`
- `node scripts/markets.mjs search shutdown December 12`
- `node scripts/markets.mjs search government shutdown 2026`
- `node scripts/markets.mjs search continuing resolution Senate` (nothing relevant)
- `node scripts/markets.mjs search NDAA`, `node scripts/markets.mjs search farm bill` (see version claim)

Matches (inverse of this claim):
- Kalshi "Will the US government be shut down on Dec 12, 2026?" (KXGOVTSHUTDOWN-26DEC12) — Yes 0.32, volume about 2.45 million contracts; read 2026-12-09T19:09:50Z; https://kalshi.com/markets/kxgovtshutdown. Implied no-shutdown about 0.68. Match: close but not identical — it settles on whether a shutdown is in effect on 12 Dec (OPM/official status), not on congressional clearance by 23:59 ET; a just-after-midnight Senate vote with OMB keeping agencies open would be NO for us and "no shutdown" there; a cleared bill that is not signed in time with a declared lapse would be YES for us and "shutdown" there.
- Polymarket "Government shutdown by December 12?" — Yes 0.315 / No 0.685, volume about $505k, liquidity about $72k; read 2026-12-09T19:09:41Z; https://polymarket.com/event/government-shutdown-by. Same caveat on settlement (a shutdown starting by 12 Dec per official announcement).
- Polymarket "Government shutdown by December 31?" Yes 0.325 (volume about $172k) — wider window, not a match.
- Kalshi number of distinct shutdowns in 2026: exactly 2 at 0.68, exactly 3 at 0.28 (volumes about 41k and 30k) — consistent with the Dec 12 price; not a match.

## Bookmakers, published models
- None found (no searches spent on bookmakers; no US politics lines expected at Tipsport/Fortuna).

## Our earlier figures in this case
## Our earlier figures in this case: us-gov-funding-dec-2026
Our own published morning figures; probabilities, so they belong in the signals file.
- 2026-12-08 us-senate-cr-cloture-8: 37% — did not happen (the event did not take place in the window) (right side)
- 2026-12-09 us-cr-text-iran-limit-9: 33% — pending (pending)
- 2026-12-09 us-cr-text-published-9: 76% — pending (pending)
Resolved yes/no claims: 1. We stated 63% on average for the side we favoured and were right 1 of 1 times (Brier 0.137; a coin scores 0.250).
- Forecast board question us-shutdown-dec exists (figure not copied here, per the desk's instruction).
