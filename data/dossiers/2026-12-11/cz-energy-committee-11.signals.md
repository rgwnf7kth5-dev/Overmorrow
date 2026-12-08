# Signals
## Markets
Commands (read 2026-12-08T17:57:06Z to 17:57:16Z):
- `node scripts/markets.mjs search Czech energy act`
- `node scripts/markets.mjs search Czech electricity price regulation`
- `node scripts/markets.mjs search Czech Chamber of Deputies committee`
- No match. Each command returned only Polymarket contracts of "UEFA EURO 2028: Winner" (e.g. "Will Czech Republic win the UEFA EURO 2028?", closes 2028-07-24, https://polymarket.com/event/uefa-euro-2028-winner-20260720162754434) — unrelated to the claim (different question, deadline and settlement). Nothing from Kalshi, Manifold or Metaculus was returned.
## Bookmakers, published models, market-implied pricing
- None found.
## Related forecast-board question (our own figures, different question and deadline)
- cz-energy-act-price-regulation (data/watchlist.json): "Will the Chamber of Deputies pass in third reading, by 31 March 2027, the government's amendment to the Energy Act…?" — history: 2026-11-09 37%, 2026-11-16 44%, 2026-11-23 44%, 2026-11-27 72% (after the first reading and the 15-day period), 2026-12-04 71%. It concerns final passage by 31 Mar 2027, not Thursday's committee step; read 2026-12-08T17:52Z.
## Our earlier figures in this case
- None. `node scripts/case-ledger.mjs cz-energy-act-2026 --before 2026-12-11 --series cz-energy-committee-11` (run 2026-12-08T17:58Z): "No earlier claim of this case in our editions."
