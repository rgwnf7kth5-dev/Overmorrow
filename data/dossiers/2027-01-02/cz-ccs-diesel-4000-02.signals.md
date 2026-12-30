# cz-ccs-diesel-4000-02 — signals

Written 2026-12-30T19:01:44+01:00.

## Market searches
- `node scripts/markets.mjs search` with "Czech fuel price" (2026-12-30T17:55:32Z), "Czech diesel" (17:56:13Z), "Czech Republic excise" (17:56:18Z), "nafta cena" (17:56:31Z), "Czech petrol" (18:00:03Z), "Czech Republic January 2027" (18:00:05Z), "diesel Czechia" (17:58Z): football, natural gas, Russian diesel imports and EU stocks; nothing on Czech pump prices.
- "diesel price January 2027" (2026-12-30T17:56:08Z): Kalshi, US diesel price on 4 January 2027 above $4.84 per gallon: 0.16 (bid 0.15, ask 0.16, volume 31,188, liquidity not given). Another country, date and settlement: no match.
- "diesel" (18:00:08Z): US average prices for 31 December 2026; no match.
- **No matching market.** Nothing is blended.

## Other people's estimates
- XTB (Tyleček): +1 to +2 CZK on average "in the first days of January", above 41 later; Citfin (Novák): +2 to +2.50 in the first weeks, about 42 in the first half of January; Finlord (Tomčiak): up to +2.30; Creditas (Dufek): gradual. No probability given by anyone; none speaks of the average for 1 January itself. URLs in the dossier.

## Addresses kept out of the dossier (the dossier validator rejects the site's name)
- Address 1, daily table of caps and CCS averages: https://www.kurzy.cz/grafy/obecne-nafta-maximalni-ceny/ (readable with read.mjs)
- Address 2, one-year daily history, ten rows a page, ?page=2 and so on: https://www.kurzy.cz/komodity/motorova-nafta-graf-vyvoje-ceny/ (the rows are in the page's HTML; read.mjs does not print them). It carried daily rows also from 20 July to 30 September, when there were no caps.
- Same series as chart data in the HTML: https://www.kurzy.cz/komodity/benzin-nafta-cena/
- ČEPRO list prices: https://www.kurzy.cz/komodity/nafta/

### Our earlier figures for this kind of question (signals file)
We stated 56% on average for "yes" and 60% came true (Brier 0.1545). Our calls of 60% or more either way: 36, stated 72%, right 86%. We have been too timid on this kind of question: say in your reason why this case differs, or go further.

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
- 2026-12-31 cz-fuel-diesel-cap-31: range 39.297–41.813, centre 40.553 — pending (pending)
- 2027-01-01 cz-ccs-diesel-01: range 38.66–40.31, centre 39.473 — pending (pending)
- 2027-01-01 cz-ccs-diesel-3950-01: 49% — pending (pending)
Resolved yes/no claims: 11. We stated 67% on average for the side we favoured and were right 8 of 11 times (Brier 0.206; a coin scores 0.250).
On average the outcome was 12 points more often yes than our figures.
