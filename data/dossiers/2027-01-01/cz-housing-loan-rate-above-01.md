# cz-housing-loan-rate-above-01 (binary, derived from cz-housing-loan-rate-nov-01: value > 5.295, story cz-cnb-loan-rates)

- **Claim:** The Czech National Bank's interest-rate statistics published on 31 December 2026 put the average interest rate on new housing loans to households in November 2026 at 5.30% or more.
- **Criterion:** YES if the Czech National Bank (ČNB) publishes its MFI interest-rate statistics for November 2026 on 31 December 2026 (by 23:59 CET) and the average interest rate on new koruna housing loans to households (úvěry na bydlení, nové obchody; ARAD series SMIRNOOBUVMIRS305CZK011111), to two decimals as first published, is 5.30% or higher. NO if it is 5.29% or lower, or if ČNB does not publish the November figure by 23:59 CET on 31 December 2026. The deciding figure is the one in ČNB's commentary on MFI interest rates (Komentář k úrokovým sazbám MFI) or, if the commentary does not print it, the first value of the ARAD series. The narrower rates for mortgage loans only or for purely new loans, the annual percentage rate of charge, the rate on outstanding loans, the banking association's Hypomonitor and later revisions do not count. If the figure was published in time but cannot be read by the deadline, the claim stays pending.
- **Event window:** 2026-12-31T10:00:00+01:00 to 2026-12-31T23:59:00+01:00 (Europe/Prague).
- **Deadline (resolves by):** 2027-01-02T05:00:00+01:00
- **Written:** 2026-12-29T19:07:00+01:00 (Europe/Paris). Read times are UTC. Case key: cz-mortgage-rates. Slip class: stats-release.

## Schedule
- ČNB's release calendar, sheet 2026: MFI interest rates for November on 31 December 2026 at 10:00 — https://www.cnb.cz/export/sites/cnb/cs/.galleries/kalendar/harmonogram.xls (file last saved 2026-12-20, read 2026-12-29T17:59Z) "2026-12-31 10:00:00 | Úrokové sazby měnových finančních institucí v ČR | za listopad 2026" (cell values; the date cell is a date format).
- The commentary comes with the data: Kurzy.cz reposted the October commentary on the release day, stamped 10:00 — https://zpravy.kurzy.cz/883769-urokove-sazby-menovych-financnich-instituci-v-cr-komentar-cnb-ke-zverejnenym-udajum-za-rijen-2026/ (published 2026-11-30T10:00+01:00, read 2026-12-29T18:03Z).
- Holidays: the November figures of earlier years came out before New Year each time we could check: 30 December 2022 (https://zpravy.kurzy.cz/689652-urokove-sazby-menovych-financnich-instituci-v-listopadu-v-cr/, stamped 11:42), 29 December 2023 (https://zpravy.kurzy.cz/753550-urokove-sazby-menovych-financnich-instituci-v-cr-listopad-2023/), 31 December 2024 (https://zpravy.kurzy.cz/795350-urokove-sazby-menovych-financnich-instituci-v-cr-listopad-2024/, stamped 10:00). No late commentary found. The date for November 2025 was not checked.
- ČNB overwrites the commentary page every month; the figure stays readable in ARAD and in the Kurzy.cz repost.

## Facts
### Which figure
- October 2026: 5.15% — https://www.cnb.cz/cs/statistika/menova-a-financni-statistika/urokova-statistika/komentar-urokove-sazby-mfi/ (commentary on October data, released 2026-11-30, read 2026-12-29T17:58Z) "když sazba u spotřebitelských úvěrů činila 8,10 % a u úvěrů na bydlení dosáhla 5,15 %"
- September 2026: 5.05% — https://zpravy.kurzy.cz/880102-urokove-sazby-menovych-financnich-instituci-v-cr-komentar-cnb-ke-zverejnenym-udajum-za-zari-2026/ (published 2026-10-30, read 2026-12-29T18:03Z) "přičemž sazba u spotřebitelských úvěrů činila 7,96 % a sazba u úvěrů na bydlení 5,05 %"
- August 2026: 4.94% — https://zpravy.kurzy.cz/876424-urokove-sazby-menovych-financnich-instituci-v-cr-30-9-2026/ (published 2026-09-30, read 2026-12-29T18:02Z) "V případě úvěrů na bydlení úroková sazba vzrostla o 0,10 procentního bodu na 4,94 %."
- ARAD series: SMIRNOOBUVMIRS305CZK011111, "Statistika úrokových sazeb - nové obchody - úvěry: Úroková sazba, Domácnosti + NISD, Na bydlení, CZK, Banky včetně stavebních spořitelen, Měsíční" — linked from the commentary page, https://www.cnb.cz/arad/ (undated, read 2026-12-29T18:00Z); last value October 2026, 5.15.
- Do not confuse it with other ČNB rates for October: mortgage loans only 5.07 (the older commentaries printed it next to the housing figure); purely new loans incl. top-ups 5.41 (ARAD ...305CZK013111); refinanced 5.32 (...012111); other new arrangements, mostly rate resets at the same bank, 4.88 (...014111).
- First release or revision: the first figures of 14 months (November 2023, November 2024, April–August and December 2025, February, April, June, August, September and October 2026 checked) equal today's ARAD values; March 2026 was first 4.51 and is now 4.53 (https://zpravy.kurzy.cz/858841-urokove-sazby-menovych-financnich-instituci-v-cr-brezen-2026/).
- No ČTK report on this ČNB figure was found; ČTK reports the Hypomonitor and the Hypoindex. Kurzy.cz and mortgage sites pick up ČNB's figure, e.g. https://www.hyponamiru.cz/sazby-hypotek-podle-cnb-v-rijnu-2026-515-za-rok-o-057-bodu-vys/ (published 2026-12-01, read 2026-12-29T17:59Z) "V září to bylo 5,05 % a v říjnu loňského roku 4,58 %".

### November evidence
- Hypomonitor (banking association ČBA, newly granted mortgages without refinancing): 5.42% in November after 5.24% — https://www.ceskenoviny.cz/zpravy/2915158 (ČTK, published 2026-12-14 06:01, read 2026-12-29T17:59Z) "Úrokové sazby v průměru vzrostly na 5,42 procenta z říjnových 5,24 procenta."
- +0.18 point is the largest monthly rise since 2022 (unrounded 5.238 to 5.422) — https://www.cbamonitor.cz/statistika/prumerna-urokova-sazba-novych-hypotek (read 2026-12-29T17:59Z).
- Other parts of Hypomonitor rose less: all loans incl. refinancing 5.22 to 5.39 (+0.16); refinanced from another bank 5.16 to 5.26 (+0.10); the volume of new loans fell from 28.6 to 26.3 billion crowns, that of loans refinanced from another bank rose from 7.5 to 8.5 billion — https://www.cbamonitor.cz/publicistika/soubory/cba-hypomonitor-data (data file of 14 December, read 2026-12-29T18:04Z).
- ČBA's own estimate of ČNB's November mortgage-only rate: 5.25 after 5.07 (+0.18); purely new loans 5.47 after 5.31 — https://www.cbamonitor.cz/statistika/prumerna-urokova-sazba-novych-hypotek "Data ČNB jsou pro poslední měsíc doodhadnuta přepočtem sazby z ČBA Hypomonitoru do AAR podoby a upravena o historický a současný rozdíl mezi novými a refinancovanými úvěry." It is an estimate of a neighbouring series, not of the figure in the claim.
- ČNB raised the two-week repo rate by 0.25 point to 4.00%, decided on 5 November, in force from 6 November — https://www.cnb.cz/cs/casto-kladene-dotazy/.galleries/vyvoj_repo_historie.txt (read 2026-12-29T17:59Z) "20261106|4,00"; https://www.ceskenoviny.cz/zpravy/2899799 (ČTK, published 2026-11-10, read 2026-12-29T18:01Z) "Ta 5. listopadu zvýšila dvoutýdenní repo sazbu o 0,25 procentního bodu na 4,00 procenta." Our file pipeline/reference-data/central-banks.json stops at 3.75 (June 2026).
- Five-year swaps rose to 4.91% in October and fell to 4.68% in November; ČBA reads the November mortgage rate as a delayed effect of September and October — https://www.cbamonitor.cz/aktuality/cba-hypomonitor-ochlazeni-hypotecniho-trhu-se-sazbou-5-42 (published 2026-12-14, read 2026-12-29T18:03Z) "České pětileté úrokové swapy v listopadu klesly o 0,23 procentního bodu na 4,68 % z říjnových 4,91 %"
- Offered rates (Swiss Life Hypoindex, start of month): October 5.79, November 5.96, December 5.81 — https://www.ceskenoviny.cz/zpravy/2912835 (ČTK, published 2026-12-09, read 2026-12-29T18:01Z) "činila 5,81 procenta, proti listopadu klesla o 0,15 procentního bodu".
- 5.27% or more would be the highest since December 2023 (5.41; January 2024: 5.26) — ARAD.

### ČNB figure and Hypomonitor, 24 months
ČNB: ARAD series SMIRNOOBUVMIRS305CZK011111. Hypomonitor: https://www.cbamonitor.cz/statistika/prumerna-urokova-sazba-novych-hypotek (new mortgages without refinancing). Read 2026-12-29T17:59–18:04Z.

| Month | ČNB, % | change | Hypomonitor, % | change | difference |
|---|---|---|---|---|---|
| 2024-11 | 4.78 | -0.07 | 4.85 | -0.05 | -0.02 |
| 2024-12 | 4.71 | -0.07 | 4.80 | -0.05 | -0.02 |
| 2025-01 | 4.78 | +0.07 | 4.78 | -0.02 | +0.09 |
| 2025-02 | 4.75 | -0.03 | 4.72 | -0.06 | +0.03 |
| 2025-03 | 4.74 | -0.01 | 4.68 | -0.04 | +0.03 |
| 2025-04 | 4.73 | -0.01 | 4.65 | -0.03 | +0.02 |
| 2025-05 | 4.69 | -0.04 | 4.60 | -0.05 | +0.01 |
| 2025-06 | 4.67 | -0.02 | 4.56 | -0.04 | +0.02 |
| 2025-07 | 4.63 | -0.04 | 4.53 | -0.03 | -0.01 |
| 2025-08 | 4.62 | -0.01 | 4.52 | -0.01 | +0.00 |
| 2025-09 | 4.61 | -0.01 | 4.52 | +0.00 | -0.01 |
| 2025-10 | 4.58 | -0.03 | 4.48 | -0.04 | +0.01 |
| 2025-11 | 4.56 | -0.02 | 4.48 | +0.00 | -0.02 |
| 2025-12 | 4.57 | +0.01 | 4.49 | +0.01 | +0.00 |
| 2026-01 | 4.55 | -0.02 | 4.48 | -0.01 | -0.01 |
| 2026-02 | 4.55 | +0.00 | 4.46 | -0.02 | +0.02 |
| 2026-03 | 4.53 | -0.02 | 4.43 | -0.03 | +0.01 |
| 2026-04 | 4.55 | +0.02 | 4.52 | +0.09 | -0.07 |
| 2026-05 | 4.66 | +0.11 | 4.67 | +0.15 | -0.04 |
| 2026-06 | 4.73 | +0.07 | 4.79 | +0.12 | -0.05 |
| 2026-07 | 4.84 | +0.11 | 4.90 | +0.11 | -0.00 |
| 2026-08 | 4.94 | +0.10 | 5.00 | +0.10 | +0.00 |
| 2026-09 | 5.05 | +0.11 | 5.10 | +0.10 | +0.01 |
| 2026-10 | 5.15 | +0.10 | 5.24 | +0.14 | -0.04 |
| 2026-11 | not published | | 5.42 | +0.18 | |


## Consensus and usual surprise
- **No analysts' consensus exists or was found.** Stand-in, NOT a consensus: **5.33** = October's ČNB figure 5.15 + Hypomonitor's November change 0.18.
- **Usual error of this naive forecast (scale): 0.032 point** = standard deviation of (monthly change of the ČNB figure − monthly change of Hypomonitor), 24 months, November 2024–October 2026; mean -0.002; within 0.02 point in 17 of 24; largest +0.09 (January 2025).
- The error is not the same in all periods: last 12 months sd 0.028, mean −0.016; 34 months from January 2024 sd 0.044; 60 months sd 0.079.
- When rates rise fast the ČNB figure moves less than Hypomonitor, because it includes rate resets: in April–October 2026 ČNB +0.62 against Hypomonitor +0.81. In all 12 months since 2020 with a Hypomonitor rise of 0.13 or more the ČNB figure rose less, by 0.09 on average (10 of the 12 fall in November 2021–August 2022, when rises were mostly larger; in the two of 2026, May and October, by 0.04).
- Same data, simple regression of ČNB's change on Hypomonitor's change: slope 0.75 over 24 months, 0.69 over April–October 2026, 0.65 over all 81 months. With +0.18 these give 5.29, 5.28 and 5.28 (arithmetic, not a published forecast).
- With the change of the whole Hypomonitor including refinancing (+0.16) the naive sum is 5.31.
- No series in our reference data.

## Base rate
- The threshold needs a monthly rise of 0.15 point or more (from 5.15 to 5.30).
- Class: months that followed a rise of at least 0.10 point; a rise of 0.15 or more came in 11 of 25 (44%), February 2004–October 2026, counted from the ARAD series. Ten of the 11 fall in November 2021–February 2023 and one in 2007; in 2026 none of the four such months (largest rise this year: 0.11).
- Wider class: all months, 14 of 273 (5%). This case differs: rates are rising and Hypomonitor has already shown +0.18 for the month.
- hint (n = 5): months with a Hypomonitor rise of 0.13 to 0.24: ČNB's figure rose by 0.15 or more in 3 (November 2021 +0.15, April and May 2022 +0.17 each) and by less in 2 (May 2026 +0.11, October 2026 +0.10).

## Our record for this kind of question
### Our record for this kind of question (dossier)
Class stats-release: 50 resolved claims in our editions before 2027-01-01; 60% came true.

## Case record: cz-mortgage-rates
No earlier claim of this case in our editions.

## Schedule slip
```
class                         prior   own         rate (P that the event slips)
stats-release                 0.01    0/139       0.001  [estimate]
```
- No sign that the date may move.

## Risks
- Lower than the stand-in: ČNB's average includes rate resets (4.88% in October) and refinancing, which follow the market with a delay; more refinancing in November pulls the average down; swaps fell in November.
- Higher: loans agreed at October's peak of swaps were still being signed; the reset and refinancing parts rose by 0.05 to 0.15 a month in August–October and could catch up.
- Reading risk: the page can print several housing or mortgage rates; only the figure for "úvěry na bydlení" among new loans to households counts.

## Missing
- An analysts' consensus; the volumes behind ČNB's November average; a check of the November 2025 release date.

## Sources
- https://www.cnb.cz/export/sites/cnb/cs/.galleries/kalendar/harmonogram.xls ; https://www.cnb.cz/cs/statistika/menova-a-financni-statistika/urokova-statistika/komentar-urokove-sazby-mfi/ ; its English version https://www.cnb.cz/en/statistics/monetary-and-financial-statistics/MFI-Interest-Rate-Statistics/commentary-on-mfi-interest-rates/ ; https://www.cnb.cz/arad/ (series 305CZK011111, 012111, 013111, 014111) ; https://www.cnb.cz/cs/casto-kladene-dotazy/.galleries/vyvoj_repo_historie.txt
- ČNB's monthly publication: https://www.cnb.cz/export/sites/cnb/cs/statistika/files/menova_stat_publ/2026/menstat_2026-11_CZ.pdf and the issues 2026-10, 2026-09, 2025-11
- https://www.cbamonitor.cz/statistika/prumerna-urokova-sazba-novych-hypotek ; https://www.cbamonitor.cz/aktuality/cba-hypomonitor-ochlazeni-hypotecniho-trhu-se-sazbou-5-42 ; https://www.cbamonitor.cz/publicistika/soubory/cba-hypomonitor-data ; https://www.cbamonitor.cz/aktuality/cba-hypomonitor-pokracujici-podzimni-sila-pri-mirne-vyssi-sazbe-524 ; https://www.cbamonitor.cz/statistika/uroky-nove-uvery ; https://www.cbamonitor.cz/aktuality/bankovni-statistika-za-rijen-2026
- https://www.ceskenoviny.cz/zpravy/2915158 ; https://www.ceskenoviny.cz/zpravy/2912835 ; https://www.ceskenoviny.cz/zpravy/2899799 ; https://www.ceskenoviny.cz/zpravy/2887526
- Kurzy.cz reposts of ČNB's commentaries: https://zpravy.kurzy.cz/816933-urokove-sazby-menovych-financnich-instituci-v-cr-duben-2025/ ; https://zpravy.kurzy.cz/819489-urokove-sazby-menovych-financnich-instituci-v-cr-kveten-2025/ ; https://zpravy.kurzy.cz/823176-urokove-sazby-menovych-financnich-instituci-v-cr-31-7-2025/ ; https://zpravy.kurzy.cz/826640-urokove-sazby-menovych-financnich-instituci-v-cr-cervenec-2025/ ; https://zpravy.kurzy.cz/831779-urokove-sazby-menovych-financnich-instituci-v-cr-srpen-2025/ ; https://zpravy.kurzy.cz/848108-urokove-sazby-menovych-financnich-instituci-v-cr-prosinec-2025/ ; https://zpravy.kurzy.cz/855073-urokove-sazby-menovych-financnich-instituci-v-cr-31-3-2026/ ; https://zpravy.kurzy.cz/858841-urokove-sazby-menovych-financnich-instituci-v-cr-brezen-2026/ ; https://zpravy.kurzy.cz/861622-urokove-sazby-menovych-financnich-instituci-v-cr-duben-2026/ ; https://zpravy.kurzy.cz/869651-urokove-sazby-menovych-financnich-instituci-v-cr-31-7-2026/ ; https://zpravy.kurzy.cz/876424-urokove-sazby-menovych-financnich-instituci-v-cr-30-9-2026/ ; https://zpravy.kurzy.cz/880102-urokove-sazby-menovych-financnich-instituci-v-cr-komentar-cnb-ke-zverejnenym-udajum-za-zari-2026/
- https://www.hyponamiru.cz/sazby-hypotek-podle-cnb-v-rijnu-2026-515-za-rok-o-057-bodu-vys/
- Unreachable: https://www.cnb.cz/cs/statistika/kalendar/ (404; the .xls was used instead); web.archive.org (blocked here), so older commentaries were read in the Kurzy.cz reposts.


## Added after the vendors' search (evening of 2026-12-29)

Confirmed on the pages below by our own agent (claude-opus-5-5, finished 2026-12-29T20:45:29Z). Leads came from other vendors' models; none of their figures is used. Nothing here is decisive (no cancellation, move out of the window or settled outcome).

- ČBA Hypomonitor: the average rate on refinanced mortgages (internal and external, 9.68 bn CZK) in November 2026 was 5.29%, against 4.45% a year earlier (the dossier had only the narrower 'refinanced from another bank' rate). — https://www.cbamonitor.cz/aktuality/cba-hypomonitor-ochlazeni-hypotecniho-trhu-se-sazbou-5-42 (published 2026-12-14, read 2026-12-29T21:42:07+01:00) "Průměrná sazba refinancovaných hypoték v listopadu činila 5,29 %, proti 4,45 % před rokem."
- ČBA Hypomonitor: new and refinanced mortgages together came to 36.0 bn CZK in 8,216 contracts in November 2026, about 3% less than in October. — https://www.cbamonitor.cz/aktuality/cba-hypomonitor-ochlazeni-hypotecniho-trhu-se-sazbou-5-42 (published 2026-12-14, read 2026-12-29T21:44:00+01:00) "Celkově banky a stavební spořitelny v listopadu vykázaly nové a refinancované hypotéky v objemu 36,0 mld. Kč, což je přibližně o 3 % méně než v říjnu"
- Swiss Life Select's analyst attributed the December Hypoindex fall mainly to ČSOB Hypoteční banka cutting its rates by 0.2 point in November; other banks, mostly smaller ones, kept offers unchanged or raised them slightly. — https://www.ceskenoviny.cz/zpravy/2912835 (published 2026-12-09 (ČTK), read 2026-12-29T21:42:25+01:00) "V listopadu snížila ČSOB Hypoteční banka sazby o 0,2 bodu. Ostatní banky, zejména ty menší, své nabídky většinou ponechaly beze změny nebo hypotéky mírně zdražily."
- ČNB Měnová statistika 12/2026, Table 10 (October data): new building-society housing loans averaged 6.05%, up 0.14 point; total housing loans 5.15% (volume 73.6 bn CZK). — https://www.cnb.cz/export/sites/cnb/cs/statistika/files/menova_stat_publ/2026/menstat_2026-12_CZ.pdf (published 2026-12-01 (PDF creation date), read 2026-12-29T21:45:00+01:00) "Úroková sazba z úvěrů ze stavebního spoření se zvýšila, a to o 0,14 procentního bodu na 6,05 %."
