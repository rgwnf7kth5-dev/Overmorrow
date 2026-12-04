# cy-ctp-first-7 signals (copied from cy-ctp-majority-7.signals.md)
Claim: CTP wins the most seats (more than any other party) in the TRNC Assembly early general election of 6 Dec 2026 (YSK seat allocation; NO if tied or behind, or if the vote is not held on 6 Dec). The Polymarket "CTP most seats" market below matches this claim (its settlement on a tie was not read).
Written: 2026-12-04T17:58:00Z

## Markets
Searches (METACULUS_TOKEN exported in the shell), all run 2026-12-04T17:52:40Z–17:53:46Z:
- `node scripts/markets.mjs search Northern Cyprus` — no Cyprus match (unrelated hits)
- `node scripts/markets.mjs search Turkish Cypriot` — Polymarket "Northern Cyprus Parliamentary Election Winner" event
- `node scripts/markets.mjs search Cyprus election` — same event
- `node scripts/markets.mjs search CTP majority` — no Cyprus match
- `node scripts/markets.mjs search Northern Cyprus parliamentary` — same event
- `node scripts/markets.mjs search TRNC` — only a Manifold question on a Cyprus settlement before 2029 (unrelated)
- `node scripts/markets.mjs search Incirli` — no match
- `node scripts/markets.mjs search Cyprus parliament` — same event
- `node scripts/markets.mjs search Northern Cypriot parliamentary election` — full list of the event's outcomes below (read 2026-12-04T17:53:46Z)
- `node scripts/markets.mjs search Cypriot majority seats` — same event; no seat-count or majority market

| Source | Market | Price (Yes) | Volume / liquidity | Closes | Matches claim? |
|---|---|---|---|---|---|
| Polymarket | "Will Republican Turkish Party win the most seats in the 2026 Northern Cypriot parliamentary election?" https://polymarket.com/event/northern-cyprus-parliamentary-election-winner | 0.85 | vol $6,282 / liq $32,476 | 2026-12-07T04:59Z | No: asks for the most seats (plurality), not 26+ seats. Upper bound only: a CTP majority implies CTP most seats. |
| Polymarket | same event, National Unity Party (UBP) most seats | 0.155 (earlier reads 0.15) | vol $7,303 / liq $34,695 | same | complementary |
| Polymarket | same event, People's Party, Democratic Party, Communal Democracy Party, Rebirth Party | 0.0005 each | vol $1.4k–1.8k | same | complementary |
| Polymarket | placeholder outcomes "Party A"–"Party Z", "another party" | 0.5 (no trading, vol 0) | 0 | same | ignore |

No market on a CTP outright majority or on CTP's seat count was found. No Metaculus or Manifold question on this election. No bookmaker prices quoted in news reports found. No published statistical model or poll-of-polls probability found. Pollsters' seat projections (not probabilities) are in the dossier: Demo 23 seats (Sep–Oct), CMIRS 32 (Sep, Cyprus Mail estimate), CTP-commissioned METRON "at least 28" (Oct–Nov). A Detay Kıbrıs headline "Kişi'den Anket Mesajı: CTP İçin 26-30 Milletvekili Beklentisi" (a person's expectation, not a probability) could not be read (HTTP 403).

## Our earlier figures in this case
The case-ledger output (`node scripts/case-ledger.mjs trnc-election-2026 --before 2026-12-07 --series cy-ctp-majority-7`, run 2026-12-04T17:49Z) printed only:
```
## Case record: trnc-election-2026
No earlier claim of this case in our editions.
```
No "Our earlier figures in this case" block was printed: no earlier figures.
