# us-cyber-monday-1 — signals
Read at 2026-11-29T17:57:51Z–17:58:41Z

## Markets
- `node scripts/markets.mjs search Cyber Monday` (read 2026-11-29T17:57:51Z):
  - Kalshi "Will total U.S. online spending on Cyber Monday on November 30, 2026 be above $X?" (https://kalshi.com/markets/kxcybermonspend, closes 2026-12-01T11:59Z): above $13.0B → 0.99 (vol 230); **above $15.0B → 0.88** (bid 0.85/ask 0.90, vol 705); **above $15.5B → last 0.73, bid 0.54/ask 0.59** (vol 1,540); above $16.0B → 0.14 (bid 0.07/ask 0.14, vol 140). Same day and quantity; settlement source not read (likely Adobe); "above 15.0" is slightly looser than our "at least 15.1". Market closes before Adobe publishes.
  - Other Kalshi Cyber Monday markets are credit-card spend growth by retailer (Amazon, Dollar General, Sephora, Urban Outfitters) — not matching.
- `node scripts/markets.mjs search Adobe Cyber Monday online spending` (read 17:57:56Z):
  - Manifold "Will Adobe report U.S. Cyber Monday 2026 online spending of at least $15.2 billion?" 0.805 (liq 100, vol 178; closes 2026-11-30T04:59Z) — https://manifold.markets/CalibratedGhosts/will-adobe-report-us-cyber-monday-2. It was 0.413 on 26 Nov (our 29 Nov signals file); it moved after the Black Friday beat. Threshold $0.1bn above ours.
  - Metaculus "How much US online spending will Adobe report for Cyber Monday 2026?" — https://www.metaculus.com/questions/46435/ (numeric; no community value returned).
- `node scripts/markets.mjs search total U.S. online spending Cyber Monday` (read 17:58:41Z): nothing new.

## Bookmakers / published models
- None.

## Our earlier figures in this case
## Our earlier figures in this case: us-holiday-online-spending
Our own published morning figures; probabilities, so they belong in the signals file.
- 2026-11-29 us-blackfriday-129-29: 56% — happened (right side)
- 2026-11-29 us-blackfriday-29: range 12.71–13.28, centre 12.98 — measured 13.1 (inside)
Resolved yes/no claims: 1. We stated 56% on average for the side we favoured and were right 1 of 1 times (Brier 0.194; a coin scores 0.250).
