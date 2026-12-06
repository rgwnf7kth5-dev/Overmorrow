# de-lsa-siegmund-9 — signals

Searches run 2026-12-06T17:59Z (token passed in the environment only):
- `node scripts/markets.mjs search Siegmund Sachsen-Anhalt Ministerpräsident`
- `node scripts/markets.mjs search Saxony-Anhalt Minister-President`
- `node scripts/markets.mjs search AfD state government 2026 CDU candidate`

Matching markets (prices read 2026-12-06T17:59Z):
- Polymarket "Will Ulrich Siegmund be the next Minister-President of Sachsen-Anhalt?" — Yes 0.83 / No 0.17; volume about $426.7k, liquidity about $8.4k — https://polymarket.com/event/next-ministerprasident-of-sachsen-anhalt-20260806155819619 . (Yesterday's read, 2026-12-05T18:00Z: 0.855.) PARTIAL match only: it asks who is the NEXT Minister-President, whenever and in whatever ballot (including a third ballot on a later day with a simple majority); our claim needs the election on 8 Dec itself. The market price is therefore an upper bound for the claim, not an estimate of it.
- Kalshi "Will Ulrich Siegmund win the Saxony-Anhalt Minister-President election following the 2026 state election?" — Yes 0.87; volume about 11.7k contracts, no resting liquidity shown; closes 2027-10-06 — https://kalshi.com/markets/kxsaxanhmp . Same mismatch: no date condition.
- Manifold "Will the next minister-president of Saxony-Anhalt be from AfD?" — 0.70; volume 3.5k (play money), closes 2026-12-31 — https://manifold.markets/ezra290/will-the-next-ministerpresident-of . Same mismatch (any AfD person, any day).
- Polymarket "Will the AfD be part of a German state government in 2026?" — Yes 0.795; volume about $76.6k, liquidity about $8.6k; closes 2027-01-01 — https://polymarket.com/event/will-the-afd-be-part-of-a-german-state-government-in-2026 . (Yesterday: 0.82.) Different question: needs a government formed by 31 Dec, by any route.
- Same Polymarket event, other names: Sepp Müller 0.044 (volume $5.2k), Franziska Weidinger 0.0335 ($3.9k), Claudia Wittig 0.006, Sven Schulze 0.003 ($90k), Armin Willingmann 0.003, Eva von Angern 0.002, Tamara Zieschang 0.001; Kalshi: Schulze 0.03, von Angern 0.03, Willingmann 0.03. No listing for Petra Grimm-Benne, Jan Riedel or Stephen Stehli.
- Metaculus: only long-range questions surfaced (AfD chancellorship before 2031; CDU open to coalition with AfD before 2030); community forecasts not available through the API; not matching.
- No market or platform question was found on the vote count of 8 Dec, on "elected on 8 Dec", or on the first ballot.

Bookmakers: no news report quoting bookmakers' prices on this vote was found.
Published models / probabilities: none found. Qualitative only: MDR calls Siegmund the candidate with "die meisten Chancen"; tagesschau "Aussichtsreichster Anwärter"; dpa: "Wenn alle Fraktionen im Parlament umsetzen, was sie sagen, ist keine Mehrheit für Siegmund absehbar" (ballots 1 and 2).

## Our earlier figures in this case: de-saxony-anhalt-afd-2026
Our own published morning figures; probabilities, so they belong in the signals file.
- 2026-12-06 de-cdu-lsa-6: 70% — pending (pending)
- 2026-12-08 de-lsa-court-8: 92% — pending (pending)
- 2026-12-08 de-lsa-court-reject-8: 77% — pending (pending)
