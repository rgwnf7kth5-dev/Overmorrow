# rs-dacic-second-27 — signals

Claim: Ivica Dačić finishes second in Serbia's presidential election of 27 December 2026, according to the Republic Electoral Commission's preliminary results.
Written 2026-12-24T19:25+01:00. Everything here is a price, a model or one of our own earlier figures; the facts are in rs-dacic-second-27.md.

## Searches run
`node scripts/markets.mjs search …` on 2026-12-24 between 17:58:35Z and 17:59:07Z (Metaculus token set in the shell): "Serbia turnout" (39 hits), "Serbia presidential election" (40), "Saičić" (40), "Dačić" (40), "Serbia vote share" (18), "Karić" (40), "Serbia 2nd place" (40), "Serbian presidential ballots" (40). The settlement rules below were read from the exchange's public event data (gamma-api.polymarket.com, events by slug) with `node scripts/read.mjs` at 2026-12-24T17:59Z. Manifold and Metaculus returned nothing on this election (the only Serbian hit on Metaculus asks when Serbia will recognise Kosovo). No bookmaker's odds were found quoted in the news pages read.

## Polymarket: "Serbia Presidential Election First Round: 2nd Place"
https://polymarket.com/event/serbia-presidential-election-first-round-2nd-place — read 2026-12-24T17:58:40Z (prices) and 17:59Z (rules); event volume $97,295, liquidity $340,638; closes 2026-12-27T23:59Z.

| Second-most votes | Price (yes) | Bid / ask | Volume |
|---|---|---|---|
| Ivica Dačić | 0.9165 | 0.902 / 0.931 | $17,253 |
| Bogoljub Karić | 0.077 | 0.055 / 0.099 | $12,505 |
| Radomir Saičić | 0.0005 | – / 0.001 | $4,882 |
| Zorana Mihajlović (withdrew) | 0.001 | – / 0.002 | $17,266 |
| about 23 other names not on the ballot | 0.0005 each | | |

- The listed contracts sum to about 1.007; Dačić normalised is about 0.91.
- Rules (quoted): "This market will resolve according to the listed candidate who receives the second-most valid votes in the first round of this election ... If two or more candidates are tied for any position, ties will be broken by alphabetical order ... This market will resolve based on the result of the election, as indicated by a consensus of credible reporting. If there is ambiguity, this market will resolve based solely on the official results as reported by ... the Republic Electoral Commission".
- First place, same exchange: Saičić 0.9945, Karić 0.0045, Dačić 0.0005.

## Does it match the claim rs-dacic-second-27?
- **Yes in substance.** Same question (who has the second-most votes in the first round), same source in case of doubt (RIK). Differences: it settles on "a consensus of credible reporting" of the result, which may be the final count, where our claim reads the preliminary results published by Monday 28 December 23:59; and a tie is broken alphabetically there and counts as NO here. Neither matters unless the two trail within a few tenths of a point of each other. Recorded in `forecast.market` at the Dačić price 0.9165 (0.91 normalised). Under the method the anchor for an election claim is still the poll model.

## The poll model (repo tool, not a judgement of ours)
- `node scripts/refdata/models.mjs leadabove 4.3 3.5 0` = 0.8904 (Dačić's lead over Karić 4.3 points in the one poll, the national floor sd 3.5).
- With sd 5.0, to allow for one poll and a boycott: `leadabove 4.3 5 0` = 0.8051.

## Related contracts on the same election (not about this claim)
- Turnout below 45% (Polymarket lower strikes, normalised) 0.734; Saičić's share of valid votes, median about 81.6%. Details in the signals files of the two other claims.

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
