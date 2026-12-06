# Signals — de-tk-ebit-9

## Markets
Commands (read 2026-12-06T18:00:24Z–18:00:32Z):
- `node scripts/markets.mjs search thyssenkrupp`
- `node scripts/markets.mjs search "thyssenkrupp EBIT dividend"`
- `node scripts/markets.mjs search "thyssenkrupp steel"`
Nothing matched: the results were unrelated questions (space elevator, Rohlík IPO, a US "dividend" question, NFL). No market on Thyssenkrupp's results.

## Bookmakers, models
- None found.

## Consensus and normal_start
- Consensus adjusted EBIT FY 2025/26: EUR 766m median, 9 estimates, range 634–814 (Vara Research for thyssenkrupp, as of 25 Nov 2026, https://www.thyssenkrupp.com/en/investor-relations/aktie/analysts).
- Scale EUR 60m (estimate range / 3; no record of past surprises). `models.mjs quantiles 766 60 1.6` → q10 643, q50 766, q90 889.
- Threshold EUR 700m = consensus − 1.1 scales. Company range 600–900; 9M actual 591.

## Our earlier figures in this case
none
