# Signals
## Markets
Commands (read 2026-12-07T18:02Z): `node scripts/markets.mjs search Fed dissent December`; `node scripts/markets.mjs search dissent December Fed meeting`
- Polymarket, "Will no one dissent the December Fed decision?" — Yes 0.655 / No 0.345, volume $49.5k, liquidity $3.7k, closes 2026-12-10T04:59Z, read 2026-12-07T18:02Z — https://polymarket.com/event/how-many-dissent-at-the-december-fed-meeting-20260730000304473 — exact, inverse: "No" (0.345) = at least one dissent; same meeting, settles on the statement. Other buckets: one 0.1935 ($13.8k), two 0.079 ($11.9k), three 0.0175, four or more 0.013.
- Kalshi KXFOMCDISSENTCOUNT-26DEC, "How many dissenting votes at the December Fed meeting?" — 0: 0.63 (bid 0.62 / ask 0.64, volume $35.3k); 1: 0.24; 2: 0.10; 3: 0.04; 4: 0.05; 5: 0.04 (thin) — closes 2026-12-09T18:59Z — https://kalshi.com/markets/kxfomcdissentcount — exact, inverse: 1 − 0.63 = 0.37 for at least one dissent.
- Kalshi KXFEDCOMBO-26DEC: "25bp hike AND dissents 0" 0.62 (bid 0.62 / ask 0.65, volume $110k); "25bp hike AND dissents >0" 0.37 ($23.9k); "No change AND dissents >0" 0.03; "No change AND 0" 0.01 — https://kalshi.com/markets/kxfedcombo — partial: joint with the size of the move.
- Kalshi KXFEDDISSENT-26DEC, "Who will dissent at the December 2026 FOMC meeting?": Waller 0.22 ($4.6k), Cook 0.16, Bowman 0.14, Kashkari 0.10, Powell 0.08, Logan 0.06, Jefferson 0.05, Barr 0.04, Paulson 0.04, Hammack 0.02, Williams 0.01, Warsh 0.01 — https://kalshi.com/markets/kxfeddissent — related (per-name; thin).
- Spread of the implied chance of at least one dissent: 0.345–0.37; all these books are small (under $120k).
## Bookmakers, published models, market-implied pricing
- No bookmaker line or published model on the vote split found. Analysts' wording only (ABN AMRO: "multiple hawkish dissents are likely" if little guidance; ING: "there may be dissent"; Scotiabank: Waller "may dissent, but he may swing back") — see dossier.
## Our earlier figures in this case
None.

(Outside the ledger: edition 2026-10-29, us-fed-dissent-28, our figure 0.75; outcome 10 – 2, i.e. yes.)
