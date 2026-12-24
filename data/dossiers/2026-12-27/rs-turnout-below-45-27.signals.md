# rs-turnout-below-45-27 — signals

Claim: Turnout in Serbia's presidential election of 27 December 2026 is below 45%, according to the Republic Electoral Commission's preliminary results.
Written 2026-12-24T19:25+01:00. Everything here is a price, a model or one of our own earlier figures; the facts are in rs-turnout-below-45-27.md.

## Searches run
`node scripts/markets.mjs search …` on 2026-12-24 between 17:58:35Z and 17:59:07Z (Metaculus token set in the shell): "Serbia turnout" (39 hits), "Serbia presidential election" (40), "Saičić" (40), "Dačić" (40), "Serbia vote share" (18), "Karić" (40), "Serbia 2nd place" (40), "Serbian presidential ballots" (40). The settlement rules below were read from the exchange's public event data (gamma-api.polymarket.com, events by slug) with `node scripts/read.mjs` at 2026-12-24T17:59Z. Manifold and Metaculus returned nothing on this election (the only Serbian hit on Metaculus asks when Serbia will recognise Kosovo). No bookmaker's odds were found quoted in the news pages read.

## Polymarket: "Serbia Presidential Election First Round: Turnout? (Lower Strikes)"
https://polymarket.com/event/serbia-presidential-election-first-round-turnout-lower-strikes — read 2026-12-24T17:58:35Z (prices) and 17:59Z (rules); event volume $38,519, liquidity $196,286; closes 2026-12-28T04:59Z.

| Bracket | Price (yes) | Bid / ask | Volume |
|---|---|---|---|
| less than 30% | 0.008 | 0.006 / 0.010 | $2,358 |
| 30–35% | 0.045 | 0.04 / 0.05 | $9,485 |
| 35–40% | 0.300 | 0.29 / 0.31 | $12,451 |
| 40–45% | 0.415 | 0.40 / 0.43 | $6,602 |
| 45–50% | 0.185 | 0.18 / 0.19 | $3,641 |
| 50–55% | 0.065 | 0.05 / 0.08 | $2,074 |
| 55% or more | 0.0285 | 0.013 / 0.044 | $1,909 |

- The seven brackets sum to 1.0465. Below 45% = 0.008 + 0.045 + 0.300 + 0.415 = 0.768 raw, **0.734 after dividing by the sum of all brackets**. Implied median about 42.1% (interpolated inside the 40–45% bracket).
- Rules (quoted): "This market will resolve according to the official voter turnout rate in the first round of the specified election, defined as the total number of votes cast divided by the total number of eligible voters (see 2022 example: https://publikacije.stat.gov.rs/G2022/Pdf/G20226009.pdf). If the reported value falls exactly between two brackets, this market will resolve to the higher bracket. If the results of this election are not known by March 31, 2027, 11:59 PM ET, this market will resolve to the lowest bracket. The resolution source for this market will be official information published by the Serbian government, specifically the Republic Electoral Commission".
- A second event by the same exchange, "Serbia Presidential Election First Round: Turnout" (https://polymarket.com/event/serbia-presidential-election-first-round-turnout), has upper brackets only: less than 60% 0.9785 ($7,240), 60–62% 0.005, 62–64% 0.005, 64–66% 0.0015, 66–68% 0.0015, 68–70% 0.0065, 70–72% 0.0015, 72% or more 0.0005. It says nothing about the 45% line.

## Kalshi: "Serbian presidential election first round: voter turnout" (ballots cast)
https://kalshi.com/markets/kxserbiapresturnout — read 2026-12-24T17:58:35Z; closes 2027-02-01.

| At least … ballots | Last | Bid / ask | Volume (contracts) |
|---|---|---|---|
| 1,800,000 | – | 0.92 / 0.99 | 0 |
| 2,000,000 | – | 0.88 / 0.98 | 0 |
| 2,200,000 | 0.85 | 0.79 / 0.89 | 198 |
| 2,400,000 | 0.64 | 0.59 / 0.69 | 146 |
| 2,500,000 | – | 0.47 / 0.57 | 0 |
| 2,600,000 | – | 0.36 / 0.46 | 0 |
| 2,700,000 | 0.25 | 0.25 / 0.28 | 9,813 |
| 2,850,000 | 0.15 | 0.14 / 0.19 | 1,992 |
| 3,000,000 | 0.16 | 0.11 / 0.16 | 1,980 |
| 3,150,000 | 0.10 | 0.04 / 0.11 | 10 |
| 3,300,000 | 0.08 | 0.03 / 0.08 | 10 |
| 3,450,000 | 0.08 | 0.03 / 0.07 | 294 |
| 3,600,000 | 0.07 | 0.01 / 0.07 | 67 |
| 3,750,000 | – | 0.01 / 0.07 | 0 |
| 3,900,000 | 0.02 | 0.00 / 0.02 | 5,443 |

- 45% of 6,448,062 registered voters is 2,901,628 ballots, between the 2.85m and 3.0m strikes: "at least 2.85m" 0.15 and "at least 3.0m" 0.16 (thin, and not monotone), so below 45% is roughly 0.84–0.85 on this exchange, against 0.734 on the other. Implied median about 2.5 million ballots (about 39%). The rules were not read (the tool gives none); the contract counts ballots, not a percentage.

## Does it match the claim rs-turnout-below-45-27?
- Polymarket lower strikes: **yes, with one caveat.** Same quantity (turnout as RIK reports it, votes cast over registered voters), same source (RIK), a bracket edge exactly at 45% with the same treatment of exactly 45.00 (it goes to the higher bracket; our claim says NO at 45.00 or more). The caveat is the release: the rules say "official" turnout without saying preliminary or final, while our claim reads the preliminary results RIK has published by Monday 28 December 23:59. In October the turnout moved by 0.11 point between the first 96% count and the final report (68.78 to 68.89), so the two can part only if turnout lands within about 0.1–0.2 point of 45%. Recorded in `forecast.market` as 0.734 (the four brackets under 45% over the sum of all seven).
- Kalshi: no. It counts ballots at fixed strikes, none at 2,901,628, and it is thin around that level.
- "Turnout" (upper strikes): no, no 45% edge.

## Related contracts on the same election (not about this claim)
- Saičić's share of valid votes (Polymarket): median about 81.6%. Second place: Dačić 0.9165. Details in the signals files of the two other claims.

## Other people's numbers
- Latenta's projection (22 Dec) is a point forecast, given in the dossier; the firm published no win chance. Its turnout margin is ±2.8 points.
- Vukadinović (NSPM), 24 Dec: turnout "between 2.5 and 2.8 or 2.9 million"; no percentages for the candidates.
- No published model or bookmaker's price was found.

## Our earlier figures for this kind of question
### Our earlier figures for this kind of question (signals file)
We stated 64% on average for "yes" and 75% came true (Brier 0.1585). Our calls of 60% or more either way: 48, stated 74%, right 83%.

## Our earlier figures in this case: rs-presidential-election-2026
Our own published morning figures; probabilities, so they belong in the signals file.
- 2026-12-07 rs-candidates-7: 79% — happened (right side)
Resolved yes/no claims: 1. We stated 79% on average for the side we favoured and were right 1 of 1 times (Brier 0.044; a coin scores 0.250).

## From the forecast board (question rs-student-list-president, a different question)
The board asks whether a Student List candidate is declared elected by 24 January 2027. Markets read for it on 2026-12-24T17:43Z: Saičić wins 0.9935 (Polymarket) and 0.99 (Kalshi). None of the three claims of this story asks that outcome.
