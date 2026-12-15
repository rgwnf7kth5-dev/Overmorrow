# cz-cnb-hold-unanimous-18 — signals

## Markets (`node scripts/markets.mjs search`)
- "Czech National Bank" (read 2026-12-15T17:55:34Z): nothing on the ČNB; only unrelated Polymarket football markets (UEFA EURO 2028 winner).
- "CNB rate December" (read 2026-12-15T17:56Z): no ČNB market. Returned December rate-decision markets for the central banks of Chile and Colombia, the People's Bank of China and the Fed, plus US tariff and mortgage-rate markets; none concerns the Czech decision or its vote.
- "Czech interest rate" (read 2026-12-15T17:55:52Z): only UEFA EURO 2028 markets.
- No market on the ČNB's 17 December decision or its vote ratio on Polymarket, Kalshi, Manifold or Metaculus.

## Market-implied figures quoted in the press
- ING preview, 10 Dec 2026 (https://think.ing.com/articles/cnb-preview-conditions-are-strict-enough/, read 2026-12-15T17:54Z): "Currently, the market is pricing in less than 1.5 rate hikes, a level we consider to be the absolute minimum from a market point of view. Consequently, any surprise would likely lean towards the hawkish side"; "Market expectations are modest". This is interest-rate pricing of the future path of the repo rate (horizon not stated), not of Thursday's vote ratio: it does not match the claim.

## Other people's estimates
- No published probability or model for the vote ratio. The only analyst remark on the vote is qualitative (Jan Berka, Portu, ČTK 13 Dec: broad support expected, unanimity would not surprise him); it is in the dossier as a fact.

## Our earlier figures in this case: cz-cnb-rates
Our own published morning figures; probabilities, so they belong in the signals file.
- 2026-11-06 cz-cnb-fc-2027-1: 88% — happened (right side)
- 2026-11-06 cz-cnb-hike-1: 91% — happened (right side)
- 2026-11-06 cz-cnb-vote-1: 33% — did not happen (right side)
- 2026-11-08 cz-bank-deposit-1: 68% — did not happen (wrong side)
- 2026-11-08 cz-bank-mortgage-1: 6% — did not happen (right side)
- 2026-11-14 cz-cnb-frait-14: 47% — happened (wrong side)
Resolved yes/no claims: 6. We stated 77% on average for the side we favoured and were right 4 of 6 times (Brier 0.146; a coin scores 0.250).
On average the outcome was 6 points more often no than our figures.

## Forecast board
- Board question `cz-cnb-rate-4pct-dec` (data/watchlist.json) asks whether the repo rate stands at 4.00% or higher after the 17 December meeting: a different outcome (level, not the vote), so no `watch` link; its figure is not a signal for the vote ratio.

## Added in the evening check (2026-12-15)
- Correction: Kalshi does list the decision, https://kalshi.com/markets/kxcbdczech (`markets.mjs search KXCBDCZECH`, read 2026-12-15T20:19:19Z): "Will the Czech National Bank maintain the current rate at the December Bank Board monetary policy meeting?" Yes 0.99; "hike 1-25bps" Yes 0.01. It prices the rate decision only, not the vote ratio, so it does not match the claim; it bears on the first leg (the hold).
