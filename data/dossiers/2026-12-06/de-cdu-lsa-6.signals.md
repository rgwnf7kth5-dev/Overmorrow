# de-cdu-lsa-6 — signals

Claim: Sepp Müller is elected CDU Saxony-Anhalt chair on 5 Dec 2026 with at least 60% of the valid votes (Müller ÷ all candidate votes; abstentions/invalid excluded).

## Market searches (read 2026-12-03T17:52Z)
- `node scripts/markets.mjs search "Saxony-Anhalt CDU"` → Polymarket "Will AfD be in the next Sachsen-Anhalt state government?" Yes 0.795 (read 2026-12-03T17:52:24Z). Does not match the claim: different question, no deadline in the window.
- `node scripts/markets.mjs search "Siegmund AfD premier"` → Polymarket "Next Ministerpräsident of Sachsen-Anhalt?" (https://polymarket.com/event/next-ministerprasident-of-sachsen-anhalt-20260806155819619). Siegmund Yes 0.825 (volume ≈ $421.6k, liquidity ≈ $13.0k). Sven Schulze 0.0035 (vol ≈ $90k). **Sepp Müller 0.07 (vol ≈ $5.2k, liq ≈ $3.5k)**. Franziska Weidinger 0.0445. Others ≤ 0.01. Read 2026-12-03T17:52:29Z. Does not match the claim: it is about the premiership (8 Dec Landtag vote), not the party chair, and it has no 5 Dec deadline. Context only.
- `node scripts/markets.mjs search "Sepp Müller"` → same Polymarket premiership event, plus Metaculus long-range questions (AfD chancellorship before 2031; CDU openness to an AfD coalition before 2030). None match.
- **No market, bookmaker line or published model on the CDU Saxony-Anhalt chair election or Müller's vote share was found.** No news report quotes odds.

## Our earlier figures in this case
No earlier claim of this case in our editions. (`node scripts/case-ledger.mjs de-saxony-anhalt-afd-2026 --before 2026-12-06 --series de-cdu-lsa-6` printed only the Case record block: "No earlier claim of this case in our editions.")
