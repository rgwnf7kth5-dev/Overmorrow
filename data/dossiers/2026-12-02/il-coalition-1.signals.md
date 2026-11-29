# il-coalition-1 — signals
Read at 2026-11-29T17:55–17:56Z.

## Markets
- `node scripts/markets.mjs search "israel government eisenkot"` (read 2026-11-29T17:55:32Z): Polymarket "Who will receive the second mandate…" (no second mandate 0.79, Netanyahu 0.20; vol ~18–21k) https://polymarket.com/event/who-will-receive-the-second-mandate-to-form-israels-next-government-20261105190000000 ; Kalshi "Will the Knesset approve a new government with both Likud and Yashar before Feb 1, 2027?" 0.08 (vol ~1.3k) https://kalshi.com/markets/kxisrunity . Neither matches (no signature-by-date question).
- `node scripts/markets.mjs search "israel prime minister"` (read 17:55:37Z): Polymarket "Will Gadi Eizenkot be the next Prime Minister of Israel?" 0.912 (vol ~11.6m, liq ~88k); Kalshi Eisenkot 0.90 https://kalshi.com/markets/kxisraelpm . Long-run, not matching.
- `node scripts/markets.mjs search "israel new government sworn"` (read 17:56:14Z): Polymarket "Will Together be in the next Israeli government?" 0.855 (vol ~34k, liq ~6.1k) https://polymarket.com/event/which-parties-will-be-in-the-next-israeli-government ("Together" = B'Yachad); Ra'am 0.565; UTJ 0.745 (liq ~375). Same parties, no deadline in the window — context only.
- `node scripts/markets.mjs search "knesset confidence vote"` (read 17:56:19Z): Polymarket "Vote of confidence in Knesset by December 31?" 0.715 (vol ~13k) https://polymarket.com/event/vote-of-confidence-in-knesset-by-december-31 ; "Vote of confidence passes in Knesset by December 31?" 0.76; Kalshi "next government ≥61 seats" 0.47. Deadline 31 Dec, different outcome.
- Conclusion: nothing matches the claim's question and deadline.

## Bookmakers / published models
- None found.

## Our earlier figures in this case
## Our earlier figures in this case: il-coalition
Our own published morning figures; probabilities, so they belong in the signals file.
- 2026-11-11 il-speaker-11: 3% — did not happen (the event did not take place in the window) (right side)
- 2026-11-11 il-speaker-request-11: 46% — happened (wrong side)
- 2026-11-18 il-speaker-18: 92% — happened (right side)
- 2026-11-18 il-speaker-67-18: 11% — did not happen (right side)
- 2026-11-30 il-utj-30: 37% — pending (pending)
Resolved yes/no claims: 4. We stated 83% on average for the side we favoured and were right 3 of 4 times (Brier 0.078; a coin scores 0.250).
On average the outcome was 12 points more often yes than our figures.
