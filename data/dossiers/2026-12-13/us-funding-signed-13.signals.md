<!-- final wording -->
> **Final wording set by the editor (10 Dec 2026, 19:25 CET)** — this file serves claim `us-funding-signed-13`.
> - `us-funding-signed-13` — Claim: President Trump signs into law a bill funding the US federal government beyond 11 December 2026 by 23:59 Eastern time on Saturday 12 December 2026.
>   Criterion: YES if, between 23:30 ET on 10 December 2026 and 23:59 ET on Saturday 12 December 2026, the President signs a measure extending appropriations for the federal government (all or most agencies, not a single department) beyond 11 December 2026: the White House "bill signed" statement or congress.gov gives 11 or 12 December 2026 as the day of signing, or AP, Reuters, CBS News or NBC News report the signing as having taken place by then. NO if no such measure has been signed by 23:59 ET on 12 December 2026 (including when Congress has not cleared one, or when it is signed on Sunday 13 December or later). If no source can yet be read, the claim stays pending, not NO.

# us-funding-signed-13 — signals

Written 2026-12-10T18:00Z.

## Markets and platforms
Searches run with `node scripts/markets.mjs search …` (METACULUS_TOKEN set):
- `government shutdown December` (run 2026-12-10T17:52:43Z): no output returned (empty result).
- `shutdown December 12` (read 2026-12-10T17:53:37Z): Polymarket "Government shutdown by December 12?" — Yes 0.095 / No 0.905; volume about $630k, liquidity about $59k; closes 2026-12-13T04:59Z; https://polymarket.com/event/government-shutdown-by. Yesterday (2026-12-09T19:09Z) Yes was 0.315.
- `government shutdown 2026` (read 2026-12-10T17:53:46Z): Kalshi "Will the US government be shut down on Dec 12, 2026?" (KXGOVTSHUTDOWN-26DEC12) — Yes 0.12 (bid 0.10 / ask 0.12), volume about 3.52 million contracts; closes 2026-12-12T15:00Z; https://kalshi.com/markets/kxgovtshutdown. Yesterday Yes 0.32.
- `continuing resolution signed` (read 2026-12-10T17:53:54Z): only unrelated bills (Clarity Act etc.). No match.

Match to the claim: neither market asks about the signature or its time. Both settle on whether a shutdown is in effect / announced on 12 Dec. A bill cleared on Friday and signed on Saturday with OMB keeping agencies open (the March 2025, Dec 2024 and March 2024 pattern) is "no shutdown" in both markets but NO for the draft Friday-signature claim. For a Saturday-window wording ("signed by 23:59 ET Sat 12 Dec") the markets are closer but still not identical: a signature on Sunday after a short gap with no furloughs would be "no shutdown" for the markets and NO for the claim; a declared lapse that is ended by a Saturday signature could be "shutdown" on Kalshi (settles 10:00 ET Sat) and YES for the claim. The implied "no shutdown" figure (about 0.88–0.905) is therefore an upper-side reference for the Saturday wording, not for the Friday wording.

## Bookmakers, published models
- None found; no searches spent (no US-politics lines expected at Tipsport/Fortuna).

## Our earlier figures in this case: us-gov-funding-dec-2026
Our own published morning figures; probabilities, so they belong in the signals file.
- 2026-12-08 us-senate-cr-cloture-8: 37% — did not happen (the event did not take place in the window) (right side)
- 2026-12-09 us-cr-text-iran-limit-9: 33% — did not happen (right side)
- 2026-12-09 us-cr-text-published-9: 76% — happened (right side)
- 2026-12-12 us-funding-main-12: 86% — pending (pending)
Resolved yes/no claims: 3. We stated 69% on average for the side we favoured and were right 3 of 3 times (Brier 0.101; a coin scores 0.250).
On average the outcome was 15 points more often no than our figures.
