# uk-retail-fall-19 — signals
Written 2026-12-16T18:20Z.

## Markets
Searches run with `node scripts/markets.mjs search` (token set in the environment): "UK retail sales" (read 2026-12-16T18:14:35Z), "retail sales November" (18:14:39Z, repeated 18:15:51Z), "ONS retail sales December 18" (18:14:44Z), "United Kingdom retail sales MoM November 2026" (18:15:31Z; returned nothing relevant).

- Kalshi, event "UK retail sales in November" (KXUKRETAIL-26DEC18), https://kalshi.com/markets/kxukretail, read 2026-12-16T18:15:51Z, closes 2026-12-18T06:59Z. Threshold ladder "Will United Kingdom retail sales MoM for November 2026 be above X?" (Yes price; bid/ask; volume in contracts):
  - above −1.5%: 0.92 (0.85/0.95), volume 207
  - above −1.0%: 0.75 (0.69/0.79), volume 127
  - above −0.5%: no trade (0.47/0.57), volume 0
  - above 0.0%: 0.28 (0.24/0.28), volume 500
  - above 0.5%: 0.19 (0.12/0.20), volume 208
  - above 1.0%: 0.04 (0.04/0.11), volume 101
  - above 1.5%: 0.02 (0.00/0.08), volume 1
  - above 2.0%: 0.02 (0.00/0.05), volume 26
  Very thin: about 1,170 contracts in all, spreads of 4 to 10 points, no liquidity figure given. Match with this claim: the rung "above 0.0%" is the mirror of "fell", except for an outcome of exactly 0.0%, which is NO on that rung and NO on our claim too. So the price of our YES is at most one minus the rung's price: 1 − 0.28 = 0.72 on the last price (0.72–0.76 on bid/ask), a little less if exactly 0.0% carries weight. Closes 06:59Z on 18 Dec; settlement rules not read.
- Polymarket, Manifold, Metaculus: nothing on UK retail sales (the searches returned UK politics, UK Q4 GDP growth brackets, South African retail sales and unrelated questions).

## Published models and implied figures
- None found. No bookmaker quotes this release.
- Not a probability, context only: Econoday's consensus range for the m/m figure is −0.5% to −0.1% (all forecasts in its survey negative); Forex Fundamentals counts 8 of the last 12 releases above forecast and 3 below.

## Our earlier figures in this case: uk-retail-sales
Our own published morning figures; probabilities, so they belong in the signals file.
- 2026-10-24 uk-retail-up: 43% — did not happen (right side)
- 2026-11-21 uk-retail-21: range -2.11–2.48, centre 0.18 — measured 0.7 (inside)
Resolved yes/no claims: 1. We stated 57% on average for the side we favoured and were right 1 of 1 times (Brier 0.185; a coin scores 0.250).
