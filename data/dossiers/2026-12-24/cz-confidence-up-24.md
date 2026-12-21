# cz-confidence-up-24
- **Claim (binary, derived from cz-confidence-dec-24):** ČSÚ's composite confidence indicator for December 2026 is higher than the November value as published in the same release.
- **Criterion:** YES if, in ČSÚ's release "Konjunkturální průzkumy – prosinec 2026" published between 00:00 and 23:59 Europe/Prague on Wed 23 Dec 2026, the December 2026 composite confidence indicator (souhrnný indikátor důvěry, seasonally adjusted base index, one decimal) is strictly higher than the November 2026 value printed in that same release (equivalently, the stated month-on-month change is positive). NO if it is equal or lower. If the release is not published in that window the claim has no value; if published but not yet readable, it stays pending.
- **Event window:** 2026-12-23T00:00+01:00 – 2026-12-23T23:59+01:00; release expected 09:00 CET. Resolves by 2026-12-25T05:00+01:00.
- **Written at:** 2026-12-21T18:08Z. Case key: cz-business-consumer-confidence.

## Derivation
- Derived from claim cz-confidence-dec-24: event ">" against x = 100.2 (November 2026 first release). All schedule, facts, drivers, scale (sd of monthly changes 1.62, 24 months) and sources are in data/dossiers/2026-12-24/cz-confidence-dec-24.md.
- **Revisions of November matter:** the comparison is with the November value printed in the December release, not with 100.2 as such. In the last two December releases November was not revised (Nov 2025 101.9 → Dec −1.7 to 100.2; Nov 2024 98.0 → Dec −0.5 to 97.5; ČSÚ releases, see claim 1 dossier), and October 2026 was unrevised in the November release. If November is revised, the resolver uses the release's stated change ("zvýšil/snížil o … bodu") or the two printed values.

## Base rate
- December changes of the composite 2015–2025: 5 rises, 5 falls, 1 unchanged (n = 11). 2003–2025: 13 rises, 9 falls, 1 unchanged (n = 23). All monthly changes 2003–2026: 141 rises, 134 falls, 11 unchanged (n = 286). After a rise of ≥2.0 points: next month 14 rises, 18 falls (n = 32). Own counts from ČSÚ Tab. 1 (kprcr112426_1.xlsx). An unchanged reading resolves NO (about 4% of months).

## Our record for this kind of question
### Our record for this kind of question (dossier)
Class stats-release: 46 resolved claims in our editions before 2026-12-24; 61% came true.

## Case record
## Case record: cz-business-consumer-confidence
Earlier claims of this running story in our editions, oldest first (1; 0 still pending). Outcomes are from data/resolutions.
- edition 2026-11-25 (events of 2026-11-24), cz-conf-25: Czech confidence in November — measured 100.2

## Schedule slip
- stats-release: rate 0.001 (prior 0.01, own 0/123) — `node scripts/refdata/slip.mjs stats-release`. Same release as claim 1.

## Risks
- Ties (unchanged at one decimal) resolve NO.
- A November revision in the December release shifts the bar.

## Sources
- data/dossiers/2026-12-24/cz-confidence-dec-24.md (all sources listed there)
- https://csu.gov.cz/rychle-informace/konjunkturalni-pruzkumy-listopad-2026 (read 2026-12-21T17:54Z)
