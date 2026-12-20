# cz-fuel-diesel-23 — signals

Written 2026-12-20T19:05+01:00. Searches run in /home/claude/overmorrow with METACULUS_TOKEN exported in the same shell (not written anywhere).

## Markets (`node scripts/markets.mjs search`)
- "Czech fuel price cap" (read 2026-12-20T17:59:21Z): 40 hits, all Polymarket "UEFA EURO 2028: Winner" markets — no match.
- "Czech diesel price" (read 2026-12-20T17:59:27Z): the same football markets — no match.
- "Czech Republic petrol diesel" (read 2026-12-20T17:59:33Z): the same football markets — no match.
- "Czech government fuel regulation" (read 2026-12-20T17:59:37Z): the same football markets — no match.
- "Orlen cyberattack" (read 2026-12-20T17:59:43Z): 6 Metaculus questions on cyberattacks on US/Taiwan/European grids before 2028–2050 (e.g. https://www.metaculus.com/questions/46327/) — none about Orlen, Czech fuel or the cap; no match.
- **No market matches.** No bookmaker prices; no analyst forecasts the daily cap.

## Other people's estimates
- ČTK 17 Dec, analysts (https://www.ceskenoviny.cz/zpravy/pohonne-hmoty-v-cesku-v-uplynulem-tydnu-zlevnily-nafta-v-prumeru-temer-o-dve-kc/2916980, published 2026-12-17 11:53, read 2026-12-19T17:54:58Z): "Pohonné hmoty budou v závěru roku podle analytiků nadále zlevňovat. Ceny nafty i benzinu by mohly klesnout o desítky haléřů na litr." — pump prices to year-end, written before Friday's rise of the cap.
- No published model of the cap found.

## Our own published centre for the intermediate step (probability-type figure)
- cz-fuel-diesel-22 (cap for 22 Dec, Monday's notice): range 39.457–41.323, centre 40.377 (case ledger below). Chaining that centre with the mean one-step change (−0.233) would give 40.14 for 23 Dec; with persistence, 40.38. The dossier's reference (39.84) does not use it.

## Oil and currency headline (background only; prices are out of scope for the paper)
- kurzy.cz daily summary for 18 Dec — https://zpravy.kurzy.cz/886472-souhrn-18-12-evropske-a-us-trhy-vyrazneji-v-plusech-bcpp-rostla-jen-mirne-zmeny-v-indexu-px/ (published 2026-12-18 17:27, read 2026-12-20T17:59:04Z): headline "dolar siilnější, ropa nad 89 USD"; midday "ropa pod 88 USD". Earlier summaries (per cz-fuel-diesel-22.signals.md): 15 Dec "klesá k 83 USD", 16 Dec "ropa se vrací k 85 USD". Fri 18 Dec quotations enter Tuesday's Platts window; Tue 15 and Wed 16 leave it. No weekend/Monday quotation available tonight.

## Our earlier figures for this kind of question (type-record, other-scheduled)
### Our earlier figures for this kind of question (signals file)
We stated 60% on average for "yes" and 61% came true (Brier 0.148). Our calls of 60% or more either way: 173, stated 80%, right 82%.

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
- 2026-12-19 cz-fuel-diesel-19: range 38.68–41.172, centre 39.906 — pending (pending)
- 2026-12-19 cz-fuel-diesel-lower-19: 64% — pending (pending)
- 2026-12-22 cz-fuel-diesel-22: range 39.457–41.323, centre 40.377 — pending (pending)
- 2026-12-22 cz-fuel-diesel-lower-22: 44% — pending (pending)
- 2026-12-22 cz-fuel-regulation-extended-22: 37% — pending (pending)
Resolved yes/no claims: 8. We stated 70% on average for the side we favoured and were right 6 of 8 times (Brier 0.190; a coin scores 0.250).
On average the outcome was 35 points more often yes than our figures.

Note (not in the ledger yet): věstník 149 gives 40.30, so cz-fuel-diesel-19 is inside its range (centre 39.906 sat 0.39 low) and cz-fuel-diesel-lower-19 (64%) did not happen.
