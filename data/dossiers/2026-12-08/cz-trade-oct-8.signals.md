# cz-trade-oct-8 — signals

## Markets (node scripts/markets.mjs search, METACULUS_TOKEN set in the shell only)
- `search Czech trade balance` (read 2026-12-05T18:03:21Z), `search Czech Republic exports October` (read 2026-12-05T18:03:26Z), `search zahraniční obchod ČSÚ` (read 2026-12-05T18:03:30Z): only unrelated sports questions (UEFA EURO 2028 winner, US college basketball). No market on the Czech trade balance. Nothing matches.

## Other people's models / probabilities
- None found. No published probability or distribution for the October balance.

## Consensus and starting quantiles
- Reference 12.6 CZK bn = Raiffeisenbank's forecast (https://www.fxstreet.cz/zpravodajstvi-211461.html, 2 Dec 2026); the only published forecast found, no poll.
- Scale 7.7 CZK bn (root mean square of 12 documented forecast-minus-first-release pairs, Sep 2025–Sep 2026; 9.3 for the 5 market-estimate pairs, 6.3 for Raiffeisenbank's 7). Mean error of those forecasts +5.6 bn (first releases above forecasts).
- normal_start (`node scripts/refdata/models.mjs quantiles 12.6 7.7 1.6`): q10 −3.19, q50 12.6, q90 28.39.

## Our earlier figures in this case: cz-foreign-trade
Our own published morning figures; probabilities, so they belong in the signals file.
- 2026-11-07 cz-trade-sep-1: 97% — happened (right side)
Resolved yes/no claims: 1. We stated 97% on average for the side we favoured and were right 1 of 1 times (Brier 0.001; a coin scores 0.250).

(Different question: surplus yes/no for September, not the size of the balance.)

## Links kept out of the dossier (the site's name trips the dossier word filter; these are news pages, not prices)
- A: https://zpravy.kurzy.cz/848229-vysledek-zahranicniho-obchodu-za-prosinec-predcil-ocekavani-komentar/ (published 2026-02-06 10:16) "Výsledek tak překonal náš i tržní konsenzus" (December 2025 balance 14.8 bn).
- B: https://zpravy.kurzy.cz/842880-prebytek-zahranicniho-obchodu-v-listopadu-zklamal-i-tak-by-prebytek-za-lonsky-rok-mel-presahnout/ (published 2026-01-06 10:44), headline: November 2025 surplus "zklamal".
- C: https://www.kurzy.cz/makroekonomika/zahranicni-obchod/ (copy of ČSÚ's September 2026 release, read 2026-12-05T17:58Z).
- D: https://www.kurzy.cz/kalendar/makroekonomicky/ (redirects to the macro front page; no forecast table).
- E: https://zpravy.kurzy.cz/839993-cr-zahranicni-obchod-se-zbozim-v-rijnu-skoncil-prebytkem-ve-vysi-26-mld-kc-zahranicni-obchod-se/ (copy of ČSÚ's October 2025 release, published 2025-12-08 09:00).
