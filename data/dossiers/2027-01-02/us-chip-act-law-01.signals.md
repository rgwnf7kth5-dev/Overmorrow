# us-chip-act-law-01 — signals

Written 2026-12-30T19:04:18+01:00. Nothing here belongs in the dossier.

## Market searches
`node scripts/markets.mjs search …`, 2026-12-30T17:55:51Z–18:00:45Z: "Export Controls Modernization Act", "chip bill", "chip export bill", "Trump sign", "Trump veto", "veto", "AI chip export", "become law without signature", "chip export". Rules read from the exchanges' public data.

**One market matches.**
- Kalshi KXCHIPBILLOUTCOME-27-NOSIG, "… becomes law without Donald Trump's signature before Feb 1, 2027": bid 0.920, ask 0.929, last 0.919 (0.941 the day before), volume about 86,712, read 2026-12-30T18:01:14Z — https://kalshi.com/markets/kxchipbilloutcome . MATCHES. Question: the rules say "the bill becomes law because Trump neither signs nor returns it within the 10 days (Sundays excepted) the Constitution allows"; override does not count. Deadline: the market closes on 31 January, but the act it asks about can only happen when the ten days end on 1 January, so the later close is only time for reporting. Settlement: veto = return with objections, also if disputed; pocket veto = other outcome. Our criterion follows the same lines. Figure to use: midpoint of bid and ask, 0.9245.

**Near markets, not the same question:**
- Kalshi, vetoed before 1 February: bid 0.061, ask 0.081, last 0.082, volume about 132,252, read 18:01:15Z. The complement on the veto side.
- Kalshi, signed: bid 0.004, ask 0.021, last 0.004, volume about 119,064. Pocket veto: 0.003, volume about 235,512.
- Polymarket "Will Trump veto the chip export bill?": Yes 0.0815 (bid 0.074, ask 0.089), up 3.8 points in a day, volume about 675,082, liquidity about 35,596, read 2026-12-30T17:58:31Z — https://polymarket.com/event/will-trump-veto-the-chip-export-bill . Includes pocket veto and runs to 31 March; it says nothing on a signature. Does NOT match, but it confirms the level.
- Polymarket, date of signature: not signed by 8 January 0.9665 (volume about 62,808); signed 29–31 December 0.015; signed 1–8 January 0.0205 — https://polymarket.com/event/when-will-trump-sign-the-chip-export-bill
- Polymarket and Kalshi on chip curbs becoming law by 31 December 2026: 0.0025 and a last price of 0.04 (ask 0.01). Another deadline.
- Kalshi, Trump's next veto of any bill before 1 January 2027: 0.05; before 1 February: 0.56. Other bills are on his desk.
- The veto prices rose on 30 December. We found no news that explains it.

## Bookmakers, models, stated probabilities
- None found. Trump's own statements are in the dossier.

## Our earlier figures for this kind of question (signals file)
We stated 61% on average for "yes" and 63% came true (Brier 0.1476). Our calls of 60% or more either way: 193, stated 80%, right 82%.

## Our earlier figures in this case: us-china-chip-act-2026
No earlier claim of this case in our editions.
