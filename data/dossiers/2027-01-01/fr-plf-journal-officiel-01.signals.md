# fr-plf-journal-officiel-01 — signals

Everything here is itself a probability or a judgement of likelihood. Written 2026-12-29T19:03:11+01:00.

## Market searches
Commands (`node scripts/markets.mjs search …`), read 2026-12-29 17:58Z–18:01Z:
- `markets.mjs search France budget`
- `markets.mjs search France 2027 budget enact`
- `markets.mjs search France enact 2027 budget before Jan 1`
- `markets.mjs search loi de finances 2027`
- `markets.mjs search France finance law promulgated`
- `markets.mjs search France social security budget`
- `markets.mjs search Journal officiel`

Results near the question:
- Polymarket, "Will France pass a national budget by December 31?" — https://polymarket.com/event/will-france-pass-a-national-budget-by-december-31 — Yes 0.956, No 0.044; volume 56,011; liquidity 3,212 (thin); closes 2026-12-31T22:59Z (read 2026-12-29T18:00:50Z; it stood at 0.9645 on 28 December 17:57Z). Rules: "it is published in the Official Journal of France (Journal Officiel) by December 31, 2026, 11:59 PM CET". MATCH. Question: parliament passes the loi de finances pour 2027 (already done) and it is published in the JO. Deadline: 31 December 2026, 23:59 CET, the same. Settlement: Journal officiel, the same. Remaining difference: the rules do not say how an issue dated 1 January but online on 31 December evening is treated; our claim says NO.
- Kalshi, "Will France enact its 2027 budget before Jan 1, 2027?" (KXFRANCEBUDGET-27JAN01) — https://kalshi.com/markets/kxfrancebudget — last 0.90, bid 0.92, ask 0.97; volume 10,493; closes 2027-01-01T04:59Z (read 2026-12-29, about 18:01Z). Rules: finance law only, YES "if the promulgated law bears a date of Dec 31, 2026 or earlier, as shown by its publication in the Journal officiel"; an ordinance under Article 47 would count too. NOT A MATCH: the date of the law decides, not of the issue, so a law dated 31 December in an issue of 1 January is YES there and NO here. Close otherwise.
- No market on the social-security financing law was returned.

## Stated likelihoods
- No numerical forecast by an analyst or bookmaker was found. LCP (29 December) writes that Macron "pourra promulguer les deux textes en temps et en heure".

## Our earlier figures for this kind of question
We stated 61% on average for "yes" and 63% came true (Brier 0.1476). Our calls of 60% or more either way: 193, stated 80%, right 82%.

## Our earlier figures in this case: fr-budget-2027
Our own published morning figures; probabilities, so they belong in the signals file.
- 2026-11-19 fr-plfss-19: 74% — happened (right side)
- 2026-11-25 eu-dbp-25: 76% — happened (right side)
- 2026-11-27 fr-plfss-27: 85% — happened (right side)
- 2026-12-09 fr-plfss-493-9: 75% — happened (right side)
- 2026-12-09 fr-plfss-censure-motion-9: 62% — happened (right side)
- 2026-12-10 fr-senate-plf-against-10: 83% — happened (right side)
- 2026-12-10 fr-senate-plf-votes-10: 55% — happened (right side)
- 2026-12-12 fr-493-plf-12: 85% — happened (right side)
- 2026-12-12 fr-censure-lfi-12: 47% — did not happen (right side)
- 2026-12-12 fr-censure-main-12: 68% — did not happen (wrong side)
- 2026-12-15 fr-censure-votes-15: 68% — happened (right side)
- 2026-12-17 fr-censure-170-17: 64% — did not happen (wrong side)
- 2026-12-19 fr-censure-170-19: 42% — did not happen (right side)
- 2026-12-19 fr-censure-votes-19: range 158.5–176.1, centre 168.3 — measured 149 (outside)
- 2026-12-31 fr-conseil-plf-ruling-31: 99% — pending (pending)
- 2026-12-31 fr-conseil-severance-struck-31: 43% — pending (pending)
Resolved yes/no claims: 13. We stated 70% on average for the side we favoured and were right 11 of 13 times (Brier 0.152; a coin scores 0.250).
On average the outcome was neither above nor below our figures.
