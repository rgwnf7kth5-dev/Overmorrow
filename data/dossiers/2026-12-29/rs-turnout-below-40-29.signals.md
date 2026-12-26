# rs-turnout-below-40-29 — signals

Claim: Turnout in Serbia's presidential election of 27 December 2026 is below 40%, according to the Republic Electoral Commission's preliminary results. Derived from rs-turnout-rik-29 (event "<", x = 40).
Written 2026-12-26T19:15+01:00. The full tables, the searches and the quoted settlement rules are in rs-turnout-rik-29.signals.md.

## Polymarket: "Serbia Presidential Election First Round: Turnout? (Lower Strikes)"
https://polymarket.com/event/serbia-presidential-election-first-round-turnout-lower-strikes — read 2026-12-26T18:02:24Z (bids/asks 18:02:41Z); event volume $86,563, liquidity $201,339; trading closes 2026-12-28T04:59Z.
- less than 30% 0.0125 ($8,638); 30–35% 0.106 ($29,834); 35–40% 0.345 ($19,678); 40–45% 0.340 ($10,544); 45–50% 0.110 ($8,864); 50–55% 0.047 ($4,584); 55% or more 0.008 ($4,420). Sum 0.9685.
- **Below 40% = (0.0125 + 0.106 + 0.345) / 0.9685 = 0.479** (raw 0.4635; by bids 0.442, by asks 0.485 before normalising). On 24 December 17:58Z the same three brackets gave 0.353 / 1.0465 = 0.337.
- Match with this claim: same quantity (turnout from RIK, cast or turned out over registered), a bracket edge exactly at 40%, and the same treatment of exactly 40.00 (it goes to the higher bracket; our claim says NO at 40.00 or more). Settlement differs in the release: the rules say "official" turnout, defined as votes cast over eligible voters, with the statistical office's final 2022 publication as the example, and do not say preliminary or final; our claim reads RIK's preliminary results published by Monday 28 December 23:59 Belgrade time (voters who turned out over registered voters at the stations processed). In October the two differed by 0.05–0.11 point, so they part only if turnout lands within about 0.2 point of 40%. With the reference at 40.1 that is not a remote case here: the desk decides whether to treat it as exact. The price is recorded in `forecast.market` with this caveat.

## Kalshi: ballots cast
https://kalshi.com/markets/kxserbiapresturnout — read 2026-12-26T18:02:24Z; closes 2027-02-01. 40% of 6,448,150 is 2,579,260 ballots: "at least 2,500,000" bid 0.50 / ask 0.60 (no trades), "at least 2,600,000" bid 0.34 / ask 0.44 (no trades), "at least 2,700,000" last 0.25 (9,950 contracts). Roughly 0.5–0.6 for "below 40%", on quotes without trades. Does not match: it counts ballots at fixed strikes, none at 2,579,260, and its rules were not read.

## Other people's numbers
- Latenta: 40.1% ±2.8; Vukadinović: 38.8–45.0%. No published probability.
- Normal model from the main claim's starting values (centre 40.1, scale 5.0): the line at 40 lies 0.02 of a scale under the centre, so the starting distribution puts just under half below it (`models.mjs quantiles 40.1 5.0 1.6`: 29.8 / 40.1 / 50.4).

## Our earlier figures for this kind of question
### Our earlier figures for this kind of question (signals file)
We stated 64% on average for "yes" and 75% came true (Brier 0.1585). Our calls of 60% or more either way: 48, stated 74%, right 83%.

## Our earlier figures in this case: rs-presidential-election-2026
Our own published morning figures; probabilities, so they belong in the signals file.
- 2026-12-07 rs-candidates-7: 79% — happened (right side)
- 2026-12-27 rs-dacic-second-27: 94% — pending (pending)
- 2026-12-27 rs-saicic-share-27: range 67.567–88.6, centre 78.467 — pending (pending)
- 2026-12-27 rs-turnout-below-45-27: 82% — pending (pending)
Resolved yes/no claims: 1. We stated 79% on average for the side we favoured and were right 1 of 1 times (Brier 0.044; a coin scores 0.250).
