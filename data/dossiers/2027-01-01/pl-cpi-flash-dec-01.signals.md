# pl-cpi-flash-dec-01 — signals

## Market searches (`node scripts/markets.mjs search`, token set in the shell)
- "Poland inflation" (read 2026-12-29T18:09:45Z), "Poland CPI December" (18:09:53Z), "Polish CPI" (18:09:57Z), "Poland annual inflation 2026" (18:10:03Z), "NBP inflation Poland" (18:10:08Z): 29-40 results in those with a printed count, none about Polish inflation (snap election, chess, long-dated Metaculus questions on Poland). "GUS inflacja" (18:14:23Z): nothing relevant.
- "eurozone inflation December" (18:14:27Z): nearest is Polymarket, "Will the Eurozone's 2026 Annual Inflation be at least 3.1%?", yes 0.949, volume 19,086. QUESTION (euro area, not Poland), DEADLINE and SETTLEMENT do not match. Not usable.
- **No matching market found.** Nothing is blended.

## Other published forecasts and models
- Finwire Nowcast (a financial website's model), 28 December: 2.9%, published range 2.3-3.5%, which "a odczyt GUS mieścił się w nim w 85% miesięcy" — https://finwire.pl/artykuly/inflacja-grudzien-2026-prognoza. Its back-tested mean absolute error is 0.32 point over 95 months, and it called the direction of change correctly in 73% of months. It does not state a probability for this release.
- `node scripts/refdata/models.mjs quantiles 3.1 0.25 1.6`: q10 2.5874, q50 3.1, q90 3.6126 (centre: stand-in, not a consensus).

### Our earlier figures for this kind of question (signals file)
We stated 56% on average for "yes" and 60% came true (Brier 0.1545). Our calls of 60% or more either way: 36, stated 72%, right 86%. We have been too timid on this kind of question: say in your reason why this case differs, or go further.

## Our earlier figures in this case: pl-cpi
None: first claim of this case.
