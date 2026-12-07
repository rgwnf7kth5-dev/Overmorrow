# Signals
## Markets
Commands (read 2026-12-07T18:00Z–18:01Z): `node scripts/markets.mjs search nvidia 10-Q`; `node scripts/markets.mjs search nvidia filing deadline`; `node scripts/markets.mjs search nvidia material weakness`; `node scripts/markets.mjs search nvidia delisted nasdaq`; `node scripts/markets.mjs price polymarket:nvidia-nvda-files-q3-fy27-10-q-by-december-9-2026`
- Polymarket, "Will NVIDIA (NVDA) file its Q3 FY27 10-Q by December 9, 2026?": Yes 0.70 / No 0.30, volume $5,496, liquidity $2,077, closes 2026-12-10T04:59Z (23:59 ET on 9 Dec), read 2026-12-07T18:01:10Z — https://polymarket.com/event/when-will-nvidia-nvda-file-its-q3-10-q . Match with nvidia-10q-filed-10: same question and date; PARTIAL on settlement, because the market's resolution rules could not be read (the page prints only headings), so it is not known whether it settles on the EDGAR filing date or on any acceptance up to 23:59 ET; the two differ only for a filing accepted between 17:30 and 23:59 ET on 9 Dec. Thin market. For nvidia-10q-weakness-10: not a match (says nothing about Item 4).
- Same event, other dates (read 2026-12-07T18:00:29Z): by 4 Dec 0.339 (stale; not filed), by 16 Dec 0.85 (vol $6,081), by 23 Dec 0.875 (vol $7,014), by 31 Dec 0.895 (vol $4,678), by 31 Jan 2027 0.9435 (vol $2,330). Partial: later deadlines.
- Polymarket "Another NVIDIA board member announced resignation or removal by December 15 / December 31, 2026?" 0.075 / 0.155 (vol $316,684 for 31 Dec): different question.
- Metaculus, Manifold: nothing on the filing (unrelated Nvidia questions only).
## Bookmakers, published models, market-implied pricing
- None found. (Qualitative only: D.A. Davidson's Gil Luria called the delay "most likely" a matter of added disclosures, Reuters via The Standard, https://www.thestandard.com.hk/finance/article/350521/Nvidia-delays-quarterly-filing-as-board-probes-CEO-Huang-export-control-practices , read 2026-12-07T18:01:29Z.)
## Our earlier figures in this case
## Our earlier figures in this case: nvidia-huang-spy-affair
Our own published morning figures; probabilities, so they belong in the signals file.
- 2026-11-12 nvidia-huang-brief-12: 8% — did not happen (right side)
- 2026-11-12 nvidia-huang-ceo-12: 1% — did not happen (right side)
- 2026-11-12 nvidia-huang-letter-12: 53% — did not happen (wrong side)
- 2026-11-18 nvda-guide-18: 54% — happened (right side)
- 2026-11-18 nvda-rev-18: range 103.74–119.62, centre 111.56 — measured 115.8 (inside)
Resolved yes/no claims: 4. We stated 75% on average for the side we favoured and were right 3 of 4 times (Brier 0.125; a coin scores 0.250).
On average the outcome was 4 points more often no than our figures.
