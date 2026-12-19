# cz-fuel-diesel-22 — signals

Written 2026-12-19T18:58+01:00. Searches run in /home/claude/overmorrow with METACULUS_TOKEN exported in the same shell.

## Markets (`node scripts/markets.mjs search`)
- "Czech fuel price cap" (read 2026-12-19T17:55:27Z): 40 hits, all Polymarket "UEFA EURO 2028: Winner" markets — no match.
- "Czech diesel" (read 2026-12-19T17:55:44Z): 40 hits, all the same UEFA EURO 2028 markets — no match.
- "Czech excise diesel" (read 2026-12-19T17:56:06Z): 40 hits, all the same UEFA EURO 2028 markets — no match.
- "Czech government fuel regulation" (read 2026-12-19T17:55:35Z): same 40 football markets — no match.
- **No market or forecasting-platform question matches this claim.** No bookmaker odds; no analyst forecasts the daily cap.

## Other people's estimates
- ČTK 17 Dec (analysts' comments for ČTK, https://www.ceskenoviny.cz/zpravy/pohonne-hmoty-v-cesku-v-uplynulem-tydnu-zlevnily-nafta-v-prumeru-temer-o-dve-kc/2916980, published 2026-12-17 11:53, read 2026-12-19T17:54:58Z): "Pohonné hmoty budou v závěru roku podle analytiků nadále zlevňovat. Ceny nafty i benzinu by mohly klesnout o desítky haléřů na litr. Záležet ale bude na dalším vývoji na trhu s ropou" — about pump prices to year-end, not the cap for 22 Dec; written before Friday's rise.
- No published model of the cap found.

## Oil and currency headline (background only; prices are out of scope for the paper)
- kurzy.cz daily summary for 18 Dec — https://zpravy.kurzy.cz/886472-souhrn-18-12-evropske-a-us-trhy-vyrazneji-v-plusech-bcpp-rostla-jen-mirne-zmeny-v-indexu-px/ (published 2026-12-18 17:27, read 2026-12-19T17:57:20Z), headline: "dolar siilnější, ropa nad 89 USD"; midday note: "ropa pod 88 USD". The 16 Dec summary (per data/dossiers/2026-12-19/cz-fuel-diesel-19.signals.md) had "ropa se vrací k 85 USD", and 15 Dec "klesá k 83 USD". A higher oil price and a stronger dollar on Thu–Fri both raise the Platts column; Friday 18 Dec replaces Tuesday 15 Dec in Monday's Platts window.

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
Resolved yes/no claims: 8. We stated 70% on average for the side we favoured and were right 6 of 8 times (Brier 0.190; a coin scores 0.250).
On average the outcome was 35 points more often yes than our figures.

Note (not in the ledger yet): věstník 149 gives 40.30 for 19–21 Dec, so cz-fuel-diesel-19 lands inside its range and cz-fuel-diesel-lower-19 (64%, below 40.27) did NOT happen (wrong side). Our last centre (39.906) sat 0.39 below the outcome — the series' downward drift did not hold on Friday.
