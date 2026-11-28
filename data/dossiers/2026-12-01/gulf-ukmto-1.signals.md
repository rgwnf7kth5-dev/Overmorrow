# gulf-ukmto-1 — signals
Read 2026-11-28T18:05:00Z–18:05:16Z with `node scripts/markets.mjs search` (METACULUS_TOKEN exported in the shell).

## Markets
- `markets.mjs search "UKMTO"` (read 18:05:05Z): Polymarket weekly ladder "How many UKMTO notices November 23–29?" — 8-11 notices 0.545 (vol ~1.9k, liquidity ~123), 12-15 notices 0.365 (vol ~819; was 0.185 on 27 Nov), 4-7 notices 0.173 (was 0.405), fewer than 4 0.015, 16+ 0.009; https://polymarket.com/event/how-many-ukmto-notices-november-2329. **Does not match:** counts all UKMTO notices of every type and region (including 225-26 off Yemen and its update) over 23–29 Nov, closes before our window. Manifold "Free flow of shipping through the Strait of Hormuz returns to normal in 2026?" 0.05. No match.
- `markets.mjs search "Hormuz"` (read 18:05:11Z): Polymarket "Strait of Hormuz traffic returns to normal by December 31?" 0.026 (vol ~18.5m); "… by November 30?" 0.002; Kalshi PortWatch transit-call markets. Traffic, not incidents. No match.
- `markets.mjs search "Iran blockade"` (read 18:05:16Z): Polymarket "US announces end of Iranian blockade by November 30, 2026?" 0.009 (vol ~4.2m); "… by December 31, 2026?" 0.138. Context only: no de-escalation priced before the window. No match.
- No bookmaker odds quoted in news. Other analysts' judgments (The Red Zone, 27 Nov): "very likely (80 to 95%) that UKMTO records at least one more tanker struck in the Strait of Hormuz by 4 December". Does not match the one-day window.

Conclusion: no market matches.

## Our earlier figures in this case: gulf-shipping-attacks
Our own published morning figures; probabilities, so they belong in the signals file.
- 2026-11-25 gulf-ukmto-25: 59% — did not happen (wrong side)
- 2026-11-26 gulf-ukmto-26: 52% — happened (right side)
- 2026-11-27 gulf-ukmto-27: 70% — happened (right side)
- 2026-11-28 gulf-ukmto-28: 61% — pending (pending)
- 2026-11-29 gulf-ukmto-29: 61% — pending (pending)
- 2026-11-30 gulf-ukmto-30: 65% — pending (pending)
Resolved yes/no claims: 3. We stated 60% on average for the side we favoured and were right 2 of 3 times (Brier 0.223; a coin scores 0.250).
On average the outcome was 6 points more often yes than our figures.
The same question (gulf-ukmto): we stated 66% on average for yes; it happened 5 of 6 times.

- Note: by tonight's record gulf-ukmto-28 (27 Nov) looks NO; gulf-ukmto-29 (28 Nov) has no qualifying report so far.
