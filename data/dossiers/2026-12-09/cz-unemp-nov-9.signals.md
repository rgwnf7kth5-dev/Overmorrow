# Signals — cz-unemp-nov-9

## Market search (read 2026-12-06T17:59:17Z–17:59:27Z)
Commands (METACULUS_TOKEN exported in the shell, not stored):
- `node scripts/markets.mjs search Czech unemployment`
- `node scripts/markets.mjs search "Czech Republic unemployment rate November"`
- `node scripts/markets.mjs search nezaměstnanost`
Result: nothing matched. The first two returned only unrelated Polymarket football markets (UEFA EURO 2028 winner, incl. "Will Czech Republic win the UEFA EURO 2028?"); the third returned Metaculus questions on foreign workers registered with labour offices by end-2029 (metaculus:38152, 38159 …) and on the Czech ammunition initiative — different quantity and deadline. No market on the November 2026 registered unemployment figure.

## Bookmakers
None quoted in any report read.

## Published models and forecasts
- ING (CEE & CCA week ahead, 4 Dec 2026): unemployment "likely remained unchanged in November" → 5.0%. https://think.ing.com/articles/cee-cca-week-ahead-turkey-rate-decision-and-inflation-data-from-hungary-and-czech-republic/
- No probability forecasts published by anyone were found.

## Consensus and normal_start
- Consensus 5.0% (ING only; no poll read). Scale 0.07 pt (published basis: rms of November month-on-month changes in nine sourced Novembers).
- `node scripts/refdata/models.mjs quantiles 5.0 0.07 1.6` → {"q10":4.8565,"q50":5,"q90":5.1435}

## Source addresses moved from the dossier
- https://zpravy.kurzy.cz/840036-mira-nezamestnanosti-v-listopadu-stagnovala/ (published 2025-12-08T11:45, read 2026-12-06T18:01:13Z) — analyst comment on November 2025: the rate stayed at 4.6% "v souladu s naším očekáváním"; November matched typical seasonality (Christmas hiring in retail, e-commerce, logistics); a rise expected in December and January.
- https://www.kurzy.cz/makroekonomika/kalendar/ (read 2026-12-06T18:01:14Z) — opened for a release calendar; the page showed GDP data only, no date for the unemployment release.

## Our earlier figures in this case
none
