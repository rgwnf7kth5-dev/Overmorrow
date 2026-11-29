# us-ism-1 — signals
Read at 2026-11-29T17:57:46Z

## Markets
- `node scripts/markets.mjs search ISM manufacturing` (read 2026-11-29T17:57:46Z):
  - Kalshi "ISM Manufacturing PMI in Nov 2026?" (https://kalshi.com/markets/kxismpmi, closes 2026-12-01T14:59Z): at least 52 → 0.99; at least 53 → 0.96 (vol 82); **at least 54 → 0.89** (vol 787); **at least 55 → 0.57** (vol 977); at least 56 → 0.27; at least 57 → 0.11; at least 58 → 0.02. No 54.5 rung; our threshold lies between the 54 and 55 rungs (linear midpoint ≈ 0.73, our arithmetic). Same release and headline figure; deadline matches; settlement rules not read. Thin volume.
  - Polymarket "ISM Manufacturing PMI - November 2026" buckets (https://polymarket.com/event/ism-manufacturing-pmi-november-2026): 55.0–55.9 → 0.325 (vol 6,229, liq 277); 54.0–54.9 → 0.315 (vol 5,931, liq 447); 56.0–56.9 → 0.155; 53.0–53.9 → 0.105; 57.0–57.9 → 0.034; 58.0–58.9 → 0.048; below 52 → 0.032; 52.0–52.9 → 0.018; ≥59 → 0.01. Implied P(≥55.0) ≈ 0.57; P(≥54.0) ≈ 0.89 — consistent with Kalshi. Buckets do not split at 54.5.
- `node scripts/markets.mjs search ISM PMI November` (read 2026-11-29T17:56:59Z): same Polymarket event; nothing new.

## Bookmakers / published models
- None found.

## Our earlier figures in this case
## Our earlier figures in this case: us-ism-manufacturing
Our own published morning figures; probabilities, so they belong in the signals file.
- 2026-11-03 us-ism-55-1: 37% — happened (wrong side)
- 2026-11-03 us-ism-oct: range 52.98–56.11, centre 54.57 — measured 55.5 (inside)
Resolved yes/no claims: 1. We stated 63% on average for the side we favoured and were right 0 of 1 times (Brier 0.397; a coin scores 0.250).
