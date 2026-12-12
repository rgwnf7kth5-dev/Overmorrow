# cz-fuel-diesel-15 — signals (also covers cz-fuel-diesel-lower-15)
Read at 2026-12-12T17:57Z

## Markets
- `node scripts/markets.mjs search Czech fuel price cap` (started 2026-12-12T17:54:20Z, METACULUS_TOKEN set in the shell only): no output before a 2-minute timeout; no results.
- `node scripts/markets.mjs search Czech diesel price December` (run 2026-12-12T17:56:26Z): no results returned.
- `node scripts/markets.mjs search Brent oil price December` (run 2026-12-12T17:56:38Z): no results returned.
- `node scripts/markets.mjs search oil price` (read 2026-12-12T17:57:03Z): only long-horizon crude questions (e.g. Manifold "Will the price of oil reach $150 before the end of 2026?", Yes 0.04, volume 81,525, liquidity 5,000, closes 2027-01-01) — question, deadline and settlement do not match the claim.
- Result: no market matches either claim.

## Bookmakers / published models
- None. No analyst or model forecast of the daily cap exists.
- Qualitative analyst statements about pump prices (not the cap), ČTK 10 Dec (https://www.ceskenoviny.cz/zpravy/benzin-v-cesku-za-uplynuly-tyden-o-pul-koruny-zdrazil-nafta-zlevnila/2913598): diesel pump prices "by podle analytiků mohly v příštím týdnu o střední desítky haléřů klesnout" (Lajsek, Purple Trading; Tyleček, XTB expects the average to approach 41 CZK/l). No probabilities given.

## Number
- Reference value (no consensus exists): 41.37, the last cap known at the freeze (věstník 144, valid 12–14 Dec). Series scale 0.5036 (n = 10).
- Realised one-step changes (dossier): mean −0.239, sd 0.280, rms 0.361, lower in 10 of 16; five falls in a row.

## Our earlier figures in this case: cz-fuel-price-caps
Our own published morning figures; probabilities, so they belong in the signals file.
- 2026-11-20 cz-diesel-20: range 43.416–46.4, centre 44.85 — measured 45.2 (inside)
- 2026-11-20 cz-fuelcap-ext-20: 19% — did not happen (the event did not take place in the window) (right side)
- 2026-11-21 cz-diesel-21: range 43.55–46.536, centre 45.05 — measured 44.53 (inside)
- 2026-11-24 cz-fuel-24: 48% — happened (wrong side)
- 2026-11-24 cz-safe-24: 17% — happened (wrong side)
- 2026-12-02 cz-diesel-max-1: range 41.39–43.96, centre 42.676 — measured 42.97 (inside)
- 2026-12-03 cz-diesel-max-1: range 41.52–44.26, centre 42.886 — measured 43 (inside)
- 2026-12-06 cz-diesel-max-6: range 41.994–44.254, centre 43.134 — measured 43.2 (inside)
- 2026-12-08 cz-diesel-lower-8: 62% — happened (right side)
- 2026-12-08 cz-diesel-max-8: range 41.81–44.06, centre 42.926 — measured 42.82 (inside)
- 2026-12-12 cz-fuel-diesel-12: range 40.566–42.654, centre 41.614 — pending (pending)
Resolved yes/no claims: 4. We stated 70% on average for the side we favoured and were right 2 of 4 times (Brier 0.285; a coin scores 0.250).
On average the outcome was 39 points more often yes than our figures.

Note (not yet in data/resolutions): the 12 Dec claim's figure was published as 41.37 (věstník 144), inside the range, 0.24 below its centre 41.614; the companion binary cz-fuel-second-12 (below 41.87, 62%) is on the YES side.
