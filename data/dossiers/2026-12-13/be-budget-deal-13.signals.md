<!-- final wording -->
> **Final wording set by the editor (10 Dec 2026, 19:25 CET)** — this file serves claim `be-budget-deal-13`.
> - `be-budget-deal-13` — Claim: By 23:59 on Saturday 12 December 2026 Belgium's federal coalition announces an agreement on the federal budget.
>   Criterion: YES if between 05:30 CET on Friday 11 December 2026 and 23:59 CET on Saturday 12 December 2026 the Prime Minister or the coalition parties (the party presidents' conclave or the core cabinet) announce that they have reached an agreement on the federal budget, as reported by Belga, RTBF, VRT, Le Soir or De Standaard. "Progress", or an agreement on only a part of the budget with the rest still open, does not count. NO if no agreement is announced in that window (including when it is announced on Sunday 13 December or later).

# be-budget-deal-13 — signals

Written 2026-12-10T18:58+01:00.

## Markets and platforms
Searches run with `node scripts/markets.mjs search …` (METACULUS_TOKEN set):
- `Belgium budget` (read 2026-12-10T17:52:56Z): Belgian results only on the government-fall series and unrelated items (see below).
- `De Wever` (read 2026-12-10T17:53:04Z): no relevant result (darts etc.).
- `Belgian government` (read 2026-12-10T17:53:09Z): Polymarket "Belgian government falls by...?" series.
- `Belgium prime minister` (read 2026-12-10T17:53:17Z): no new relevant result.
- `Belgium federal budget deal` (read 2026-12-10T17:53:36Z) and `kxbelgiumbudget` (read 2026-12-10T17:53:47Z): Kalshi budget-deal series.

Matching or related:
- Kalshi, exchange — "Will Belgium reach a 2027 federal budget deal before Dec 15, 2026?" Yes 0.24, volume 186 (very thin), closes 2026-12-15T04:59Z, https://kalshi.com/markets/kxbelgiumbudget. Question close to the claim but the deadline is later (covers Sun 13 and Mon 14 Dec as well as Fri/Sat), so it is an upper bound for a Saturday-night window; settlement rules not read.
- Kalshi, exchange — "… before Jan 1, 2027?" Yes 0.52, volume 79.88 (very thin), closes 2027-01-01T04:59Z, same URL. Different deadline.
- Kalshi, exchange — "… before Dec 1, 2026?" Yes 0.01, inactive (expired, resolved No). Not matching.
- Polymarket, exchange — "Will the Belgian government fall by December 31, 2026?" Yes 0.38, volume 1,668, liquidity 165 (thin), https://polymarket.com/event/belgian-government-falls-by. Different question (fall, not deal).
- Polymarket — same series: by 31 Mar 2027 Yes 0.55 (vol 2,687, liq 1,011); by 30 Jun 2027 Yes 0.68 (vol 2,410, liq 1,516). Different question.
- Polymarket — "Belgium snap election called by December 31?" Yes 0.0935, volume 44,268, liquidity 4,600, https://polymarket.com/event/belgium-snap-election-called-by-december-31. Different question.
No bookmaker odds quoted in news reports were found; no Metaculus question on the budget deal.

## Our earlier figures in this case: be-budget-crisis-2026
Our own published morning figures; probabilities, so they belong in the signals file.
- 2026-11-24 be-demo-24: range 12933–108921, centre 42700 — measured 50000 (inside)
- 2026-11-24 be-king-24: 5% — did not happen (right side)
- 2026-12-01 be-budget-1: 83% — happened (right side)
- 2026-12-01 be-budget-resign-1: 7% — did not happen (right side)
- 2026-12-01 be-vooruit-1: 24% — did not happen (right side)
- 2026-12-08 be-budget-conclave-8: 90% — happened (right side)
Resolved yes/no claims: 5. We stated 87% on average for the side we favoured and were right 5 of 5 times (Brier 0.021; a coin scores 0.250).
On average the outcome was neither above nor below our figures.
