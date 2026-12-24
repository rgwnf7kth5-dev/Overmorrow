# eu-gas-storage-below-54-27 — signals (probabilities and estimates only)

## Markets (METACULUS_TOKEN set in the shell)
- `node scripts/markets.mjs search EU gas storage` (read 2026-12-24T19:23:29Z, 40 hits): Polymarket "Russia military action against an EU country by December 31, 2026?" Yes 0.0385, volume ~$3.2m, liquidity ~$228k; NATO/EU troops in Ukraine; von der Leyen out in 2026. Question differs. No match.
- `node scripts/markets.mjs search Europe gas storage percent full` (read 19:23:33Z, 11 hits): Polymarket "Will the IEA ask Germany to release oil stocks by December 31?" Yes 0.0805, volume ~$8.0k, liquidity ~$8.0k, https://polymarket.com/event/iea-asks-germany-to-release-oil-stocks-byptptpt; the same for France, Yes 0.0405. Oil stocks, not gas storage: question, deadline and settlement differ. No match.
- `node scripts/markets.mjs search AGSI storage December` (read 19:23:38Z, 13 hits): Polymarket AGI announcement markets only. No match.
- `node scripts/markets.mjs search TTF gas` (read 19:23:47Z, 40 hits): US diesel export ban, IEA oil stocks, Ethereum gas fee, US pump price. No match.
- `node scripts/markets.mjs search gas storage 2021 record low Europe` (read 19:23:53Z, 40 hits): the same oil-stock markets and Polymarket "Will US gas hit $3.65 (High) in December?" Yes 0.02. Prices of US petrol, not storage. No match.
- `node scripts/markets.mjs search European gas reserves winter` (read 19:23:58Z, 10 hits): the IEA oil-stock markets again. No match.

**No market matches** this claim's question, deadline or settlement. Nothing is blended.

## Other published probabilities or models
- gaslevel.eu publishes a two-week model of the gas PRICE direction ("50 % chance the price is higher in two weeks", read 2026-12-24T17:59Z, https://www.gaslevel.eu/). It is about the price, not the storage level: not usable here.
- EnergyRiskIQ projects the fill "at current pace, not a forecast": 44.3% on 1 February, 29.1% on 1 April (https://energyriskiq.com/gas-storage-levels-in-europe, read 2026-12-24T18:56Z). No figure for 26 December.
- No bookmaker prices and no published model for the EU level on a given December day were found.

## Our earlier figures for this kind of question
### Our earlier figures for this kind of question (signals file)
We stated 57% on average for "yes" and 61% came true (Brier 0.1505). Our calls of 60% or more either way: 35, stated 72%, right 86%. We have been too timid on this kind of question: say in your reason why this case differs, or go further.

## Our earlier figures in this case
## Our earlier figures in this case: eu-gas-storage-winter-2026
Our own published morning figures; probabilities, so they belong in the signals file.
- 2026-12-26 eu-gas-storage-below-545-26: 47% — pending (pending)
- 2026-12-26 eu-gas-storage-level-26: range 53.64–55.447, centre 54.547 — pending (pending)

Note: those figures are for gas day 24 December (threshold 54.50%); this story asks about gas day 26 December (threshold 54.10%). Other vendors' models gave 58% and 37% for "below 54.50% on gas day 24" on 23 December (shadow trial, data/planning/2026-12-26.json).

German precedent (case de-gas-storage):
- 2026-11-16 de-gas-16: range 55.474–57.492, centre 56.48 — measured 57.32 (inside)
