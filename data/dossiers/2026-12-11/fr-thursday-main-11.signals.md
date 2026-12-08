# Signals
## Markets
Commands (read 2026-12-08T17:59:14Z–17:59:32Z):
- `node scripts/markets.mjs search ArcelorMittal nationalisation` (only unrelated Metaculus questions, e.g. on Adani Enterprises)
- `node scripts/markets.mjs search France Senate ArcelorMittal` (nothing on the bill)
- `node scripts/markets.mjs search French Senate vote December` (nothing on the bill)
- `node scripts/markets.mjs search France budget 49.3 Lecornu` (budget markets only)

Matches: none. No market or platform question on the Senate's vote on the ArcelorMittal France nationalisation bill, on its vote count or on the RN group's vote was returned by Polymarket, Kalshi, Manifold or Metaculus.

Related, NOT matching (same wider French story, different question and deadline):
- Polymarket "Lecornu out as French PM by December 31, 2026?": Yes 0.038 / No 0.962, volume $45,378, liquidity $9,915, closes 2027-01-01T04:59Z, read 2026-12-08T17:59:27Z, https://polymarket.com/event/lecornu-out-as-french-pm-by-381 — no bearing on the Senate ballot.
- Polymarket "Will France pass a national budget by December 31?": Yes 0.78 / No 0.22, volume $39,245, liquidity $2,092, closes 2026-12-31T22:59Z, read 2026-12-08T17:59:32Z, https://polymarket.com/event/will-france-pass-a-national-budget-by-december-31 — no bearing on the Senate ballot.

## Bookmakers, published models, market-implied pricing
- None found. No bookmaker line, model or published vote count for Thursday's ballot.

## Our earlier figures in this case
## Our earlier figures in this case: fr-budget-2027
Our own published morning figures; probabilities, so they belong in the signals file.
- 2026-11-19 fr-plfss-19: 74% — happened (right side)
- 2026-11-25 eu-dbp-25: 76% — happened (right side)
- 2026-11-27 fr-plfss-27: 85% — happened (right side)
- 2026-12-09 fr-plfss-493-9: 75% — pending (pending)
- 2026-12-09 fr-plfss-censure-motion-9: 62% — pending (pending)
- 2026-12-10 fr-senate-plf-against-10: 83% — pending (pending)
- 2026-12-10 fr-senate-plf-votes-10: 55% — pending (pending)
Resolved yes/no claims: 3. We stated 78% on average for the side we favoured and were right 3 of 3 times (Brier 0.049; a coin scores 0.250).
On average the outcome was 22 points more often yes than our figures.
(None of these concerns the nationalisation bill.)
