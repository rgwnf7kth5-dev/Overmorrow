# be-budget-deal-14 — signals

Written 2026-12-11T19:05+01:00.

## Markets and platforms
Searches run with `node scripts/markets.mjs search …` (METACULUS_TOKEN set):
- `Belgium federal budget deal` (read 2026-12-11T17:54:05Z): only the Polymarket snap-election market and unrelated items.
- `kxbelgiumbudget` (read 2026-12-11T17:54:26Z): Kalshi budget-deal series.
- `Belgian government` (read 2026-12-11T17:54:33Z): Polymarket "Belgian government falls by...?" series.
- `Belgium budget` (read 2026-12-11T17:54:38Z): snap-election market, Kalshi expired contract, sport.
- `De Wever` (read 2026-12-11T17:54:13Z) and `De Wever resign` (read 2026-12-11T17:54:42Z): nothing relevant.

Matching or related:
- Kalshi, exchange — "Will Belgium reach a 2027 federal budget deal before Dec 15, 2026?" Yes 0.24 (bid 0.22), volume 186 (very thin), closes 2026-12-15T04:59Z, https://kalshi.com/markets/kxbelgiumbudget. Closest to the claim: its window also covers Monday 14 Dec, so it is an upper bound for a Sunday-night window; unchanged from the 10 Dec reading (0.24); settlement rules not read (whether a presidents' framework agreement counts is unknown).
- Kalshi, exchange — "… before Jan 1, 2027?" Yes 0.52, volume 79.88 (very thin), closes 2027-01-01T04:59Z, same URL. Different deadline. Unchanged from 10 Dec.
- Kalshi — "… before Dec 1, 2026?" 0.01, inactive (expired). Not matching.
- Polymarket, exchange — "Will the Belgian government fall by December 31, 2026?" Yes 0.505, volume 1,668, liquidity 99 (very thin), https://polymarket.com/event/belgian-government-falls-by. Different question (fall, not deal); 0.38 on 10 Dec. Related to our board question be-dewever-out, but "fall" is not defined the same way as "King accepts the resignation".
- Polymarket — same series: by 31 Mar 2027 Yes 0.63 (vol 2,687, liq 3,623; 0.55 on 10 Dec); by 30 Jun 2027 Yes 0.675 (vol 2,410, liq 3,801; 0.68 on 10 Dec). Different question.
- Polymarket — "Belgium snap election called by December 31?" Yes 0.115, volume 44,270, liquidity 5,096, https://polymarket.com/event/belgium-snap-election-called-by-december-31 (0.0935 on 10 Dec). Different question.
- Metaculus: no question on the Belgian budget deal or on De Wever.
No bookmaker odds quoted in news reports were found. De Tijd carries an article on betting on the fall of the government on Polymarket (headline only, link list read 2026-12-11T17:53Z: "Geld inzetten op de val van de regering? Op Polymarket kan het").

## Other people's expectations
- VRT (Ivan De Vadder, 11 Dec): Bouchez's move "gaat het bereiken van een begrotingsakkoord, als dat zelfs nog mogelijk was, alleen maar bemoeilijken".
- Vooruit (Belga, 10 Dec): "Avec les propositions actuelles, on n'arrivera pas à un accord demain".
- Mahdi (11 Dec): "J'espère être surpris positivement aujourd'hui".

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
