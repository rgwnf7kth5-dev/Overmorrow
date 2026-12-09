# cz-fuel-diesel-12 — signals (also covers cz-fuel-second-12)
Read at 2026-12-09T19:09Z

## Markets
- `node scripts/markets.mjs search Czech fuel price cap` (run 2026-12-09T19:08:24Z, METACULUS_TOKEN set in the shell only): no results returned.
- `node scripts/markets.mjs search Czech diesel price December` (read 2026-12-09T19:09:14Z): only UEFA Euro 2028 winner questions; nothing matches.
- `node scripts/markets.mjs search diesel price Europe December 12` (run 2026-12-09T19:09:14Z): no results returned.
- Result: no market matches either claim (question, date or source).

## Bookmakers / published models
- None. No analyst or model forecast of the daily cap exists.

## Number
- Reference value (no consensus exists): 41.87, the last cap known at the freeze (věstník 142, for 10 Dec). normal_start (sd 0.5036, 1.6): q10 40.837, q50 41.87, q90 42.903.
- Realised two-notice changes (dossier): mean -0.43, sd 0.56, n = 13; three falls in a row this week.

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
Resolved yes/no claims: 4. We stated 70% on average for the side we favoured and were right 2 of 4 times (Brier 0.285; a coin scores 0.250).
On average the outcome was 39 points more often yes than our figures.

Note: the diesel ranges held the outcome 6 of 6 times in this case key; the centres in December were below the outcome three times (1, 2, 5 Dec) and above it once (8 Dec, 42.93 vs 42.82).
