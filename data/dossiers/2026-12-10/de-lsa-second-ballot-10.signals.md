# Signals
## Markets
Commands (read 2026-12-07T18:02Z-18:03Z; token passed in the environment only):
- `node scripts/markets.mjs search Siegmund Sachsen-Anhalt Ministerpräsident`
- `node scripts/markets.mjs search Saxony-Anhalt Minister-President`
- `node scripts/markets.mjs search Zieschang`
- `node scripts/markets.mjs search Sachsen-Anhalt second ballot Wahlgang`
- No market or platform question asks how many ballots are held or on which day a second ballot takes place. Nothing matches the claim. Related questions, which carry no information on the number or day of ballots:
- Polymarket "Will Ulrich Siegmund be the next Minister-President of Sachsen-Anhalt?" — Yes 0.835 / No 0.165; volume about $429.8k, liquidity about $14.5k; read 2026-12-07T18:02Z — https://polymarket.com/event/next-ministerprasident-of-sachsen-anhalt-20260806155819619 (6 Dec: 0.83; 5 Dec: 0.855). PARTIAL: it asks WHO is the next Minister-President, with no date; it stays open through a later third ballot, a later sitting or a new Landtag election, and it says nothing on whether anybody is elected by Wednesday.
- Same Polymarket event, other names (read 18:02Z): Tamara Zieschang 0.0985 (volume about $2.6k, liquidity about $3.8k; 6 Dec: 0.001), Sepp Müller 0.0105, Sven Schulze 0.009 (volume about $91k), Eva von Angern 0.0005, Claudia Wittig 0.0005, Franziska Weidinger 0.0005, Armin Willingmann 0.0005, Thomas Schulze 0.0005. PARTIAL for the same reason.
- Kalshi "Will Ulrich Siegmund win the Saxony-Anhalt Minister-President election following the 2026 state election?" — Yes 0.90; volume about 11.95k contracts, no resting liquidity shown; closes 2027-10-06 — https://kalshi.com/markets/kxsaxanhmp (6 Dec: 0.87). Sven Schulze 0.03, Eva von Angern 0.03, Armin Willingmann 0.03; no Zieschang contract. PARTIAL: no date condition.
- Manifold "Will the next minister-president of Saxony-Anhalt be from AfD?" — 0.70; volume 3.5k (play money); closes 2026-12-31 — https://manifold.markets/ezra290/will-the-next-ministerpresident-of . PARTIAL: any AfD person, any day up to year-end.
- Polymarket "Will the AfD be part of a German state government in 2026?" — Yes 0.705; volume about $78.3k, liquidity about $17.1k; closes 2027-01-01 — https://polymarket.com/event/will-the-afd-be-part-of-a-german-state-government-in-2026 (6 Dec: 0.795). Polymarket "Will AfD be in the next Sachsen-Anhalt state government?" — Yes 0.705; volume about $22.6k, liquidity about $0.6k — https://polymarket.com/event/which-parties-will-be-in-next-sachsen-anhalt-state-government . Different questions: a government formed, by any route, by a later date.
- Metaculus: only long-range questions surfaced (AfD chancellorship before 2031; CDU open to a coalition with the AfD before 2030), no community figure through the API; not matching.
## Bookmakers, published models, market-implied pricing
- No news report quoting bookmakers' prices or a published model for this vote was found (pages read 2026-12-07T17:59Z-18:03Z).
- Qualitative only: political scientist Lewandowsky (ZDF, 7 Dec) "wagt […] keine Prognose" and assumes Siegmund is not elected in the first ballot — https://www.zdfheute.de/politik/deutschland/sachsen-anhalt-ministerpraesident-wahl-szenarien-bsw-100.html ; Volksstimme: "Neuwahlen sind daher unwahrscheinlich", a second ballot "wahrscheinlich am 8. Dezember" — https://www.volksstimme.de/sachsen-anhalt/landespolitik/ministerpraesident-wahl-liveticker-afd-siegmund-angern-grimm-benne-zieschang-4366520 ; MDRfragt (not representative, about 6,200 respondents): only about one in seven trusts that MPs vote as announced — MDR ticker.
- Insa for Nius (2-7 Dec): AfD 48% in Saxony-Anhalt (a poll on a new Landtag election, not on this vote) — MDR ticker.
## Our earlier figures in this case: de-saxony-anhalt-afd-2026
Our own published morning figures; probabilities, so they belong in the signals file.
- 2026-12-06 de-cdu-lsa-6: 70% — did not happen (wrong side)
- 2026-12-08 de-lsa-court-8: 92% — pending (pending)
- 2026-12-08 de-lsa-court-reject-8: 77% — pending (pending)
- 2026-12-09 de-lsa-cdu-candidate-9: 86% — pending (pending)
- 2026-12-09 de-lsa-second-ballot-9: 56% — pending (pending)
- 2026-12-09 de-lsa-siegmund-9: 24% — pending (pending)
Resolved yes/no claims: 1. We stated 70% on average for the side we favoured and were right 0 of 1 times (Brier 0.490; a coin scores 0.250).
