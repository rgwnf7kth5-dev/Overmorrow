# uk-boe-three-dissent-18 — signals

No market or published probability on the vote split was found; the entries below concern the rate decision itself (the claim this one depends on).

## Markets (`node scripts/markets.mjs search`)
Searched: "Bank of England" (read 2026-12-15T17:55:13Z), "Bank of England decision in December" (17:55:23Z), "BoE rate hike December" (17:55:34Z), "Bank Rate 4.25" (17:55:49Z, nothing relevant), "MPC vote split December" (17:56:20Z, nothing), "Bank of England dissent" (17:56:28Z), "Bank of England rate decision in December" (17:57:38Z).
- Polymarket, event "Bank of England decision in December?" (https://polymarket.com/event/bank-of-england-decision-in-december-2026), closes 2026-12-17T23:59Z, read 2026-12-15T17:57:38Z:
  - "increases interest rates by 25 bps after December 2026 meeting?" Yes 0.84 — volume $304,700, liquidity $12,874.
  - "No change" Yes 0.1495 — volume $254,012, liquidity $64,554.
  - "increases by 50+ bps" Yes 0.0005 (volume $41,695); "decreases by 25 bps" 0.0005; "decreases by 50+ bps" 0.0005.
  - Match with uk-boe-hike-18: same meeting, same day, settles on the Bank's announcement. The claim is "4.25% or higher" = the 25 bps outcome plus the 50+ outcome (0.84 + 0.0005). Good match; liquidity on the 25 bps contract is modest.
- Kalshi, "Bank of England rate decision in December" (https://kalshi.com/markets/kxcbdecisionengland), closes 2026-12-17T11:55Z, same read: "Hike 1-25bps" Yes 0.85 (volume 127,818); "Maintain current rate" 0.14 (volume 62,662); "Hike more than 25bps" 0.01; cuts 0.01 each. Same question as the claim. Kalshi prices come from the script's snapshot (liquidity shown as 0); thin last prices may be stale.
- Polymarket later meetings (context only, not this claim): February 2027 "no change" 0.505 / "+25" 0.475 (volume about $33k); March "+25" 0.355; April "+25" 0.21.
- Metaculus: nothing on the December decision.
- **No market on the vote split** (three or more votes against): none found on any platform.

## Market-implied probabilities quoted in the press
- Reuters, 10 Dec: "Financial markets are pricing in a near 90% chance the BoE moves this month" — https://www.globalbankingandfinance.com/boe-hold-rates-4-00-december-17-narrow-majority-economists/ (read 2026-12-15T17:54Z).
- Reuters, 11 Dec: markets "have been pricing in more than an 80% chance of a hike for weeks"; economists' shift is "partly due to the realisation the BoE is unlikely to surprise markets" — https://live.euronext.com/en/financial-news/boe-hike-rates-425-december-17-majority-view-flips-hold-poll (read 17:54Z).
- LSEG data, 9 Dec: "Markets now price an 85.8% chance of another quarter-point move" — https://www.mpamag.com/uk/news/general/bank-rate-decision-brokers-split-on-december-hike-as-inflation-bites/600523 (read 17:56Z).
- ING, 10 Dec: "markets are pricing an 80% chance of a December move, and policymakers have done little to talk that down" — https://think.ing.com/articles/our-latest-views-on-central-banks-december-2026/ (read 17:56Z).
- 5 Nov, right after the last decision: "pricing a 50% chance of another increase in December" — https://investinglive.com/central-banks/bank-of-england-raises-the-bank-rate-to-4-00-as-expected-in-a-9-0-vote/ (read 17:54Z).
- All of these predate the 15 Dec labour data (unemployment 4.7% vs 4.6% expected) and the 16 Dec CPI; the exchange prices above were read after the labour data.
- Barclays (Reuters, 10 Dec): a hold "would not be an unprecedented surprise – bigger market surprises have been delivered on seven occasions since 2007, but many of these were at large economic events or turning points."

## Other people's estimates
- No published model probability found. Economists' calls (facts, in the dossier): Reuters poll 11 Dec 34 of 60 for a rise; expected vote 6–3 (Reuters weekly sample, TD Securities, ING; "could even be 5-4"); Barclays 5–4 for a hold.

## Our earlier figures in this case: uk-boe-rates
Our own published morning figures; probabilities, so they belong in the signals file.
- 2026-11-06 uk-boe-hike-1: 96% — happened (right side)
- 2026-11-06 uk-boe-vote-1: 77% — did not happen (wrong side)
Resolved yes/no claims: 2. We stated 87% on average for the side we favoured and were right 1 of 2 times (Brier 0.297; a coin scores 0.250).
On average the outcome was 37 points more often no than our figures.
