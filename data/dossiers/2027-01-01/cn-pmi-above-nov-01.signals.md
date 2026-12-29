# cn-pmi-above-nov-01 — signals

## Market searches (`node scripts/markets.mjs search`, 2026-12-29T17:59–18:07Z)
- "China manufacturing PMI", "China PMI December", "China purchasing managers index": nothing on the NBS PMI.
- "NBS PMI": Polymarket markets on the US ISM manufacturing and services PMI for December only. QUESTION does not match.
- "China GDP", "China economy December 2026": Polymarket markets on China's annual GDP growth in 2026 and on December CPI. QUESTION, DEADLINE and SETTLEMENT do not match.
- **No matching market.** Nothing is blended.

## Other published forecasts and models
- No published probability was found. The point figures (49.3, 49.4, 49.5; Trading Economics model 49.5) are in the dossier.
- `node scripts/refdata/models.mjs quantiles 49.4 0.46 1.6`: q10 48.4568, q50 49.4, q90 50.3432 (centre: middle of three calendar figures).

### Our earlier figures for this kind of question (signals file)
We stated 56% on average for "yes" and 60% came true (Brier 0.1545). Our calls of 60% or more either way: 36, stated 72%, right 86%. We have been too timid on this kind of question: say in your reason why this case differs, or go further.

## Our earlier figures in this case: cn-pmi
Our own published morning figures; probabilities, so they belong in the signals file.
- 2026-11-01 cn-pmi-50: 49% — did not happen (right side)
- 2026-11-01 cn-pmi-oct: range 49.35–50.44, centre 49.94 — measured 49.3 (outside)
- 2026-12-01 cn-pmi-1: range 48.44–50.33, centre 49.4 — measured 49.4 (inside)
- 2026-12-01 cn-pmi-50-1: 78% — happened (right side)
- 2026-12-02 cn-caixin-1: 67% — happened (right side)
Resolved yes/no claims: 3. We stated 65% on average for the side we favoured and were right 3 of 3 times (Brier 0.132; a coin scores 0.250).
On average the outcome was neither above nor below our figures.
