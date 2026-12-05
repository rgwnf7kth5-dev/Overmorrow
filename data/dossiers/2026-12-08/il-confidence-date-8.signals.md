# il-confidence-date-8 — signals (also covers il-eisenkot-sworn-8)

## Markets (node scripts/markets.mjs search, METACULUS_TOKEN set in the shell only)
- `search Israel government formed` (read 2026-12-05T18:02:00Z): Polymarket series "Next Israeli government formed by …?" https://polymarket.com/event/next-israeli-government-formed-by — by December 6, 2026: Yes 0.0085 (volume ~304k, liquidity ~61k, closes 2026-12-07T04:59Z); by December 15: Yes 0.735 (vol ~282k, liq ~35k; it was 0.66 at 2026-12-04T17:52Z); by December 31: Yes 0.895 (vol ~335k, liq ~59k; 0.855 a day earlier); by February 28, 2027: 0.91; by June 30, 2027: 0.9365. Rules text not returned by the tool; "formed" most likely means sworn in after the Knesset vote. No contract has a 7 December deadline: the 6 December one closes a day before our window ends, the 15 December one eight days after. Neither matches the main claim (announcement of the date) nor the secondary one (sworn in by Monday night); they bracket the secondary claim only loosely (below 0.735, and the 6 December price says a vote by Sunday is not expected).
- Same search: "Will the next Israeli government be supported by the change bloc, Arab parties, and Haredi parties?" Yes 0.45; "… change bloc and Arab parties?" 0.20; "unity government" 0.1765; "Will no Israeli government be formed after the 2026 Knesset election?" 0.172 (liq ~6k). Manifold "Will Benjamin Netanyahu still be Prime Minister at the end of 2026?" 0.156. Context only.
- `search Eisenkot sworn` (read 2026-12-05T18:00:32Z): nothing relevant (TIME Person of the Year markets).
- `search Knesset confidence vote` (read 2026-12-05T18:00:38Z): nothing relevant (Manifold "Will Naftali Bennett become Israel's prime minister after the October 2026 elections?" 0.015).
- Summary: no market on the date announcement; no market with a 7 December deadline for the swearing-in.

## Bookmakers / published models / other forecasters
- None found. Our own forecast board carries il-government-sworn-in ("Will a new Israeli government win a Knesset confidence vote and be sworn in by 31 January 2027?"); the secondary claim here is a much narrower version of it (same event, deadline 7 December) and its figure must not exceed the board's.

## Our earlier figures in this case: il-coalition
Our own published morning figures; probabilities, so they belong in the signals file.
- 2026-11-11 il-speaker-11: 3% — did not happen (the event did not take place in the window) (right side)
- 2026-11-11 il-speaker-request-11: 46% — happened (wrong side)
- 2026-11-18 il-speaker-18: 92% — happened (right side)
- 2026-11-18 il-speaker-67-18: 11% — did not happen (right side)
- 2026-11-30 il-utj-30: 37% — did not happen (the event did not take place in the window) (right side)
- 2026-12-02 il-coalition-1: 20% — happened (wrong side)
- 2026-12-02 il-coalition-2: 6% — did not happen (right side)
- 2026-12-07 il-eisenkot-ext-7: 50% — pending (pending)
- 2026-12-07 il-eisenkot-gov-7: 45% — pending (pending)
Resolved yes/no claims: 7. We stated 81% on average for the side we favoured and were right 5 of 7 times (Brier 0.156; a coin scores 0.250).
On average the outcome was 12 points more often yes than our figures.

(case-ledger run 2026-12-05T18:02Z.)
