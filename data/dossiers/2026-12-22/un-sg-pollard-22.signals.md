# un-sg-interim-22 — signals

Written 2026-12-19 18:57 CET. Searches run in /home/claude/overmorrow with METACULUS_TOKEN exported in the same shell command (not written to file).

## Market searches
1. `node scripts/markets.mjs search "UN Secretary-General"` — read 2026-12-19T17:55:40Z — 40 hits. Relevant:
   - **Kalshi "Will Catherine Pollard be the next United Nations caretaker before Feb 1, 2027?"** — Yes 0.88, volume 6,022.74 (liquidity not given), closes 2027-02-08T15:00Z, https://kalshi.com/markets/kxunnextcare. Match: same person and role, but deadline is 1 Feb 2027 and it settles on her becoming caretaker (by any route, GA included), not on a Council adoption on Monday 21 Dec. It is an upper-bound-type signal: Monday adoption requires both that she is chosen AND that the formal act happens on Monday.
   - Polymarket "UN Security Council formally recommends a Secretary-General by December 24?" — Yes 0.014, volume 2,725, liquidity 8,946, closes 2026-12-25T04:59Z, https://polymarket.com/event/un-security-council-formally-recommends-a-secretary-general-byptptpt. Does not match: about a recommendation of a full Secretary-General; its rules may or may not count an acting appointment (not checked).
   - Kalshi "Will the Security Council's formal recommendation of a UN Secretary-General be confirmed before Dec 12, 2026?" — Yes 0.01, expired window; irrelevant.
   - Polymarket "Next Secretary-General of the United Nations" (Nusseibeh 0.295 closes 2026-12-31; Grynspan 0.095; Grossi 0.063; others ≤0.04) and Kalshi "Who will be the next Secretary-General of UN?" (kxunsec, closes 2027-01-05, individual strikes 0.01–0.07, names not shown in the output) — permanent-SG questions; do not match.
2. `node scripts/markets.mjs search "Catherine Pollard"` — first run killed (out of memory), output partial: same SG markets; re-run as 3.
3. `node scripts/markets.mjs search "Pollard caretaker"` — read 2026-12-19T17:56:13Z — 40 hits: SG-winner markets and NFL "Tony Pollard" markets; the Kalshi caretaker market did not appear in this run.
4. `node scripts/markets.mjs search "interim secretary-general"` — read 2026-12-19T17:55:14Z — no relevant hit (football markets).
5. `node scripts/markets.mjs search "next UN Secretary General 2026"` / `"Guterres successor"` — read 17:55:19Z / 17:55:27Z — SG-winner markets only / unrelated.
6. `node scripts/markets.mjs search "acting secretary-general UN caretaker"` — read 2026-12-19T17:55:58Z — 8 hits, only unrelated Metaculus questions on UN membership.

**Best available signal:** Kalshi kxunnextcare (Pollard caretaker before 1 Feb 2027) Yes 0.88 — partial match (person yes; date and settlement event no).

## Published models or stated probabilities by others
None found. Commentators: Gowan (Crisis Group, 4 Dec, AP) said a vacuum "becomes more credible with each passing day" — qualitative only.

## Our earlier figures in this case
## Our earlier figures in this case: un-sg-selection-2026
Our own published morning figures; probabilities, so they belong in the signals file.
- 2026-12-01 un-sg-poll-1: 86% — happened (right side)
- 2026-12-17 un-sg-grynspan-top-17: 65% — happened (right side)
Resolved yes/no claims: 2. We stated 76% on average for the side we favoured and were right 2 of 2 times (Brier 0.071; a coin scores 0.250).
On average the outcome was 25 points more often yes than our figures.

(Both earlier claims concerned straw-poll results, not a formal Council adoption.)
