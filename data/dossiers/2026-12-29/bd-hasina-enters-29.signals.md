# bd-hasina-enters-29 — signals (probabilities and estimates only)

## Markets (METACULUS_TOKEN set in the shell)
Searches run: `markets.mjs search Sheikh Hasina` (18:01Z, 18:02Z and 18:12Z), `Hasina return Bangladesh`, `Hasina December 28`, `Bangladesh`, `Hasina arrested`, `Awami League`, `Benapole`, `Hasina Benapole Monday`, `Hasina cross border India Bangladesh`, `Hasina detained` (2026-12-26T18:01Z–18:12Z).

**No market on Monday 28 December exactly was found.** `forecast.market` is null; nothing is blended. What exists:

- **Polymarket, "Will Sheikh Hasina return to Bangladesh by December 31?"** — https://polymarket.com/event/will-sheikh-hasina-return-to-bangladesh-by-december-17 . Yes 0.22 at 2026-12-26T18:01:43Z, 0.21 at 18:02:41Z, 0.24 at 18:12:25Z (markets.mjs); the exchange's own API at 18:12:49Z: last trade 0.27, best bid 0.22, best ask 0.26. Volume about $134,000, liquidity about $27,000. Closes 2027-01-01T04:59Z. The sweep read 0.21 at 17:50:35Z. Rules as printed on the page (read 18:12:49Z): "This market will resolve to "Yes" if Sheikh Hasina returns to Bangladesh between market creation and December 31, 2026, 11:59 PM Dhaka time … A "return" is defined as Sheikh Hasina physically entering the terrestrial territory of Bangladesh … The primary resolution source for this market will be a consensus of credible reporting."
  **Does not match:** the question and the settlement (physical entry onto Bangladeshi land, by reporting) are the same as ours, but the deadline is 31 December 23:59 Dhaka time, three days after ours, and the market opened on 1 December. An entry on 29, 30 or 31 December settles that market YES and our claim NO. Every outcome that makes our claim YES also makes that market YES, so its price is a ceiling for a like-minded trader's view of our question, not an estimate of it.
- The same event page lists "December 17, 2026": Yes below 1% (settled period). **Does not match** (past deadline).
- **Polymarket, "Will Sheikh Hasina return to Bangladesh by March 31, 2027?"** — same event page. Yes 0.415 at 18:02:41Z, 0.42 at 18:12:25Z; volume about $21,500, liquidity about $44,000–50,000. **Does not match** (deadline 31 March 2027).
- **Manifold, "Will ousted Bangladesh ex-PM Sheikh Hasina end her exile and return to Bangladesh in Dec 2026?"** — https://manifold.markets/MajorDalim/will-sheikh-hasina-end-her-exile-an . Yes 0.23 at 18:02:41Z and 18:12:25Z; 18 traders, volume 5.7k mana, liquidity 100 (play money). **Does not match** (deadline 31 December; thin).
- Manifold, "Will India extradite Sheikh Hasina to Bangladesh by EoY 2026?" — https://manifold.markets/galaga/will-india-extradite-sheikh-hasina-82cgOgIO2E . Yes 0.011 at 18:12:25Z; 18 traders. **Does not match** (extradition, not a voluntary entry; deadline 31 December). An extradition would nevertheless be an entry under our criterion.
- Manifold, "Will Sheikh Hasina publicly enter Bangladesh by EoY 2028?" — https://manifold.markets/galaga/will-sheikh-hasina-publicly-enter-b . Yes 0.68 at 18:12:25Z; 10 traders. **Does not match** (deadline 2028).
- Metaculus and Kalshi: no question on Hasina's return in the search results.

## Other published probabilities or models
- None found. No bookmaker price and no published model. Commentators quoted in the press give words, not numbers: Michael Kugelman (Atlantic Council) on 23 December, "Whether she actually tries to return is unclear" (AFP in Dawn, https://www.dawn.com/news/2053283); five Bangladeshi ministers and advisers told bdnews24 on 26 December that they "do not believe Hasina or top Awami League leaders will actually return from India" (https://bdnews24.com/politics/yjxc6w71ks); BBC on 27 November: "Many in Dhaka remain sceptical that Hasina will actually return" (https://www.bbc.co.uk/news/articles/cx30g71rev23o).

## Our earlier figures for this kind of question
### Our earlier figures for this kind of question (signals file)
We stated 61% on average for "yes" and 63% came true (Brier 0.1485). Our calls of 60% or more either way: 190, stated 80%, right 82%.

(Class other-scheduled, `node scripts/refdata/type-record.mjs other-scheduled --before 2026-12-29`, run 2026-12-26T18:05Z. For comparison, class summit-or-visit: stated 59% on average, 56% came true, Brier 0.1625; calls of 60% or more either way: 52, stated 80%, right 81%.)

## Our earlier figures in this case
## Our earlier figures in this case: bd-hasina-return-2026
No earlier claim of this case in our editions (`node scripts/case-ledger.mjs bd-hasina-return-2026 --before 2026-12-29 --series bd-hasina-enters-29`, run 2026-12-26T18:09Z). The earlier dates (16 December; 25–27 December) were diary lines without a figure.
