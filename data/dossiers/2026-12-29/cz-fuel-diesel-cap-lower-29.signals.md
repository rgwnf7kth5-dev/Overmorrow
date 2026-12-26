# cz-fuel-diesel-cap-lower-29 — signals

Written 2026-12-26T19:15+01:00. Searches run in /home/claude/overmorrow with METACULUS_TOKEN exported in the same shell (not written anywhere).

## Markets (`node scripts/markets.mjs search`)
- "Czech fuel price cap" (read 2026-12-26T18:07:55Z): only Polymarket "UEFA EURO 2028: Winner" markets — no match.
- "Czech diesel price" (read 2026-12-26T18:08:01Z): the same football markets — no match.
- "Czech Republic petrol" (read 2026-12-26T18:08:07Z): the same football markets — no match.
- "diesel price December 2026" (read 2026-12-26T18:08:12Z and 18:10:28Z, 40 hits): Kalshi markets on the UNITED STATES average diesel price (AAA): "Will Diesel Price on December 28, 2026 be above $4.90?" Yes 0.82, volume about $99.7k; "… above $4.92?" Yes 0.08, volume about $124k (https://kalshi.com/markets/kxdieselw, closes 2026-12-28T04:59Z); year-end and month-end variants (https://kalshi.com/markets/kxdieselye, https://kalshi.com/markets/kxdieselmon). Another country, another quantity, another settlement: **does not match**. At most background: traders expect the US pump price of diesel to stay near $4.90–4.92 on 28 December.
- "Brent crude December 28" (read 2026-12-26T18:08:16Z): unrelated sports markets — no match.
- **No market matches** either claim's question, deadline or settlement. No bookmaker prices. Nothing is blended.

## Other people's estimates
- ČTK 23 Dec, analyst Jiří Tyleček of XTB (https://www.ceskenoviny.cz/zpravy/paliva-v-cr-v-tydnu-opet-zlevnila-benzin-je-v-prumeru-za-3761-kcl/2919262, published 2026-12-23 12:29, read 2026-12-26T18:07:49Z): "Do konce roku očekávám mírné zdražení nafty směrem ke 40 Kč za litr, benzin by se mohl přiblížit 38 Kč"; "budou ceny v příštích dnech spíše růst". This is about PUMP prices to year-end and was said before oil fell on the afternoon of 23 December; it is not a forecast of the cap.
- The Czech sweep for this edition (/tmp/claude-0/S/sweep-cz.json, candidate 2) says: "Po propadu ropy 23. 12. lze čekat spíše snížení stropů (odhad, nikoli fakt)" — another agent's estimate, no number.
- No published model or forecast of the daily cap was found.

## Price data: addresses kept out of the dossier (the dossier validator rejects the site's name)
- Brent: https://www.kurzy.cz/komodity/ropa-brent-graf-vyvoje-ceny/ (table "Data v grafu", read 2026-12-26T18:04:10Z).
- Low-sulphur gasoil ("LS Nafta", USD/t): https://www.kurzy.cz/komodity/nafta-s-nizkym-obsahem-siry-graf-vyvoje-ceny/ (pages 1–7 of the table, 18 Sep–24 Dec 2026, read 2026-12-26T18:05:30Z). The pages were fetched with curl and the table rows parsed, because scripts/read.mjs prints headings only for this site.
- RBOB petrol: https://www.kurzy.cz/komodity/benzin-rbob-graf-vyvoje-ceny/ (read 2026-12-26T18:04:10Z).
- ČNB daily fixing: https://www.cnb.cz/cs/financni-trhy/devizovy-trh/kurzy-devizoveho-trhu/kurzy-devizoveho-trhu/denni_kurz.txt?date=DD.MM.2026 for 17, 18, 21, 22, 23, 24, 26 Dec (read 2026-12-26T18:04Z): USD 22.868, 22.878, 22.875, 22.854, 22.915; 24 and 26 Dec return the list of 23 Dec.
- The figures themselves and the arithmetic built on them are in the dossier (Facts). They are facts about past prices, not forecasts; the paper publishes no price forecasts.

## Our own published figures for the notices just before this one
- cz-fuel-diesel-23 (cap for 23 Dec): range 39.117–41.747, centre 40.383 — measured 40.76 (inside; the centre sat 0.38 low). cz-fuel-diesel-22: centre 40.377 — measured 40.60 (0.22 low). cz-fuel-diesel-lower-22: 44% — did not happen. cz-fuel-diesel-lower-19: 64% — did not happen. In the last four notices the cap rose each time and our centres were below the outcome each time we forecast.

## Our earlier figures for this kind of question (type-record, other-scheduled)
### Our earlier figures for this kind of question (signals file)
We stated 61% on average for "yes" and 63% came true (Brier 0.1485). Our calls of 60% or more either way: 190, stated 80%, right 82%.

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
- 2026-12-12 cz-fuel-diesel-12: range 40.566–42.654, centre 41.614 — measured 41.37 (inside)
- 2026-12-15 cz-fuel-diesel-15: range 40.098–42.168, centre 41.138 — measured 40.98 (inside)
- 2026-12-15 cz-fuel-diesel-lower-15: 61% — happened (right side)
- 2026-12-16 cz-fuel-diesel-16: range 39.524–42.016, centre 40.77 — measured 40.62 (inside)
- 2026-12-16 cz-fuel-diesel-lower-16: 73% — happened (right side)
- 2026-12-17 cz-fuel-diesel-17: range 39.2215–41.6825, centre 40.452 — measured 40.27 (inside)
- 2026-12-17 cz-fuel-diesel-lower-17: 71% — happened (right side)
- 2026-12-18 cz-fuel-diesel-18: range 38.792–41.282, centre 40.04 — measured 40.13 (inside)
- 2026-12-18 cz-fuel-diesel-lower-18: 73% — happened (right side)
- 2026-12-19 cz-fuel-diesel-19: range 38.68–41.172, centre 39.906 — measured 40.3 (inside)
- 2026-12-19 cz-fuel-diesel-lower-19: 64% — did not happen (wrong side)
- 2026-12-22 cz-fuel-diesel-22: range 39.457–41.323, centre 40.377 — measured 40.6 (inside)
- 2026-12-22 cz-fuel-diesel-lower-22: 44% — did not happen (right side)
- 2026-12-22 cz-fuel-regulation-extended-22: 37% — did not happen (right side)
- 2026-12-23 cz-fuel-diesel-23: range 39.117–41.747, centre 40.383 — measured 40.76 (inside)
Resolved yes/no claims: 11. We stated 67% on average for the side we favoured and were right 8 of 11 times (Brier 0.206; a coin scores 0.250).
On average the outcome was 12 points more often yes than our figures.
The same question as the six earlier "diesel cap lower" claims (run with --series cz-fuel-diesel-lower-29, 2026-12-26T18:08Z): we stated 64% on average for yes; it happened 4 of 6 times. No earlier claim on the petrol cap.
