# rbi-4 — signals

## Markets (read 2026-12-02T17:53–17:54Z)
- `node scripts/markets.mjs search "RBI repo rate"` (read 2026-12-02T17:53:52Z): 18 results. Event "Reserve Bank of India decision in December" (https://polymarket.com/event/reserve-bank-of-india-decision-in-december-2026), trading closes 2026-12-04T00:00Z:
  - "Will the Reserve Bank of India increase the policy repo rate by 25 bps at the December meeting?" Yes 0.735 / No 0.265; volume $16,040, liquidity $1,845. **Matches** the claim (exactly 25 bp, December 2026 meeting; settlement on the RBI decision; closes before the 10:00 IST announcement, which is normal).
  - "… increase … by 50+ bps at the December meeting?" Yes 0.2455; volume $10,312, liquidity $2,023 (complement path).
  - "… make no change … December meeting?" Yes 0.016; volume $21,182, liquidity $7,755.
  - "… decrease … by 25 bps" Yes 0.0005; "… decrease … by 50+ bps" Yes 0.0005.
  - Sum of the three live outcomes 0.735 + 0.2455 + 0.016 ≈ 0.997.
  - February 2027 meeting markets also listed (increase 25 bps Yes 0.26; no change 0.4315; 50+ 0.1365) — not this claim.
- `node scripts/markets.mjs search "India interest rate December"` (read 2026-12-02T17:53:57Z): same Polymarket December markets, same prices; two unrelated Metaculus questions (India climate risk; World Bank high-income) — no further match.
- `node scripts/markets.mjs search "Monetary Policy Committee India"` (read 2026-12-02T17:54:01Z): 40 results, none about the RBI December decision beyond the above — nothing further matches.

## Bookmakers
- None quoted in news reports.

## Published models / other forecasters
- Nomura: "We attach a 60% probability to our base case of a 50-bps hike and the remaining 40% probability to the consensus view of a 25-bps hike" — https://www.financialexpress.com/policy/economy/will-rbi-hike-rates-by-25-bps-or-50-bps-economists-weigh-options/4398880/ (published 2026-12-01, read 2026-12-02T17:56:35Z); also in the FE poll article (29–30 Nov).
- SBI Research (13 Nov, before revising to 50): "the balance of probabilities has decisively shifted towards a 25-bps rate hike in December" — https://www.thehansindia.com/business/rbi-likely-to-hike-rate-by-25-bps-in-dec-not-50-bps-report-1141705 (read 2026-12-02T17:56:52Z).
- HSBC: "The RBI's decision at its December meeting is a close call" (FE, above).
- Rate pricing (not a forecast poll): "Bond markets already discounting more than 50 bps of tightening" — Moneycontrol op-ed, 2 Dec (https://www.moneycontrol.com/news/opinion/rbi-s-december-gambit-a-measured-25-bps-move-likely-real-surprise-may-come-from-commentary-14094349.html); Kotak MF's Bisen: "markets pricing in around 50 bps of tightening" (BusinessLine/ANI, 2 Dec) — cycle pricing, not necessarily a single 50 bp move on 4 Dec.

## Our earlier figures in this case
New case: no earlier claims (case-ledger printed only "## Case record: in-rbi / No earlier claim of this case in our editions.").
