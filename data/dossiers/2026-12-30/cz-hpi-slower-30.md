# cz-hpi-slower-30 (derived claim, story cz-house-prices)

- **Claim:** House prices in Czechia rose more slowly year on year in the third quarter of 2026 than the 8.6% of the second quarter, according to the House Price Index that the Czech Statistical Office (ČSÚ) publishes on 29 December 2026.
- **Criterion:** YES if ČSÚ publishes the House Price Index for the third quarter of 2026 on 29 December 2026 (by 23:59 CET) and the figure that settles cz-hpi-q3-30 (year-on-year change of line H1, base 2015 = 100, computed from the release and rounded to one decimal) is 8.5% or less. NO if it is 8.6% or more, or if ČSÚ does not publish the index by 23:59 CET on 29 December 2026. The threshold is fixed at 8.6%, the second-quarter figure as first published on 29 September 2026; it is not read again, and a revision of the second quarter does not change it. The number decides, not the wording of the release or of news agencies. If the index was published in time but cannot be read by the deadline, the claim stays pending.
- **Event window:** 2026-12-29T09:00+01:00 to 2026-12-29T23:59+01:00 (Europe/Prague).
- **Deadline (resolves by):** 2026-12-31T05:00+01:00
- **Written:** 2026-12-27T20:30Z. Read times are UTC. Case key: cz-house-prices (new). Slip class: stats-release.

## Schedule
- ČSÚ's list of releases still due this year names 29 December — https://csu.gov.cz/produkty/newsletter-51-kalendarni-tyden-2026 (published 2026-12-18, read 2026-12-27T20:22Z) "29. 12. Indexy cen bytových nemovitostí - 3. čtvrtletí 2026".
- Hour: ČSÚ does not state it. The Q3 2025 edition, also issued on a 29 December, is stamped 09:00 on a Czech financial portal that republishes it (address in the planning file's notes; published 2025-12-29T09:00+01:00, read 2026-12-27T20:22Z). The ČTK story on Q2 came at 14:30 the same day — https://www.ceskenoviny.cz/zpravy/2880600 (published 2026-09-29T14:30+02:00).
- Where to read it: https://csu.gov.cz/produkty/indexy-cen-bytovych-nemovitosti-3-ctvrtleti-2026 (address by pattern; 404 on 27 December, as expected before release). The numbers are only in the attached xlsx/pdf ("Tabulková část - Index cen bytových nemovitostí", file 01400526q3.xlsx by pattern): take the link from the page source, download with curl and open with a spreadsheet library. `read.mjs` shows the page but not the figures. Fallback: ČTK/ČBA in the afternoon; Eurostat prc_hpi_q some days later.

## Facts
- Threshold confirmed from ČSÚ's own table: Q2 2026 as first published 263.9 against 243.0 a year earlier (2015 = 100) = +8.6% (8.60); 277.1 against 255.2 (2010 = 100) and 107.5 against 99.0 (2025 = 100) also give 8.6 — https://csu.gov.cz/produkty/indexy-cen-bytovych-nemovitosti-2-ctvrtleti-2026 (published 2026-09-29), table https://csu.gov.cz/docs/107508/0120cdb0-a4aa-2b89-07e3-cb4b9d90040f/01400526q2.xlsx?version=1.0 (read 2026-12-27T20:22Z). ČTK and Eurostat give 8.6 too — https://www.ceskenoviny.cz/zpravy/2880600, https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/prc_hpi_q?geo=CZ&unit=RCH_A&sinceTimePeriod=2024-Q3.
- What it takes: with no revisions the Q3 index must be 270.2 or less, i.e. a rise of at most 2.39% on the quarter, for YES. Quarterly rises as first published: Q3 2025 +2.5, Q4 +2.0, Q1 2026 +2.0, Q2 +1.8.
- Older flats and new Prague flats sold in Q3 are already published by ČSÚ (14 December): second-hand flats +3.2% q/q and +13.4% y/y (Q2: +3.2%, +14.0%); new flats in Prague +5.1% q/q and +6.4% y/y (Q2: −1.0%, +3.1%) — https://csu.gov.cz/produkty/indexy-realizovanych-cen-bytu-3-ctvrtleti-2026 (published 2026-12-14, read 2026-12-27T20:22Z; tables https://csu.gov.cz/docs/107508/af886dc8-8d7f-c362-6993-4ad981461f8e/01400726q3s.xlsx?version=1.0 and https://csu.gov.cz/docs/107508/8d99dab3-0c8c-bf0a-f405-08b445abd344/01400726q3-n.xlsx?version=1.0) rows "3q/2026 | 304.3 | 354.6 | 343 … 103.7 | 103.1 | 103.2 … 112.1 | 113.8 | 113.4" and "3q/2026 | 279 | 105.1 | 106.4".
- Private indices for Q3: ČSOB flats +1.3% q/q, houses +2.0%, land +2.6% — https://www.ceskenoviny.cz/zpravy/2899385 (published 2026-11-09); Valuo older flats about +1% — https://www.ceskenoviny.cz/zpravy/2886094 (published 2026-10-11).
- Annual growth has slowed in each of the last three releases: 10.8, 10.4, 10.1, 8.6.
- All other facts: data/dossiers/2026-12-30/cz-hpi-q3-30.md.

## For a number forecast: reference and the usual error
- Reference centre 8.8, usual error 0.6 (method in the main dossier; not a consensus): the threshold lies 0.2 below the reference, a third of a scale. Assuming Q2's quarterly pace repeats gives 7.9 instead.
- This claim is derived from the range of cz-hpi-q3-30 (`derived {from, event: "<", x: 8.6}`) and gets no figure of its own. The figure is rounded to one decimal, so YES means 8.5 or less.

## Base rate
- Class: quarterly HPI releases in which the y/y rate was lower than in the previous release (first releases, to one decimal), Q2 2019–Q2 2026: 13 of 29 (45%); last 12 releases: 4 of 12. How this case differs: growth is already in a slowdown (three in a row), but the flat price series for the same quarter did not slow on the quarter.

## Our record for this kind of question
### Our record for this kind of question (dossier)
Class stats-release: 48 resolved claims in our editions before 2026-12-30; 63% came true.

## Case record: cz-house-prices
No earlier claim of this case in our editions.

## Schedule slip
```
class                         prior   own         rate (P that the event slips)
stats-release                 0.01    0/134       0.001  [estimate]
```
- No sign that the date may move; 29 December 2026 is a working day in Czechia.

## Risks
- The threshold is close to the reference; one tenth decides.
- New Prague flats swung from −1.0% to +5.1% on the quarter and carry about a fifth of the index.
- A revision of the Q3 2025 or Q2 2026 index in the same release.
- Publication after 29 December would be NO.

## Sources
- As in the main dossier; for the threshold https://csu.gov.cz/produkty/indexy-cen-bytovych-nemovitosti-2-ctvrtleti-2026, https://csu.gov.cz/docs/107508/0120cdb0-a4aa-2b89-07e3-cb4b9d90040f/01400526q2.xlsx?version=1.0, https://www.ceskenoviny.cz/zpravy/2880600, https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/prc_hpi_q?geo=CZ&unit=RCH_A&sinceTimePeriod=2024-Q3
