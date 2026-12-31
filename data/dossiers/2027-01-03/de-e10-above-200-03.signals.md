# de-e10-above-200-03 — signals

## Market searches (`node scripts/markets.mjs search`)
Run 2026-12-31T18:00:18Z–18:01:17Z:
- `node scripts/markets.mjs search Germany petrol price`
- `node scripts/markets.mjs search Super E10`
- `node scripts/markets.mjs search Tankrabatt`
- `node scripts/markets.mjs search Germany fuel price`
- `node scripts/markets.mjs search Spritpreis`
- `node scripts/markets.mjs search Benzinpreis`
- `node scripts/markets.mjs search gasoline Germany January 2027`
- `node scripts/markets.mjs search ADAC`
- `node scripts/markets.mjs search gas prices January`
- Near results, none matching: a set of questions on the US national average gas price on 1 January (from under $3.3200 to $3.3600 and more); "Will the IEA ask Germany to release oil stocks by December 31?". Question, deadline and settlement all differ; prices and volume were not recorded because the questions are unrelated.
- **No matching market found.** Nothing is blended.

## Other published probabilities or models
- None found. The point estimates of ADAC, TIV and the industry association are in the main dossier; none carries a probability.
- Starting model before any forecaster: `node scripts/refdata/models.mjs derive 1.9244 1.99 2.0556 ">" 2.0005` gives 41.9%. The published figure must be derived from the forecasters' own range.

## Our earlier figures for this kind of question
- No slip class, so none apply.

## Our earlier figures in this case: de-fuel-price-brake
Our own published morning figures; probabilities, so they belong in the signals file.
- 2026-12-19 de-care-reform-passes-19: 92% — happened (right side)
- 2026-12-19 de-fuel-brake-consent-19: 86% — happened (right side)
- 2027-01-02 de-diesel-above-220-02: 62% — pending (pending)
- 2027-01-02 de-diesel-average-jan01-02: range 2.1293–2.318, centre 2.223 — pending (pending)
Resolved yes/no claims: 2. We stated 89% on average for the side we favoured and were right 2 of 2 times (Brier 0.013; a coin scores 0.250).
On average the outcome was 11 points more often yes than our figures.
