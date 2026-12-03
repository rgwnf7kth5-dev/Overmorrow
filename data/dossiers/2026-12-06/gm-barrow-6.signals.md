# gm-barrow-6 — signals
Claim: Adama Barrow wins the Gambian presidential election held on 5 December 2026 (IEC declaration; NO if the vote is postponed beyond 5 Dec).
Written: 2026-12-03T17:58:00Z

## Markets
Searches (METACULUS_TOKEN exported in the shell):
- `node scripts/markets.mjs search Gambia presidential election` — no results printed
- `node scripts/markets.mjs search Barrow Gambia` — no results printed
- `node scripts/markets.mjs search Gambia Darboe` — no results printed
- `node scripts/markets.mjs search Gambia` — hits below (read 2026-12-03T17:53:21Z)
- `node scripts/markets.mjs search Adama Barrow` — same Polymarket market
- `node scripts/markets.mjs price polymarket:will-adama-barrow-win-the-2026-gambian-presidential-election` — read 2026-12-03T17:53:39Z

| Source | Market | Price (Yes) | Volume / liquidity | Closes | Matches claim? |
|---|---|---|---|---|---|
| Polymarket | "Will Adama Barrow win the 2026 Gambian presidential election?" https://polymarket.com/event/gambia-presidential-election-winner | 0.90 (No 0.10) | vol $20,649 / liq $43,691 | 2026-12-05T23:59Z | Question yes (winner of this election). Deadline/settlement differ only on postponement: our claim is NO if the vote does not take place on 5 Dec; the Polymarket market would presumably still resolve on a later 2026 vote (rules text not read). |
| Polymarket | Darboe win (same event) | 0.06 | vol $5,287 / liq $42,253 | 2026-12-05T23:59Z | complementary |
| Polymarket | Bensouda win (same event) | 0.013 | vol $3,911 / liq $27,157 | same | complementary |
| Polymarket | Essa Faal, Mama Kandeh, Bakary K. Badjie, Mohamed Al Amin Bah (not on the ballot) | 0.0015 each | vol $1.3k–2.2k | same | complementary |
| Kalshi | KXTHEGAMBIAPRES-26-ABAR "Who will win the next Gambian presidential election?" – Barrow https://kalshi.com/markets/kxthegambiapres | 0.91 | vol 11,984 (units as reported by markets.mjs), liq n/a | 2027-12-31T15:00Z | Question yes ("next" election = this one); deadline wider (to end-2027), so a postponement would not resolve it NO. |
| Kalshi | same – Darboe (ODAR) | 0.068 | vol 8,689 | same | complementary |
| Kalshi | same – Essa Faal (EFAA) 0.031; Bensouda (TBEN) 0.02; Kandeh (MKAN) 0.001 | | | | complementary |

Polymarket Barrow Yes 0.90 + Darboe 0.06 + Bensouda 0.013 + 4×0.0015 ≈ 0.98 for the listed names (book not normalised). Kalshi Barrow 0.91 vs Darboe 0.068.

Secondary report: The Rio Times explainer (updated 2 Dec) quoted Polymarket at Barrow 95%, Darboe 5% on 2 Dec, 1:07 p.m. ET — https://www.riotimesonline.com/gambia-election-december-2026/ (read 2026-12-03T17:50:15Z) "Polymarket prices Barrow at 95% and Darboe at 5%". The price read directly a day later is 0.90.

No Metaculus or Manifold question on this election found. No bookmaker odds quoted in news reports found. No published statistical model found.

## Our earlier figures in this case
The case-ledger output (`node scripts/case-ledger.mjs gambia-election-2026 --before 2026-12-06 --series gm-barrow-6`) printed only:
```
## Case record: gambia-election-2026
No earlier claim of this case in our editions.
```
No "Our earlier figures in this case" block was printed: no earlier figures.
