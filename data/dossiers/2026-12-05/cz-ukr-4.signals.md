# cz-ukr-4 — signals

## Markets (node scripts/markets.mjs search, METACULUS_TOKEN set in the shell only)
- `node scripts/markets.mjs search Czech Ukrainian refugees` (read 2026-12-02T17:55:48Z): nothing matches — results were unrelated UEFA EURO 2028 winner markets (e.g. "Will Norway win the UEFA EURO 2028?", Yes 0.058, volume ~20.5k). Question, deadline and settlement do not match.
- `node scripts/markets.mjs search Czech temporary protection` (read 2026-12-02T17:55:52Z): nothing matches (same unrelated EURO 2028 list).
- `node scripts/markets.mjs search Czech parliament` (read 2026-12-02T17:55:56Z): nothing matches (same unrelated list).

## Bookmakers / published models / other forecasters
- None found. No news report quoting odds on this vote.

## Our earlier figures in this case: cz-chamber-obstruction
Our own published morning figures; probabilities, so they belong in the signals file.
- 2026-11-06 cz-chamber-pass-2: 67% — happened (right side)
- 2026-11-07 cz-animal-pass-1: 46% — did not happen (the event did not take place in the window) (right side)
- 2026-11-07 cz-boards-pass-1: 27% — did not happen (the event did not take place in the window) (right side)
- 2026-11-07 cz-chamber-any-1: 76% — did not happen (the event did not take place in the window) (wrong side)
- 2026-11-07 cz-conflict-first-1: 36% — did not happen (the event did not take place in the window) (right side)
- 2026-11-07 cz-maintenance-pass-2: 37% — did not happen (the event did not take place in the window) (right side)
Resolved yes/no claims: 6. We stated 66% on average for the side we favoured and were right 5 of 6 times (Brier 0.206; a coin scores 0.250).
On average the outcome was 32 points more often no than our figures.
