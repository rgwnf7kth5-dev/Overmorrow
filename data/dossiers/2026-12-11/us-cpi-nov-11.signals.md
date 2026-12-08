# us-cpi-nov-11 signals
Read 2026-12-08T17:54Z–17:57Z.

## Markets
Commands:
- `node scripts/markets.mjs search CPI November 2026` (read 2026-12-08T17:55:12Z)
- `node scripts/markets.mjs search inflation November CPI year` (read 2026-12-08T17:55:18Z)
- `node scripts/markets.mjs search CPI MoM November` (read 2026-12-08T17:55:26Z)

Matches:
- Kalshi, event "CPI YoY in November" (https://kalshi.com/markets/kxcpiyoy), question "Will the rate of CPI inflation be above X% for the year ending in November 2026?", closes 2026-12-10T13:29Z — MATCH: same quantity (headline 12-month rate, one decimal), same release. Yes prices (bid/ask; volume in contracts): above 3.4% 0.98 (0.98/0.99; 279,874); above 3.5% 0.91 (0.89/0.91; 220,443); above 3.6% 0.61 (0.58/0.61; 353,708); above 3.7% 0.18 (0.16/0.18; 239,365); above 3.8% 0.02 (0.01/0.02; 306,657); above 3.9% 0.01 (0/0.01; 269,560). Implied by differences: 3.5% about 0.07, 3.6% about 0.30, 3.7% about 0.43, 3.8% about 0.16, 3.9% or more about 0.02; implied median about 3.63–3.65, i.e. slightly below the analysts' 3.7%. Settlement wording not read through the script; the "above X%" ladder is taken to refer to the published one-decimal rate.
- Polymarket, event "November Inflation US - Annual" (https://polymarket.com/event/november-inflation-us-annual), closes 2026-12-10T13:30Z — MATCH (same figure, buckets). Yes: 3.3% or less 0.008; 3.4% 0.0135; 3.5% 0.073; 3.6% 0.305; 3.7% 0.425; 3.8% 0.15; 3.9% 0.016; 4.0% 0.003; 4.1%–4.4%+ 0.0005 each. Sum about 0.995. Volume per bucket USD 3.4k–33.2k (3.6%: 33.2k; 3.7%: 20.4k; 3.8%: 20.2k), liquidity USD 3.3k–17.2k: thin to moderate. Resolution wording not read.
- Related, not the claim's quantity: Kalshi "CPI in November" (m/m, seasonally adjusted; https://kalshi.com/markets/kxcpi): above −0.3% 0.93; above −0.2% 0.69; above −0.1% 0.28; above 0.0% 0.03; above 0.1% 0.01 (volumes 103k–214k) — implied: −0.2% about 0.24, −0.1% about 0.41, 0.0% about 0.25. Polymarket "November Inflation US - Monthly": −0.3% or lower 0.0655; −0.2% 0.285; −0.1% 0.40; 0.0% 0.235; 0.1% 0.027; 0.2% 0.0055 (volume 3k–12k per bucket). Core: Kalshi core m/m above 0.2% 0.47, above 0.1% 0.83; core y/y above 2.8% 0.64, above 2.9% 0.25; Polymarket core y/y 2.8% 0.27, 2.9% 0.435, 3.0% 0.23. Kalshi "US gasoline CPI for November" above 350: 0.37 (bid 0.39/ask 0.52, wide).
- Manifold, Metaculus: no matching question returned by the three searches.

## Published models
- Cleveland Fed inflation nowcast for November 2026 (model; chart data file dated 2026-12-08 00:00, last point labelled 12/04; https://www.clevelandfed.org/indicators-and-data/inflation-nowcasting, data read 2026-12-08T17:56Z): CPI year-over-year 3.73%, CPI month-over-month −0.06%; core CPI year-over-year 2.87%, month-over-month 0.21%. (At the start of November the same model had 4.25% y/y and +0.54% m/m; the fall follows gasoline.) Its October 2026 y/y nowcast, built on its own estimate for the missing October 2025, ended at 3.74%. Note: the model's y/y of 3.73% is just under the 3.75 rounding border.
- Analysts' point forecasts (in the dossier): WSJ median 3.7% (5), Newsquawk 3.7%, RBC 3.7%, Continuum 3.9%.
- No bookmaker prices found or looked for.

## Our earlier figures in this case
## Our earlier figures in this case: us-inflation
Our own published morning figures; probabilities, so they belong in the signals file.
- 2026-11-11 us-core-cpi-03-11: 48% — happened (wrong side)
- 2026-11-11 us-core-cpi-oct-11: range -0.048–0.526, centre 0.238 — measured 0.3 (inside)
- 2026-11-14 us-ppi-oct-14: range -0.52–1.672, centre 0.53 — measured 0.3 (inside)
- 2026-11-26 us-pce-26: range 3.01–3.434, centre 3.218 — measured 3.3 (inside)
Resolved yes/no claims: 1. We stated 52% on average for the side we favoured and were right 0 of 1 times (Brier 0.270; a coin scores 0.250).
