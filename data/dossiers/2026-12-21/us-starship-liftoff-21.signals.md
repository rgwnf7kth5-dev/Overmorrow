# us-starship-liftoff-21 — signals

Claim: Starship Flight 16 lifts off from Starbase on Sun 20 Dec 2026 (00:00–23:59 CST = 06:00 UTC 20 Dec – 05:59 UTC 21 Dec). Written Fri 18 Dec 2026, 19:20 CET.

## Market searches (run in /home/claude/overmorrow after sourcing env.sh)
1. `node scripts/markets.mjs search "Starship"` — read 2026-12-18T17:58:28Z, 40 hits
2. `node scripts/markets.mjs search "Starship Flight 16"` — read 2026-12-18T17:58:31Z, 27 hits
3. `node scripts/markets.mjs search "SpaceX Starship launch December"` — read 2026-12-18T17:58:35Z, 30 hits
4. `node scripts/markets.mjs search "Starship booster catch"` — read 2026-12-18T17:58:40Z, 22 hits
(5. `"Super Heavy catch"` — read 2026-12-18T17:58:43Z, 22 hits, same markets)

### Matching or near-matching markets
| Platform | Exact question | Price (Yes) | Volume / liquidity | Closes (UTC) | Match? |
|---|---|---|---|---|---|
| Kalshi | Will SpaceX launch another Starship before Dec 21, 2026? | 0.50 | vol 4,841.50 | 2026-12-21T05:59Z | **Best match**: closes 23:59 CST Sun 20 Dec; a launch before then can only be on Sun 20 Dec (the Dec 20 market sits at 0.01, nothing launches Sat). Thin. |
| Polymarket | Will SpaceX Starship Flight Test 16 launch by December 20, 2026? | 0.525 (No 0.475) | vol 9,925.57 / liq ~2,030 | 2026-12-21T04:59Z (23:59 ET = 22:59 CST) | **Matches in practice**: deadline one hour before ours, but the launch window ends 16:15 CST. Settlement source not checked. https://polymarket.com/event/spacex-starship-flight-test-16 |
| Kalshi | Will SpaceX launch another Starship before Dec 20, 2026? | 0.01 | vol 13,719.77 | 2026-12-20T04:59Z | No (before Sunday) |
| Polymarket | … Flight Test 16 launch by December 21, 2026? | 0.795–0.80 | vol 4,427 / liq ~1,450–1,500 | 2026-12-22T04:59Z | No (includes Monday backup) |
| Kalshi | … another Starship before Dec 24, 2026? | 0.87 | vol 4,919.12 | 2026-12-24T04:59Z | No (includes 21–22 Dec backups) |
| Polymarket | … Flight Test 16 launch by December 31, 2026? | 0.905 | vol 11,083.82 / liq ~2,880–3,070 | 2027-01-01T04:59Z | No |
| Kalshi | … another Starship before Jan 1, 2027? | 0.89 | vol 50,351.17 | 2027-01-01T04:59Z | No |
| Manifold | Will SpaceX launch Starship Flight 16 before 2027? | 0.89 | vol 2,146 (play money) | 2026-12-31 | No |
| Polymarket | … Flight Test 16 launch by January 31, 2027? | 0.9675 | vol 3,929 | 2027-02-01T04:59Z | No |

Reading the curve: Sun ≈ 0.50–0.525; by Mon ≈ 0.80; by 22–23 Dec (Kalshi before Dec 24) ≈ 0.87; by year-end ≈ 0.89–0.905.

Other Starship markets found (not relevant to the date): Polymarket "How many SpaceX Starship launches reach space in 2026?" (5–6 at 0.87, vol 135,995); Kalshi exactly-5-reach-space 0.86; Polymarket "SpaceX Starship fully reusable before 2027?" 0.415 (vol 143,933); Starship Florida launch in 2026 0.0025–0.01.

## Published probabilities / other stated chances
- Fox Weather article (10 Dec) is built around prediction markets on Flight 16's date — https://www.foxweather.com/earth-space/starship-flight-16-countdown-spacex-rapid-turnaround-texas-kalshi (published 2026-12-10T15:09-05:00, read 2026-12-18T17:55Z); the market figures themselves did not come through in the scripted text; written when the earliest date was 16 Dec (now outdated).
- NWS Brownsville point forecast for Starbase area (issued 11:56 CST 18 Dec, read 2026-12-18T17:57Z) — https://forecast.weather.gov/MapClick.php?lat=25.997&lon=-97.157&unit=0&lg=english&FcstType=text&TextType=1 "Sunday: Showers, mainly before noon. ... Chance of precipitation is 80%." "Sunday Night: A 40 percent chance of showers, mainly before midnight." (Daytime figure covers the whole day; the launch window is 15:00–16:15.) No SpaceX launch-weather "% favorable" figure for Flight 16 found.
- No published model found.

## Our earlier figures in this case
## Our earlier figures in this case: spacex-starship-2026
Our own published morning figures; probabilities, so they belong in the signals file.
- 2026-11-15 starship-booster-catch-15: 43% — did not happen (right side)
- 2026-11-15 starship-launch-15: 68% — happened (right side)
- 2026-11-15 starship-ship-catch-15: 13% — happened (wrong side)
Resolved yes/no claims: 3. We stated 71% on average for the side we favoured and were right 2 of 3 times (Brier 0.348; a coin scores 0.250).
On average the outcome was 25 points more often yes than our figures.
