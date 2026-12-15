# cz-fuel-diesel-18 — signals

## Markets (`node scripts/markets.mjs search`)
- "Czech fuel price" (read 2026-12-15T17:54:35Z and again 17:56Z): no markets returned — no match.
- "diesel price" (read 2026-12-15T17:55:37Z): Kalshi US diesel markets (AAA national average, USD/gal; e.g. "Will the AAA national average price for diesel in 2026 go below $3.50?", Yes 0.01, volume 65,484, closes 31 Dec) — different quantity, no match.
- "Czech diesel cap" (read 2026-12-15T17:55:48Z): only unrelated Polymarket football markets (UEFA EURO 2028 winner) — no match.
- No bookmaker odds; no analyst forecasts the daily cap.

## Other people's estimates
- ČTK 15 Dec cap story (https://www.ceskenoviny.cz/zpravy/cenove-stropy-na-paliva-ve-stredu-opet-klesnou-benzin-se-priblizi-39-kcl/2915416): no forecast of further caps.
- ČTK weekly fuel report 10 Dec (https://www.ceskenoviny.cz/zpravy/benzin-v-cesku-za-uplynuly-tyden-o-pul-koruny-zdrazil-nafta-zlevnila/2913598, per previous signals files): Petr Lajsek (Purple Trading) "U nafty by mohl sestupný trend brzy pokračovat"; statements about pump prices, not the cap.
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
- 2026-12-15 cz-fuel-diesel-15: range 40.098–42.168, centre 41.138 — pending (pending)
- 2026-12-15 cz-fuel-diesel-lower-15: 61% — pending (pending)
- 2026-12-16 cz-fuel-diesel-16: range 39.524–42.016, centre 40.77 — pending (pending)
- 2026-12-16 cz-fuel-diesel-lower-16: 73% — pending (pending)
- 2026-12-17 cz-fuel-diesel-17: range 39.2215–41.6825, centre 40.452 — pending (pending)
- 2026-12-17 cz-fuel-diesel-lower-17: 71% — pending (pending)
Resolved yes/no claims: 4. We stated 70% on average for the side we favoured and were right 2 of 4 times (Brier 0.285; a coin scores 0.250).
On average the outcome was 39 points more often yes than our figures.


Note (not in the ledger yet): věstník 145 gives 40.98 for 15 Dec and věstník 146 gives 40.62 for 16 Dec, so cz-fuel-diesel-15 and cz-fuel-diesel-16 land inside their ranges, and cz-fuel-diesel-lower-15 (61%) and cz-fuel-diesel-lower-16 (73%) happened (right side).
