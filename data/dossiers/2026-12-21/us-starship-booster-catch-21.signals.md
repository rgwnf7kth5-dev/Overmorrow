# us-starship-booster-catch-21 — signals

Claim: after a liftoff on Sun 20 Dec 2026 (CST), the Flight 16 Super Heavy booster is caught by the tower at Starbase (NO if no liftoff that day). Written Fri 18 Dec 2026, 19:25 CET. Depends on us-starship-liftoff-21 (date markets are in that signals file: Sunday launch ≈ 0.50 on Kalshi "before Dec 21", 0.525 on Polymarket "by December 20").

## Market searches (run in /home/claude/overmorrow after sourcing env.sh)
1. `node scripts/markets.mjs search "Starship"` — read 2026-12-18T17:58:28Z
2. `node scripts/markets.mjs search "Starship Flight 16"` — read 2026-12-18T17:58:31Z
3. `node scripts/markets.mjs search "SpaceX Starship launch December"` — read 2026-12-18T17:58:35Z
4. `node scripts/markets.mjs search "Starship booster catch"` — read 2026-12-18T17:58:40Z
5. `node scripts/markets.mjs search "Super Heavy catch"` — read 2026-12-18T17:58:43Z

### Catch markets (all are on the catch whenever Flight 16 flies, not on Sunday) 
| Platform | Exact question | Price (Yes) | Volume / liquidity | Closes (UTC) | Match? |
|---|---|---|---|---|---|
| Polymarket | Will the chopsticks catch SpaceX Starship Flight Test 16 Super Heavy booster? | 0.755 | vol 743 / liq 1,166 | 2027-07-01T03:59Z | Conditional on Flight 16 flying at any date; **not** tied to Sunday. Thin. https://polymarket.com/event/spacex-starship-flight-test-16 |
| Kalshi | Will SpaceX chopsticks catch Flight 16 Super Heavy booster before Jan 1, 2028? | 0.75 | vol 494 | 2028-01-01T04:59Z | Same caveat; very thin. https://kalshi.com/markets/kxstarshipcatch |
| Manifold | Will SpaceX successfully catch the Super Heavy booster during Starship Flight 16? | 0.64 | vol 69 (play money) | 2027-03-30 | Same caveat; negligible volume |
| Manifold | Will SpaceX attempt to catch the Super Heavy booster during Starship Flight 16? | 0.875 | vol 134 (play money) | 2027-03-30 | Attempt, not success |
| Manifold | Double Catch on Starship Flight 16 | 0.52 | vol 950 (play money), liq 1,000 | 2027-01-31 | Booster and ship; not Sunday-bound |
| Polymarket | Will the SpaceX Starship Flight Test 16 Super Heavy booster explode? | 0.435 | vol 120 / liq 261 | 2027-07-01 | Related (loss), negligible volume; settlement wording not checked |
| Polymarket | Will the chopsticks catch the Starship for … Flight Test 16? | 0.81 | vol 791 | 2027-07-01 | Ship, not booster |
| Kalshi | … catch Flight 16 Starship upper stage before Jan 1, 2028? | 0.78 | vol 412 | 2028-01-01 | Ship, not booster |
| Manifold | What % of Starship Stages will be caught during flights 16-25 | 0.62 | vol 301 | 2028-12-31 | Background only |

No market asks for launch **and** booster catch on Sun 20 Dec. A combination would need the Sunday-launch price (≈0.50, see liftoff signals) and the conditional catch price (≈0.75); these markets are thin and not independent, and their product is not a market price.

## Published probabilities / other stated chances
- None found. NWS forecast for Sunday (precipitation chance) is recorded in us-starship-liftoff-21.signals.md.

## Our earlier figures in this case
## Our earlier figures in this case: spacex-starship-2026
Our own published morning figures; probabilities, so they belong in the signals file.
- 2026-11-15 starship-booster-catch-15: 43% — did not happen (right side)
- 2026-11-15 starship-launch-15: 68% — happened (right side)
- 2026-11-15 starship-ship-catch-15: 13% — happened (wrong side)
Resolved yes/no claims: 3. We stated 71% on average for the side we favoured and were right 2 of 3 times (Brier 0.348; a coin scores 0.250).
On average the outcome was 25 points more often yes than our figures.
