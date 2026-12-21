# us-core-pce-yoy-24 — signals
Read at 2026-12-21T17:56Z (markets.mjs, METACULUS_TOKEN exported).

## Markets
Commands: `node scripts/markets.mjs search "PCE"` (read_at 2026-12-21T17:55:58Z), `search "core PCE November"` (17:56:08Z), `search "PCE inflation December"` (17:56:12Z), `price kalshi:KXPCEHEAD-26DEC23-T0.1` (17:56:30Z).

**Matching market — Polymarket "Core PCE YoY - November 2026"** — https://polymarket.com/event/core-pce-yoy-november-2026 (exchange; read 2026-12-21T17:56:12Z; closes 2026-12-23T13:30Z). Question matches (12-month change of core PCE for November 2026, BEA release of 23 Dec); settlement rules not read (assumed BEA one-decimal first print). Yes prices:
| Bucket | Yes | Volume $ | Liquidity $ |
|---|---|---|---|
| ≤3.0% | 0.023 | 285 | 1,049 |
| 3.1% | 0.0105 | 354 | 968 |
| 3.2% | 0.025 | 1,080 | 1,008 |
| 3.3% | 0.435 | 5,204 | 847 |
| 3.4% | 0.46 | 4,763 | 837 |
| 3.5% | 0.0045 | 5,953 | 1,478 |
| ≥3.6% | 0.029 | 832 | 999 |
Sum 0.99. Implied: 3.4 ≈ 46%, 3.3 ≈ 44%, everything else ≈ 10%. Thin (~$1k liquidity per bucket).

Related (not this quantity):
- Polymarket "Core PCE MoM - November 2026": 0.2% Yes 0.57 (vol 13,749); 0.3% 0.41 (vol 7,728); 0.1% 0.011; 0.4% 0.0055; ≤0.0% 0.0045; 0.5% 0.0035; ≥0.6% 0.002 — https://polymarket.com/event/core-pce-mom-november-2026.
- Kalshi KXPCECORE-26NOV (core m/m, "above X%"): T0.0 0.99; T0.1 0.97; **T0.2 0.44 (bid 0.44/ask 0.45, vol 9,101)**; T0.3 0.02 (vol 8,680); T0.4 0.01 — https://kalshi.com/markets/kxpcecore.
- Polymarket "PCE YoY - November 2026" (headline y/y): 3.7% 0.665; 3.6% 0.21; ≤3.5% 0.22; 3.9% 0.225; 4.0% 0.228; 3.8% 0.0515 (vol ≤ $171 per bucket; prices incoherent, sum >1.6) — https://polymarket.com.
- Manifold "Will the PCE price index in December 2026 be more than 2% above that in December 2025?" 0.97 — different month.

## Published models and analysts
- Oxford Economics tracking: core +0.2% m/m, core y/y 3.3%; Pantheon core +0.26% m/m (Newsquawk 15 Dec). Reuters poll 3.3%; Econoday 3.4% (range 3.3–3.4). No published probability distribution found. Newsquawk: rates markets imply about an 80% chance of a 25bp hike on 27 January (c. 20bp priced).
- Cleveland Fed nowcast not readable tonight.

## Our earlier figures for this kind of question (type-record, stats-release)
We stated 57% on average for "yes" and 61% came true (Brier 0.1505). Our calls of 60% or more either way: 35, stated 72%, right 86%. We have been too timid on this kind of question: say in your reason why this case differs, or go further.

## Our earlier figures in this case: us-inflation
Our own published morning figures; probabilities, so they belong in the signals file.
- 2026-11-11 us-core-cpi-03-11: 48% — happened (wrong side)
- 2026-11-11 us-core-cpi-oct-11: range -0.048–0.526, centre 0.238 — measured 0.3 (inside)
- 2026-11-14 us-ppi-oct-14: range -0.52–1.672, centre 0.53 — measured 0.3 (inside)
- 2026-11-26 us-pce-26: range 3.01–3.434, centre 3.218 — measured 3.3 (inside)
- 2026-12-11 us-cpi-nov-11: range 3.3414–3.9994, centre 3.664 — measured 3.7 (inside)
- 2026-12-11 us-cpi-nov-above-11: 52% — happened (right side)
Resolved yes/no claims: 2. We stated 52% on average for the side we favoured and were right 1 of 2 times (Brier 0.250; a coin scores 0.250).
On average the outcome was 50 points more often yes than our figures.
