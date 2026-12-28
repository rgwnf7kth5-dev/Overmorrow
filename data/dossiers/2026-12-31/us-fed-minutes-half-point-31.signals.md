# us-fed-minutes-half-point-31 — signals

Written 2026-12-28 19:03 CET (18:03Z).

## Market searches
Commands (read times UTC, 28 December 2026): `node scripts/markets.mjs search Fed January` (17:57:00), `… search Fed decision` (17:57:05), `… search FOMC` (17:57:09), `… search FOMC minutes` (first read 17:55:48), `… search Fed minutes` (first read 17:55:56).
None of the listings read for these searches is a market on the text of the December minutes. NO MATCHING MARKET. The listings of "Fed January" and "Fed decision" were read; the 40 titles returned by each of the other three were searched again at 18:00Z for the words minutes, participants and FOMC, with no hit.

Nearest markets, all on later decisions (question, deadline and settlement all differ from the claim):
- Polymarket "Will the Fed increase interest rates by 25 bps after the January 2027 meeting?" Yes 0.875, volume 7,799,622, liquidity 794,116, closes 2027-01-28T04:59Z, https://polymarket.com/event/fed-decision-in-january-20260729233815502 — does not match.
- Polymarket "Will there be no change in Fed interest rates after the January 2027 meeting?" Yes 0.105, volume 6,294,296, liquidity 788,714, same page — does not match.
- Polymarket "Will the Fed increase interest rates by 50+ bps after the January 2027 meeting?" Yes 0.0075, volume 4,321,587, liquidity 469,789, same page — does not match.
- Kalshi "Will the Federal Reserve Hike rates by 25bps at their January 2027 meeting?" 0.89, volume 2,699,445, liquidity not given, closes 2027-01-27T18:59Z, https://kalshi.com/markets/kxfeddecision — does not match. "Hike rates by 0bps" 0.11 (volume 1,859,031); "Hike rates by >25bps" 0.02 (volume 1,010,519).
- Polymarket "Will the Fed increase interest rates by 25 bps after the March 2027 meeting?" Yes 0.625, volume 485,863, liquidity 126,837, https://polymarket.com/event/fed-decision-in-march-2027 — does not match.
- Polymarket "Will the Fed hike-hike-hike in the next three decisions (Dec-Jan-Mar)?" Yes 0.555, volume 97,503, liquidity 41,367, https://polymarket.com/event/fed-decisions-dec-mar — does not match.
- Polymarket "Will no one dissent the January Fed decision?" Yes 0.635, volume 23,892, liquidity 5,885, https://polymarket.com/event/how-many-dissent-at-the-january-fed-meeting-20260730001232359 — does not match.

## Pricing and expectations as reported
- Newsquawk, 24 December: "markets currently pricing a c. 85% chance of a January hike"; "61.3bps of hikes are seen by September 2027, with just 57bps priced by November" — https://www.newsquawk.com/headlines/primer-fomc-minutes-due-wednesday-december-30th-at-1900gmt1400est (read 17:55Z)
- Reuters via Kitco, 24 December: markets price "at least two more such hikes in 2027, according to LSEG data", including one at the end of January — https://www.kitco.com/news/off-the-wire/2026-12-24/wall-st-week-ahead-investors-eye-fed-minutes-close-out-volatile-us (read 17:56Z)
- The desk's sweep notes about 85% (Kiplinger citing CME FedWatch) and 80–85% (Kalkine) for a January rise; these two pages were not opened by this agent.
- MUFG, 9 December, against that: "We expect the Fed to stay on hold for the first half of next year"; "a March hike is still possible" — https://mufgresearch.com/rates/december-2026-fomc-recap/ (read 17:55Z)
- October minutes on market pricing then: "high probabilities assigned to a 25 basis point hike by year-end and two more by the summer of 2027" — https://www.federalreserve.gov/monetarypolicy/fomcminutes20261028.htm
- No published probability for a mention of a half-point step in the minutes was found.

Use: a high price for a January rise says that further rises are widely expected; it does not say which quantity word the minutes use.

## Our earlier figures for this kind of question
### Our earlier figures for this kind of question (signals file)
We stated 79% on average for "yes" and 81% came true (Brier 0.1539). Our calls of 60% or more either way: 27, stated 84%, right 85%.

## Our earlier figures in this case: us-fed-rates
Our own published morning figures; probabilities, so they belong in the signals file.
- 2026-12-10 us-fed-dots-10: 84% — happened (right side)
- 2026-12-10 us-fed-hike-25-10: 99% — happened (right side)
- 2026-12-10 us-fed-unanimous-10: 64% — happened (right side)
Resolved yes/no claims: 3. We stated 82% on average for the side we favoured and were right 3 of 3 times (Brier 0.052; a coin scores 0.250).
On average the outcome was 18 points more often yes than our figures.
