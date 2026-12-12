# es-sanchez-feijoo-meeting-15 — signals

Written 2026-12-12T18:10Z.

## Markets and platforms
Searches run with `node scripts/markets.mjs search …` (METACULUS_TOKEN set):
- `Sanchez Feijoo meeting` (2026-12-12T17:55Z): no output (empty result).
- `Feijoo prime minister Spain`, `Spain investiture` (17:55Z): no output (empty result). Later runs of three searches were killed by the system (exit 137) and were repeated with output piped.
- `Spain prime minister` (read 2026-12-12T17:56:19Z) and `Feijoo` (read 2026-12-12T17:57:21Z): only questions on who becomes the next prime minister and when:
  - Polymarket "Will Alberto Núñez Feijóo be the next Prime Minister of Spain?" Yes 0.9725 (volume about 3.42m, liquidity about 88k) — https://polymarket.com/event/next-prime-minister-of-spain-20260625005215443. Not a match (no deadline; nothing about Monday's meeting).
  - Polymarket "Will Pedro Sánchez be the next Prime Minister of Spain?" Yes 0.004 (volume about 4.93m). Not a match.
  - Kalshi ladder "When will Alberto Núñez Feijóo become the next Prime Minister of Spain?": before 1 Jan 2027 0.04 (vol 2,060); before 1 Feb 2027 0.90 (vol 8,056); before 1 Mar 0.92 (vol 3,627); before 1 Apr 0.97 (vol 2,268). Not a match for this claim; relevant to board question es-feijoo-pm-jan (thin).
- No market, platform question or bookmaker line on whether the Sánchez–Feijóo meeting takes place was found. No news report read quotes odds on it.

## Other people's estimates
- None on the meeting.

## Our earlier figures in this case: es-election-2026
Our own published morning figures; probabilities, so they belong in the signals file.
- 2026-11-27 es-debate-27: range 5.755–11.085, centre 8.42 — measured 10.19 (inside)
- 2026-11-30 es-majority-30: 81% — happened (right side)
- 2026-11-30 es-pp-first-30: 83% — happened (right side)
- 2026-11-30 es-seats-30: range 170–204.6, centre 187.8 — measured 186 (inside)
- 2026-12-12 es-jec-main-12: 75% — pending (pending)
Resolved yes/no claims: 2. We stated 82% on average for the side we favoured and were right 2 of 2 times (Brier 0.032; a coin scores 0.250).
On average the outcome was 18 points more often yes than our figures.
