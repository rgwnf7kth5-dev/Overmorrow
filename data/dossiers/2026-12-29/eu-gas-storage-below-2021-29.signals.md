# eu-gas-storage-below-2021-29 — signals (probabilities and estimates only)

## Markets (METACULUS_TOKEN set in the shell)
- `node scripts/markets.mjs search EU gas storage` (read 2026-12-26T18:05:28Z, 40 hits): Polymarket "Russia military action against an EU country by December 31, 2026?" Yes 0.0365, volume ~$3.4m, liquidity ~$203k; NATO/EU troops in Ukraine; von der Leyen out in 2026. Question differs. Does not match.
- `node scripts/markets.mjs search Europe gas storage percent full` (read 18:05:34Z, 11 hits): Polymarket "Will the IEA ask Germany to release oil stocks by December 31?" Yes 0.078, volume ~$8.0k, liquidity ~$5.6k, https://polymarket.com/event/iea-asks-germany-to-release-oil-stocks-byptptpt; the same for France, Yes 0.043; Metaculus long-range energy questions (UK gas consumption in 2040). Oil stocks, not gas storage: question, deadline and settlement differ. Does not match.
- `node scripts/markets.mjs search AGSI storage December` (read 18:05:40Z, 13 hits): Polymarket AGI announcement markets only. Does not match.
- `node scripts/markets.mjs search TTF gas` (read 18:05:46Z, 40 hits): US diesel export ban, Ethereum gas fee, US pump price. Does not match.
- `node scripts/markets.mjs search gas storage 2021 record low Europe` (read 18:05:50Z, 40 hits): the same oil-stock markets and Polymarket "Will US gas hit $3.65 (High) in December?" Yes 0.0145. US petrol, not storage. Does not match.
- `node scripts/markets.mjs search European gas reserves winter` (read 18:05:55Z, 10 hits): the IEA oil-stock markets again; Metaculus "large-scale power outage in the Continental Europe synchronous grid before 2028" (no price shown). Does not match.
- `node scripts/markets.mjs search gas storage Germany December 28` (read 18:06:00Z, 40 hits): the same markets. Does not match.

**No market matches** this claim's question, deadline or settlement. Nothing is blended.

## Other published probabilities or models
- gaslevel.eu publishes a two-week model of the gas PRICE direction ("49 % chance the price is higher in two weeks", read 2026-12-26T18:06Z, https://www.gaslevel.eu/). It is about the price, not the storage level: not usable here.
- EnergyRiskIQ projects the fill "at current pace, not a forecast": 46.9% on 1 February, 34.9% on 1 April (https://energyriskiq.com/gas-storage-levels-in-europe, read 2026-12-26T18:02Z). No figure for 27 December.
- Connaissance des Énergies replays the last ten winters from the stock of 24 December: median 18% on 31 March, range 6.9% (2017-18) to 28.1% (2022-23) (https://www.connaissancedesenergies.org/stockages-gaz-europe, read 18:02Z). No figure for 27 December.
- No bookmaker prices and no published model for the EU level on a given December day were found.

## Our earlier figures for this kind of question
### Our earlier figures for this kind of question (signals file)
We stated 56% on average for "yes" and 63% came true (Brier 0.1542). Our calls of 60% or more either way: 35, stated 72%, right 86%. We have been too timid on this kind of question: say in your reason why this case differs, or go further.

## Our earlier figures in this case
## Our earlier figures in this case: eu-gas-storage-winter-2026
Our own published morning figures; probabilities, so they belong in the signals file.
- 2026-12-26 eu-gas-storage-below-545-26: 47% — pending (pending)
- 2026-12-26 eu-gas-storage-level-26: range 53.64–55.447, centre 54.547 — pending (pending)
- 2026-12-27 eu-gas-storage-below-54-27: 32% — pending (pending)
- 2026-12-27 eu-gas-storage-level-27: range 53.525–55.329, centre 54.427 — pending (pending)

Note: the first pair is for gas day 24 December (threshold 54.50%); the mirrors now show 54.74% for that gas day (first AGSI+ reading), inside the published range and above the threshold, not yet recorded by the resolver. The second pair is for gas day 26 December (threshold 54.10%). This story asks about gas day 27 December (threshold 53.80%).

German precedent (case de-gas-storage):
- 2026-11-16 de-gas-16: range 55.474–57.492, centre 56.48 — measured 57.32 (inside)
