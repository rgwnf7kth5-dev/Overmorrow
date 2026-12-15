# ua-pow-exchange-17 — signals

Written 2026-12-14T19:05+01:00.

## Markets
Searches with `node scripts/markets.mjs search …` (METACULUS_TOKEN set in shell only):
- `prisoner exchange Ukraine` (read 2026-12-14T17:59:27Z), `prisoner exchange` (read 17:59:32Z), `Russia Ukraine prisoner 1000` (read 17:59:37Z). All return the same Polymarket series:
  - "Russia x Ukraine major prisoner exchange by December 15, 2026?" — Yes 0.30 (0.295 on third read), volume ~99,200, liquidity ~19,800, closes 2026-12-16T04:59Z. https://polymarket.com/event/russia-x-ukraine-major-prisoner-exchange-byptptpt. Was 0.415 on the morning of 14 Dec. "Major" threshold not read; window ends 23:59 ET 15 Dec (≈06:59 Kyiv 16 Dec), so it does NOT cover 16 Dec. Not a match.
  - "Russia x Ukraine prisoner exchange by December 15, 2026?" (any size) — Yes 0.935, volume ~84,600, same close. Was 0.555 on the morning of 14 Dec; I found no news report explaining the jump (KI, Ukrinform, Interfax-Ukraine, TASS checked ~18:00Z). Any-size, one day only: not a match for ≥1,000 per side over two days.
  - "major prisoner exchange by December 20" — Yes 0.9645, vol ~11,400; "by December 31" major 0.9745; any by 20 Dec 0.993; any by 31 Dec 0.9965. Windows wider than ours.
  - Manifold "Ukraine war ends in 2026?" 0.03 — unrelated. No Metaculus match.
- No market matches the claim (≥1,000 per side, 15–16 Dec). The 15 Dec "major" market (0.30) and the 20 Dec "major" market (0.96) bracket it if "major" means a large tranche; settlement rules not read.
- No bookmaker line found.

## Other people's estimates
- None published.

## Our earlier figures in this case: ru-ua-peace-talks
- 2026-11-11 ua-drones-11: 57% — did not happen (wrong side)
- 2026-11-11 ua-talks-held-11: 83% — happened (right side)
- 2026-11-12 ua-drones-12: 51% — did not happen (wrong side)
- 2026-11-12 ua-talks-day2-12: 88% — happened (right side)
- 2026-11-12 ua-talks-outcome-12: 47% — happened (wrong side)
- 2026-11-13 ua-drones-13: 47% — did not happen (right side)
- 2026-11-13 ua-talks-swap-13: 20% — did not happen (right side)
- 2026-11-14 ua-drones-14: 49% — did not happen (right side)
- 2026-11-14 ua-envoys-meet-14: 90% — happened (right side)
- 2026-11-15 ua-drones-15: 49% — did not happen (right side)
- 2026-11-15 ua-swap-15: 7% — did not happen (right side)
- 2026-11-16 ua-drones-16: 43% — did not happen (right side)
- 2026-11-16 ua-round-date-16: 11% — did not happen (right side)
- 2026-11-17 ua-kremlin-17: 44% — did not happen (right side)
- 2026-11-18 ua-talks-18: 42% — did not happen (right side)
- 2026-11-22 ua-drones-22: 54% — did not happen (wrong side)
- 2026-11-23 ua-drones-23: range 60.4–436.6, centre 151 — measured 186 (inside)
- 2026-11-23 ua-pow-23: 8% — did not happen (right side)
- 2026-11-24 ua-drones-24: range 60–436, centre 160 — measured 153 (inside)
- 2026-12-11 ru-putin-main-11: 62% — did not happen (wrong side)
- 2026-12-11 ru-putin-second-11: 3% — did not happen (right side)
- 2026-12-16 ua-pow-exchange-16: 53% — pending (pending)
Resolved yes/no claims: 19. We stated 69% on average for the side we favoured and were right 14 of 19 times (Brier 0.153; a coin scores 0.250).
On average the outcome was 24 points more often no than our figures.

## Morning update, read 2026-12-15T04:09:37Z
- Polymarket "Russia x Ukraine prisoner exchange by December 15, 2026" (any size, closes 23:59 ET on 15 Dec): 0.925 (volume about 101k); "by December 20": see the evening; "by December 31": 0.9845.
- Polymarket "major prisoner exchange by December 15, 2026": 0.345 (volume about 105k; was 0.30 in the evening); "major by December 20": 0.9265 (was 0.9645); "major by December 31": 0.9755. "Major" is not defined in what was read; 16 December is not covered by the 15 December markets.
