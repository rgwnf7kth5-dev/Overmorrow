# cz-housing-loan-rate-above-01 — signals

## Market searches (`node scripts/markets.mjs search`, token set in the shell)
- "Czech mortgage rate" (read 2026-12-29T18:04:22Z), "Czech National Bank" (18:04:31Z), "ČNB interest rates" (18:04:40Z), "Czech housing loans" (18:04:46Z), "Czech interest rate" (18:04:55Z): 40 results each, none on Czech loan or policy rates (football, Czech presidential election and others).
- "mortgage rate" (18:04:51Z): only the U.S. 30-year mortgage rate (Kalshi, Polymarket). QUESTION, DEADLINE and SETTLEMENT do not match. Not usable.
- **No matching market.** Nothing is blended.

## Other published forecasts and models
- No published probability for this figure was found. ČBA's point estimate of a neighbouring ČNB series is in the dossier.
- `node scripts/refdata/models.mjs quantiles 5.33 0.032 1.6`: q10 5.2644, q50 5.33, q90 5.3956 (centre: naive stand-in).

### Our earlier figures for this kind of question (signals file)
We stated 56% on average for "yes" and 60% came true (Brier 0.1545). Our calls of 60% or more either way: 36, stated 72%, right 86%. We have been too timid on this kind of question: say in your reason why this case differs, or go further.

## Our earlier figures in this case: cz-mortgage-rates
None: no earlier claim of this case.
