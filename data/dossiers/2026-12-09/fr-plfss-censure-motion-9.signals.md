# Signals fr-plfss-censure-motion-9

Read 2026-12-06T18:03Z. Commands (token exported in the shell, not stored):
- `node scripts/markets.mjs search Lecornu 49.3` — 40 results, none on 49.3 or the PLFSS (French presidential-election contracts only).
- `node scripts/markets.mjs search France budget 2027` — 9 results, see below.
- `node scripts/markets.mjs search Lecornu censure` — 40 results, none on censure or 49.3.

## Markets found (none matches the claim's question or deadline)
- Polymarket "Will France pass a national budget by December 31?" — Yes 0.505 / No 0.495, volume about 36,320 USD, liquidity about 1,396 USD, closes 2026-12-31 — https://polymarket.com/event/will-france-pass-a-national-budget-by-december-31 — different question (state budget enacted by year end), no match.
- Kalshi "Will France enact its 2027 budget before Jan 1, 2027?" — Yes 0.49, volume 8,406 — https://kalshi.com/markets/kxfrancebudget — no match.
- Kalshi "Will France use Article 49.3 on its 2027 state budget before Jan 1, 2027?" — Yes 0.71, volume 789 (thin) — https://kalshi.com/markets/kxfrance493 — about the state budget (PLF) by 31 Dec, not the PLFSS on 8 Dec; background only.
- Manifold "Will Prime Minister Sébastien Lecornu remain Prime Minister until the end of Macron's term?" — Yes 0.55, volume 188 — https://manifold.markets/ROB59/will-prime-minister-sebastien-lecor — no match.

No market on a 49.3 on the PLFSS on 8 Dec or on a censure motion that day. No bookmaker prices or published model probabilities found in the pages read.

## Our own board (related, not the same outcome)
- `fr-49-3-budget-2027` (49.3 on the STATE budget by 31 Dec; PLFSS does not count) and `fr-government-censured` (censure adopted by 31 Dec) in data/watchlist.json — different outcomes; see their histories there.

## Our earlier figures in this case
## Our earlier figures in this case: fr-budget-2027
Our own published morning figures; probabilities, so they belong in the signals file.
- 2026-11-19 fr-plfss-19: 74% — happened (right side)
- 2026-11-25 eu-dbp-25: 76% — happened (right side)
- 2026-11-27 fr-plfss-27: 85% — happened (right side)
Resolved yes/no claims: 3. We stated 78% on average for the side we favoured and were right 3 of 3 times (Brier 0.049; a coin scores 0.250).
On average the outcome was 22 points more often yes than our figures.
