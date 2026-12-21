# rs-student-pm-soskic-24 — signals (probabilities and estimates only)

## Markets (read 2026-12-21T17:55–17:57Z)
Searches run: `markets.mjs search "Serbia prime minister"`, `"next Prime Minister of Serbia"`, `"Soskic"`, `"Serbia Student List"`, `"Serbia government"`, `"Spasojevic"`, `"Gasic"`, `"Serbia mandatar"`, `"Serbian election"`; `markets.mjs price polymarket:will-dejan-soskic-be-the-next-prime-minister-of-serbia`.
**No market matches in deadline or settlement.** All PM markets ask who becomes the *eventual* Prime Minister (elected by the Assembly, closes 2028), not who the Student List names on 23 Dec. A nominee on 23 Dec still has to assemble a cabinet and win an Assembly vote; a slip of the announcement to 24 Dec+ does not hurt these markets but resolves our claim NO. Use them as the nearest signal of who wins the internal vote.

Polymarket "Next Prime Minister of Serbia?" — https://polymarket.com/event/next-prime-minister-of-serbia-20260629223938642 (closes 2028-07-01)
| Candidate | Yes price | Volume | Liquidity |
|---|---|---|---|
| Dejan Šoškić | 0.6025 (read 17:56:48Z) | ~$997k | ~$71–75k |
| Jugoslav Gašić | 0.1735 | ~$486k | ~$48k |
| Vesna Spasojević Brkić | 0.121 | ~$387k | ~$40k |
| Miloš Pavlović (ex-FDU dean) | 0.077 | ~$279k | ~$57k |
| Aleksandar Vučić | 0.008 | ~$2.89m | ~$92k |
| Others (Srdanović 0.0015, Fric 0.0025, Milutinović 0.003, Saičić 0.001, Vasiljević Blagojević 0.0015, Đokić, Baucal, Štimac, Popović 0.0005 each) | ≤0.003 | — | — |
Sum of the four shortlisted ≈ 0.974 (overround/other residual ~0.03).
- matches: false — question is the eventual PM, deadline 2028, settlement on Assembly election, not the 23 Dec nominee.

Kalshi "Will Dejan Šoškić become Prime Minister of Serbia following the next Serbian general election?" — `kalshi:KXSERBIAPM-27DEC31-DSOS`, Yes 0.67, volume ~28k contracts, liquidity shown 0 (read ~17:56Z). matches: false (same reason; thin).

Context (not the claim): Polymarket "New Serbian government sworn in by …": 31 Dec 2026 0.055; 15 Jan 2027 0.425; 31 Jan 2027 0.76; 15 Feb 2027 0.9475 (volumes $3–12k) — https://polymarket.com/event/new-serbian-government-sworn-in-by. Polymarket "Will Dejan Šoškić be the next Serbian Minister of Finance?" 0.24 (~$8.6k).

How to read for our claim: the market's 0.60 for Šoškić as eventual PM bundles (a) winning the internal vote, (b) surviving to an Assembly vote, (c) a later reshuffle risk; it ignores the 23 Dec timing condition. The nominee-only chance implied would be somewhat higher than 0.60 on (a), and then needs to be discounted for the announcement slipping past 23 Dec.

## Analysts / press expectations
- No published model or probability on the nominee. Press: Blic (via B92, 17 Dec) "clear frontrunner"; Novosti (17 Dec) "Предност … не значи да ће он бити и први 'пик'"; political scientist Boban Stojanović (N1, 21 Dec) says "narod je već izabrao svog premijera", widely read as Šoškić but he names no one.

## Our earlier figures for this kind of question
We stated 60% on average for "yes" and 61% came true (Brier 0.1473). Our calls of 60% or more either way: 178, stated 80%, right 82%.

## Our earlier figures in this case: rs-election-2026
- 2026-11-21 rs-speaker-21: 92% — happened (right side)
Resolved yes/no claims: 1. We stated 92% on average for the side we favoured and were right 1 of 1 times (Brier 0.006; a coin scores 0.250).
