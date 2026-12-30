# de-diesel-average-jan01-02 — signals

## Market searches (`node scripts/markets.mjs search`)
Run 2026-12-30T17:57:55Z–17:58:15Z:
- `node scripts/markets.mjs search Germany diesel`
- `node scripts/markets.mjs search Germany fuel price`
- `node scripts/markets.mjs search Tankrabatt`
- `node scripts/markets.mjs search diesel price Germany January 2027`
- `node scripts/markets.mjs search petrol price Germany`
- `node scripts/markets.mjs search Spritpreis`
- `node scripts/markets.mjs search Benzinpreis`
- `node scripts/markets.mjs search gas prices January 1`
- Near results, none matching: Polymarket "Will EU emergency diesel stocks be at least 37M tonnes at end of December 2026?" (https://polymarket.com/event/eu-emergency-diesel-stocks-end-of-december-2026) and "Will the IEA ask Germany to release oil stocks by December 31?" (https://polymarket.com/event/iea-asks-germany-to-release-oil-stocks-byptptpt). QUESTION, DEADLINE and SETTLEMENT all differ; prices and volume were not recorded because the questions are unrelated.
- **No matching market found.** Nothing is blended.

## Other published probabilities or models
- None found. The point estimates of ADAC, en2x, bft and others are in the dossier; none carries a probability.
- `node scripts/refdata/models.mjs quantiles 2.224 0.045 1.6`: q10 2.1317, q50 2.224, q90 2.3163 (centre: stand-in, not a consensus).

## Our earlier figures for this kind of question
- No slip class, so none apply.

## Our earlier figures in this case: de-fuel-price-brake
Our own published morning figures; probabilities, so they belong in the signals file.
- 2026-12-19 de-care-reform-passes-19: 92% — happened (right side)
- 2026-12-19 de-fuel-brake-consent-19: 86% — happened (right side)
Resolved yes/no claims: 2. We stated 89% on average for the side we favoured and were right 2 of 2 times (Brier 0.013; a coin scores 0.250).
On average the outcome was 11 points more often yes than our figures.
