# es-cpi-flash-dec-31 — signals

## Market searches (`node scripts/markets.mjs search`, token set in the shell)
- "Spain inflation" (read 2026-12-28T18:03:38Z), "Spanish CPI December" (18:03:43Z), "Spain CPI" (18:03:47Z): 40 results each, none about inflation (Spanish politics and others).
- "eurozone inflation December" (18:03:52Z): 13 results. Nearest: Polymarket, "Will the Eurozone's 2026 Annual Inflation be at least 3.1%?", yes 0.948, volume 19,086, liquidity 1,885, closes 2027-01-19. QUESTION does not match (euro area, not Spain); DEADLINE does not match; SETTLEMENT does not match. Not usable.
- **No matching market.** Nothing is blended.

## Other published forecasts and models
- No published probability for this figure was found. BBVA Research (4.0%) and Funcas (3.9%) give point forecasts; they are in the dossier.
- `node scripts/refdata/models.mjs quantiles 3.95 0.26 1.6`: q10 3.4169, q50 3.95, q90 4.4831 (centre: stand-in, mean of two forecasts).

### Our earlier figures for this kind of question (signals file)
We stated 56% on average for "yes" and 61% came true (Brier 0.1556). Our calls of 60% or more either way: 35, stated 72%, right 86%. We have been too timid on this kind of question: say in your reason why this case differs, or go further.

## Our earlier figures in this case: es-cpi
Our own published morning figures; probabilities, so they belong in the signals file.
- 2026-11-28 es-cpi-28: range 4.38–5.174, centre 4.778 — measured 4.1 (outside)
