# cz-fuel-diesel-cap-31 — signals

Written 2026-12-28T19:00:49+01:00.

## Market searches
- `node scripts/markets.mjs search Czech fuel price cap` (read 2026-12-28T17:58:47Z, 40 hits) and `node scripts/markets.mjs search Czech diesel price` (17:58:53Z, 40 hits): Polymarket "UEFA EURO 2028: Winner" and "Czech Republic Presidential Election Winner" only. Question, deadline and settlement do not match.
- `node scripts/markets.mjs search diesel price December 2026` (read 2026-12-28T17:58:58Z, prices listed again a few minutes later):
  - Kalshi, US average pump price of diesel on 31 December 2026 (AAA), USD per gallon: above $4.80 0.95 (volume 113,565), above $4.90 0.14 (volume 185,213), above $5.00 0.01 (volume 94,669); liquidity not given; closes 2026-12-31T04:59Z. Another country, product price and settlement: no match.
  - Polymarket: US diesel export ban announced by 31 December 0.024 (volume 19,348, liquidity 8,690); IEA asks Germany to release oil stocks 0.084 (volume 8,022, liquidity 5,638); IEA asks France 0.036 (volume 5,990, liquidity 6,841). No match.
- **No matching market.** Nothing is blended.

## Other people's estimates
- No published model or forecast of the daily cap was found.
- Novinky, 28 Dec (https://www.novinky.cz/clanek/ekonomika-cas-natankovat-regulace-cen-u-pump-konci-zdrazi-hlavne-nafta-40615685): Jiří Tyleček of XTB expects pump diesel to rise "v průměru o korunu až o dvě" in the first days of January; Boris Tomčiak of Finlord mentions 2.30 CZK. Both concern PUMP prices after the regulation ends, not this cap.

## Our own unpublished figures for the two notices before this one
- cz-fuel-diesel-cap-lower-29 (Monday's cap below 40.92): planning-file figure 95%; the cap was set at 40.82, so it came true. cz-fuel-petrol-cap-lower-29 (petrol below 39.17): 65%; the cap was set at 39.20, so it did not. The edition of 29 December was never produced (note in data/editions/2026-12-30.json).
- cz-fuel-diesel-cap-30 (cap for 30 December): planning-file range 39.207–41.72, centre 40.46; dropped from the edition on the morning of 28 December. Tuesday's notice will show the outcome.
- Our last two published centres were below the outcome: by 0.38 (cz-fuel-diesel-23) and 0.22 (cz-fuel-diesel-22).

## Price data: addresses kept out of the dossier (the dossier validator rejects the site's name)
- Low-sulphur gasoil closes: https://www.kurzy.cz/komodity/nafta-s-nizkym-obsahem-siry-graf-vyvoje-ceny/ (read 2026-12-26T18:05:30Z; on 28 December the page answered with a browser check).
- ČNB daily fixing: https://www.cnb.cz/cs/financni-trhy/devizovy-trh/kurzy-devizoveho-trhu/kurzy-devizoveho-trhu/denni_kurz.txt?date=28.12.2026 (read 2026-12-28T17:55Z).
- The figures and the arithmetic are in the dossier; they are past prices, not forecasts.

## Our earlier figures for this kind of question (type-record, other-scheduled)
### Our earlier figures for this kind of question (signals file)
We stated 61% on average for "yes" and 62% came true (Brier 0.1481). Our calls of 60% or more either way: 192, stated 80%, right 82%.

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
