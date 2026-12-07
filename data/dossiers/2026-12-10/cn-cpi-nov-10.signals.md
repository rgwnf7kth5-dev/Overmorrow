# Signals
## Markets
Commands (read 2026-12-07T18:02–18:03Z): `node scripts/markets.mjs search China CPI November`; `node scripts/markets.mjs search China inflation`; `node scripts/markets.mjs search China PPI`; `node scripts/markets.mjs search China producer prices`
- Polymarket, event "November Inflation China - Annual" (https://polymarket.com/event/november-inflation-china-annual-20261209), closes 2026-12-09T01:30Z, read 2026-12-07T18:03Z. Same release and same figure as the claim (NBS November CPI y/y), in buckets; partial match only because the claim is an interval, not one bucket. Buckets returned by the search:
  - "≤0.4%": Yes 0.335 (volume about USD 19.3k, liquidity about USD 0.7k)
  - "between 0.5% and 0.6%": Yes 0.585 (volume 15.1k, liquidity 0.5k)
  - "between 0.7% and 0.8%": Yes 0.106 (volume 5.4k, liquidity 1.0k)
  - "between 0.9% and 1.0%": Yes 0.0045 (volume 2.4k, liquidity 1.7k)
  - "at least 1.1%": Yes 0.003 (volume 3.4k, liquidity 1.5k)
  - Sum of the listed buckets 1.03; thin books.
- Polymarket, event "November Inflation China - Monthly" (https://polymarket.com/event/november-inflation-china-monthly-20261209), closes 2026-12-09T01:30Z, read 2026-12-07T18:03Z: "≤0.0%" Yes 0.9855 (volume 20.4k, liquidity 0.7k); "0.1%" 0.0015; "0.2%" 0.0015; "0.3%" 0.005; "≥0.4%" 0.016. Different quantity (month on month): partial.
- Polymarket "China Annual Inflation 2026" between 0.6% and 1.0%: Yes 0.49 (volume 54.9k), closes 2027-01-10: different question.
- Nothing on the producer price index on any platform (searches returned only unrelated China questions). Metaculus, Manifold, Kalshi: no matching question returned.
## Bookmakers, published models, market-implied pricing
- None found.
## Our earlier figures in this case
## Our earlier figures in this case: cn-cpi
Our own published morning figures; probabilities, so they belong in the signals file.
- 2026-11-10 cn-cpi-oct-10: range 0.336–1.286, centre 0.796 — measured 0.7 (inside)
