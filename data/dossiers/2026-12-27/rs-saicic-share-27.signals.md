# rs-saicic-share-27 — signals

Claim: Radomir Saičić wins … % of the vote in Serbia's presidential election of 27 December 2026, according to the Republic Electoral Commission's preliminary results.
Written 2026-12-24T19:25+01:00. Everything here is a price, a model or one of our own earlier figures; the facts are in rs-saicic-share-27.md.

## Searches run
`node scripts/markets.mjs search …` on 2026-12-24 between 17:58:35Z and 17:59:07Z (Metaculus token set in the shell): "Serbia turnout" (39 hits), "Serbia presidential election" (40), "Saičić" (40), "Dačić" (40), "Serbia vote share" (18), "Karić" (40), "Serbia 2nd place" (40), "Serbian presidential ballots" (40). The settlement rules below were read from the exchange's public event data (gamma-api.polymarket.com, events by slug) with `node scripts/read.mjs` at 2026-12-24T17:59Z. Manifold and Metaculus returned nothing on this election (the only Serbian hit on Metaculus asks when Serbia will recognise Kosovo). No bookmaker's odds were found quoted in the news pages read.

## Polymarket: "Serbia Presidential Election First Round: Saičić Vote Share? (Higher Strikes)"
https://polymarket.com/event/serbia-presidential-election-first-round-radomir-saicic-vote-share-higher-strikes — read 2026-12-24T17:59Z; event volume $21,534, liquidity $105,210; closes 2026-12-27T23:59Z.

| Bracket (share of VALID votes) | Price (yes) | Bid / ask |
|---|---|---|
| less than 70% | 0.050 | 0.04 / 0.06 |
| 70–75% | 0.080 | 0.06 / 0.10 |
| 75–80% | 0.295 | 0.28 / 0.31 |
| 80–85% | 0.370 | 0.35 / 0.39 |
| 85–90% | 0.175 | 0.16 / 0.19 |
| 90–95% | 0.0845 | 0.071 / 0.098 |
| 95% or more | 0.029 | 0.009 / 0.049 |

- Sum 1.0835. Normalised cumulative: below 70% 0.046, below 75% 0.120, below 80% 0.392, below 85% 0.734, below 90% 0.895, below 95% 0.973. Implied median about 81.6% of valid votes; the 10th and 90th percentiles are roughly 74% and 90%.
- Rules (quoted): "This market will resolve according to the percentage of valid votes received by Radomir Saičić in the first round of this election ... determined by dividing the total number of valid votes the candidate receives in the first round by the sum of all valid votes cast ... This market will resolve based on the official vote count ... as indicated by a consensus of credible reporting. If there is ambiguity, this market will resolve based solely on the official results as reported by ... the Republic Electoral Commission".
- A companion event with lower strikes (https://polymarket.com/event/serbia-presidential-election-first-round-radomir-saicic-vote-share; volume about $6,700 on its largest contract): 65% or more 0.941–0.952 (two reads), 60–65% 0.040, 55–60% 0.0275, 50–55% 0.003, 45–50% 0.0015, 40–45% 0.0055, less than 40% 0.003.
- **Conversion to our base.** Our claim takes RIK's printed percentage, which is a share of all voters who voted, invalid ballots included. A valid-vote median of 81.6% corresponds to about 80.5% on RIK's base if invalid ballots are 1.3% (October 2026) and to about 78.5% if they are 3.8% (the boycotted 2020 election; Latenta's projection). The traders' centre is therefore about 2 to 4 points above the poll's 76.7% on the same base.
- Width: the normalised 10th to 90th percentile span is about 16 points on the valid-vote base, that is a spread (sd) of roughly 6.5 points if read as a normal curve. This is a signal, not the source of the claim's scale.

## Does it match the claim rs-saicic-share-27?
- No exact match, and an interval claim is not blended in any case. Same event and same source, but a different base (valid votes against RIK's all-ballots percentage) and the official final count rather than the preliminary results. We did not move the claim to the valid-vote base: RIK does not print that figure, the Serbian media quote RIK's percentage, and a reader would have to compute the other one.
- Other contracts on the same event: Saičić wins the most votes in the first round 0.9945 (https://polymarket.com/event/serbia-presidential-election-first-round-1st-place, $8,800); Saičić wins the next presidential election 0.9935 (Polymarket, $319,524) and 0.99 (Kalshi, 9,808 contracts; bid 0.97); "student-backed candidate" 0.95 (Kalshi, 3,924 contracts). These price the winner, not the share.

## Related contracts on the same election (not about this claim)
- Turnout (Polymarket lower strikes, normalised): below 45% 0.734; median about 42.1%. Second place: Dačić 0.9165, Karić 0.077. Details in the signals files of the two other claims.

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
