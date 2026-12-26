# cz-avengers-second-weekend-29 — signals (probabilities and estimates only)

## Markets (METACULUS_TOKEN set in the shell)
- `node scripts/markets.mjs search Avengers Doomsday` (read 2026-12-26T18:08:01Z): Polymarket "Will Avengers: Doomsday be the top grossing movie of 2026?" Yes 0.002, volume ~$6.7m, liquidity ~$220k, closes 2027-01-08, https://polymarket.com/event/highest-grossing-movie-in-2026. Worldwide yearly gross: does not match.
- `node scripts/markets.mjs search Avengers Doomsday second weekend` (read 18:08:09Z): the same market first. Does not match.
- `node scripts/markets.mjs search Czech box office` (read 18:08:15Z): football and unrelated markets only. No match.
- `node scripts/markets.mjs search Doomsday box office weekend` (read 18:08:37Z, 18 hits): Polymarket "'Avengers: Doomsday' 2nd Weekend Box Office?", https://polymarket.com/event/avengers-doomsday-2nd-weekend-box-office, closes 2026-12-27T12:00Z: at least $120M Yes 0.465 (volume ~$102k, liquidity ~$7.8k); at least $130M Yes 0.075 (volume ~$120k, liquidity ~$4.6k); at least $135M 0.013; at least $140M 0.012; at least $150M 0.0055. This is the US and Canadian gross in dollars for 25–27 December: question, place, unit and settlement differ; does not match. As a pointer only: it prices a second weekend of roughly $120M after a first weekend of $365.3M (kinomaniak.cz film page: "1. víkend USA $ 365 317 242"), a fall of about two thirds in North America.
- Manifold "Will Avengers: Doomsday gross at least 55% of its opening weekend in its second weekend (Dec 25-27, 2026)?" Yes 0.01, volume 1,010, liquidity 100, https://manifold.markets/WolfofMonaco/will-avengers-doomsday-gross-at-lea. US gross; does not match.
- `node scripts/markets.mjs search Dune Part Three box office` (read 18:08:24Z): Polymarket "Will the total domestic gross for 'Dune: Part Three' be between $250M and $275M by January 31?" Yes 0.285. Does not match.

**No market matches** this claim's question, deadline or settlement. Nothing is blended.

## Other published estimates or models
- kinomaniak.cz's Kinomodul estimate for ALL films in the multiplexes this weekend: 117,029 tickets (70,305 counted when read, 2026-12-26T18:05Z, https://kinomaniak.cz/kinomodul). It is a count with an extrapolation, not a probability; used in the dossier.
- kinomaniak.cz's expectation for the film's whole run: 600–650 thousand admissions, or 500–550 thousand if it falls like the eighth and ninth Star Wars episodes (https://kinomaniak.cz/navstevnost-filmu/vikendova/2026-12-17, dated 21.12.2026). No figure for the second weekend.
- No published probability, bookmaker price or model for Czech weekend admissions was found.

## Our earlier figures for this kind of question
### Our earlier figures for this kind of question (signals file)
We stated 56% on average for "yes" and 63% came true (Brier 0.1542). Our calls of 60% or more either way: 35, stated 72%, right 86%. We have been too timid on this kind of question: say in your reason why this case differs, or go further.

## Our earlier figures in this case
No earlier claim of the case cz-avengers-doomsday-cinema-2026 in our editions (`node scripts/case-ledger.mjs cz-avengers-doomsday-cinema-2026 --before 2026-12-29 --series cz-avengers-second-weekend-29`).
