# ca-lfs-4 — signals
Read at 2026-12-02T17:54–17:55Z (METACULUS_TOKEN set in the shell; not written here).

## Markets
- `node scripts/markets.mjs search Canada employment november` (read 2026-12-02T17:54:44Z and 17:55:10Z):
  - Polymarket "November 2026 Unemployment Rate - Canada" https://polymarket.com/event/november-2026-unemployment-rate-canada , closes 2026-12-04T13:30Z. Yes prices (volume; liquidity): ≤6.4% 0.103 (9.6k; 1.5k) · 6.5% 0.1445 (2.5k; 1.0k) · 6.6% 0.26 (6.9k; 0.8k) · 6.7% 0.251 (10.7k; 1.1k) · 6.8% 0.17 (9.0k; 0.9k) · 6.9% 0.054 (4.4k; 1.0k) · ≥7.0% 0.0175 (3.1k; 1.2k). Unemployment rate, not employment — does not match the claim (relevant to the fallback rate claim).
  - Kalshi KXUE-CAN26NOV "Canada unemployment rate in November 2026?" https://kalshi.com/markets/kxue , closes 2026-12-04T13:25Z: above 6.4% 0.88 (bid 0.83/ask 0.89, vol 2.4k) · above 6.5% 0.73 (0.64/0.72, vol 433) · above 6.6% 0.47 (0.38/0.47, vol 986) · above 6.7% 0.24 (0.15/0.24, vol 79) · above 6.8% 0.09 (vol 661) · above 6.9% 0.02. Rate, not employment — does not match the claim.
- `node scripts/markets.mjs search Canada jobs november 2026` (read 17:55:14Z): same Polymarket rate set; Metaculus items unrelated — nothing on the employment change.
- `node scripts/markets.mjs search Canada unemployment rate` (read 17:54:48Z): same Polymarket set plus a full-year "highest since 2016" item — nothing on employment.
- Conclusion: nothing matches the employment-change question. Rate markets centre around 6.6–6.7% (median between 6.6 and 6.7), relevant only to the fallback claim.

## Bookmakers / published models
- None found.

## Our earlier figures in this case
## Our earlier figures in this case: canada-labour-force-survey
Our own published morning figures; probabilities, so they belong in the signals file.
- 2026-11-07 ca-lfs-employment-1: range -51.6–86.5, centre 16.4 — measured -4.7 (inside)
