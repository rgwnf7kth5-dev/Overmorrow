# it-budget-final-201-23 — signals

> Derived claim: its figure is computed from the range of it-budget-final-yes-23 (the same vote, threshold 201 votes in favour). The text below is that claim's signals file, unchanged.
> **Text:** In the final vote on the 2027 budget bill (A.C. 3174-bis) in the Italian Chamber of Deputies on Tuesday 22 December 2026, at least 201 deputies, an absolute majority of the 400 seats, vote in favour.
> **Criterion:** YES if the number of votes in favour announced by the presiding officer for the final vote (votazione finale) on A.C. 3174-bis, whose result is announced in the Chamber of Deputies between 00:00 and 23:59 CET on Tuesday 22 December 2026, is 201 or more, as given in the Chamber's report of the sitting or reported by ANSA, AGI or another major Italian outlet; NO if it is 200 or fewer, or if no result of the final vote is announced in that window. A result announced but not yet readable leaves the claim pending.

# it-budget-final-yes-23 — signals

## Markets (read 2026-12-20T18:01Z, `node scripts/markets.mjs search`)
Searches: "Italy budget 2027"; "Italian Chamber of Deputies vote"; "Meloni budget"; "Italy legge di bilancio"; "Meloni".
- **No market matches** (none on the Chamber budget vote count or the final vote).
- Nearest: Polymarket "Meloni out as Prime Minister of Italy by December 31?" — Yes 0.017, volume about 37,500, liquidity about 37,100 — https://polymarket.com/event/meloni-out-as-prime-minister-of-italy-by-june-30 — different question (government survival, not the vote count); does not match.
- Polymarket "Will Futuro Nazionale get at least 3% of the vote in the next Italian general elections?" — Yes 0.885 (volume about 12,300) — unrelated to this vote; does not match.
- Polymarket "Will Futuro Nazionale get more votes than Lega in the next Italian general elections?" — Yes 0.585 — unrelated; does not match.

## Analysts' forecasts / other models
None found for the final-vote count.

## Our earlier figures for this kind of question (type-record.mjs other-scheduled --before 2026-12-23)
We stated 60% on average for "yes" and 61% came true (Brier 0.148). Our calls of 60% or more either way: 173, stated 80%, right 82%.

## Our earlier figures in this case: it-budget-2027
Our own published morning figures; probabilities, so they belong in the signals file.
- 2026-12-20 it-budget-committee-mandate-20: 64% — pending (pending)
- 2026-12-21 it-budget-fiducia-posed-21: 69% — pending (pending)
- 2026-12-21 it-budget-floor-debate-21: 91% — pending (pending)
- 2026-12-22 it-budget-confidence-201-22: 58% — pending (pending)
- 2026-12-22 it-budget-confidence-yes-22: range 192–220.3, centre 206.7 — pending (pending)
