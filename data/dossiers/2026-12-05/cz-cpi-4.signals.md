# cz-cpi-4 — signals

## Markets
- `node scripts/markets.mjs search Czech inflation` (read 2026-12-02T17:53:23Z): 40 results, all Polymarket "UEFA EURO 2028: Winner" country contracts (e.g. Czech Republic Yes 0.0015, vol ≈ 2.5k). No contract on Czech CPI. Question, deadline and settlement do not match.
- `node scripts/markets.mjs search Czech CPI November` (read 2026-12-02T17:53:27Z): same 40 UEFA EURO 2028 contracts. No match.
- **Nothing matches** the claim (November flash, 4 Dec, ČSÚ).

## Bookmakers
- No news report quoting a line on Czech CPI. Data release; none expected.

## Published models / other forecasters
- Bloomberg survey via Fio banka (30 Nov): 2.6% y/y, −0.2% m/m — https://www.fxstreet.cz/zpravodajstvi-211336.html (read 2026-12-02T17:54:55Z). (Analysts' point forecasts are also in the dossier as consensus.)
- ČNB autumn forecast for November: 2.7% (as quoted by KB) — https://www.fxstreet.cz/zpravodajstvi-211284.html.
- Forecast-board question cz-cpi-nov-3pct (≥3.0% on the 10 Dec full release): latest board entries in data/watchlist.json (first entry 23 Oct, p 0.26); not re-scored here.

## Our earlier figures in this case: czech-inflation
Our own published morning figures; probabilities, so they belong in the signals file.
- 2026-11-05 cz-cpi-above-1: 33% — did not happen (right side)
- 2026-11-05 cz-cpi-oct: range 2.15–2.752, centre 2.448 — measured 2.4 (inside)
Resolved yes/no claims: 1. We stated 67% on average for the side we favoured and were right 1 of 1 times (Brier 0.109; a coin scores 0.250).
