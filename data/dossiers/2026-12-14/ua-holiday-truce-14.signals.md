# ua-holiday-truce-14 — signals

Written 2026-12-11T18:05Z. No source found gives a figure for the claim itself (Zelensky's answer by Sunday night).

## Searches (node scripts/markets.mjs search …), read 2026-12-11T17:56Z
- `Ukraine ceasefire` (read 17:56:02Z): no question on Kyiv accepting the holiday truce dates. Nearest, all mismatched in question and deadline:
  - Polymarket "Russia x Ukraine ceasefire agreement by December 31, 2026?" Yes 0.795, volume about 4.11m, liquidity about 42k, closes 2027-01-01 — https://polymarket.com/event/russia-x-ukraine-ceasefire-agreement-by (asks for an agreement of any kind by year-end; its settlement rules were not read, so whether a holiday truce counts is unknown).
  - Polymarket "Russia x Ukraine ceasefire by December 31, 2026?" Yes 0.022, volume about 2.40m, liquidity about 126k — https://polymarket.com/event/russia-x-ukraine-ceasefire-by (a ceasefire in force; mismatch).
  - Polymarket "Russia x Ukraine energy ceasefire agreement by December 31, 2026?" Yes 0.725, volume about 304k, liquidity about 8.6k; "local ceasefire agreement by December 31, 2026?" Yes 0.63 (0.575 a few seconds later), volume about 4.9k (thin).
  - Manifold "Russia x Ukraine ceasefire in 2026?" 0.03; Metaculus questions on a bilateral ceasefire before 2027 / peace agreement returned without a readable value.
- `Russia Ukraine prisoner exchange` (read 17:56:07Z):
  - Polymarket "Russia x Ukraine prisoner exchange by December 15, 2026?" Yes 0.585, volume about 25k, liquidity about 21k, closes 2026-12-16T04:59Z — https://polymarket.com/event/russia-x-ukraine-prisoner-exchange-byptptpt . Same kind of event as `ua-pow-swap-14`, but the deadline is two days later (15 Dec, US Eastern) than ours (13 Dec, Kyiv); the Kremlin's tentative date of 15–16 Dec falls on that edge. Mismatch in deadline.
  - Polymarket "Russia x Ukraine major prisoner exchange by December 15, 2026?" Yes 0.555, volume about 26k, liquidity about 11k (threshold for "major" not read). By December 20: 0.82 (any) / 0.795 (major), almost no volume. By December 31: 0.96 (any) / 0.869 (major), volume about 21–25k.
- `Zelensky truce` (read 17:56:12Z): the same ceasefire and exchange questions; in addition Polymarket "Will Russia and Ukraine hold any diplomatic meeting by December 15, 2026?" Yes 0.675, volume about 64k, liquidity about 5.8k; "Next Russia-Ukraine senior diplomatic meeting by December 15, 2026?" Yes 0.0195. Nothing on Zelensky's answer.
- `holiday ceasefire Putin` (read 17:56:17Z): nothing relevant (Israeli airspace questions; Metaculus "Will Vladimir Putin visit the United States in December 2026?" without a readable value).
- Bookmakers: no news report quoting prices was found.

## Other people's expectations
- Trump (Truth Social, 11 Dec, via TASS): the 24–26 December truce "is being considered by both sides"; exchange "finalised".
- Kremlin (Ushakov, 11 Dec, via Interfax-Ukraine): exchange "tentatively on December 15-16".
- Budanov (7 Dec, Kyiv Independent): hopes for an exchange of more than 1,000 "by the end of the week" and a next round of talks before the end of the year.
- Kyiv Independent (11 Dec): Ukrainian officials "would only believe it if they saw it".
- Our forecast board, `ru-ua-prisoner-swap-1000` (at least 1,000 returned to each side by 15 Dec 2026): opened 11 Nov at 0.65 (data/watchlist.json, first history entry; later entries not read for this file).

## Our earlier figures in this case: ru-ua-peace-talks
Our own published morning figures; probabilities, so they belong in the signals file.
- 2026-11-11 ua-drones-11: 57% — did not happen (wrong side)
- 2026-11-11 ua-talks-held-11: 83% — happened (right side)
- 2026-11-12 ua-drones-12: 51% — did not happen (wrong side)
- 2026-11-12 ua-talks-day2-12: 88% — happened (right side)
- 2026-11-12 ua-talks-outcome-12: 47% — happened (wrong side)
- 2026-11-13 ua-drones-13: 47% — did not happen (right side)
- 2026-11-13 ua-talks-swap-13: 20% — did not happen (right side)
- 2026-11-14 ua-drones-14: 49% — did not happen (right side)
- 2026-11-14 ua-envoys-meet-14: 90% — happened (right side)
- 2026-11-15 ua-drones-15: 49% — did not happen (right side)
- 2026-11-15 ua-swap-15: 7% — did not happen (right side)
- 2026-11-16 ua-drones-16: 43% — did not happen (right side)
- 2026-11-16 ua-round-date-16: 11% — did not happen (right side)
- 2026-11-17 ua-kremlin-17: 44% — did not happen (right side)
- 2026-11-18 ua-talks-18: 42% — did not happen (right side)
- 2026-11-22 ua-drones-22: 54% — did not happen (wrong side)
- 2026-11-23 ua-drones-23: range 60.4–436.6, centre 151 — measured 186 (inside)
- 2026-11-23 ua-pow-23: 8% — did not happen (right side)
- 2026-11-24 ua-drones-24: range 60–436, centre 160 — measured 153 (inside)
- 2026-12-11 ru-putin-main-11: 62% — pending (pending)
- 2026-12-11 ru-putin-second-11: 3% — pending (pending)
Resolved yes/no claims: 17. We stated 68% on average for the side we favoured and were right 13 of 17 times (Brier 0.149; a coin scores 0.250).
On average the outcome was 23 points more often no than our figures.
