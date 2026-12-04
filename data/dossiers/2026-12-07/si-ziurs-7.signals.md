# si-ziurs-7 — signals (also covers si-turnout-7)

## Markets (node scripts/markets.mjs search, METACULUS_TOKEN set in the shell only)
- `node scripts/markets.mjs search Slovenia referendum` (read 2026-12-04T17:53:16Z) and `search ZIURS` (read 2026-12-04T17:53:45Z): Kalshi `kalshi:KXSLOVENIAZIURS-26DEC06` "Will Slovenia's Intervention Act referendum pass?" — Yes 0.31 (bid 0.30 / ask 0.31), volume 7,224, closes 2027-12-06T04:59Z; `price` re-read 2026-12-04T17:54:15Z: same. https://kalshi.com/markets/kxsloveniaziurs-26dec06. Match: same event, inverse direction ("pass" = act upheld ≈ our NO); implied for our YES (rejection) ≈ 0.69–0.70. Settlement rules not read (likely certified result; treatment of a non-held vote unknown); close date one year out.
- `node scripts/markets.mjs search Slovenian referendum December` (read 2026-12-04T17:53:35Z): Polymarket `slovenia-intervention-act-ziurs-referendum-approved` "Will Slovenia's Intervention Act be approved in the December 6, 2026 referendum?" — Yes 0.29 / No 0.71; volume ≈ 321 USD, liquidity ≈ 1,102; closes 2027-01-01T04:59Z; `price` re-read 2026-12-04T17:54:16Z: same. https://polymarket.com/event/slovenia-intervention-act-ziurs-referendum-approved. Match: same event, inverse; "No" (not approved) ≈ our YES at 0.71. Very thin.
- `search Slovenia` (17:53:26Z), `search Slovenia tax law referendum` (17:53:50Z), `search Slovenia turnout` (17:53:55Z), `search Jansa` (17:54:00Z): nothing relevant (unrelated sports markets). No turnout market found → nothing for si-turnout-7.

## Bookmakers / published models / other forecasters
- None found. No news report quoting bookmaker prices. No published model or poll-of-polls probability found. Polls themselves are in the dossier.

## si-turnout-7
- Nothing distinct: no turnout market, no published turnout forecast besides stated-intention shares in polls (dossier). No separate si-turnout-7.signals.md written.

## Our earlier figures in this case: si-ziurs-referendum-2026
No earlier claim of this case in our editions (case-ledger run 2026-12-04T17:52:58Z for series si-ziurs-7 and si-turnout-7 printed only the Case record block: "No earlier claim of this case in our editions.").
