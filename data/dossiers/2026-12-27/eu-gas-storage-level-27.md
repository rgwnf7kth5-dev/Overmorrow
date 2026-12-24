# eu-gas-storage-level-27 (main claim, story eu-gas-storage-weekend)

- **Claim (interval):** EU gas storage facilities are … % full at the end of gas day 26 December 2026 (06:00 CET on 27 December), according to Gas Infrastructure Europe's AGSI+ data.
- **Criterion:** The EU aggregate 'full' percentage, to two decimals, for the gas day labelled 26 December 2026 (it starts at 06:00 CET on 26 December and ends at 06:00 CET on 27 December), as shown by GIE's AGSI+ platform (agsi.gie.eu) or by a page or news agency that reproduces the AGSI+ value with its gas day (gasspeicherkarte.de/gasspeicher-europa, where the width of the fill bar gives two decimals; TASS citing GIE). The value as first read by the resolver between 19:00 CET on 27 December and 05:00 CET on 29 December 2026 counts; if several values are read, the earliest reading counts, and AGSI+ itself prevails over a mirror or news agency read at the same time or showing a different figure for the same gas day. A value shown with more than two decimals is rounded to two; if only a one-decimal figure can be read by the deadline, it is taken as it stands (54.3 = 54.30). Later revisions do not count. Values for any other gas day, for single countries or for Europe including Ukraine or the United Kingdom do not count. The gas day ends whatever happens, so there is no 'no value' outcome: the claim stays pending while no value for gas day 26 December is shown, and if none is shown by 05:00 CET on 29 December the value first published for that gas day decides by the same rules.
- **Event window:** gas day 26 December, 2026-12-26T06:00+01:00 to 2026-12-27T06:00+01:00. Publication expected 2026-12-27 19:30 CET.
- **Deadline (resolves by):** 2026-12-29T05:00+01:00
- **Written:** 2026-12-24T19:27Z. Read times are UTC. Case key: eu-gas-storage-winter-2026. Slip class: stats-release.
- **Continuation:** second and last use of this question this calendar week; the first is eu-gas-storage-level-26 (gas day 24 December, edition of 26 December, still pending). Method, sources and wording are those of data/dossiers/2026-12-26/eu-gas-storage-level-26.md, moved two gas days on.
- This claim is frozen on Friday morning 25 December, two days before the event: the slip and late-news risk is larger than usual. Here it means that the figures for gas days 24 and 25 December (published on the evenings of 25 and 26 December) will not be known when the figure is frozen.

## Design note: which gas day belongs to the weekend edition
- A gas day runs 06:00 to 06:00 and carries the date on which it STARTS — https://www.gie.eu/transparency-platform/GIE_API_documentation_v007.pdf (file dated 2022-10-04, read 2026-12-23T17:59Z by the earlier dossier, not re-read) "gasDayStart: The start of the gas day reported upon"; "gasInStorage: Total amount of gas in storage at the facility, status at end of gas day".
- Gas day 26 December starts at 06:00 on Saturday 26 December, ends at 06:00 on Sunday 27 December and is published on Sunday evening: the event (the end of the gas day) and the publication both fall inside the weekend. Gas day 27 December ends on Monday and is outside the edition.

## Schedule
- AGSI+ publishes daily at 19:30 CET, second update 23:00 — same GIE document: "Data is updated every day at 19:30 CET and a second time at 23:00. Some SSO/LSO are not able to provide their data before 19:30 but these will be included in the second publication time."
- Christmas does not interrupt the series: in 2025 gas day 26 December was reported by TASS on 28 December — https://finance.mail.ru/article/gazprom-evropa-v-prazdniki-prodolzhaet-rekordnyimi-tempami-snizhat-zapasyi-gaza-69193665/ (published 2025-12-28T14:26+03:00; read by the earlier dossier 2026-12-23T17:56Z).
- The mirrors can run late: on Christmas Eve 2026 gas day 23 December, due at 19:30 CET, was still not shown at 20:23 CET by https://gasspeicherkarte.de/gasspeicher-europa (read 2026-12-24T19:22Z: "55,0 % EU gesamt, Gastag 22.12.2026") nor by https://energyriskiq.com/gas-storage-levels-in-europe (read 19:23Z: "EU storage is 55.0% full (gas day 22 Dec)"). The day before, the mirror had gas day 22 at 20:15 CET (earlier dossier, overnight check).
- Where to read it: AGSI+'s public page loads its table by script (no figures for a plain reader; API needs a key). The mirror https://gasspeicherkarte.de/gasspeicher-europa shows one decimal in the text and two in the bar width of the page source. Cross-check: https://www.bfe-ogd.ch/ogd102_fuellstand_gasspeicher.csv (one decimal plus TWh; refreshed daily at about 10:00 CET, two gas days behind: the file of 24 December 09:00Z ends at gas day 22).

## Facts
### Level now
- Gas day 22 December (latest confirmed at writing): EU 55.0% full, 622 of 1,132 TWh, −0.29 pt on the day, marked provisional — https://gasspeicherkarte.de/gasspeicher-europa (read 2026-12-24T17:57Z and 19:22Z) "55,0 % EU gesamt, Gastag 22.12.2026 … 622 von 1.132 TWh · Ausspeicherung (−0,29 Prozentpunkte) · Wert vorläufig". Two decimals: 54.95 (bar width read in the overnight check of the earlier dossier, 2026-12-24T04:07Z); the Swiss file gives 55.0% and 622.2 TWh (622.2 ÷ 1,132.2 = 54.95) — https://www.bfe-ogd.ch/ogd102_fuellstand_gasspeicher.csv (file last modified 2026-12-24T09:00:19Z, downloaded 17:21Z).
- First AGSI+ reading of gas day 22: 622.2059 TWh, unchanged later; gas day 21: 625.4915, later 625.4886 — https://voltstack.energy/insights/eu-gas-storage-tracker-winter-2026 (page updated 24 Dec 2026, read 2026-12-24T17:58Z) "22 Dec 622.2059 622.2059 0.0000 no 21 Dec 625.4915 625.4886 -0.0029 no". Of 13 gas days from 10 to 22 December, seven were later revised by 0.01 TWh or more, the largest by 1.02 TWh (0.09 pt, 14 December).
- Gas day 23 December: NOT confirmed at writing. One tracker's page title reads "EU gas storage 54.7% full on Dec 23, 2026", but the same page says "page built Dec 23, 2026 23:32 UTC", which is before that gas day ended; no TWh figure was readable and no other page shows gas day 23 — https://gasalpha.com/eu-storage (read 2026-12-24T17:58Z and 18:47Z). Not used in the reference value. A level of 54.7 would mean a fall of about 0.25–0.30 pt on 23 December, in line with the days before.
- Seven days to gas day 22: −1.81 pt, average net withdrawal 2,929 GWh a day — https://energyriskiq.com/gas-storage-levels-in-europe (snapshot "Gas day 22 Dec 2026 · Published 23 Dec 2026", read 2026-12-24T18:56Z) "Change 1d -0.29 pp … Change 7d -1.81 pp … 7-day net withdrawal 2,929 GWh/d".
- Withdrawal on 22 December 3.3 TWh, the 56th day of net withdrawal in a row; 30-day balance −163 TWh against −141 TWh a year earlier; 66.5% a year ago; peak 75.0% on 27 October 2026 — https://www.gaslevel.eu/ (modified 2026-12-24T07:51Z, read 17:59Z) "On 22 December 2026 Europe took 3.3 TWh out of storage , 56 days in a row now . Over the past 30 days the balance is minus 163 TWh , against minus 141 TWh in the same weeks a year earlier".
- 18.6 points under the five-year average for the date (73.6%), below the five-year minimum — Voltstack page above.
- Germany 44.3% (109.5 of 247.4 TWh, −0.16 pt, confirmed) on 22 December; 60.9% a year earlier — https://gasspeicherkarte.de/gasspeicher-fuellstand-deutschland (read 2026-12-24T17:58Z) "44,3 % Gastag 22.12.2026 … 109,5 von 247,4 TWh · Ausspeicherung (−0,16 Prozentpunkte) · Wert bestätigt".
- Czech Republic 51.3% (23.3 of 45.3 TWh, −0.29 pt, confirmed) on 22 December, the lowest for that date since 2011 (2021: 60.8%) — https://gasspeicherkarte.de/land/tschechien (read 2026-12-24T17:59Z) "51,3 % Gastag 22.12.2026 … 23,3 von 45,3 TWh · Ausspeicherung (−0,29 Prozentpunkte)"; "2026 (heute) 51,3 % 2021 60,8 %".
- Russian agencies on 22 December: 55.73% on gas day 19 December, 67.5% a year earlier, five-year average 74.6%; Slovakia 34.85%, Germany 44.57% — https://ria.ru/20261222/es-2140251380.html (published 2026-12-22T07:43 Moscow, read 2026-12-24T17:59Z); English version https://www.uniindia.com/international/gas-reserves-eu/285421 (UNI/Sputnik, published 2026-12-22T06:10Z).

### Daily EU levels, last 16 gas days
Source: https://www.bfe-ogd.ch/ogd102_fuellstand_gasspeicher.csv (Swiss Federal Office of Energy from GIE/AGSI; file last modified 2026-12-24T09:00:19Z; read 17:21Z by plain download, because `read.mjs` answers "[binary/octet-stream] 815915 bytes; not a web page"). The file has one decimal; the second decimal is computed as TWh ÷ capacity (1,132.2 TWh, the median of TWh ÷ percentage over ±10 days).
- Mon 7 Dec: 60.0% (680.0 TWh); computed 60.06, change −0.70
- Tue 8 Dec: 59.4% (672.5); 59.40, −0.66
- Wed 9 Dec: 58.9% (666.4); 58.86, −0.54
- Thu 10 Dec: 58.4% (661.7); 58.43, −0.42
- Fri 11 Dec: 58.0% (657.2); 58.04, −0.40
- Sat 12 Dec: 57.7% (653.3); 57.70, −0.34
- Sun 13 Dec: 57.4% (650.2); 57.43, −0.27
- Mon 14 Dec: 57.1% (646.2); 57.07, −0.35
- Tue 15 Dec: 56.8% (642.7); 56.76, −0.31
- Wed 16 Dec: 56.5% (639.7); 56.50, −0.26
- Thu 17 Dec: 56.2% (635.9); 56.16, −0.34
- Fri 18 Dec: 55.9% (632.6); 55.87, −0.29
- Sat 19 Dec: 55.7% (630.8); 55.71, −0.16
- Sun 20 Dec: 55.5% (628.9); 55.54, −0.17
- Mon 21 Dec: 55.2% (625.5); 55.25, −0.30 (mirror at the time: 55.24)
- Tue 22 Dec: 55.0% (622.2); 54.95, −0.29 (mirror: 54.95)
- Mean daily fall over the last seven gas days (16–22 December): (56.76 − 54.95) ÷ 7 = 0.259 pt. Weekdays in that week 0.26–0.34, Saturday and Sunday 0.16–0.17.
- The days to be extrapolated: Wednesday 23 (ordinary working day), Thursday 24 (Christmas Eve), Friday 25 (Christmas Day), Saturday 26 December (second holiday in most of the EU, and a Saturday).

### The same gas days in earlier years (same file, two decimals computed from TWh)
- 2021: 22 Dec 55.66; 23 Dec 55.06; 24 Dec 54.72; 25 Dec 54.44; **26 Dec 54.10** (file: 54.1%, 602.9 TWh; every capacity consistent with the file's one-decimal percentages of that month gives 54.10–54.11). Daily changes 23–26 Dec: −0.60, −0.34, −0.28, −0.34.
- 2025: 22 Dec 66.50; 23 Dec 66.09; 24 Dec 65.67; 25 Dec 65.16; **26 Dec 64.62** (file: 64.6%, 738.2 TWh). Daily changes: −0.41, −0.42, −0.51, −0.54: the fall grew over the holidays. Withdrawals on 24 and 25 December 2025 were the highest for those dates "despite the holiday lull, when demand typically eases" — https://www.rt.com/news/630101-eu-gas-storage-drain-gazprom/ (published 2025-12-28, citing Gazprom; read by the earlier dossier 2026-12-23T17:56Z).
- 2024: 22 Dec 75.64; 26 Dec 74.46. Daily changes 23–26 Dec: −0.34, −0.30, −0.23, −0.31.
- **Record check for the date:** 26 December 2021 (54.10%) is the lowest level for gas day 26 December in 2011–2025; next come 2025 (64.62), 2017 (65.77) and 2016 (65.99). On gas day 22 December 2026 the EU stood 0.71 point BELOW the same day of 2021 (54.95 against 55.66), so the level is at present the lowest for the date on record; but 2021 lost 1.57 points in the four following gas days. On gas day 26 December 2026 the level is the lowest for the date only if it is below 54.10%, that is if it falls by more than 0.85 point in four gas days (0.21 a day).
- Fall from the end of gas day 22 to the end of gas day 26 December, points: 2011 0.92; 2012 0.80; 2013 0.41; 2014 1.06; 2015 0.53; 2016 1.07; 2017 0.83; 2018 0.92; 2019 0.04; 2020 0.99; 2021 1.57; 2022 −0.26 (a rise); 2023 0.25; 2024 1.18; 2025 1.88. Mean 0.81.
- **Holiday ratio** (mean fall per day on gas days 24, 25 and 26 December ÷ mean fall per day in the week before, 17–23 December): 2011 0.57; 2012 0.42; 2013 0.23; 2014 0.75; 2015 0.55; 2016 0.33; 2017 0.36; 2018 0.59; 2019 0.19; 2020 0.81; 2021 0.54; 2022 −0.40; 2023 0.17; 2024 0.89; 2025 1.35. Mean of the 15 ratios 0.49 (median 0.54; ratio of the 15-year totals 0.52; mean of 2021–2025 0.51). It was above 0.76 in three years (2020, 2024, 2025) and above 1 only in 2025.
- 26 December fell on a Saturday in 2015 (ratio 0.55) and 2020 (0.81).

### Weather 24–26 December, LNG, demand
- Forecast daily mean temperatures (UTC days; 24 December from 17:00 only), MET Norway model run of 2026-12-24T17:15Z: Amsterdam 24 Dec 10.6 °C, 25 Dec 11.5, 26 Dec 10.3, 27 Dec 7.3; Paris 9.6, 11.2, 9.2, 6.7; Berlin 7.5, 6.0, 8.8, 6.5; Prague 5.5, 5.8, 6.5, 5.9; Milan 6.0, 6.8, 4.7, 1.6; Warsaw 4.0, 4.3, 3.1, 0.3. Mean wind speed falls after Christmas Eve: Berlin 4.6 m/s on 24 Dec, 1.9 on 25 Dec, 2.8 on 26 Dec; Paris 4.1, 2.8, 3.4; Amsterdam 5.8, 4.7, 5.9 — https://api.met.no/weatherapi/locationforecast/2.0/compact (read 2026-12-24T17:58Z). Mild for the season everywhere, far above the frost of Christmas 2025; less wind on 25 and 26 December than on Christmas Eve means less wind power and more gas burnt in power stations.
- Germany, Christmas Eve: highs Berlin 9 °C, Hamburg 10, Düsseldorf 12, Munich 7; "Hier stürmt es an Heiligabend … kräftigen Regen"; three-day outlook "Erst trüb und nass, dann plötzlich ganz anders: Beim Weihnachtswetter zeichnet sich ein deutlicher Umschwung ab"; seven-day outlook "Leichte Abkühlung" — https://www.wetter.com/deutschland/ (published 2026-12-24T11:35+01:00, read 17:59Z).
- Germany imported 3.3 TWh through its LNG terminals and 21.6 TWh by pipeline on 15–21 December; terminals 60.3% used; "Die Gasspeicher entleeren sich im Rahmen der marktlichen und wetterbedingten Erwartungen. Abnehmende Füllstände sind daher kein Indiz für eine Mangellage"; "Ein vergleichsweise niedriger Speicherfüllstand am Ende des Winters ist wahrscheinlich" — https://bundesnetzagentur.de/DE/Gasversorgung/aktuelle_gasversorgung/artikel.html?nn=652300 (assessment of 2026-12-23, read 2026-12-24T17:59Z).
- LNG: 72% of the US LNG tankers tracked are heading for Europe, against 84% normally — https://www.gaslevel.eu/ (read 2026-12-24T17:59Z) "72% of US LNG tankers are heading for Europe; 84% is normal". EU LNG send-out, seven-day average to gas day 22: 4,760 GWh a day against 4,530 a year earlier (GasAlpha from GIE ALSI, as confirmed in the earlier dossier on 2026-12-23T20:13Z; not re-read today because the page's figures no longer come through the reader).
- Belgium's storage rose slightly over the seven days to 22 December (+0.04 pt), Italy lost 3.28 pt, France 2.67, Czechia 2.26, the Netherlands 2.19 — EnergyRiskIQ page above.
- The 18 countries that report daily consumption burned 12.3 TWh on Tuesday 22 December — https://www.gaslevel.eu/ (read 17:59Z).
- EU ban on all Russian LNG imports from 1 January 2027 — https://www.energyconnects.com/news/gas-lng/2026/december/europe-to-cut-off-no-2-lng-supplier-russia-in-middle-of-winter/ (Bloomberg, published 2026-12-18; read by the earlier dossier).

## Reference value and usual size of a surprise
- No analysts' consensus exists. Last confirmed level: gas day 22 December, 54.95%. Days to extrapolate: four (23, 24, 25, 26 December).
- Mean daily fall of the last seven gas days (16–22 December): 0.259 pt.
- Gas day 23 December, an ordinary Wednesday: −0.259.
- Gas days 24, 25, 26 December: holiday ratio 0.49 (mean of the 15 yearly ratios above) × 0.259 = 0.127 a day; three days −0.381.
- **Reference: 54.95 − 0.259 − 3 × 0.49 × 0.259 = 54.95 − 0.259 − 0.381 = 54.31%.**
- Alternatives: no holiday correction: 54.95 − 4 × 0.259 = 53.91; median ratio 0.54: 54.27; ratio of 2021–2025 (0.51): 54.29; last year's ratio (1.35): 53.64; a four-day ratio (fall on 23–26 December ÷ the week 16–22 December, mean of 15 years 0.50): 54.95 − 4 × 0.50 × 0.259 = 54.43. The plain rule ended too low on 26 December in 14 of 15 years, by 0.72 pt on average (the exception is 2025, when it ended 0.30 too high).
- **Scale: 0.58 pt** = sd of the error of a four-day extrapolation of the seven-day mean change, for every December gas day 2011–2025 as target (n = 465, overlapping; sd 0.582, mean error +0.07). Checks: December 2021–2025 0.64 (n = 155); 1 November–22 December 2026 0.63 (n = 52); target day 26 December only 0.51 (n = 15, around a mean error of +0.72). All computed from https://www.bfe-ogd.ch/ogd102_fuellstand_gasspeicher.csv.
- **If gas day 23 December (L23) becomes readable before the freeze**, the horizon is three days: reference = L23 − 3 × 0.49 × (56.50 − L23) ÷ 7 (56.50 is the level of gas day 16); scale 0.44 (sd of the three-day error, n = 465: 0.435; 2021–2025 0.47; target day 26 December only 0.41). Example: L23 = 54.68 gives 54.68 − 3 × 0.49 × 0.260 = 54.30.

## Base rate
- An interval claim has no yes/no base rate; the counts for the 54.10% line are in the derived claim's dossier.
- The level fell between gas days 22 and 26 December in 14 of 15 years (2011–2025; the exception is 2022).

## Our record for this kind of question
### Our record for this kind of question (dossier)
Class stats-release: 46 resolved claims in our editions before 2026-12-27; 61% came true.

## Case record
## Case record: eu-gas-storage-winter-2026
Earlier claims of this running story in our editions, oldest first (2; 2 still pending). Outcomes are from data/resolutions.
- edition 2026-12-26 (events of 2026-12-25), eu-gas-storage-below-545-26: EU gas storage below 54.5% — pending
- edition 2026-12-26 (events of 2026-12-25), eu-gas-storage-level-26: EU gas storage fill level at Christmas — pending

- Under the block: the earlier interval claim asked the same quantity from the same source for gas day 24 December; it resolves on the evening of 25 December, after this claim is frozen. Its threshold claim used 54.50%, not this story's 54.10%.
- German precedent (case de-gas-storage, edition 2026-11-16): the level was measured at 57.32% after 57.68% three gas days earlier, a fall of 0.12 pt a day against 0.37 a day over the five days before (data/dossiers/2026-11-16/de-gas-16.md).

## Schedule slip
```
class                         prior   own         rate (P that the event slips)
stats-release                 0.01    0/128       0.001  [estimate]
```
- The gas day ends whatever happens; only publication can be late. It is a Sunday between the holidays: some operators report after 19:30 and enter at 23:00, and estimated values are replaced later, so the first figure can move by a few hundredths (up to 0.09 pt this month). The mirror ran late on Christmas Eve; the deadline of 05:00 CET on 29 December leaves a day and a half.

## Risks
- Lower level (faster fall): gas day 23 was a full working day; less wind on 25 and 26 December than on Christmas Eve; cooler in Poland and northern Italy by 26–27 December; in 2025 and 2024 the holiday fall was as fast as, or faster than, the week before; fewer US cargoes heading for Europe than usual.
- Higher level (slower fall): temperatures of 9–11 °C in France and the Benelux and 6–9 °C in Germany; industry and offices closed from 24 December through the weekend; 26 December is both a public holiday and a Saturday; in 12 of 15 years the holiday fall was under 0.76 of the week before.
- Reading: a one-decimal figure on the mirror; a first figure at 19:30 that differs from the one at 23:00; gas day 25 mistaken for gas day 26; the 2021 comparison quoted with a different second decimal by another source.

## Sources
- https://gasspeicherkarte.de/gasspeicher-europa ; https://gasspeicherkarte.de/gasspeicher-fuellstand-deutschland ; https://gasspeicherkarte.de/land/tschechien ; https://gasspeicherkarte.de/historie
- https://www.bfe-ogd.ch/ogd102_fuellstand_gasspeicher.csv (plain download; read.mjs cannot parse it)
- https://voltstack.energy/insights/eu-gas-storage-tracker-winter-2026
- https://gasalpha.com/eu-storage
- https://www.gaslevel.eu/
- https://energyriskiq.com/gas-storage-levels-in-europe
- https://viborc.com/europe-gas-storage-reserves-capacities-by-country-daily/ (snapshot of 22 December, nothing newer)
- https://ria.ru/20261222/es-2140251380.html ; https://www.uniindia.com/international/gas-reserves-eu/285421
- https://tass.com/economy (front links, no new storage report on 24 December)
- https://bundesnetzagentur.de/DE/Gasversorgung/aktuelle_gasversorgung/artikel.html?nn=652300
- https://www.wetter.com/deutschland/ ; https://api.met.no/weatherapi/locationforecast/2.0/compact
- From the earlier dossier, not re-read: https://www.gie.eu/transparency-platform/GIE_API_documentation_v007.pdf ; https://finance.mail.ru/article/gazprom-evropa-v-prazdniki-prodolzhaet-rekordnyimi-tempami-snizhat-zapasyi-gaza-69193665/ ; https://www.rt.com/news/630101-eu-gas-storage-drain-gazprom/ ; https://www.energyconnects.com/news/gas-lng/2026/december/europe-to-cut-off-no-2-lng-supplier-russia-in-middle-of-winter/
- Unreachable: api.open-meteo.com (429), rbnenergy.com (403), voltstack.energy (403 from 19:04Z, after it had been read), oilprice.com (navigation only)
