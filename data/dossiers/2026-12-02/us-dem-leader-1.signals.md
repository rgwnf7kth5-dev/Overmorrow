# us-dem-leader-1 — signals
Read at 2026-11-29T17:57:31Z–17:57:41Z (also covers us-dem-leader-37-1)

## Markets
- `node scripts/markets.mjs search Schumer Democratic leader` (read 2026-11-29T17:57:31Z):
  - Kalshi "How many votes will Schumer get on the first Senate leader ballot?" (https://kalshi.com/markets/kxschumervotes, closes 2027-01-03T04:59Z): at least 24 → 0.96 (bid 0.95/ask 0.96, vol 38,408); at least 28 → 0.91 (vol 12,862); at least 32 → 0.84 (vol 10,031); **at least 36 → 0.61** (vol 26,446); at least 40 → 0.29 (vol 16,729); at least 44 → 0.07; at least 48 → 0.06; at least 52 → 0.03. No 37 rung; linear interpolation between 36 and 40 gives about 0.53 for "at least 37" (our arithmetic, not a market price). Question is the first-ballot count — matches us-dem-leader-37-1 in substance; deadline later (Jan 2027) and settlement rules not read, so a late-reported tally could still settle Kalshi but leave our claim pending.
  - Kalshi "at least 28 votes" 0.91 is the nearest proxy for the main claim (majority of 55 on the first ballot); it is stricter than our claim (Schumer could be elected on a later ballot).
  - Kalshi "elected by voice vote or acclamation" 0.03 (vol 7,766); "at least 1 vote for neither Schumer nor Van Hollen" 0.36; "at least 3" 0.21; "at least 5" 0.13.
  - Manifold "Will Chuck Schumer stop being Senate Democratic Leader before the end of 2026?" 0.099 (liq 300) — different question.
- `node scripts/markets.mjs search Senate majority leader 2027` (read 2026-11-29T17:57:36Z):
  - Kalshi "Who will win the U.S. Senate Majority Leader election for the 120th Congress?" (https://kalshi.com/markets/kxsenmaj): Schumer 0.93 (vol 3.18m), Van Hollen 0.07 (vol 2.41m), Schatz 0.01, Slotkin 0.01. Closes 2028-01-03; question is who becomes majority leader, not the 1 Dec caucus vote — close in substance, different deadline (a postponed vote would not settle it NO).
  - Polymarket "Will Chuck Schumer be the next Senate Majority Leader?" 0.925 (vol 1.31m, liq 124.6k); Van Hollen 0.068 (liq 138.7k) — https://polymarket.com/event/next-senate-majority-leader-485. Same caveat on deadline.
- `node scripts/markets.mjs search Schumer votes` (read 2026-11-29T17:57:41Z):
  - Polymarket "39 or more votes for Chuck Schumer for Senate Democratic Leader?" 0.41 (vol 2,224, liq 11.5k) — https://polymarket.com/event/how-many-votes-will-chuck-schumer-get-for-senate-democratic-leader. Consistent with the Kalshi ladder.
  - Manifold "Will Chuck Schumer lead the Senate Democrats after the 2026 elections?" 0.921 (liq 1,250).

## Bookmakers / published models
- None found in news reports read. A Newsweek article titled about Schumer's chances of defeat (https://www.newsweek.com/chuck-schumer-odds-of-defeat-by-van-hollen-as-mark-ruffalo-issues-call-to-action-12771744) appeared in search results; not opened.

## Our earlier figures in this case
None (new case "us-senate-dem-leader"; case-ledger: "No earlier claim of this case in our editions").
