# fr-conseil-plf-ruling-31 — signals

Everything here is itself a probability or a judgement of likelihood. Written 2026-12-28T19:04:06+01:00.

## Market searches
Commands (`node scripts/markets.mjs search …`), read 2026-12-28 17:57Z–18:01Z:
- `markets.mjs search Conseil constitutionnel`
- `markets.mjs search France budget`
- `markets.mjs search France 2027 budget constitutional council`
- `markets.mjs search France finance law`
- `markets.mjs search Lecornu`
- `markets.mjs search indemnités rupture conventionnelle`
- `markets.mjs search France severance`
- `markets.mjs search French constitutional council strikes`
- `markets.mjs search budget Lecornu promulgated`

Results near the question:
- Polymarket, "Will France pass a national budget by December 31?" — https://polymarket.com/event/will-france-pass-a-national-budget-by-december-31 — Yes 0.9645; volume 55,592; liquidity 3,043; closes 2026-12-31T22:59Z (read 17:57:59Z). QUESTION: different (passing the budget); DEADLINE: 31, not 30 December; SETTLEMENT: rules not read, so unclear whether adoption or promulgation. No match.
- Kalshi, "Will France enact its 2027 budget before Jan 1, 2027?" — https://kalshi.com/markets/kxfrancebudget-27jan01 — last 0.90, bid 0.92, ask 0.97; volume 10,493; liquidity not given; closes 2027-01-01T04:59Z (read 17:58:00Z). QUESTION: enactment, which needs the Conseil's decision first; DEADLINE: one day later; SETTLEMENT: different (rules not read). No match.
- Direction: both need a decision by 31 December, so they give only a rough upper-side indication for the date and none for 30 rather than 31 December.
- No market on the Conseil's decision date or on the severance provision was returned. Other results (presidential election, deficit, state of emergency) are unrelated.

## Stated likelihoods
- On the date: no likelihood stated; AFP reports the day as planned (dossier). On the content of the decision:
- BFMTV, 20 December: the measure "a de fortes chances d'être retoquée par le Conseil constitutionnel"; "ce dernier risque fortement de retoquer une disposition du texte" — https://www.bfmtv.com/economie/economie-social/meme-sebastien-lecornu-semble-avoir-des-doutes-la-fiscalisation-retroactive-des-indemnites-de-rupture-connventionnelle-a-de-fortes-chances-d-etre-retoquee-par-le-conseil-constitutionnel_AV-202612200277.html (read 2026-12-28T17:59Z). Its argument rests on one employment lawyer, Xavier Berjot. 24matins repeats BFMTV ("a de fortes chances d'être censurée", https://www.24matins.fr/rupture-conventionnelle-ce-que-change-le-budget-2027-pour-vous-1426362); count once.
- No bookmaker price and no numerical forecast by an analyst was found.

## Our earlier figures for this kind of question
We stated 70% on average for "yes" and 75% came true (Brier 0.225). Our calls of 60% or more either way: 11, stated 83%, right 73%.

## Our earlier figures in this case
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
Resolved yes/no claims: 13. We stated 70% on average for the side we favoured and were right 11 of 13 times (Brier 0.152; a coin scores 0.250).
On average the outcome was neither above nor below our figures.
