# us-claims-3 — signals

## Markets
- `node scripts/markets.mjs search "jobless claims"` (read 2026-12-01T17:54:39Z) and `"initial claims December"` (read 17:53:48Z, nothing relevant).
- Kalshi event "Initial jobless claims for the week ending November 28, 2026" — https://kalshi.com/markets/kxjoblessclaims — closes 2026-12-03T13:29Z. Matches the claim (same week, advance DOL figure; check Kalshi's settlement on advance vs revised — believed advance).
  | Strike | Yes price | Volume |
  |---|---|---|
  | ≥170,000 | 0.93 | 2,418 |
  | ≥175,000 | 0.81 | 2,730 |
  | ≥180,000 | 0.64 | 2,248 |
  | ≥185,000 | 0.49 | 3,241 |
  | ≥190,000 | 0.26 | 4,530 |
  | ≥195,000 | 0.13 | 2,317 |
  | ≥200,000 | 0.03 | 1,205 |
  Implied median ≈ 185k, q10 ≈ 171k, q90 ≈ 196k — about 10k below the 195k published consensus (market appears to price a Thanksgiving-week drop like 2025's).
- Kalshi FX markets keyed to the claims release (EUR/USD 9:30am ET): not relevant.

## Consensus / models
- Consensus 195k (FXStreet via financecalendar), single source.

## Our earlier figures in this case
- case-ledger printed no such block (new case: no earlier claims). Related earlier interval: us-claims-20 (centre 198.8, scale 7.1; print 203).
