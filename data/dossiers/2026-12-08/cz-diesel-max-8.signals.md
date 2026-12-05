# cz-diesel-max-8 — signals (also covers cz-diesel-lower-8)
Read at 2026-12-05T18:01Z

## Markets
- `node scripts/markets.mjs search Czech fuel price cap` (read 2026-12-05T18:01:34Z, METACULUS_TOKEN set in the shell only): nothing about Czech fuel caps (UEFA Euro 2028 winner questions).
- `node scripts/markets.mjs search Czech diesel price December` (read 2026-12-05T18:01:42Z): same, nothing matches.
- `node scripts/markets.mjs search diesel price Europe December 8` (read 2026-12-05T18:01:47Z): Polymarket "Will the IEA ask Germany to release oil stocks by December 31?" and similar; none matches the question, date or source.
- Result: no market matches either claim.

## Bookmakers / published models
- None. No analyst or model forecast of the daily cap was found.

## Number
- Reference value (no consensus exists): 43.20, the last published cap. normal_start (sd 0.5467, 1.6): q10 42.079, q50 43.2, q90 44.321.
- Own formula sketch (dossier): about 43.0 if only the Platts column moves, about 42.5 with full pass-through into Monday's wholesale offers.

## Our earlier figures in this case: cz-fuel-price-caps
Our own published morning figures; probabilities, so they belong in the signals file.
- 2026-11-20 cz-diesel-20: range 43.416–46.4, centre 44.85 — measured 45.2 (inside)
- 2026-11-20 cz-fuelcap-ext-20: 19% — did not happen (the event did not take place in the window) (right side)
- 2026-11-21 cz-diesel-21: range 43.55–46.536, centre 45.05 — measured 44.53 (inside)
- 2026-11-24 cz-fuel-24: 48% — happened (wrong side)
- 2026-11-24 cz-safe-24: 17% — happened (wrong side)
- 2026-12-02 cz-diesel-max-1: range 41.39–43.96, centre 42.676 — measured 42.97 (inside)
- 2026-12-03 cz-diesel-max-1: range 41.52–44.26, centre 42.886 — measured 43 (inside)
- 2026-12-06 cz-diesel-max-6: range 41.994–44.254, centre 43.134 — pending (pending)
Resolved yes/no claims: 3. We stated 72% on average for the side we favoured and were right 1 of 3 times (Brier 0.332; a coin scores 0.250).
On average the outcome was 39 points more often yes than our figures.

Note: cz-diesel-max-6 came out at 43.20 (inside the range). Under the other two case keys of the same series (cz-fuel-price-cap, cz-fuel-cap) the yes/no claims on the caps (eleven diesel, one petrol) were on the right side 12 of 12 times; the ranges held the figure in 6 of 7 cases (miss: 28 Oct, 49.46 above 49.454).
