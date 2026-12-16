> Desk note (16 Dec 20:05): this file was written for the first wording of the claim (ALL FIVE bills approved on Friday, id cz-chamber-five-bills-19). After the research step the story carries two claims, both served by this file: cz-chamber-one-bill-19 — On Friday 18 December 2026 the Chamber of Deputies approves in third reading at least one of the five government bills fixed for that day: prints 98 (international cooperation in tax administration), 143 (capital markets), 218 (VAT), 279 (accounting and auditors) and 114 (carbon border adjustment mechanism). — and cz-chamber-three-bills-19 — On Friday 18 December 2026 the Chamber of Deputies approves in third reading at least three of the five government bills fixed for that day: prints 98 (international cooperation in tax administration), 143 (capital markets), 218 (VAT), 279 (accounting and auditors) and 114 (carbon border adjustment mechanism). Criterion as in the planning file: a bill counts if its final third-reading vote succeeds on 18 Dec 2026. The facts are unchanged.

# cz-chamber-five-bills-19: signals
Written 2026-12-16T18:25Z.

## Markets and platforms
- `node scripts/markets.mjs search "Czech Chamber of Deputies"` (read 2026-12-16T18:14:33Z): 40 results, all Polymarket questions on the winner of UEFA EURO 2028; nothing on the Czech parliament.
- `node scripts/markets.mjs search "Czech parliament vote December"` (read 2026-12-16T18:14:38Z): the same 40 unrelated questions.
- `node scripts/markets.mjs search "Czech VAT bill"` (read 2026-12-16T18:14:43Z): the same 40 unrelated questions.
- Nothing matched: no market, bookmaker line or forecasting-platform question on Friday's third readings was found. No published model or analyst probability was found either.

## Our earlier figures in this case: cz-chamber-obstruction
Our own published morning figures; probabilities, so they belong in the signals file.
- 2026-11-06 cz-chamber-pass-2: 67% — happened (right side)
- 2026-11-07 cz-animal-pass-1: 46% — did not happen (the event did not take place in the window) (right side)
- 2026-11-07 cz-boards-pass-1: 27% — did not happen (the event did not take place in the window) (right side)
- 2026-11-07 cz-chamber-any-1: 76% — did not happen (the event did not take place in the window) (wrong side)
- 2026-11-07 cz-conflict-first-1: 36% — did not happen (the event did not take place in the window) (right side)
- 2026-11-07 cz-maintenance-pass-2: 37% — did not happen (the event did not take place in the window) (right side)
- 2026-12-05 cz-block-4: 31% — happened (wrong side)
- 2026-12-05 cz-ukr-4: 62% — happened (right side)
Resolved yes/no claims: 8. We stated 66% on average for the side we favoured and were right 6 of 8 times (Brier 0.232; a coin scores 0.250).
On average the outcome was 10 points more often no than our figures.

(`node scripts/case-ledger.mjs cz-chamber-obstruction --before 2026-12-19 --series cz-chamber-five-bills-19`, run 2026-12-16T18:14Z.)
