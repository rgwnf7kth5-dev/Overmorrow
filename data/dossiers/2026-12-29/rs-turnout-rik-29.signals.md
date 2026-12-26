# rs-turnout-rik-29 — signals

Claim: Turnout in Serbia's presidential election of 27 December 2026 is … % according to the Republic Electoral Commission's preliminary results.
Written 2026-12-26T19:12+01:00. Everything here is a price, a model or one of our own earlier figures; the facts are in rs-turnout-rik-29.md.

## Searches run
`node scripts/markets.mjs search …` on 2026-12-26 between 18:01:25Z and 18:02:24Z (Metaculus token set in the shell): "Serbia turnout" (39 hits), "Serbia presidential election", "Serbian presidential ballots", "Saičić". Settlement rules, bids and asks read from the exchange's public event data (gamma-api.polymarket.com, event by slug) with `node scripts/read.mjs` at 2026-12-26T18:02:41Z. Manifold and Metaculus have nothing on this election (the only Serbian hit on Metaculus is a question closing in 2048). No bookmaker's odds were found in the news pages read.

## Polymarket: "Serbia Presidential Election First Round: Turnout? (Lower Strikes)"
https://polymarket.com/event/serbia-presidential-election-first-round-turnout-lower-strikes — prices read 2026-12-26T18:02:24Z, bids/asks and rules 18:02:41Z; event volume $86,563 (of it $30,792 in the last 24 hours), liquidity $201,339; trading closes 2026-12-28T04:59Z (05:59 Belgrade time on Monday).

| Bracket | Price (yes) | Bid / ask | Last trade | Volume | 24 Dec 17:58Z |
|---|---|---|---|---|---|
| less than 30% | 0.0125 | 0.010 / 0.015 | 0.013 | $8,638 | 0.008 |
| 30–35% | 0.106 | 0.092 / 0.12 | 0.126 | $29,834 | 0.045 |
| 35–40% | 0.345 | 0.34 / 0.35 | 0.36 | $19,678 | 0.300 |
| 40–45% | 0.340 | 0.33 / 0.35 | 0.35 | $10,544 | 0.415 |
| 45–50% | 0.110 | 0.10 / 0.12 | 0.13 | $8,864 | 0.185 |
| 50–55% | 0.047 | 0.031 / 0.063 | 0.049 | $4,584 | 0.065 |
| 55% or more | 0.008 | 0.006 / 0.010 | 0.008 | $4,420 | 0.0285 |

- The seven brackets sum to 0.9685. Normalised: below 35% 0.122; **below 40% 0.4635 / 0.9685 = 0.479**; below 45% 0.830; below 50% 0.943. Implied median about 40.3% (interpolated inside the 40–45% bracket); 10th percentile about 34.0%, 90th about 48.1% (linear interpolation inside brackets). Since 24 December the prices have moved down: the implied median was about 42.1% then, and below 45% was 0.734.
- On which release and base it settles (rules quoted): "This market will resolve according to the official voter turnout rate in the first round of the specified election, defined as the total number of votes cast divided by the total number of eligible voters (see 2022 example: https://publikacije.stat.gov.rs/G2022/Pdf/G20226009.pdf). If the reported value falls exactly between two brackets, this market will resolve to the higher bracket. If the results of this election are not known by March 31, 2027, 11:59 PM ET, this market will resolve to the lowest bracket. The resolution source for this market will be official information published by the Serbian government, specifically the Republic Electoral Commission (Republička izborna komisija, RIK) (e.g., https://www.rik.parlament.gov.rs/)."
  - Base: votes cast ÷ eligible (registered) voters, RIK's figures. Release: "official", not said whether preliminary or final; the example it points to is the statistical office's final publication for 2022, so the final report is the likelier reading. Our claim reads RIK's preliminary results published by Monday 23:59 (voters who turned out ÷ registered at the stations processed). In October the preliminary and final turnout differed by 0.05–0.11 point, and "turned out" exceeds "voted" by about 0.04 point.
- A second event, "Serbia Presidential Election First Round: Turnout" (https://polymarket.com/event/serbia-presidential-election-first-round-turnout; read 2026-12-26T18:02:24Z), has upper brackets only: less than 60% 0.9895 ($7,402), 60–62% 0.011 ($2,465), 62–64% 0.0035, 64–66% 0.0015, 66–68% 0.0015, 68–70% 0.0015, 70–72% 0.0015, 72% or more 0.0005. Same rules; it says nothing below 60%.

## Kalshi: "Serbian presidential election first round: voter turnout" (ballots cast)
https://kalshi.com/markets/kxserbiapresturnout — read 2026-12-26T18:02:24Z; closes 2027-02-01T04:59Z.

| At least … ballots | Share of 6,448,150 | Last | Bid / ask | Volume (contracts) |
|---|---|---|---|---|
| 1,800,000 | 27.9% | – | 0.93 / 0.99 | 0 |
| 2,000,000 | 31.0% | – | 0.90 / 0.99 | 0 |
| 2,200,000 | 34.1% | 0.85 | 0.84 / 0.94 | 198 |
| 2,400,000 | 37.2% | 0.69 | 0.70 / 0.76 | 346 |
| 2,500,000 | 38.8% | – | 0.50 / 0.60 | 0 |
| 2,600,000 | 40.3% | – | 0.34 / 0.44 | 0 |
| 2,700,000 | 41.9% | 0.25 | 0.21 / 0.25 | 9,950 |
| 2,850,000 | 44.2% | 0.15 | 0.09 / 0.16 | 1,992 |
| 3,000,000 | 46.5% | 0.16 | 0.12 / 0.13 | 1,980 |
| 3,150,000 | 48.9% | 0.10 | 0.04 / 0.11 | 10 |
| 3,300,000 | 51.2% | 0.08 | 0.03 / 0.08 | 10 |
| 3,450,000 | 53.5% | 0.08 | 0.03 / 0.07 | 294 |
| 3,600,000 | 55.8% | 0.07 | 0.01 / 0.05 | 67 |
| 3,750,000 | 58.2% | – | 0.01 / 0.05 | 0 |
| 3,900,000 | 60.5% | 0.02 | 0.00 / 0.02 | 5,443 |

- Implied median about 2.5 to 2.55 million ballots (about 39–39.5%), a little under the other exchange. 40% of the register is 2,579,260 ballots, between the 2.5m strike (mid 0.55, never traded) and the 2.6m strike (mid 0.39, never traded): "below 40%" is roughly 0.5–0.6 here, on quotes without trades.
- Settlement: the contract counts ballots cast at fixed strikes, not a percentage; its rules were not read (the tool gives none), so the release (preliminary or final) is unknown.

## Does it match rs-turnout-rik-29?
- The main claim is an interval claim: no single contract matches it, and an interval is not blended. `forecast.market: null`. The brackets as a whole price the same quantity from the same source, with the release caveat above; their implied median (40.3%) is 0.2 point from the reference value used (40.1%).
- Kalshi: does not match (ballots, fixed strikes, release unknown).

## Other people's numbers
- Latenta (22 December): point projection 40.1%, margin ±2.8 points; no probabilities published.
- Vukadinović (NSPM), 24 December: 2.5 to 2.9 million voters (38.8–45.0%).
- No published model or bookmaker's price was found.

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

- Coherence: rs-turnout-below-45-27 (82%, published in the edition of 27 December) reads the same RIK figure. A Normal with centre 40.1 and the starting quantiles 29.8 / 50.4 puts about 73% below 45; a distribution for this claim should be reconciled with the 82% already published or the difference explained.
- Our one earlier turnout forecast in Serbia (edition 2026-10-26, rs-turnout): centre 63, scale used 4; RIK's preliminary figure was 68.84.
