# cz-edenred-restart-27 — signals

Written 2026-12-24 19:05 CET. Searches run in /home/claude/overmorrow with METACULUS_TOKEN exported in the same shell command.

## Market searches
1. `node scripts/markets.mjs search Edenred` — read 2026-12-24T17:59:51Z — hits unrelated (Metaculus: Climeworks cost, French financial assistance programme). No match.
2. `node scripts/markets.mjs search Edenred cyberattack` — read 2026-12-24T17:59:56Z — nearest: Metaculus "Will a cyberattack disrupt power or water service for 10,000 Americans before 2028?" (no community figure through the API). Different question, deadline and settlement. No match.
3. `node scripts/markets.mjs search Czech cyberattack` — read 2026-12-24T18:00:00Z — hits unrelated (Polymarket UEFA EURO 2028 winner and the like). No match.
4. `node scripts/markets.mjs search cyberattack December 2026 outage restored` — read 2026-12-24T18:00:05Z — the same Metaculus question on US power or water service and other unrelated ones. No match.
5. `node scripts/markets.mjs search meal voucher app shutdown` — read 2026-12-24T18:00:09Z — hits unrelated (Polymarket US-Iran nuclear deal). No match.

**No market or forecasting-platform question matches this claim** in question, deadline or settlement.

## Bookmakers, published models, stated probabilities by others
None found. Edenred states the end of the shutdown as a fixed hour (27 December 22:00, via CNN Prima News) without any qualifier.

## Our earlier figures for this kind of question
### Our earlier figures for this kind of question (signals file)
We stated 67% on average for "yes" and 84% came true (Brier 0.1621). Our calls of 60% or more either way: 32, stated 76%, right 81%.

## Our earlier figures in this case
## Our earlier figures in this case: cz-portal-obcana-cyberattack
Our own published morning figures; probabilities, so they belong in the signals file.
- 2026-12-02 cz-portal-1: 87% — happened (right side)
- 2026-12-03 cz-edoklady-1: 72% — happened (right side)
- 2026-12-13 cz-mvcr-outage-13: 76% — happened (right side)
- 2026-12-14 cz-mvcr-outage-14: 52% — happened (right side)
- 2026-12-15 cz-mvcr-web-15: 60% — did not happen (wrong side)
- 2026-12-22 cz-cabinet-cyber-soldiers-22: 95% — happened (right side)
Resolved yes/no claims: 6. We stated 74% on average for the side we favoured and were right 5 of 6 times (Brier 0.124; a coin scores 0.250).
On average the outcome was 10 points more often yes than our figures.

Note: these earlier claims concerned the Interior Ministry's recovery from an attack, not a planned shutdown with an announced end. The sister case cz-orlen-cyberattack-2026 has one earlier figure: 2026-12-21 sk-orlen-reopen-21: 73% — happened.
