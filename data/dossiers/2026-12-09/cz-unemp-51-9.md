# cz-unemp-51-9

**Claim:** The share of unemployed persons in the Czech Republic for November 2026, published by the Labour Office of the Czech Republic on 8 December 2026, is 5.1% or higher.
**Criterion:** YES if the national "podíl nezaměstnaných osob" for end-November 2026 in the Labour Office's first release published on Tuesday 8 December 2026 (Prague time) is 5.1% or higher; NO if it is 5.0% or lower. Later revisions do not count. If no November figure is published on 8 December 2026, the claim has no value (it is derived from cz-unemp-nov-9); a late source means pending, not NO.
**Deadline:** 2026-12-08T23:59:00+01:00 (Europe/Prague); expected about 10:00.
**Written:** 2026-12-06T18:05:00Z

Derived from the interval claim `cz-unemp-nov-9` (event ">" 5.05). Full facts, sources and read times are in `data/dossiers/2026-12-09/cz-unemp-nov-9.md`; the key ones are repeated here.

## Schedule
- Release date inferred from the pattern (8th of the month or the next working day; 8 Sep, 8 Oct, 9 Nov 2026; 8 Dec 2025), not from a published calendar — https://up.gov.cz/tiskove-zpravy (read 2026-12-06T17:58:29Z) "Nezaměstnanost v říjnu zůstala na úrovni 5,0 % … 9. listopadu 2026". ING's week-ahead of 4 Dec 2026 expects the figure in the week of 7–11 December — https://think.ing.com/articles/cee-cca-week-ahead-turkey-rate-decision-and-inflation-data-from-hungary-and-czech-republic/ (read 17:58:16Z).

## Facts
- October 2026 (first release): 5.0% for the fourth month in a row; 370,226 job seekers (+1,849 on September); 106,252 vacancies (+1,893); the share rose by 0.1 pt in five of fourteen regions and was flat in the rest — https://www.ceskenoviny.cz/zpravy/nezamestnanost-v-cesku-v-rijnu-zustala-na-peti-procentech/2899211 (published 2026-11-09T10:01, read 2026-12-06T17:58:15Z) "na stejné hodnotě se drží čtvrtý měsíc v řadě".
- Patria's Dominik Rusinko after the October release — same report "útlum venkovních prací se zpravidla výrazněji projeví až v listopadu a prosinci. Letošní vývoj tak vyznívá hůře, než by odpovídalo obvyklé sezonnosti".
- Deloitte's David Marek — same report "se v české ekonomice postupně zvyšuje strukturální nezaměstnanost".
- 2026 path (first releases): Jan 5.1, Feb 5.2, Mar 5.0, Apr 4.9, May 4.8, Jun 4.8, Jul 5.0, Aug 5.0, Sep 5.0, Oct 5.0 — https://up.gov.cz/tiskove-zpravy and pages 2–4 (read 2026-12-06T17:58–18:00Z). The figure was last at 5.1% or higher in February 2026.
- ING expects no change in November — https://think.ing.com/articles/cee-cca-week-ahead-turkey-rate-decision-and-inflation-data-from-hungary-and-czech-republic/ (published 2026-12-04) "The unemployment rate likely remained unchanged in November".
- November 2025: unchanged at 4.6%, job seekers +802; analysts called stagnation typical for November — https://www.ceskenoviny.cz/zpravy/-nezamestnanost-v-cesku-zustala-v-listopadu-na-46-procenta/2757425 (published 2025-12-08T10:01, read 17:58:35Z) "Sezonní vývoj působí v listopadu na nezaměstnanost neutrálně".
- November 2024: +0.1 pt to 3.9%, job seekers +1,422 — https://www.ceskenoviny.cz/zpravy/nezamestnanost-v-listopadu-stoupla-na-39-volnych-mist-ubylo/2606393 (read 18:00:47Z) "vzrostla o 0,1 procentního bodu na 3,9 procenta".

## Base rate
- Reference class: the national share rises month on month in November (first release). Ten Novembers with a sourced direction (2011, 2013, 2016, 2017, 2018, 2019, 2022, 2023, 2024, 2025): up 3 (2011, 2013, 2024), unchanged 5, down 2. Rate 0.30, n = 10. Sources in the main dossier.
- hint (n = 8): 2016–2025 without 2020 and 2021 (not found): up 1 (2024), unchanged 5, down 2.
- How this case differs: 5.0% has held for four months while the register grew in October and analysts called October worse than seasonal; the unrounded level is not known.

## Case record
## Case record: cz-unemployment
No earlier claim of this case in our editions.

## Schedule slip
- Class `stats-release`: prior 0.01, own 0/100, rate 0.002 [estimate]. The date is inferred from the pattern; no sign of a move.

## Consensus and surprise size
- Consensus 5.0% (ING, one house); scale 0.07 pt (rms of sourced November changes, n = 9; see main dossier); `node scripts/refdata/models.mjs quantiles 5.0 0.07 1.6` → {"q10":4.8565,"q50":5,"q90":5.1435}. The threshold 5.05 lies 0.7 of a scale above consensus.

## Risks
- For YES to fail: November seasonality is neutral, vacancies are rising, the only forecast read expects no change.
- For NO to fail: the rounded 5.0% may be near its upper edge after October's rise in the register; a November increase of the register of the size seen in 2022–2025 could be enough.
- If the release is not on 8 December, the claim has no value.

## Sources
- See `cz-unemp-nov-9.md`; pages cited here: ČTK 2899211, 2757425, 2606393; https://up.gov.cz/tiskove-zpravy ; the ING week-ahead of 4 Dec 2026.
