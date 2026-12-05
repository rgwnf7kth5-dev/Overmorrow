# fr-lecornu-places-8 / fr-lecornu-bourses-8 — signals

## Markets (node scripts/markets.mjs search, METACULUS_TOKEN set in the shell only)
- `search Lecornu` (read 2026-12-05T18:00:14Z), `search France students protest` (18:00:19Z), `search France budget 49.3` (18:01:16Z), `search Parcoursup` (18:01:23Z): no market on the content of the 7 December press conference, on student places or on grants. Nothing matches either claim.
- Context only (different question and deadline, not a match):
  - Polymarket "Will France pass a national budget by December 31?" — Yes 0.495 / No 0.505, volume ≈ 36,229, liquidity ≈ 1,347, closes 2026-12-31T22:59Z, read 2026-12-05T18:01Z. https://polymarket.com/event/will-france-pass-a-national-budget-by-december-31
  - Kalshi "Will France use Article 49.3 on its 2027 state budget before Jan 1, 2027?" — Yes 0.71, volume ≈ 789, closes 2027-01-01T04:59Z, read 2026-12-05T18:01Z. https://kalshi.com/markets/kxfrance493
  - Manifold "Will Prime Minister Sébastien Lecornu remain Prime Minister until the end of Macron's term?" — Yes 0.55, volume ≈ 188, liquidity 100 (very thin), closes 2027-05-13, read 2026-12-05T18:01Z. https://manifold.markets/ROB59/will-prime-minister-sebastien-lecor
  - Also returned, unrelated: Polymarket 2027 presidential-winner markets; "France declares state of emergency by December 31, 2026?"; Metaculus long-range France questions.

## Bookmakers / published models / other forecasters
- None found.

## Our earlier figures in this case: fr-social-movement-2026
Our own published morning figures; probabilities, so they belong in the signals file.
- 2026-11-06 fr-budget-1: 74% — happened (right side)
- 2026-11-06 fr-sncf-1: 9% — did not happen (right side)
- 2026-11-06 fr-strike-2: 35% — happened (wrong side)
- 2026-11-07 fr-tgvm-1: 96% — happened (right side)
- 2026-11-08 fr-acte4-count-1: range 65–622.2, centre 222 — measured 146 (inside)
- 2026-11-08 fr-acte4-route-2: 69% — did not happen (wrong side)
- 2026-11-08 fr-acte4-unions-3: 10% — did not happen (right side)
- 2026-11-10 fr-smic-boost-10: 73% — happened (right side)
- 2026-11-10 fr-strike-call-10: 39% — happened (wrong side)
- 2026-11-18 fr-strike-18: 26% — did not happen (right side)
- 2026-11-22 fr-acte6-count-22: range 43–254.2, centre 98.8 — measured 82.5 (inside)
- 2026-12-02 fr-strike-1: 76% — did not happen (wrong side)
- 2026-12-02 fr-strike-100-1: 53% — did not happen (wrong side)
Resolved yes/no claims: 11. We stated 75% on average for the side we favoured and were right 6 of 11 times (Brier 0.214; a coin scores 0.250).
On average the outcome was 5 points more often no than our figures.
