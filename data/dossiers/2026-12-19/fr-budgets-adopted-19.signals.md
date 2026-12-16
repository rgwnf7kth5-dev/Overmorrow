# fr-budgets-adopted-19 — signals

## Markets (`node scripts/markets.mjs search`)
- "France budget 2027" (read 2026-12-16T18:15:11Z): Polymarket "Will France pass a national budget by December 31?" — Yes 0.8895 / No 0.1105, volume about 47,231, liquidity about 4,970, closes 2026-12-31T22:59Z, https://polymarket.com/event/will-france-pass-a-national-budget-by-december-31 . Kalshi "Will France enact its 2027 budget before Jan 1, 2027?" — 0.88, volume about 10,218, closes 2027-01-01T04:59Z, https://kalshi.com/markets/kxfrancebudget . Also returned, unrelated: Manifold "Will Prime Minister Sébastien Lecornu remain Prime Minister until the end of Macron's term?" 0.55 (volume 188); Metaculus questions on Macron leaving office before 2027, the 2027 presidential election and others, without a price in the output.
- "Lecornu censure" (read 2026-12-16T18:15:16Z): only the Polymarket 2027 presidential-election candidate questions. No match.
- "French government no confidence December" (read 2026-12-16T18:15:20Z): Polymarket "Lecornu out as French PM by December 31, 2026?" — Yes 0.0255 / No 0.9745, volume about 60,857, liquidity about 10,228, closes 2027-01-01T04:59Z, https://polymarket.com/event/lecornu-out-as-french-pm-by-381 ; "French election called by December 31, 2026?" and candidate drop-out questions (unrelated).
- Match with the claim: partial only. The Polymarket (0.89) and Kalshi (0.88) questions run to 31 December and concern the state budget being passed or enacted (the Kalshi wording "enact" points to promulgation, which also needs the Constitutional Council; the settlement rules were not in the search output and were not read); this claim needs BOTH budgets definitively adopted by Friday midnight and does not need promulgation. A text adopted on Saturday 19 December would be YES there and NO here. The 0.0255 on Lecornu leaving by 31 December prices the government falling, which is only one of the ways this claim fails.

## Other people's estimates
- No published probability, model or bookmaker quote on Friday's vote count or on the hour of adoption was found. Qualitative only: LCP (16 Dec) calls the rejection "inévitable"; AFP via Le Figaro (16 Dec) calls the motions "vouées à l’échec en l’absence de vote du Rassemblement national" and places the definitive adoption on "vendredi 18 décembre soir"; LCP (14 Dec) adds "si l'agenda souhaité par l'exécutif n'est pas entre-temps retardé ou bouleversé".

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
- 2026-12-17 fr-censure-170-17: 64% — pending (pending)
Resolved yes/no claims: 11. We stated 71% on average for the side we favoured and were right 10 of 11 times (Brier 0.127; a coin scores 0.250).
On average the outcome was 11 points more often yes than our figures.
