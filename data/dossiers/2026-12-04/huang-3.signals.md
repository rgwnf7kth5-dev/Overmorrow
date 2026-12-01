# huang-3 — signals

## Markets (scripts/markets.mjs)
- `node scripts/markets.mjs search "Jensen Huang testify"`, read 2026-12-01T17:53:10Z: Kalshi "Will Jensen Huang testify in front of Congress before Jan 2027?" Yes 0.99 (bid 0.99 / ask 1.00, volume ~$1.12m), https://kalshi.com/markets/kxhuangtestify. Does not match: the deadline is wider, the venue is any Congress committee (it may already count the 1 Dec interview), and there is no oath condition.
- `node scripts/markets.mjs search "Huang Senate"`, read 2026-12-01T17:53:15Z: Polymarket "What will Jensen Huang say during his Senate hearing?", https://polymarket.com/event/what-will-jensen-huang-say-during-his-senate-hearing (closes 2026-12-04 04:59Z). "National Security" 0.865 (vol ~$13.0k), "H200" 0.86 (~$11.0k), "China" 5+ times 0.865 (~$3.9k), "Spy" or "Affair" 0.675 (~$4.8k), "Taiwan" 0.655, "Trump" 5+ times 0.465 (~$4.0k). Kalshi mention market https://kalshi.com/markets/kxjensenmention for the hearing "originally scheduled for December 3, 2026" (two strikes at 0.91 and 0.60, ~$3.8k/$3.6k). Manifold "testify before a committee of the US Congress by EoY 2026" 0.947. Polymarket "Will a Senate committee vote to subpoena Jensen Huang before 2028?" 0.455 (~$3.6k). Mention markets indirectly imply that traders expect the hearing to happen with Huang speaking (around 0.86–0.91 for common words). None matches the oath claim.
- `node scripts/markets.mjs search "Jensen Huang oath"`, read 2026-12-01T17:53:20Z: nothing matches (irrelevant results).

## Bookmaker odds / published models / consensus
- None found.

## Our earlier figures in this case
(case-ledger printed no "Our earlier figures" block: new case, no earlier claims.)
