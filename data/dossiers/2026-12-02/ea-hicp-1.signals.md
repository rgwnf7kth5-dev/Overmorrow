# ea-hicp-1 — signals
Read at 2026-11-29T17:55Z

## Markets
- `node scripts/markets.mjs search euro area inflation november` (read 2026-11-29T17:54:55Z): only Polymarket "Eurozone Annual GDP Growth 2026" buckets — do not match.
- `node scripts/markets.mjs search eurozone CPI` (read 2026-11-29T17:55:00Z): Polymarket "Eurozone 2026 Annual Inflation" buckets (e.g. "at least 3.1%" Yes 0.9175, volume about $18.7k) — about the 2026 annual average, not the November flash; does not match the claim.
- `node scripts/markets.mjs search ECB December hike` (read 2026-11-29T17:55:21Z): Polymarket "ECB 25 bps increase at the December 2026 meeting" Yes 0.972 (volume about $45.6k) — context only (rate expectations), not the claim.

## Bookmakers / published models
- None found. Danske Bank's point forecast (3.5%) is in the dossier as an economist forecast.

## Our earlier figures in this case
## Our earlier figures in this case: euro-area-inflation
Our own published morning figures; probabilities, so they belong in the signals file.
- 2026-11-05 eu-hicp-above-1: 66% — happened (right side)
- 2026-11-05 eu-hicp-oct: range 3.694–4.156, centre 3.922 — measured 4 (inside)
Resolved yes/no claims: 1. We stated 66% on average for the side we favoured and were right 1 of 1 times (Brier 0.116; a coin scores 0.250).
