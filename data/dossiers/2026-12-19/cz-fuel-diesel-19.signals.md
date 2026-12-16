# cz-fuel-diesel-19 — signals

## Markets (`node scripts/markets.mjs search`)
- "Czech fuel price" (read 2026-12-16T18:12:13Z): only unrelated Polymarket football markets (UEFA EURO 2028 winner) — no match.
- "diesel price" (read 2026-12-16T18:12:18Z): Kalshi US diesel markets (AAA national average on 31 Dec 2026, USD/gal; e.g. "Will AAA national average price for diesel on December 31, 2026 be above $6.80?") — different quantity, country and date, no match.
- "Czech diesel cap" (read 2026-12-16T18:12:23Z): only unrelated Polymarket football markets — no match.
- No bookmaker odds; no analyst forecasts the daily cap.

## Other people's estimates
- ČTK 16 Dec cap story (https://www.ceskenoviny.cz/zpravy/-maximalni-ceny-paliv-ve-ctvrtek-o-desitky-haleru-klesnou/2915416, published 2026-12-16 14:10, read 2026-12-16T18:11:17Z): no forecast of further caps.
- No published model of the cap found.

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
- 2026-12-16 cz-fuel-diesel-16: range 39.524–42.016, centre 40.77 — pending (pending)
- 2026-12-16 cz-fuel-diesel-lower-16: 73% — pending (pending)
- 2026-12-17 cz-fuel-diesel-17: range 39.2215–41.6825, centre 40.452 — pending (pending)
- 2026-12-17 cz-fuel-diesel-lower-17: 71% — pending (pending)
- 2026-12-18 cz-fuel-diesel-18: range 38.792–41.282, centre 40.04 — pending (pending)
- 2026-12-18 cz-fuel-diesel-lower-18: 73% — pending (pending)
Resolved yes/no claims: 5. We stated 68% on average for the side we favoured and were right 3 of 5 times (Brier 0.258; a coin scores 0.250).
On average the outcome was 39 points more often yes than our figures.


Note (not in the ledger yet): věstník 146 gives 40.62 for 16 Dec and věstník 147 gives 40.27 for 17 Dec, so cz-fuel-diesel-16 and cz-fuel-diesel-17 land inside their ranges, and cz-fuel-diesel-lower-16 (73%) and cz-fuel-diesel-lower-17 (71%) happened (right side).

## Oil and currency headlines of the day (prices and their source pages; background only)
- kurzy.cz daily summary https://zpravy.kurzy.cz/886075-souhrn-16-12-evropa-silneji-poklesla-us-trhy-balancuji-na-hrane-ziskovosti-za-cely-rok-bcpp-v/ (published 2026-12-16 17:22, read 2026-12-16T18:12:49Z), headline: "dolar silně posílil, ropa se vrací k 85 USD"; its midday note the same day: "dolar silnější, ropa blízko 83 USD". Both a higher oil price and a stronger dollar work against a further fall of the cap; the Wednesday values enter Thursday's and Friday's notices (Platts of 16 Dec, offers of 16 Dec).
- kurzy.cz article https://zpravy.kurzy.cz/885965-ropa-dramaticky-pada-proc-ale-benzin-nezlevnuje/ (published 2026-12-16 11:52, read 2026-12-16T18:12:51Z): headline "Ropa dramaticky padá! Proč ale benzín nezlevňuje?" (text not read beyond the headline).
- Yesterday's background (per data/dossiers/2026-12-18/cz-fuel-diesel-18.signals.md): oil "klesá k 83 USD" at midday on 15 Dec; dollar's ČNB rate of 15 Dec CZK 22.815.
