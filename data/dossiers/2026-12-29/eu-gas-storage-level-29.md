# eu-gas-storage-level-29 (main claim, story eu-gas-storage)

- **Claim (interval):** EU gas storage facilities are … % full at the end of gas day 27 December 2026 (06:00 CET on 28 December), according to Gas Infrastructure Europe's AGSI+ data.
- **Criterion:** The EU aggregate 'full' percentage, to two decimals, for the gas day labelled 27 December 2026 (it starts at 06:00 CET on 27 December and ends at 06:00 CET on 28 December), as shown by GIE's AGSI+ platform (agsi.gie.eu) or by a page or news agency that reproduces the AGSI+ value with its gas day (gasspeicherkarte.de/gasspeicher-europa, where the width of the fill bar gives two decimals; TASS citing GIE). The value as first read by the resolver between 19:00 CET on 28 December and 05:00 CET on 30 December 2026 counts; if several values are read, the earliest reading counts, and AGSI+ itself prevails over a mirror or news agency read at the same time or showing a different figure for the same gas day. A value shown with more than two decimals is rounded to two; if only a one-decimal figure can be read by the deadline, it is taken as it stands (54.3 = 54.30). Later revisions do not count. Values for any other gas day, for single countries or for Europe including Ukraine or the United Kingdom do not count. The gas day ends whatever happens, so there is no 'no value' outcome: the claim stays pending while no value for gas day 27 December is shown, and if none is shown by 05:00 CET on 30 December the value first published for that gas day decides by the same rules.
- **Event window:** gas day 27 December, 2026-12-27T06:00+01:00 to 2026-12-28T06:00+01:00. Publication expected 2026-12-28 19:30 CET.
- **Deadline (resolves by):** 2026-12-30T05:00+01:00
- **Written:** 2026-12-26T18:20Z; mirrors checked again at 18:22Z, 18:31Z and 18:38Z (19:38 CET): still gas day 24, gas day 25 not yet shown. Read times are UTC. Case key: eu-gas-storage-winter-2026. Slip class: stats-release.
- **Continuation:** the same question ran in the editions dated 26 December (gas day 24) and 27 December (gas day 26), both in the previous calendar week and both still pending. This is its first use in the week of 28 December. Method, sources and wording are those of data/dossiers/2026-12-27/eu-gas-storage-level-27.md, moved one gas day on.

## Design note: which gas day belongs to the edition of Monday 28 December
- A gas day runs 06:00 to 06:00 and carries the date on which it STARTS — https://www.gie.eu/transparency-platform/GIE_API_documentation_v007.pdf (file dated 2022-10-04, read 2026-12-23T17:59Z by the first dossier of this case, not re-read) "gasDayStart: The start of the gas day reported upon"; "gasInStorage: Total amount of gas in storage at the facility, status at end of gas day".
- **The desk asked for gas day 28 December. That gas day ends at 06:00 CET on Tuesday 29 December and is published on Tuesday evening: the event would fall after 23:59 on Monday, which the paper's rule and scripts/validate.mjs do not allow ("event_window ends after … 23:59").** The two earlier claims handled the 06:00 end the same way: each took the gas day that ENDS at 06:00 on the edition's event day and is published at 19:30 that evening (gas day 24 for Friday 25 December, gas day 26 for Sunday 27 December). For Monday 28 December that is gas day 27 December: it starts at 06:00 on Sunday 27 December (after the freeze at 05:30), ends at 06:00 on Monday and is published at 19:30 on Monday. The claim therefore asks about gas day 27 December. The figures for gas day 28 December are kept below ("If the desk wants gas day 28") so the change can be undone with no new research.

## Schedule
- AGSI+ publishes daily at 19:30 CET, second update 23:00 — same GIE document: "Data is updated every day at 19:30 CET and a second time at 23:00. Some SSO/LSO are not able to provide their data before 19:30 but these will be included in the second publication time."
- Publication runs through the holidays: gas day 24 December 2026 was published on Christmas Day — https://energyriskiq.com/gas-storage-levels-in-europe (read 2026-12-26T18:02Z) "Today’s Snapshot — Gas day 24 Dec 2026 · Published 25 Dec 2026".
- Where to read it: AGSI+'s public page loads its table by script and gave no figures to the shell reader again on 26 December (https://agsi.gie.eu/ and https://agsi.gie.eu/data-overview/eu, read 18:01Z and 18:03Z: page frame only; the API answers "Invalid or missing API key"). The mirror https://gasspeicherkarte.de/gasspeicher-europa shows one decimal in the text and two in the bar width of the page source ("width:54.74%"). Cross-check: https://www.bfe-ogd.ch/ogd102_fuellstand_gasspeicher.csv (one decimal plus TWh; refreshed daily at about 10:00 CET, two gas days behind: the file of 26 December 09:00Z ends at gas day 24).
- The mirrors refresh after AGSI+: on 24 December gas day 23 was still missing at 20:23 CET (earlier dossier).

## Facts
### Level now
- Gas day 24 December (latest confirmed at writing): EU 54.7% full, 620 of 1,132 TWh, unchanged on the day, marked provisional — https://gasspeicherkarte.de/gasspeicher-europa (read 2026-12-26T18:01Z and 18:16Z) "54,7 % EU gesamt, Gastag 24.12.2026 54,7 % 620 von 1.132 TWh · unverändert (±0,00 Prozentpunkte) · Wert vorläufig". Two decimals from the bar width in the page source: 54.74.
- The same from four other pages built on AGSI+: https://www.connaissancedesenergies.org/stockages-gaz-europe (read 18:02Z) "Au 24 décembre 2026, les stockages de l'Union européenne sont remplis à 54,7 % , soit −18,3 points par rapport à la moyenne des cinq saisons précédentes … 620 TWh sur 1 132 TWh … Un an plus tôt 65,7 %"; https://energyriskiq.com/gas-storage-levels-in-europe (read 18:02Z) "EU storage is 54.7% full (gas day 24 Dec) … Change 1d +0.00 pp … Change 7d -1.42 pp … 7-day net withdrawal 2,288 GWh/d … Stored working capacity: 1,132.36 TWh"; https://www.gaslevel.eu/ (modified 2026-12-26T07:51Z, read 18:02Z) "On 24 December 2026 Europe took 0.0 TWh out of storage , 58 days in a row now . Over the past 30 days the balance is minus 152 TWh , against minus 139 TWh in the same weeks a year earlier"; Swiss file: 54.7%, 619.9 TWh (file last modified 2026-12-26T09:00:19Z, downloaded 18:01Z).
- First AGSI+ readings and later values, TWh — https://voltstack.energy/insights/eu-gas-storage-tracker-winter-2026 (page updated 26 Dec 2026, read 2026-12-26T18:02Z) "24 Dec 619.8779 619.8779 0.0000 no 23 Dec 620.2815 619.8954 -0.3861 yes 22 Dec 622.2059 621.8191 -0.3868 yes 21 Dec 625.4915 625.1362 -0.3553 yes 20 Dec 628.9093 628.5905 -0.3188 yes 19 Dec 631.0975 630.8269 -0.2706 yes"; "Of the 13 gas days from 12 Dec to 24 Dec 2026, its later reads found 10 that differ from the first read by 0.01 TWh or more". With the capacity of 1,132.36 TWh: gas day 24 = 54.74%; gas day 23 first read 54.78%, now 54.74%; gas day 22 first read 54.95%, now 54.91%. Gas days 19–23 were all revised DOWN by 0.27–0.39 TWh (0.02–0.03 pt) after the first reading; the first reading of gas day 24 has not been revised yet.
- Gas day 25 December: NOT confirmed at writing (due at 19:30 CET on 26 December; at 19:38 CET gasspeicherkarte.de, EnergyRiskIQ and Connaissance des Énergies still showed gas day 24). One tracker already shows it: "54.8% full (620 TWh), -10.4 pts vs last year, -18.1 pts vs the 5-year average, +0.1 TWh on the day", "Gas day Fri Dec 25, 2026 (latest published by GIE) · page built Dec 25, 2026 23:32 UTC" — https://gasalpha.com/eu-storage (read 2026-12-26T18:02Z; the figures are in the page's description tag). The build time precedes the end of that gas day, as it did on 23 December; that time the level it showed two days early (54.7 for gas day 23) was later matched by AGSI+ (54.74). The comparison with last year fits gas day 25 (65.16% in 2025), not gas day 24 (65.67%). Not used in the reference value; it would mean a second day without a net fall.
- Why the level stood still on Christmas Eve: Germany injected. Germany 44.7% (110.5 of 247.4 TWh) on gas day 24, +0.37 pt on the day, injection 987 GWh against withdrawal 67 GWh; a year earlier 60.3% — https://gasspeicherkarte.de/gasspeicher-fuellstand-deutschland (read 2026-12-26T18:04Z) "44,7 % Gastag 24.12.2026 44,7 % 110,5 von 247,4 TWh · Einspeicherung (+0,37 Prozentpunkte) · Wert vorläufig"; "987 Einspeicherung in GWh/Tag Ausspeicherung: 67 GWh". Germany stood at 44.3% on gas days 22 and 23 (Swiss file: 109.5 and 109.6 TWh).
- Seven days to gas day 24, by country: Germany +0.05 pt, Austria +0.27, Belgium +1.67; Italy −2.95, France −2.32, Netherlands −1.96, Czechia −1.93, Slovakia −1.88; levels: Czechia 50.9%, Slovakia 33.6%, Netherlands 46.0%, France 50.6%, Italy 70.5%, Poland 81.1% — EnergyRiskIQ page above "Czechia 50.9% -1.93 -24.09 -3.86 6"; "Germany 44.7% +0.05 -30.22 -10.07 9".
- 18.3 points under the five-year average for the date (73.0%); 65.7% a year earlier; peak 75.0% on 27 October 2026 — Voltstack and gaslevel.eu pages above. Voltstack: "five-year band 2021-2025 for 24 Dec · min 54.7%, max 86.9%", "inside the five-year range": the level is no longer below the five-year minimum.
- TASS on gas day 22 (first reading): "As of December 22, Europe’s underground gas storage facilities were 54.95% full (18.64 percentage points below the five-year average for that date), compared with 66.5% a year earlier. This remains the lowest level for that date since records began in 2011"; "warmer weather in mid-December has already helped substantially slow the pace of withdrawals" — https://tass.com/economy/2240361 (published 2026-12-24T06:36Z, read 2026-12-26T18:17Z). Three days earlier: "The rate of gas withdrawal from underground gas storage (UGS) facilities in Europe has fallen to its lowest level since mid-November due to warmer weather" — https://tass.com/economy/2238769 (published 2026-12-21T11:16Z, read 18:17Z). No newer storage report on tass.com/economy or report.az/en/energy at 18:06Z.

### Daily EU levels and net withdrawals, last ten gas days (and the six before)
Source: https://www.bfe-ogd.ch/ogd102_fuellstand_gasspeicher.csv (Swiss Federal Office of Energy from GIE/AGSI; file last modified 2026-12-26T09:00:19Z; plain download at 18:01Z, because `read.mjs` answers "not a web page"). One decimal in the file; the second decimal is TWh ÷ capacity (1,132.4 TWh, the median of TWh ÷ percentage over ±10 days). Net withdrawal in TWh from Voltstack's latest values (page above) where it lists the day.
- Wed 9 Dec: 58.9% (666.4 TWh); computed 58.86, change −0.54
- Thu 10 Dec: 58.4% (661.7); 58.43, −0.42
- Fri 11 Dec: 58.0% (657.2); 58.04, −0.40
- Sat 12 Dec: 57.7% (653.3); 57.69, −0.34
- Sun 13 Dec: 57.4% (650.2); 57.42, −0.28
- Mon 14 Dec: 57.1% (646.2); 57.06, −0.35
- Tue 15 Dec: 56.8% (642.7); 56.75, −0.31; net withdrawal 3.53 TWh
- Wed 16 Dec: 56.5% (639.7); 56.49, −0.26; 3.03 TWh
- Thu 17 Dec: 56.2% (635.9); 56.15, −0.34; 3.78 TWh
- Fri 18 Dec: 55.9% (632.6); 55.86, −0.29; 3.26 TWh
- Sat 19 Dec: 55.7% (630.8); 55.70, −0.16; 1.80 TWh
- Sun 20 Dec: 55.5% (628.6); 55.51, −0.20; 2.24 TWh
- Mon 21 Dec: 55.2% (625.1); 55.20, −0.31; 3.45 TWh
- Tue 22 Dec: 54.9% (621.8); 54.91, −0.29; 3.32 TWh
- Wed 23 Dec: 54.7% (619.9); 54.74, −0.17; 1.92 TWh
- Thu 24 Dec (Christmas Eve): 54.7% (619.9); 54.74, 0.00; 0.02 TWh
- Mean daily fall in the week before the holidays (gas days 17–23 December): (56.49 − 54.74) ÷ 7 = 0.250 pt. Mean of the last seven gas days (18–24 December): 0.202 pt (1.42 pt in all, as EnergyRiskIQ shows). Working days in that fortnight 0.26–0.34, Saturdays and Sundays 0.16–0.20, the day before Christmas Eve 0.17, Christmas Eve nil.
- Since the earlier dossier was written the file's values for gas days 20–22 were lowered (628.9 → 628.6, 625.5 → 625.1, 622.2 → 621.8 TWh): gas day 22 is now 54.91, not 54.95.
- The days to be extrapolated: Friday 25 (Christmas Day), Saturday 26 (second holiday in most of the EU), Sunday 27 December. No working day among them.

### The same gas days in earlier years (same file, two decimals computed from TWh)
- 2021: 23 Dec 55.06; 24 Dec 54.72; 25 Dec 54.44; 26 Dec 54.10; **27 Dec 53.80** (file: 53.8%, 599.6 TWh; the capacity consistent with all the file's one-decimal percentages of December 2021 is 1,114.3 TWh, which gives 53.80–53.81); 28 Dec 53.57. Daily changes 25–27 Dec: −0.28, −0.34, −0.30.
- 2025: 24 Dec 65.67; 25 Dec 65.16; 26 Dec 64.62; **27 Dec 64.16**; 28 Dec 63.71. Daily changes 25–27 Dec: −0.52, −0.54, −0.46.
- 2024: 24 Dec 75.00; **27 Dec 74.00**. Daily changes 25–27 Dec: −0.23, −0.31, −0.45.
- **Record check for the date:** 27 December 2021 (53.80%) is the lowest level for gas day 27 December in 2011–2025; next come 2025 (64.16), 2017 (65.42) and 2016 (65.56). The EU of 2026 was 0.76 point BELOW the same day of 2021 on gas day 22 December and 0.32 below on gas day 23; on gas day 24 it is 0.02 point ABOVE it (54.74 against 54.72), because 2021 kept falling over Christmas Eve and 2026 did not. So on gas day 24 the level is, by two hundredths, no longer the lowest for the date on record. On gas day 27 December it is the lowest for the date only if it is below 53.80%, that is if it falls by more than 0.94 point in three gas days (0.31 a day).
- Fall from the end of gas day 24 to the end of gas day 27 December, points: 2011 0.64; 2012 0.50; 2013 0.24; 2014 1.01; 2015 0.33; 2016 0.77; 2017 0.79; 2018 0.87; 2019 0.20; 2020 0.95; 2021 0.92; 2022 −0.20 (a rise); 2023 0.22; 2024 0.99; 2025 1.51. Mean 0.65, median 0.77.
- Falls on gas days 25, 26 and 27 December one by one: 2011 0.19, 0.19, 0.26; 2012 0.16, 0.14, 0.19; 2013 0.04, 0.08, 0.12; 2014 0.23, 0.33, 0.45; 2015 0.12, 0.08, 0.14; 2016 0.13, 0.22, 0.43; 2017 0.17, 0.27, 0.35; 2018 0.21, 0.27, 0.39; 2019 −0.01, 0.05, 0.16; 2020 0.29, 0.29, 0.37; 2021 0.28, 0.34, 0.30; 2022 −0.13, −0.10, 0.03; 2023 0.02, 0.06, 0.14; 2024 0.23, 0.31, 0.45; 2025 0.52, 0.54, 0.46. In 13 of 15 years the fall on gas day 27 was the largest of the three.
- **Holiday ratio** (mean fall per day on gas days 25, 26 and 27 December ÷ mean fall per day in the week before, 17–23 December): 2011 0.55; 2012 0.39; 2013 0.25; 2014 0.99; 2015 0.54; 2016 0.44; 2017 0.47; 2018 0.71; 2019 0.99; 2020 1.00; 2021 0.52; 2022 −0.27; 2023 0.29; 2024 1.05; 2025 1.38. Mean of the 15 ratios 0.62 (median 0.54; ratio of the 15-year totals 0.60; mean of 2021–2025 0.59). It was above 1 in three years (2020, 2024, 2025) and above 1.25 only in 2025. (2019's 0.99 rests on a week in which the level barely moved.)
- Christmas Eve alone, same ratio: between 0.19 and 1.15 in 13 of 15 years, 0.00 in 2019 and −0.27 in 2022. 2026's is 0.00. In the two years when Christmas Eve brought no fall or a rise, the three following gas days brought a fall of 0.20 point (2019) and a rise of 0.20 point (2022).
- 27 December fell on a Sunday in 2015 (ratio 0.54, fall on the day 0.14) and 2020 (1.00, 0.37).

### Weather 26–28 December, supply
- Forecast daily mean temperatures and mean wind speed (UTC days; 26 December from 18:00 only), MET Norway model run of 2026-12-26T17:23Z — https://api.met.no/weatherapi/locationforecast/2.0/compact (six locations, read 2026-12-26T18:04Z; "updated_at":"2026-12-26T17:23:30Z"):
  - Amsterdam: 26 Dec 8.5 °C, 8.3 m/s; 27 Dec 7.7 °C, 6.9 m/s; 28 Dec 9.3 °C, 8.2 m/s
  - Paris: 8.9 °C, 5.1 m/s; 8.9 °C, 4.0 m/s; 10.5 °C, 3.8 m/s
  - Berlin: 7.0 °C, 4.0 m/s; 5.7 °C, 4.7 m/s; 6.2 °C, 6.3 m/s
  - Prague: 6.5 °C, 2.6 m/s; 5.0 °C, 4.0 m/s; 5.8 °C, 6.3 m/s
  - Milan: 3.1 °C, 1.5 m/s; 2.4 °C, 1.5 m/s; 3.7 °C, 2.3 m/s
  - Warsaw: 1.8 °C, 3.0 m/s; 2.8 °C, 3.5 m/s; 3.6 °C, 4.5 m/s
  Gas day 27 December is roughly the UTC day 27 December. Mild for the season north of the Alps, with more wind than the forecast for 25–26 December gave (Berlin 1.9 and 2.8 m/s in the run of 24 December); a few degrees cooler than Christmas Eve (Amsterdam 10.6 °C, Paris 9.6, Berlin 7.5 then). Northern Italy and Poland are near 2–3 °C.
- Germany on 26 December: highs Berlin 10 °C, Hamburg 11, Düsseldorf 11, Munich 8; three-day outlook "Wind, Wolken, Regen und paar Lichtblicke"; seven-day outlook "Polarluft zum Jahreswechsel! Bis Mittwoch bleibt es eher mild, windig und zeitweise nass, doch an Silvester kühlt es deutlich ab" — https://www.wetter.com/deutschland/ (published 2026-12-26T14:37+01:00, read 18:06Z). The cold air comes after the gas day in question.
- The 18 countries that report daily consumption burned 9.4 TWh on Thursday 24 December, against 12.3 TWh on Tuesday 22 December — https://www.gaslevel.eu/ (read 2026-12-26T18:02Z) "The 18 countries that report daily burned 9.4 TWh on Thu 24 Dec"; the 22 December figure from the earlier dossier.
- LNG: 62% of the US LNG tankers tracked are heading for Europe, against 83% normally (72% two days earlier) — same page "62% of US LNG tankers are heading for Europe; 83% is normal".
- Germany imported 3.3 TWh through its LNG terminals and 21.6 TWh by pipeline on 15–21 December; storage 44.4% (109.9 TWh); "Die Gasspeicher entleeren sich im Rahmen der marktlichen und wetterbedingten Erwartungen. Abnehmende Füllstände sind daher kein Indiz für eine Mangellage" — https://bundesnetzagentur.de/DE/Gasversorgung/aktuelle_gasversorgung/artikel.html?nn=652300 (assessment of 2026-12-23, still the latest; read 2026-12-26T18:06Z).
- EU ban on all Russian LNG imports from 1 January 2027 — https://www.energyconnects.com/news/gas-lng/2026/december/europe-to-cut-off-no-2-lng-supplier-russia-in-middle-of-winter/ (Bloomberg, published 2026-12-18; read by the first dossier of this case, not re-read).

## Reference value and usual size of a surprise
- No analysts' consensus exists. Last confirmed level: gas day 24 December, 54.74%. Days to extrapolate: three (25, 26, 27 December), all holidays or weekend.
- Mean daily fall of the week before the holidays (gas days 17–23 December): 0.250 pt.
- Gas days 25, 26, 27 December: holiday ratio 0.62 (mean of the 15 yearly ratios above) × 0.250 = 0.155 a day; three days −0.46.
- **Reference: 54.74 − 3 × 0.62 × 0.250 = 54.74 − 0.46 = 54.28%.**
- Alternatives: median ratio 0.54: 54.34; ratio of the totals 0.60: 54.29; ratio of 2021–2025 (0.59): 54.30; last year's ratio (1.38): 53.71; plain rule (three times the mean daily fall of the last seven gas days, 0.202): 54.14; plain rule corrected by its mean error for target day 27 December (+0.34, n = 15): 54.47; no change at all, as on Christmas Eve: 54.74. The plain rule ended too low on 27 December in 10 of 15 years.
- The reference does not use the fact that Christmas Eve 2026 brought no fall (ratio 0.00 against 0.19–1.15 in most years), which points to a slower holiday than the average ratio assumes; nor the one unconfirmed reading of gas day 25 (+0.1 TWh).
- **Scale: 0.44 pt** = sd of the error of a three-day extrapolation of the seven-day mean change, for every December gas day 2011–2025 as target (n = 465, overlapping; sd 0.436, mean error +0.05). Checks: December 2021–2025 0.47 (n = 155); 1 November–24 December 2026 0.45 (n = 54); target day 27 December only 0.42 (n = 15, around a mean error of +0.34). All computed from https://www.bfe-ogd.ch/ogd102_fuellstand_gasspeicher.csv. Horizon: three gas days from the last confirmed gas day (24 December) to gas day 27 December.
- **If gas day 25 December (L25) becomes readable before the freeze**, the horizon is two days: reference = L25 − 2 × 0.72 × 0.250 = L25 − 0.36 (0.72 is the mean of the 15 yearly ratios for gas days 26–27; median 0.55, ratio of the totals 0.68); scale 0.29 (sd of the two-day error, n = 465: 0.288; 2021–2025 0.30; 1 November–24 December 2026 0.29; target day 27 December only 0.24). Example: L25 = 54.75 gives 54.39.
- **If the desk wants gas day 28 December after all** (ends 06:00 CET on Tuesday 29 December, published 19:30 that evening; outside the edition's window): four days from gas day 24; ratio for gas days 25–28 0.71 (mean of 15; median 0.58); reference 54.74 − 4 × 0.71 × 0.250 = 54.03; scale 0.58 (four-day error, n = 465: 0.583); 28 December 2021 stood at 53.57% (file: 53.6%, 597.0 TWh), the lowest for that gas day in 2011–2025 (next 2025: 63.71).

## Base rate
- An interval claim has no yes/no base rate; the counts for the 53.80% line are in the derived claim's dossier.
- The level fell between gas days 24 and 27 December in 14 of 15 years (2011–2025; the exception is 2022).

## Our record for this kind of question
### Our record for this kind of question (dossier)
Class stats-release: 48 resolved claims in our editions before 2026-12-29; 63% came true.

## Case record
## Case record: eu-gas-storage-winter-2026
Earlier claims of this running story in our editions, oldest first (4; 4 still pending). Outcomes are from data/resolutions.
- edition 2026-12-26 (events of 2026-12-25), eu-gas-storage-below-545-26: EU gas storage below 54.5% — pending
- edition 2026-12-26 (events of 2026-12-25), eu-gas-storage-level-26: EU gas storage fill level at Christmas — pending
- edition 2026-12-27 (events of 2026-12-26), eu-gas-storage-below-54-27: EU gas storage below its 2021 level for the date — pending
- edition 2026-12-27 (events of 2026-12-26), eu-gas-storage-level-27: EU gas storage fill level after Christmas — pending

- Under the block: the first pair asked about gas day 24 December; the mirrors now show 54.74% for it (first AGSI+ reading 619.8779 TWh), which is above that pair's 54.50% line; the resolver has not recorded it yet. The second pair asks about gas day 26 December (line 54.10%), published on the evening of 27 December, after this claim is frozen.
- German precedent (case de-gas-storage, edition 2026-11-16): the level was measured at 57.32% after 57.68% three gas days earlier, a fall of 0.12 pt a day against 0.37 a day over the five days before (data/dossiers/2026-11-16/de-gas-16.md).

## Schedule slip
```
class                         prior   own         rate (P that the event slips)
stats-release                 0.01    0/134       0.001  [estimate]
```
- The gas day ends whatever happens; only publication can be late. Monday 28 December is a working day in most of the EU; some operators report after 19:30 and enter at 23:00, and estimated values are replaced later, so the first figure can move by a few hundredths (gas days 19–23 December were each lowered by 0.02–0.03 pt after the first reading; the largest revision this month was 0.09 pt). The mirrors can lag AGSI+ by an evening; the deadline of 05:00 CET on 30 December leaves a day and a half.

## Risks
- Lower level (faster fall): a few degrees cooler than at Christmas (Berlin 5.7 °C, Prague 5.0 °C, Milan 2.4 °C on 27 December); in most years the fall grows from gas day 25 to gas day 27; in 2020, 2024 and 2025 the holiday fall was as fast as the week before or faster; fewer US cargoes heading for Europe than usual; the first reading has lately been revised downwards, and a mirror that shows a revised figure first would show a lower one.
- Higher level (slower fall or a rise): no net fall on Christmas Eve and German injection of almost 1 TWh that day; one unconfirmed reading of a small rise on Christmas Day; all three days are holidays or weekend, with industry and offices closed; mild and windy north of the Alps; in 2019 and 2022, the two years with no fall on Christmas Eve, the level fell by only 0.20 point (2019) or rose by 0.20 point (2022) over gas days 25–27.
- Reading: a one-decimal figure on the mirror; a first figure at 19:30 that differs from the one at 23:00; gas day 26 mistaken for gas day 27; the 2021 comparison quoted with a different second decimal by another source.

## Sources
- https://gasspeicherkarte.de/gasspeicher-europa ; https://gasspeicherkarte.de/gasspeicher-fuellstand-deutschland ; https://gasspeicherkarte.de/land/tschechien (no figure through the reader) ; https://gasspeicherkarte.de/historie
- https://www.bfe-ogd.ch/ogd102_fuellstand_gasspeicher.csv (plain download; read.mjs cannot parse it)
- https://voltstack.energy/insights/eu-gas-storage-tracker-winter-2026
- https://gasalpha.com/eu-storage
- https://www.gaslevel.eu/
- https://energyriskiq.com/gas-storage-levels-in-europe
- https://www.connaissancedesenergies.org/stockages-gaz-europe
- https://agsi.gie.eu/ ; https://agsi.gie.eu/data-overview/eu ; https://agsi.gie.eu/api (no figures: script-loaded table, API key needed)
- https://tass.com/economy/2240361 ; https://tass.com/economy/2238769 ; https://tass.com/economy (front links) ; https://report.az/en/energy/ (front links)
- https://www.bernama.com/tv/news.php?id=2650965 (RIA Novosti report of 22 December, already in the earlier dossier)
- https://bundesnetzagentur.de/DE/Gasversorgung/aktuelle_gasversorgung/artikel.html?nn=652300
- https://www.wetter.com/deutschland/ ; https://api.met.no/weatherapi/locationforecast/2.0/compact
- From the earlier dossiers, not re-read: https://www.gie.eu/transparency-platform/GIE_API_documentation_v007.pdf ; https://www.energyconnects.com/news/gas-lng/2026/december/europe-to-cut-off-no-2-lng-supplier-russia-in-middle-of-winter/
- Unreachable: agsi.gie.eu (no data without a key), spglobal.com (403)
