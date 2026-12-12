# fr-censure-votes-15 — signals

Written 2026-12-12T18:10Z.

## Markets and platforms
Searches run with `node scripts/markets.mjs search …` (METACULUS_TOKEN set):
- `France censure` (and in the same first run `Lecornu`, `French government no confidence`): the script did not return within 100–120 s and was killed; no output.
- `Lecornu` (read 2026-12-12T17:57:11Z): only Polymarket "Next French Presidential Election" candidate markets (e.g. "Will Sébastien Lecornu win the 2027 French presidential election?"). No match: different question.
- `censure motion France` (read 2026-12-12T17:57:38Z): unrelated results (Iran airspace, US bills, Finnish/Estonian elections). No match.
No market, platform question or bookmaker line on Monday's censure-vote counts was found; no news report read quotes a price on it.

## Our own board
- Board question `fr-government-censured` (any censure motion against the government adopted by 31 Dec 2026): related, not the same — this claim is about Monday's highest vote count. Its last figures are in data/planning (e.g. 0.11 → 0.12 on 10 Dec per data/planning/2026-12-10.json).

## Other people's estimates
- None published on vote counts. LCP 11 Dec: "Sauf coup de théâtre, le gouvernement de Sébastien Lecornu ne sera donc pas censuré" (about adoption, not count).

## Our earlier figures in this case: fr-budget-2027
- 2026-11-19 fr-plfss-19: 74% — happened (right side)
- 2026-11-25 eu-dbp-25: 76% — happened (right side)
- 2026-11-27 fr-plfss-27: 85% — happened (right side)
- 2026-12-09 fr-plfss-493-9: 75% — happened (right side)
- 2026-12-09 fr-plfss-censure-motion-9: 62% — happened (right side)
- 2026-12-10 fr-senate-plf-against-10: 83% — happened (right side)
- 2026-12-10 fr-senate-plf-votes-10: 55% — happened (right side)
- 2026-12-12 fr-493-plf-12: 85% — pending (pending)
- 2026-12-12 fr-censure-lfi-12: 47% — pending (pending)
- 2026-12-12 fr-censure-main-12: 68% — pending (pending)
Resolved yes/no claims: 7. We stated 73% on average for the side we favoured and were right 7 of 7 times (Brier 0.084; a coin scores 0.250).
On average the outcome was 27 points more often yes than our figures.
(Note: per LCP 11 Dec, fr-censure-lfi-12 got 125 (<150) and fr-censure-main-12's PS motion 172 (<175); both should resolve NO once recorded.)
