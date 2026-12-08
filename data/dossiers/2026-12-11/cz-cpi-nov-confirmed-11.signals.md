# cz-cpi-nov-confirmed-11 — signals

## Markets
Commands (read 2026-12-08T17:56:16Z–17:56:38Z):
- `node scripts/markets.mjs search Czech inflation`
- `node scripts/markets.mjs search Czech CPI November`
- `node scripts/markets.mjs search Czech Republic inflation December`

All three returned only Polymarket "UEFA EURO 2028: Winner" country contracts (sport; question, deadline and settlement do not match). No contract on Czech consumer prices on Polymarket, Kalshi, Manifold or Metaculus. **Nothing matches** the claim (ČSÚ definitive November CPI, 10 Dec 2026).

## Bookmakers
- None found and none expected (a data release); no news report quotes a line.

## Published models / other forecasters
- ING (4 Dec 2026): "Thursday's final November inflation release is expected to confirm the headline figure" — https://think.ing.com/articles/cee-cca-week-ahead-turkey-rate-decision-and-inflation-data-from-hungary-and-czech-republic/ (read 2026-12-08T17:55Z). No number of chance given.
- No analyst read gives a chance of revision. Record (in the dossier): definitive = flash in 22 of 22 months since January 2025.

## Mechanical figures from the interval (not a forecast; for the desk)
- Scale 0.021 (one 0.1 revision assumed in 23 months): `node scripts/refdata/models.mjs quantiles 2.4 0.021 1.6` → q10 2.3569, q50 2.4, q90 2.4431; `models.mjs derive 2.3569 2.4 2.4431 between 2.35 2.45` → 0.8629.
- Scale 0.05 (floor used for the October definitive stub): quantiles q10 2.2975, q50 2.4, q90 2.5025; derive between 2.35 2.45 → 0.4681.
- The derived figure is very sensitive to the scale because the normal curve is a poor description of a one-decimal figure that has never been revised: the plain count is 22 confirmations in 22 months (rule of succession 23/24 = 0.958). (Run 2026-12-08T17:57Z.)

## Forecast board
- data/watchlist.json `cz-cpi-nov-3pct` (November y/y at 3.0% or more; resolves on this release): last board entry 2026-11-25, p 0.05 (combined 0.045) — before the flash of 2.4%.

## Our earlier figures in this case: czech-inflation
Our own published morning figures; probabilities, so they belong in the signals file.
- 2026-11-05 cz-cpi-above-1: 33% — did not happen (right side)
- 2026-11-05 cz-cpi-oct: range 2.15–2.752, centre 2.448 — measured 2.4 (inside)
- 2026-12-05 cz-cpi-4: range 2.222–2.822, centre 2.52 — measured 2.4 (inside)
Resolved yes/no claims: 1. We stated 67% on average for the side we favoured and were right 1 of 1 times (Brier 0.109; a coin scores 0.250).
