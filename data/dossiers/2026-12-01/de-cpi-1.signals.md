# de-cpi-1 — signals
Read at 2026-11-28T18:05Z.

## Markets
- `node scripts/markets.mjs search German inflation` (read 2026-11-28T18:05:16Z): only German state-politics and chancellor markets on Polymarket. Nothing on the German CPI.
- `node scripts/markets.mjs search Germany CPI November` (read 2026-11-28T18:05:21Z): Merz-exit, EU emergency diesel stock and "Germany GDP growth in Q4 2026" markets. Nothing on the November CPI.
- No bookmaker odds. No published model or nowcast with a number was found. The only forecast is the Bundesbank's qualitative "around the current level" (in the dossier), plus the paywalled financecalendar consensus, which we did not read.

Conclusion: nothing matches.

## Our earlier figures in this case: de-inflation
`node scripts/case-ledger.mjs de-inflation --before 2026-12-01 --series de-cpi-1` printed only "No earlier claim of this case in our editions." We have no earlier figures.

## Related figures of ours (other cases, same week)
- In the 28 Nov edition, our French CPI interval (fr-cpi-28) was centred at 3.38, and the print was 2.9. Our Spanish CPI interval (es-cpi-28) was centred at 4.78, and the print was 4.1. Source: pipeline/reference-data/series.json ("centre" and "first"). Both prints fell below our ranges' centres, by 2.5 and 3.6 scales.
