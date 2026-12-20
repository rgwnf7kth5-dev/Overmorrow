# pl-retail-sales-23 — signals

Written 2026-12-20 19:12 CET. All searches were run in /home/claude/overmorrow with METACULUS_TOKEN exported in the same shell command.

## Market searches
1. `node scripts/markets.mjs search "Poland retail sales"` (read 2026-12-20T18:07:23Z): 26 hits (Polymarket, Metaculus). None is about Polish retail sales. The only "retail" hit is a Metaculus question on plant-based meat retail sales. Other hits: Russia/NATO and similar.
2. `node scripts/markets.mjs search "Polish retail sales November"` (read 2026-12-20T18:07:28Z): 31 hits, all unrelated (Polish basketball league champion and similar).
3. `node scripts/markets.mjs search "Poland consumer spending 2026"` (read 2026-12-20T18:07:33Z): 38 hits, all unrelated (chess events in Poland; plant-based meat).
4. `node scripts/markets.mjs search "GUS retail"` (read 2026-12-20T18:07:37Z): 40 hits, all unrelated (name match on "Gus").
5. `node scripts/markets.mjs search "Poland economy December 2026"` (read 2026-12-20T18:07:44Z): 34 hits, all unrelated.

**No market matches.** No question, deadline or settlement matches this claim.

## Analysts' forecasts and others' models
- No polled consensus figure for November 2026 was found (PAP Biznes, ISBnews, Bankier, Reuters, Trading Economics: unreadable or absent).
- ING (18 Dec): direction only, no figure. Consumption growth "has slowed throughout 2026", durable goods demand "surprisingly resilient".
- Past ING forecasts against outcomes (from ING snaps): Nov 2025 ING 3.2 vs 3.1; Dec 2025 5.1 vs 5.3; Jan 2026 3.1 vs 4.4; Apr 2026 2.8 vs 1.3; Oct 2026 2.7 vs 3.5. Credit Agricole Apr 2026 forecast 2.0 vs 1.3.

## Our earlier figures for this kind of question
### Our earlier figures for this kind of question (signals file)
We stated 57% on average for "yes" and 62% came true (Brier 0.1461). Our calls of 60% or more either way: 35, stated 72%, right 86%. We have been too timid on this kind of question: say in your reason why this case differs, or go further.

## Our earlier figures in this case
`node scripts/case-ledger.mjs pl-retail-sales --before 2026-12-23 --series pl-retail-sales-23` (run 2026-12-20 ~18:07Z) printed only the "Case record" block ("No earlier claim of this case in our editions."). It printed no block "Our earlier figures in this case".
