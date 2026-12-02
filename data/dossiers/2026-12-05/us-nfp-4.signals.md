# us-nfp-4 — signals
Read at 2026-12-02T17:54–17:55Z (METACULUS_TOKEN set in the shell; not written here).

## Markets
- `node scripts/markets.mjs search nonfarm payrolls november` (read 2026-12-02T17:54:28Z and again 17:55:01Z) and `node scripts/markets.mjs search jobs added november 2026` (read 17:55:05Z) — same set:
  - Polymarket "How many jobs added in November?" https://polymarket.com/event/how-many-jobs-added-in-november-2026 , closes 2026-12-04T13:30Z. Buckets (Yes price; volume; liquidity): <25k 0.13 (5.8k; 3.3k) · 25–50k 0.0805 (2.6k; 2.0k) · 50–75k 0.10 (2.8k; 2.8k) · 75–100k 0.17 (10.5k; 2.5k) · 100–125k 0.13 (5.1k; 2.8k) · 125–150k 0.12 (5.5k; 2.8k) · ≥150k 0.235 (4.7k; 2.7k). Sum 0.965. Implied median roughly 100k; P(<50k) ≈ 0.21, P(≥150k) ≈ 0.235. Question and deadline match (November payrolls, release 4 Dec); settlement rules not shown by the script — presumably the BLS initial figure; not verified.
  - Manifold "Will November 2026 U.S. nonfarm payroll employment increase by at least 150,000?" 0.19 (vol 838, liq 100), closes 2026-12-04T13:25Z — https://manifold.markets/CalibratedGhosts/will-november-2026-us-nonfarm-payro — matches (threshold question on the same print).
  - Manifold "Will the November 2026 jobs report show more than +90,000 nonfarm payrolls?" 0.53 (vol 74, liq 100) — https://manifold.markets/polymathematic/will-the-november-2026-jobs-report — matches, thin.
  - Metaculus Q46461 "How many jobs will the U.S. economy add in November 2026?" (8 forecasters, closes 2026-12-03T22:00Z) — community forecast not available through the API — https://www.metaculus.com/questions/46461/ — matches, no figure.
  - Manifold "November 2026 U.S. unemployment rate at least 4.5%?" 0.033 (vol 682) — related, not the claim.
- `node scripts/markets.mjs search jobs report december 4` (read 17:54:32Z): Polymarket "Will the November 2026 unemployment rate be 4.1%?" Yes 0.37 (vol 13.8k, liq 3.0k), closes 2026-12-04T13:30Z — https://polymarket.com/event/november-unemployment-rate-2026 — related (rate), not the claim.
- `node scripts/markets.mjs search US unemployment rate november 2026` (read 17:54:39Z): only full-year 2026 unemployment-peak markets (e.g. ≥5.5% Yes 0.0125, vol 218k) — nothing matches.
- Conclusion: matching markets exist (Polymarket bucket set, two Manifold thresholds). Centre near +100k, fat upper tail.

## Bookmakers / published models
- None found.

## Our earlier figures in this case
## Our earlier figures in this case: us-jobs-report
Our own published morning figures; probabilities, so they belong in the signals file.
- 2026-11-07 us-jobs-negative-2: 27% — did not happen (right side)
- 2026-11-07 us-jobs-payrolls-1: range -94.2–217.4, centre 61.2 — measured 165 (inside)
- 2026-11-07 us-jobs-rate-3: 20% — did not happen (right side)
Resolved yes/no claims: 2. We stated 77% on average for the side we favoured and were right 2 of 2 times (Brier 0.056; a coin scores 0.250).
On average the outcome was 24 points more often no than our figures.
