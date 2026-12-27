# cz-hpi-q3-30 (main claim, interval, story cz-house-prices)

- **Claim:** House prices in Czechia in the third quarter of 2026 are … % higher than a year earlier, according to the House Price Index (HPI) of the Czech Statistical Office (ČSÚ).
- **Criterion:** The year-on-year change, in % to one decimal, of the ČSÚ House Price Index for the third quarter of 2026: line H1 'Nákupy obydlí (včetně pozemků)' (all dwellings bought by households, new and existing, including land) in the table 'Index cen bytových nemovitostí (House Price Index)' of the release 'Indexy cen bytových nemovitostí - 3. čtvrtletí 2026'. ČSÚ prints index levels, not the percentage, so the figure is computed from the table with base 2015 = 100: (index for Q3 2026 ÷ index for Q3 2025 as shown in the same table − 1) × 100, rounded to one decimal (halves up); example for Q2 2026: 263.9 ÷ 243.0 gives 8.6. If the release has no 2015 = 100 table, the 2025 = 100 table is used in the same way. Only the first release counts; later revisions, Eurostat's own rounding, the Owner Occupied Housing index, the new- or existing-dwellings lines and the index of realised flat prices do not. If the table cannot be read, the year-on-year HPI figure a news agency quotes from the release may be used; the table prevails. The claim stays pending while the release is not published; if it is not published on 29 December 2026, the first release of the index for the third quarter of 2026 decides when it appears.
- **Event window:** 2026-12-29T09:00+01:00 to 2026-12-29T23:59+01:00 (Europe/Prague).
- **Deadline (resolves by):** 2026-12-31T05:00+01:00
- **Written:** 2026-12-27T20:30Z. Read times are UTC. Case key: cz-house-prices (new). Slip class: stats-release.

## Schedule
- ČSÚ's list of releases still due this year names 29 December — https://csu.gov.cz/produkty/newsletter-51-kalendarni-tyden-2026 (published 2026-12-18, read 2026-12-27T20:22Z) "29. 12. Indexy cen bytových nemovitostí - 3. čtvrtletí 2026".
- Hour: ČSÚ does not state it. The Q3 2025 edition, also issued on a 29 December, is stamped 09:00 on a Czech financial portal that republishes it (address in the planning file's notes; published 2025-12-29T09:00+01:00, read 2026-12-27T20:22Z). The ČTK story on Q2 came at 14:30 the same day — https://www.ceskenoviny.cz/zpravy/2880600 (published 2026-09-29T14:30+02:00).
- Where to read it: https://csu.gov.cz/produkty/indexy-cen-bytovych-nemovitosti-3-ctvrtleti-2026 (address by pattern; 404 on 27 December, as expected before release). The numbers are only in the attached xlsx/pdf ("Tabulková část - Index cen bytových nemovitostí", file 01400526q3.xlsx by pattern): take the link from the page source, download with curl and open with a spreadsheet library. `read.mjs` shows the page but not the figures. Fallback: ČTK/ČBA in the afternoon; Eurostat prc_hpi_q some days later.

## Facts
### What the figure is
- Name and definition: "Index cen bytových nemovitostí (House Price Index, HPI)", a price index of all residential property bought by households (flats and houses, new and existing, with the related land, whatever the final use), from actual transaction prices, quarterly; purchases between households are included, self-build is not — ČSÚ methodology https://csu.gov.cz/docs/107508/444b55f4-f2a2-4a63-c1fb-e7433f1fcd54/01400526q2m.pdf?version=1.0 (published 2026-09-29, read 2026-12-27T20:22Z) "Jedná se o celkové nákupy domácností nezávisle na konečném využití bytové nemovitosti".
- Weights of the published parts: new dwellings 16.0%, existing 84.0% (reference year 2021) — same document. The recent quarters behave as if the weight of new dwellings were about 0.2 (our arithmetic from the first releases of Q1 2025–Q2 2026).
- ČSÚ publishes index levels only (bases 2010, 2015 and, since Q1 2026, 2025 = 100), no percentages. Different bases can give a figure 0.1 apart after rounding (Q4 2025: 10.4 on base 2015, 10.3 on base 2010; Q1 2026: 10.1 against 10.0). The criterion therefore fixes base 2015 = 100.
- Revisions: usually one, of the preceding quarter, published with the next release — same methodology. In the last six releases neither the preceding quarter nor the same quarter a year earlier was revised (the last revision was Q3 2024, 224.1 to 224.7).

### Last eight quarters, first releases (index 2015 = 100, line H1; y/y; q/q; computed by us from each release's own table)
- Q3 2024: 224.1; +5.9%; +1.9% (since revised to 224.7) · Q4 2024: 230.2; +8.4%; +2.4% · Q1 2025: 235.6; +9.9%; +2.3% · Q2 2025: 243.0; +10.5%; +3.1%
- Q3 2025: 249.0; +10.8%; +2.5% · Q4 2025: 254.1; +10.4%; +2.0% · Q1 2026: 259.3; +10.1%; +2.0% · Q2 2026: 263.9; +8.6%; +1.8%
- Source: tables of the ČSÚ releases, each at https://csu.gov.cz/produkty/indexy-cen-bytovych-nemovitosti-N-ctvrtleti-YYYY (latest: https://csu.gov.cz/produkty/indexy-cen-bytovych-nemovitosti-2-ctvrtleti-2026, published 2026-09-29, table https://csu.gov.cz/docs/107508/0120cdb0-a4aa-2b89-07e3-cb4b9d90040f/01400526q2.xlsx?version=1.0, read 2026-12-27T20:22Z) "H1 NÁKUPY OBYDLÍ (VČETNĚ POZEMKŮ) … 235.6, 243, 249, 254.1, 259.3, 263.9". Eurostat shows 10.8, 10.3, 10.0, 8.6 y/y for the last four — https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/prc_hpi_q?geo=CZ&unit=RCH_A&sinceTimePeriod=2024-Q3 (updated 2026-10-01).
- Parts in Q2 2026: existing dwellings +10.0% y/y and +2.4% q/q; new dwellings +3.4% y/y and −0.6% q/q — same table (H12 263.1 after 256.9 and 239.2; H11 270.9 after 272.6 and 261.9).
- ČTK on Q2: "Meziročně vzrostly o 8,6 procenta, zatímco v prvním čtvrtletí to bylo o desetinu … nárůst o 1,8 procenta"; the slowdown came mainly from lower prices of new Prague dwellings — https://www.ceskenoviny.cz/zpravy/2880600 (published 2026-09-29T14:30+02:00, read 2026-12-27T20:21Z).

### What is known about Q3
- Older flats and new Prague flats sold in Q3 are already published by ČSÚ (14 December): second-hand flats +3.2% q/q and +13.4% y/y (Q2: +3.2%, +14.0%); new flats in Prague +5.1% q/q and +6.4% y/y (Q2: −1.0%, +3.1%) — https://csu.gov.cz/produkty/indexy-realizovanych-cen-bytu-3-ctvrtleti-2026 (published 2026-12-14, read 2026-12-27T20:22Z; tables https://csu.gov.cz/docs/107508/af886dc8-8d7f-c362-6993-4ad981461f8e/01400726q3s.xlsx?version=1.0 and https://csu.gov.cz/docs/107508/8d99dab3-0c8c-bf0a-f405-08b445abd344/01400726q3-n.xlsx?version=1.0) rows "3q/2026 | 304.3 | 354.6 | 343 … 103.7 | 103.1 | 103.2 … 112.1 | 113.8 | 113.4" and "3q/2026 | 279 | 105.1 | 106.4".
  These two series come from the same office and feed the same kind of data into the HPI; they rose faster in Q3 than in Q2 (new flats) or as fast (older flats).
- ČSOB housing index, Q3: flats +1.3% q/q and +9.3% y/y (slowest quarterly rise in over two years), houses +2.0% and +8.4%, land +2.6% and +10.5% — https://www.ceskenoviny.cz/zpravy/2899385 (published 2026-11-09, read 2026-12-27T20:21Z).
- Valuo, sold older flats in Q3: about +1% q/q and +10% y/y — https://www.ceskenoviny.cz/zpravy/2886094 (published 2026-10-11, read 2026-12-27T20:21Z).
- New Prague flats, asking prices in Q3: 193,814 Kč per m², +3% q/q and +12% y/y; 1,600 sold, −6% y/y — https://www.ceskenoviny.cz/zpravy/2890857 (published 2026-10-21, read 2026-12-27T20:24Z).
- Sreality, January–November asking prices: older flats +12% y/y, houses +7%, building plots +6%; 14% more flats on offer than a year earlier — https://www.ceskenoviny.cz/zpravy/2915992 (published 2026-12-15, read 2026-12-27T20:21Z).
- Mortgage rates: 4.79% in June, 4.9% in July, 5.0% in August, 5.24% in October, 5.42% in November; new lending in August 34.5 bn CZK against 48.9 bn in June — https://www.ceskenoviny.cz/zpravy/2880600, https://www.ceskenoviny.cz/zpravy/2915992.
- Komerční banka on Q2: seasonally adjusted HPI growth +1.4% q/q, lowest since Q1 2024, "je třeba toto zpomalení interpretovat s opatrností" because it hinged on new Prague dwellings — KB, Monitor cen nemovitostí (address among the story's sources in the planning file; published 2026-09-30, read 2026-12-27T20:22Z).

## For a number forecast: reference centre and the usual error
- **No analysts' consensus for this release was found.** Reference centre: **8.8%**, computed as follows.
- Base effect: the Q3 2025 index is 249.0 and Q2 2026 is 263.9, so y/y in Q3 2026 = 263.9 × (1 + q/q) ÷ 249.0 − 1. q/q +1.0% gives 7.0; +1.3% 7.4; +1.8% 7.9; +2.0% 8.1; +2.4% 8.5; +2.5% 8.6; +2.8% 9.0; +3.0% 9.2. The q/q of Q3 2025 that drops out was +2.5%. An unrevised index of 270.2 or less means 8.5% or less; 270.3–270.5 means 8.6%.
- Estimate of q/q from ČSÚ's flat price series: regression of the HPI's first-release q/q on the q/q of older flats and of new Prague flats, 12 quarters Q3 2023–Q2 2026: q/q +2.6%, y/y 8.75, taken as 8.8. Variants: separate equations for new and existing dwellings over the same 12 quarters 8.6; the same two methods over 29 quarters Q2 2019–Q2 2026 give 9.4 and 9.0.
- Simple alternative without that information: Q3 q/q equal to Q2's +1.8% gives 7.9. Private indices (ČSOB, Valuo) point to about +1.0 to +1.5% q/q, i.e. 7.0–7.6, well below the 3.2% of ČSÚ's own older-flat series.
- **Usual error (scale): 0.6 points** = rms error of the regression method for the y/y figure, each quarter predicted from the others, 19 quarters (Q2 2019–Q4 2020 and Q3 2023–Q2 2026): 0.58. Same method, true forecasts using only earlier quarters, last 12 quarters: 0.55. With the boom and bust of 2021–mid 2023 included (29 quarters) it is 1.04, driven by Q3 2021 (+4.0; ČSÚ revised the previous quarter by 3.2 points that day) and Q4 2022 (−2.0).
- Caveat: the flat price series were read as they stand today, not as first published, so past errors may be slightly understated.
- For comparison: change of the y/y rate from one quarter to the next (first releases): sd 3.35 over 29 quarters 2019–2026, 1.33 over the last eight. "Same q/q as last quarter": rms error 1.80 over 29 quarters, 0.74 over the last 12.
- Normal starting quantiles (`models.mjs quantiles 8.8 0.6 1.6`): q10 7.6, q50 8.8, q90 10.0.

## Base rate
- None for an interval claim. First-release q/q in third quarters: 2019 +1.9, 2020 +2.6, 2021 +7.3, 2022 +1.3, 2023 +0.2, 2024 +1.9, 2025 +2.5.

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
- Higher than the reference: new Prague flats jumped 5.1% in Q3; the method has come out too low in the last two quarters.
- Lower: private indices show a clear slowdown; houses and land, about which the flat series say nothing, may have weakened; the new-flat index is volatile and depends on which projects sold.
- Revision of Q2 2026 or Q3 2025 in the same release moves the y/y figure.
- Reading: agencies may round differently by 0.1 (other base, or Eurostat's figure).

## Sources
- https://csu.gov.cz/produkty/newsletter-51-kalendarni-tyden-2026 ; https://csu.gov.cz/produkty/indexy-cen-bytovych-nemovitosti-2-ctvrtleti-2026 ; https://csu.gov.cz/docs/107508/0120cdb0-a4aa-2b89-07e3-cb4b9d90040f/01400526q2.xlsx?version=1.0 ; https://csu.gov.cz/docs/107508/444b55f4-f2a2-4a63-c1fb-e7433f1fcd54/01400526q2m.pdf?version=1.0 ; ČSÚ releases Q1 2019–Q1 2026 at the addresses linked in their archive ; https://csu.gov.cz/produkty/indexy-realizovanych-cen-bytu-3-ctvrtleti-2026 ; https://csu.gov.cz/docs/107508/af886dc8-8d7f-c362-6993-4ad981461f8e/01400726q3s.xlsx?version=1.0 ; https://csu.gov.cz/docs/107508/8d99dab3-0c8c-bf0a-f405-08b445abd344/01400726q3-n.xlsx?version=1.0
- https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/prc_hpi_q?geo=CZ&unit=RCH_A&sinceTimePeriod=2024-Q3 ; https://www.ceskenoviny.cz/zpravy/2880600 ; https://www.ceskenoviny.cz/zpravy/2899385 ; https://www.ceskenoviny.cz/zpravy/2886094 ; https://www.ceskenoviny.cz/zpravy/2890857 ; https://www.ceskenoviny.cz/zpravy/2915992 ; KB's Monitor cen nemovitostí (30 September 2026) and the portal copy of the Q3 2025 release (addresses in the planning file)
