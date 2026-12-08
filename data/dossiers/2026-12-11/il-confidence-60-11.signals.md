# Signals
## Markets
Commands (read 2026-12-08T17:54:50Z–17:57:12Z):
- `node scripts/markets.mjs search Eisenkot government`
- `node scripts/markets.mjs search Knesset confidence vote`
- `node scripts/markets.mjs search Netanyahu prime minister December`
- `node scripts/markets.mjs search Israel government sworn in`
- `node scripts/markets.mjs search Vote of confidence in Knesset`
- `node scripts/markets.mjs search Next Israeli government formed by`
- `node scripts/markets.mjs search Eizenkot sworn in`
- `node scripts/markets.mjs search Knesset votes in favor`

Matches:
- Polymarket, event "How many Knesset members will vote for the new Israeli government?" (https://polymarket.com/event/how-many-knesset-members-vote-for-new-israeli-government), read 2026-12-08T17:56:58Z, closes 2027-03-01: fewer than 48: 0.2025; 48–50: 0.178; 51–53: 0.175; 54–56: 0.17; 57–59: 0.315; 60–62: 0.229; 63–65: 0.22; 66–68: 0.245; 69–71: 0.21; 72 or more: 0.0575; no vote by 28 Feb: 0.08. Volume $120–320 per line (the "no vote" line $2,977), liquidity $300–1,235 per line. NOT USABLE as a price: the lines sum to about 2.08, i.e. these are unfilled opening quotes, not traded prices. The buckets also cut at 59/60, which matches the threshold of this claim, but the market has no date condition (any vote by 28 Feb 2027).
- Polymarket, event "How many Knesset members will abstain or not vote on the new Israeli government?" (https://polymarket.com/event/how-many-knesset-members-abstain-or-not-vote-new-israeli-government), read 17:56:58Z: 0: 0.355; exactly 1: 0.335; exactly 2: 0.195; exactly 3: 0.3245; exactly 4: 0.115; 5–6: 0.1085; 7–9: 0.3115; 10 or more: 0.41 — same defect (sums to about 2.15; volume $136–240 per line).
- Polymarket, event "Next Israeli government formed by...?" (https://polymarket.com/event/next-israeli-government-formed-by), read 2026-12-08T17:57:02Z:
  - by December 9: Yes 0.0105 (volume $20,937, liquidity $16,874)
  - **by December 10: Yes 0.495 / No 0.505** (volume $24,081, liquidity $25,466, closes 2026-12-11T04:59Z) — CLOSE MATCH to the main claim: a government is "formed" when the Knesset approves it, and the only government on the table is Eisenkot's. Differences: the settlement rules were not readable through the script; the market's day ends at 23:59 US Eastern (06:59 on 11 Dec in Jerusalem), seven hours after our window; it would also count a different government, which is not a live possibility this week.
  - by December 11: Yes 0.52 (volume $47,048, liquidity $29,205)
  - by December 12: Yes 0.60 (volume $16,840, liquidity $26,352)
  - by December 15: Yes 0.93 (volume $407,717, liquidity $33,261) — one day after the legal deadline of 14 Dec
  - by December 31: Yes 0.945 (volume $401,915); by February 28, 2027: 0.95; by June 30, 2027: 0.959
  - Reading: the market puts most of its doubt on the DAY (about half for Thursday or earlier), not on the eventual approval (0.93 by 15 Dec).
- Polymarket "Vote of confidence in Knesset by December 31?": Yes 0.9575 (volume $17,393, liquidity $8,426), read 17:56:58Z, https://polymarket.com/event/vote-of-confidence-in-knesset-by-december-31 — partial (later deadline; a vote held, not necessarily won).
- Polymarket "Vote of confidence passes in Knesset by December 31?": Yes 0.94 (volume $10,780, liquidity $15,326), read 17:56:58Z, https://polymarket.com/event/vote-of-confidence-passes-in-knesset-by-december-31 — partial (same outcome, deadline 31 Dec instead of 10 Dec).
- Polymarket "Will Gadi Eizenkot be the next Prime Minister of Israel?": Yes 0.9415–0.9425 (volume $14.4m, liquidity $120,919), read 17:55:01Z–17:57:06Z, https://polymarket.com/event/who-will-be-the-next-prime-minister-of-israel-after-the-next-election — partial (no date). Netanyahu: 0.047.
- Manifold "Will Israel's new government be sworn in by December 11, 2026?": 0.45 (volume 370, liquidity 100 — play money, very thin), read 17:56:58Z, https://manifold.markets/AngelR/will-israels-new-government-be-swor-6nz8ZUU8I9 — partial (one day longer).
- Kalshi, Metaculus: no matching question returned by any of the searches.

## Bookmakers, published models, market-implied pricing
- Bookmaker odds: none found in any report read.
- Published models or vote counts by analysts: none with a number. Ynet's scenario article (https://www.ynetnews.com/article/rjyhqongxg, 7 Dec) lists outcomes without likelihoods and calls the 47–54 defeat scenario "not expected to materialize".

## Our earlier figures in this case: il-coalition
Our own published morning figures; probabilities, so they belong in the signals file.
- 2026-11-11 il-speaker-11: 3% — did not happen (the event did not take place in the window) (right side)
- 2026-11-11 il-speaker-request-11: 46% — happened (wrong side)
- 2026-11-18 il-speaker-18: 92% — happened (right side)
- 2026-11-18 il-speaker-67-18: 11% — did not happen (right side)
- 2026-11-30 il-utj-30: 37% — did not happen (the event did not take place in the window) (right side)
- 2026-12-02 il-coalition-1: 20% — happened (wrong side)
- 2026-12-02 il-coalition-2: 6% — did not happen (right side)
- 2026-12-07 il-eisenkot-ext-7: 50% — did not happen (right side)
- 2026-12-07 il-eisenkot-gov-7: 45% — happened (wrong side)
Resolved yes/no claims: 9. We stated 75% on average for the side we favoured and were right 6 of 9 times (Brier 0.183; a coin scores 0.250).
On average the outcome was 10 points more often yes than our figures.
