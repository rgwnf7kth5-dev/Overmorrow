# us-il-trump-eisenkot-press-23 — signals

Written 2026-12-20 19:10 CET. Searches run in /home/claude/overmorrow with METACULUS_TOKEN exported in the same shell command (not written to any file).

## Market searches
1. `node scripts/markets.mjs search "Eisenkot Trump"` — read 2026-12-20T18:01:57Z (re-run 18:03Z). Relevant:
   - Polymarket "Will Trump meet with Gadi Eisenkot by December 31, 2026?" — Yes 0.974 (0.979 on re-run), volume 47,311, liquidity ~14,000, closes 2027-01-01T04:59Z, https://polymarket.com/event/who-will-trump-meet-with-by-december-31-2026. **Does not match**: it asks only about a meeting by 31 Dec (no date of 22 Dec, no press element). Useful as an upper bound on the "meeting happens" part.
   - Kalshi "Will Donald Trump and Gadi Eisenkot meet before Jan 1, 2027?" — Yes 0.97, volume 40,109 (liquidity not given), https://kalshi.com/markets/kxtrumpeisenkotmeet. Same remark: meeting only, deadline 31 Dec. Later strikes (Feb/Mar/Apr 2027) 0.99, May 0.95.
   - Kalshi "Will Gadi Eisenkot meet Donald Trump in his first 100 days?" — Yes 0.98, volume 4,030, https://kalshi.com/markets/kxeisenkotmeet. Does not match.
2. `node scripts/markets.mjs search "Eisenkot"` — read 2026-12-20T18:02:05Z. Same meeting markets; also Polymarket "Gadi Eisenkot announced resignation or removal by March 31, 2027?" Yes 0.075 (vol 65,097, liq ~32,000) — context on government stability only; does not match.
3. `node scripts/markets.mjs search "Trump Israel prime minister meeting"` — read 2026-12-20T18:02:13Z — no relevant hit (Israel–Syria normalisation etc.).
4. `node scripts/markets.mjs search "Trump press conference Netanyahu Eisenkot"` — read 2026-12-20T18:02:21Z — no relevant hit.
5. `node scripts/markets.mjs search "Israel Iran strike December"` — read 2026-12-20T18:02:31Z — no relevant hit (Manifold "Will America send troops to Iran?" 0.033).
6. `node scripts/markets.mjs search "Trump Mar-a-Lago press conference"` — read 2026-12-20T18:03Z — no relevant hit (US–Iran talks attendance markets, unrelated).

**No market matches** the claim (joint appearance before reporters on 22 Dec). The meeting-by-31-Dec markets (~0.97–0.98) bound only the meeting part.

## Analysts' forecasts and other models
- None found on whether there will be a press availability. Analyst Maysara Bahr (Al Jazeera, 20 Dec): "Trump just wants a photo-op and an achievement, just like Eisenkot" — an opinion that both sides want cameras, not a forecast of format.

## Our earlier figures for this kind of question
### Our earlier figures for this kind of question (signals file)
We stated 59% on average for "yes" and 55% came true (Brier 0.1636). Our calls of 60% or more either way: 51, stated 81%, right 80%.

## Our earlier figures in this case
No earlier claim of case us-israel-eisenkot-2026 (`node scripts/case-ledger.mjs us-israel-eisenkot-2026 --before 2026-12-23 --series us-il-trump-eisenkot-press-23`: "No earlier claim of this case in our editions."). Related case israel-election-2026 (different questions): 24 resolved yes/no claims, we stated 78% on average for the side we favoured and were right 18 of 24 times (Brier 0.148); outcomes ran 4 points more often "no" than our figures.
