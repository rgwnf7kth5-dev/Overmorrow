# Signals

Match with this claim (policy rate left at 0% on 10 December): the Polymarket "no change" question and the Kalshi "maintain the current rate" question ask the same thing about the same decision. MATCH on question; both close before or at the announcement (Polymarket 10 Dec 00:00Z, Kalshi 08:29Z) and settle on the SNB statement; their rules for a postponed meeting were not read (our claim is NO if no decision is published on 10 December).

## Markets
Commands (read 2026-12-08T17:55:42Z–17:56:32Z):
- `node scripts/markets.mjs search Swiss National Bank`
- `node scripts/markets.mjs search SNB rate December`
- `node scripts/markets.mjs search SNB inflation forecast` (returned only the rate questions)
- `node scripts/markets.mjs search Switzerland interest rate` (nothing relevant)
- `node scripts/markets.mjs search SNB`

Matches on the rate decision of 10 December:
- Polymarket, event "Swiss National Bank decision in December?" (https://polymarket.com/event/swiss-national-bank-decision-in-december-2026), read 2026-12-08T17:56:27Z, all close 2026-12-10T00:00Z:
  - "Will the Swiss National Bank make no change to the SNB policy rate at the December meeting?" Yes 0.8505 / No 0.1495, volume $84,756, liquidity $10,490.
  - "…increase the SNB policy rate by 25 bps…" Yes 0.134, volume $125,998, liquidity $28,600.
  - "…increase by 50+ bps…" Yes 0.0005 (volume $24,201); "…decrease by 25 bps…" Yes 0.0005 (volume $18,296); "…decrease by 50+ bps…" Yes 0.0005 (volume $14,077).
- Kalshi, "Swiss National Bank … at the December monetary policy assessment" (https://kalshi.com/markets/kxcbdswiss), read 2026-12-08T17:56:27Z, close 2026-12-10T08:29Z: maintain the current rate Yes 0.85 (volume 41,888); hike 1–25 bp Yes 0.15 (volume 48,137); hike more than 25 bp 0.01 (volume 2,690); cut 1–25 bp 0.01 (volume 6,911); cut more than 25 bp 0.01 (volume 4,199).
- Later meetings (context only): Polymarket March 2027 no change 0.49 / +25 bp 0.44 (liquidity about $1,700–2,700); June 2027 no change 0.405 / +25 bp 0.555 (liquidity about $1,400–1,700); Kalshi March 2027 maintain 0.52 (volume 205), hike 1–25 bp 0.42 (volume 31) — thin.
- Manifold, Metaculus: no question on the SNB returned.
- No market on the SNB's inflation forecast was returned by any search.

## Bookmakers, published models, market-implied pricing
- Swap-implied, 2 Dec (after the November CPI): investingLive — "the market is pricing an 89% probability of no change to the policy rate in December, but almost three rate hikes in 2027" — https://investinglive.com/news/switzerland-november-cpi-1-4-vs-1-4-y-y-expected/ (published 2026-12-02 07:30 UTC, read 2026-12-08T17:54Z).
- Derivox via cash.ch, 4 Dec: "Gemäss dem Datenanbieter Derivox ist eine SNB-Zinserhöhung nicht für die Dezembersitzung, sondern erst für die geldpolitische Lagebeurteilung vom kommenden März eingepreist. Anschliessend dürfte ein weiterer Zinsschritt im Juni erfolgen" — https://www.cash.ch/news/top-news/weshalb-die-snb-beim-zinsentscheid-im-dezember-uberraschen-kann-990078 (read 2026-12-08T17:55Z). No percentage given.
- Raiffeisen (Fredy Hasenmaile) via Keystone-SDA/AWP, 25 Nov: "Die Chancen auf eine Leitzinserhöhung im Dezember sind demnach höher, als die Finanzmärkte sie einstufen." — https://www.plattformj.ch/artikel/248828/ (read 2026-12-08T17:54Z). No number given.
- Swissinfo/Bloomberg, 2 Dec: "the October inflation spike did boost market bets on a rate hike and prompted economists to bring forward forecasts of a move" — https://www.swissinfo.ch/eng/swiss-inflation-slows-for-the-first-time-in-four-months/92472579 (read 2026-12-08T17:55Z).
- Bookmakers: none found. Published models of the SNB's forecast figures: none found.

## Our earlier figures in this case
None.
