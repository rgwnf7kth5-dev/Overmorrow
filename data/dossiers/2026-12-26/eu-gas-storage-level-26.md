# eu-gas-storage-level-26 (main claim, story eu-gas-storage-christmas)

- **Claim (interval):** EU gas storage facilities are … % full at the end of gas day 24 December 2026 (06:00 CET on 25 December), according to Gas Infrastructure Europe's AGSI+ data.
- **Criterion:** The EU aggregate 'full' percentage, to two decimals, for the gas day labelled 24 December 2026 (it starts at 06:00 CET on 24 December and ends at 06:00 CET on 25 December), as shown by GIE's AGSI+ platform (agsi.gie.eu) or by a page or news agency that reproduces the AGSI+ value with its gas day (gasspeicherkarte.de/gasspeicher-europa, where the width of the fill bar gives two decimals; TASS citing GIE). The value as first read by the resolver between 19:00 CET on 25 December and 05:00 CET on 27 December 2026 counts; if several values are read, the earliest reading counts, AGSI+ itself before the mirrors when read at the same time. Later revisions do not count. If only a one-decimal figure can be read by the deadline, it is taken as it stands (54.6 = 54.60). Values for any other gas day, for single countries or for Europe including Ukraine or the United Kingdom do not count. The claim stays pending while no value for gas day 24 December is shown.
- **Event window:** gas day 24 December, 2026-12-24T06:00+01:00 to 2026-12-25T06:00+01:00. Publication expected 2026-12-25 19:30 CET.
- **Deadline (resolves by):** 2026-12-27T05:00+01:00
- **Written:** 2026-12-23T18:05Z. Read times are UTC. Case key: eu-gas-storage-winter-2026. Slip class: stats-release.

## Design note: which gas day belongs to 25 December
- A gas day runs 06:00 to 06:00 and carries the date on which it STARTS. "24.12." is therefore the gas day that starts at 06:00 on 24 December and ends at 06:00 on Friday 25 December — https://www.gie.eu/transparency-platform/GIE_API_documentation_v007.pdf (GIE API documentation v007, file dated 2022-10-04, read 2026-12-23T17:59Z) "gasDayStart: The start of the gas day reported upon"; "gasInStorage: Total amount of gas in storage at the facility, status at end of gas day"; https://gasspeicherkarte.de/methodik (read 2026-12-23T17:55Z) "Der Gastag läuft von 6 Uhr morgens bis 6 Uhr am Folgetag".
- Gas day 24 December both ends on 25 December and is published on the evening of 25 December. Gas day 25 December ends on 26 December and is outside the window; gas day 23 December is the one published on the evening of 24 December.

## Schedule
- AGSI+ publishes daily at 19:30 CET, with a second update at 23:00 — https://www.gie.eu/transparency-platform/GIE_API_documentation_v007.pdf (read 2026-12-23T17:59Z) "The data is available in daily frequency and represents gas in Storage / LNG at the end of the previous gas day. Data is updated every day at 19:30 CET and a second time at 23:00. Some SSO/LSO are not able to provide their data before 19:30 but these will be included in the second publication time."
- The lag matches this month's reports: TASS wrote about gas day 18 on 20 December at 10:25Z and about gas day 19 on 21 December at 11:16Z — https://tass.com/economy/2238467, https://tass.com/economy/2238769 (read 2026-12-23T17:56Z).
- Christmas does not interrupt the series: in 2024 TASS reported gas day 24 December on the morning of 26 December — https://finance.mail.ru/article/zapasy-gaza-v-podzemnyh-hranilischah-evropy-opustilis-nizhe-75-64236723/ (published 2024-12-26T11:31+03:00, read 2026-12-23T17:56Z) "Отбор газа из ПХГ стран ЕС 24 декабря, согласно данным GIE, составил 387 млн куб. м"; in 2025 gas day 25 December was reported on 27 December and gas day 26 December on 28 December — https://finance.mail.ru/article/gazprom-soobschil-o-rekordnom-otbore-gaza-iz-evropejskih-hranilisch-v-prazdniki-69193619/ (published 2025-12-27T12:32+03:00) and https://finance.mail.ru/article/gazprom-evropa-v-prazdniki-prodolzhaet-rekordnyimi-tempami-snizhat-zapasyi-gaza-69193665/ (published 2025-12-28T14:26+03:00).
- Where to read it: the AGSI+ public page loads its table by script and gives no figures to a plain reader (https://agsi.gie.eu/, read 2026-12-23T17:55Z). The mirror https://gasspeicherkarte.de/gasspeicher-europa re-reads AGSI+ twice a day; on 23 December its footer said "Letzter Gastag: 21. Dezember 2026. Zuletzt abgeglichen: 23.12.2026, 08:12 Uhr", so gas day 24 is likely to appear there on the morning of 26 December. The text shows one decimal (55,2 %), the bar width in the page source two (width:55.24%).
- Cross-check: the Swiss Federal Office of Energy's open-data file of AGSI figures (one decimal, plus TWh) — https://www.bfe-ogd.ch/ogd102_fuellstand_gasspeicher.csv (file of 2026-12-23T09:00Z, read 17:58Z); gas day 24 should be in the file of 26 December about 10:00 CET.

## Facts
### Level now
- Gas day 21 December (latest available at writing): EU 55.24% full, 625 of 1,132 TWh, −0.30 pt on the day, marked provisional — https://gasspeicherkarte.de/gasspeicher-europa (read 2026-12-23T17:55Z, again 18:01Z) "625 von 1.132 TWh · Ausspeicherung (−0,30 Prozentpunkte) · Wert vorläufig".
- 19 December: 55.66%, "19 percentage points below the five-year average for this date", 67.5% a year earlier; withdrawal rate at its lowest since mid-November because of warmer weather — https://tass.com/economy/2238769 (published 2026-12-21T11:16Z, read 2026-12-23T17:56Z).
- Autumn peak 74.96% on 27 October — https://www.boersen-zeitung.de/kapitalmaerkte/eu-gasspeicher-leeren-sich-extrem-schnell (published 2026-12-03, read 2026-12-23T17:56Z); 63.94% on 2 December, same article.
- Germany 44.4% (109.9 TWh, −0.19 pt) on 21 December, 61.1% a year earlier — https://gasspeicherkarte.de/gasspeicher-fuellstand-deutschland (read 2026-12-23T17:55Z). Czech Republic 51.6% (23.4 of 45.3 TWh, −0.33 pt) on 21 December — https://gasspeicherkarte.de/land/tschechien (read 2026-12-23T17:59Z).

### Daily EU levels, last 15 gas days
Source for all rows: https://www.bfe-ogd.ch/ogd102_fuellstand_gasspeicher.csv (Swiss Federal Office of Energy from GIE/AGSI, read 2026-12-23T17:58Z). The file gives one decimal; the second decimal is computed here as TWh ÷ 1,132.3 TWh capacity.
- Mon 7 Dec: 60.0% (680.0 TWh); computed 60.05%, change −0.70 pt
- Tue 8 Dec: 59.4% (672.5 TWh); computed 59.39%, change −0.66 pt
- Wed 9 Dec: 58.9% (666.4 TWh); computed 58.85%, change −0.54 pt
- Thu 10 Dec: 58.4% (661.7 TWh); computed 58.44%, change −0.42 pt
- Fri 11 Dec: 58.0% (657.2 TWh); computed 58.04%, change −0.40 pt
- Sat 12 Dec: 57.7% (653.3 TWh); computed 57.70%, change −0.34 pt
- Sun 13 Dec: 57.4% (650.2 TWh); computed 57.42%, change −0.27 pt; two-decimal figure reported at the time: 57.46 (TASS)
- Mon 14 Dec: 57.1% (646.2 TWh); computed 57.07%, change −0.35 pt
- Tue 15 Dec: 56.8% (642.7 TWh); computed 56.76%, change −0.31 pt; two-decimal figure reported at the time: 56.75 (TASS)
- Wed 16 Dec: 56.5% (639.7 TWh); computed 56.50%, change −0.26 pt
- Thu 17 Dec: 56.2% (635.9 TWh); computed 56.16%, change −0.34 pt
- Fri 18 Dec: 55.9% (632.6 TWh); computed 55.87%, change −0.29 pt; two-decimal figure reported at the time: 55.82 (TASS)
- Sat 19 Dec: 55.7% (630.8 TWh); computed 55.71%, change −0.16 pt; two-decimal figure reported at the time: 55.66 (TASS)
- Sun 20 Dec: 55.5% (628.9 TWh); computed 55.54%, change −0.17 pt
- Mon 21 Dec: 55.2% (625.5 TWh); computed 55.24%, change −0.30 pt; two-decimal figure reported at the time: 55.24 (gasspeicherkarte.de)
- URLs of the TASS figures: 13 Dec https://tass.com/economy/2235135 (published 2026-12-15T07:31Z); 15 Dec https://tass.com/economy/2237325 (published 2026-12-17T16:52Z); 18 Dec https://tass.com/economy/2238467 (published 2026-12-20T10:25Z); 19 Dec https://tass.com/economy/2238769.
- First figures and today's figures for the same day differ by up to about 0.05 pt (13 Dec 57.46 then, 57.42 now; 18 Dec 55.82 then, 55.87 now).
- Weekends are slower: −0.16 on Saturday 19 and −0.17 on Sunday 20 December against about −0.30 on the weekdays of that week. 22, 23 and 24 December 2026 are Tuesday, Wednesday and Thursday, so no weekend day lies in the gap.

### Earlier Christmases (same file, two decimals computed from TWh)
- 2025: 21 Dec 66.90; 22 Dec 66.50; 23 Dec 66.09; 24 Dec 65.67; 25 Dec 65.16. Daily changes 22–25 Dec: −0.40, −0.40, −0.42, −0.52. Withdrawals on 24 and 25 December were the highest for those dates "despite the holiday lull, when demand typically eases" — https://www.rt.com/news/630101-eu-gas-storage-drain-gazprom/ (published 2025-12-28, read 2026-12-23T17:56Z, citing Gazprom).
- 2024: 21 Dec 75.89; 24 Dec 75.00; 25 Dec 74.77. Daily changes 22–25 Dec: −0.25, −0.34, −0.30, −0.23. TASS gave 74.99% for 24 December (the 26 December 2024 article above).
- 2021: 21 Dec 56.45; 22 Dec 55.66; 23 Dec 55.06; 24 Dec 54.72; 25 Dec 54.44.
- **Record check: 24 December 2021 stood at 54.7% (609.7 TWh; computed 54.72%).** It is the lowest value for that date in 2011–2025; next are 2025 (65.7%), 2017 (66.2%) and 2016 (66.3%). On 21 December 2026 the EU was 1.2 points below the same day of 2021 (56.45%), but 2021 lost 1.73 points in the following three days. "Lowest for the date on record" therefore holds on 24 December 2026 only if the level is below about 54.7%.
- Fall from the end of gas day 21 to the end of gas day 24 December, in points: 2011 0.93; 2012 0.83; 2013 0.47; 2014 0.87; 2015 0.54; 2016 1.31; 2017 0.90; 2018 0.62; 2019 −0.03 (a rise); 2020 0.74; 2021 1.73; 2022 0.07; 2023 0.34; 2024 0.89; 2025 1.22. Mean 0.76.
- Fall per day on 22–24 December divided by the mean daily fall of the week 15–21 December: 2011 0.84; 2012 0.64; 2013 0.45; 2014 0.76; 2015 0.70; 2016 0.71; 2017 0.49; 2018 0.40; 2019 −0.07; 2020 0.66; 2021 1.09; 2022 0.06; 2023 0.41; 2024 0.87; 2025 1.01. Totals give a ratio of 0.64 over the 15 years. In the five years when 22–24 December were all weekdays (2014, 2015, 2020, 2021, 2025) the mean ratio is 0.84.

### Weather, LNG, demand
- Germany: mild, dull and windy Christmas. WetterOnline https://www.wetteronline.de/wetterticker/wetterticker-deutschland-o-du-milde-weihnachtswetter--e02516c3-5643-4d1c-babb-40afee26aed4 (entries of 23 December to 18:15 CET, read 2026-12-23T18:01Z) "Vorerst bleibt der Winter auf Abstand"; "Bei uns gibt es grüne Weihnachten". Forecast highs for 23 December 5–9 °C — https://www.wetteronline.de/wettertrend (read 17:59Z).
- wetter.com https://www.wetter.com/deutschland/ (published 2026-12-23T15:15+01:00, read 17:59Z): "Eine südwestliche Strömung pumpt milde Luft heran"; for 24 December "stürmische Böen bis schwere Sturmböen" in the uplands and Alps. Strong wind raises wind-power output and lowers gas burn in power stations.
- Daily mean temperatures, observed and forecast: Milan 19 Dec 6.6, 20 Dec 6.9, 21 Dec 7.4, 22 Dec 5.2, 23 Dec 5.0, 24 Dec 3.0, 25 Dec 5.0 °C; Budapest 19 Dec 8.4, 20 Dec 9.4, 21 Dec 9.8, 22 Dec 8.4, 23 Dec 7.1, 24 Dec 5.0, 25 Dec 5.8 °C: cooler than on 19–21 December in the south and south-east — https://api.open-meteo.com/v1/forecast (read 2026-12-23T17:57Z; Berlin, Paris, Amsterdam, Prague, Warsaw not obtained, HTTP 429).
- Outlook in mid-December: above-average temperatures for the following weeks, higher LNG supply from the United States — https://oenergetice.cz/en/commodity-markets/gas-prices-in-europe-have-fallen-by-a-third-but-storage-levels-remain-low (ČTK/oEnergetice, published 2026-12-16T10:18Z, read 2026-12-23T17:59Z).
- LNG: "record-high LNG imports" slowed withdrawals in mid-December — https://tass.com/economy/2237325. Germany imported 3.3 TWh through its LNG terminals and 21.6 TWh by pipeline on 15–21 December; terminals 60.3% used — https://bundesnetzagentur.de/DE/Gasversorgung/aktuelle_gasversorgung/artikel.html?nn=652300 (assessment of 2026-12-23, read 17:56Z).
- Regulator: "Abnehmende Füllstände sind daher kein Indiz für eine Mangellage"; a comparatively low level at the end of winter is likely (same page). Its president Klaus Müller: small net injections in Germany on Sunday, stocks stable because of mild weather — https://www.t-online.de/finanzen/aktuelles/id_101587512/netzagentur-sieht-bei-gasversorgung-keinen-grund-zur-sorge.html (dpa, published 2026-12-21T13:02+01:00, read 2026-12-23T17:56Z).
- EU ban on all Russian LNG imports from 1 January 2027 — https://www.energyconnects.com/news/gas-lng/2026/december/europe-to-cut-off-no-2-lng-supplier-russia-in-middle-of-winter/ (Bloomberg, published 2026-12-18T10:27Z, read 2026-12-23T17:59Z).

## Reference value and usual size of a surprise
- No analysts' consensus exists. Last known level: gas day 21 December, 55.24%. Extrapolated days: 22, 23 and 24 December (three).
- Expected daily change = mean of the last seven gas days (15–21 December, a full week) −0.261 pt × 0.84 (the ratio of the fall on 22–24 December to that of the week before, in the years when those days were weekdays; only five years, 0.66 to 1.09) = −0.220 pt.
- **Reference: 55.24 − 3 × 0.220 = 54.58%.**
- Alternatives: no holiday correction, seven-day mean: 55.24 − 3 × 0.261 = 54.46; five-day mean (−0.251, the rule of our German claim in November): 54.49; holiday ratio of all 15 years (0.64): 54.74. The plain rule ended too low on 24 December in 13 of 15 years, by 0.44 pt on average.
- **Scale: 0.44 pt** = sd of the three-day-ahead error of the seven-day-mean rule for all December target days 2011–2025 (n = 465, overlapping; sd 0.436, mean error +0.05). Checks: December 2021–2025 0.47 (n = 155); 1 November–21 December 2026 0.46 (n = 51); target day 24 December only 0.36 (n = 15, around the mean error of +0.44). All computed from https://www.bfe-ogd.ch/ogd102_fuellstand_gasspeicher.csv.
- If gas day 22 becomes readable before the freeze, the horizon is two days: scale 0.29 (n = 465, same rule), reference = level of 22 December − 2 × 0.220.

## Base rate
- An interval claim has no yes/no base rate; the counts for the 54.50% line are in the derived claim's dossier.
- The level fell between 21 and 24 December in 14 of 15 years (2011–2025).

## Our record for this kind of question
### Our record for this kind of question (dossier)
Class stats-release: 46 resolved claims in our editions before 2026-12-26; 61% came true.

## Case record
## Case record: eu-gas-storage-winter-2026
No earlier claim of this case in our editions.

German precedent (separate case, same method and same publisher):
## Case record: de-gas-storage
Earlier claims of this running story in our editions, oldest first (1; 0 still pending). Outcomes are from data/resolutions.
- edition 2026-11-16 (events of 2026-11-15), de-gas-16: German gas storage fill level — measured 57.32
- Germany had stood at 57.68% on 11 November; the measured 57.32% on 14 November means a fall of 0.12 pt a day over the three extrapolated days, against 0.37 pt a day over the five days before (data/dossiers/2026-11-16/de-gas-16.md).

## Schedule slip
```
class                         prior   own         rate (P that the event slips)
stats-release                 0.01    0/125       0.001  [estimate]
```
- The gas day ends whatever happens; only publication can be late. Some operators report after 19:30 and enter at 23:00, so the first figure can move by a few hundredths. The mirror may run a day behind; then the claim stays pending.

## Risks
- Lower level (faster fall): three weekdays in the gap; cooler days in Italy and the south-east; the fall was −0.30 on Monday 21 December; in 2021 and 2025 the fall did not slow before Christmas.
- Higher level (slower fall): mild and very windy weather in north-west Europe; industry closes for the holidays, and 24 December is a half or full day off in much of the EU; record LNG arrivals.
- Reading: a one-decimal figure on the mirror; a first figure at 19:30 that differs from the one at 23:00; gas day 23 mistaken for gas day 24.

## Sources
- https://gasspeicherkarte.de/gasspeicher-europa
- https://gasspeicherkarte.de/ ; https://gasspeicherkarte.de/methodik ; https://gasspeicherkarte.de/historie ; https://gasspeicherkarte.de/gasspeicher-fuellstand-deutschland ; https://gasspeicherkarte.de/land/tschechien
- https://agsi.gie.eu/
- https://www.gie.eu/transparency-platform/GIE_API_documentation_v007.pdf
- https://www.bfe-ogd.ch/ogd102_fuellstand_gasspeicher.csv (catalogue entry: https://opendata.swiss/api/3/action/package_search?q=gasspeicher)
- https://tass.com/economy/2235135 ; https://tass.com/economy/2237325 ; https://tass.com/economy/2238467 ; https://tass.com/economy/2238769
- https://finance.mail.ru/article/zapasy-gaza-v-podzemnyh-hranilischah-evropy-opustilis-nizhe-75-64236723/
- https://finance.mail.ru/article/gazprom-soobschil-o-rekordnom-otbore-gaza-iz-evropejskih-hranilisch-v-prazdniki-69193619/
- https://finance.mail.ru/article/gazprom-evropa-v-prazdniki-prodolzhaet-rekordnyimi-tempami-snizhat-zapasyi-gaza-69193665/
- https://www.rt.com/news/630101-eu-gas-storage-drain-gazprom/
- https://www.boersen-zeitung.de/kapitalmaerkte/eu-gasspeicher-leeren-sich-extrem-schnell
- https://bundesnetzagentur.de/DE/Gasversorgung/aktuelle_gasversorgung/artikel.html?nn=652300
- https://www.t-online.de/finanzen/aktuelles/id_101587512/netzagentur-sieht-bei-gasversorgung-keinen-grund-zur-sorge.html
- https://oenergetice.cz/en/commodity-markets/gas-prices-in-europe-have-fallen-by-a-third-but-storage-levels-remain-low
- https://www.energyconnects.com/news/gas-lng/2026/december/europe-to-cut-off-no-2-lng-supplier-russia-in-middle-of-winter/
- https://www.wetteronline.de/wettertrend ; https://www.wetter.com/deutschland/ ; https://api.open-meteo.com/v1/forecast
- Unreachable: spglobal.com (403), gie.eu/transparency-platform (403), open-meteo.com for most cities (429), www.bundesnetzagentur.de/…/start.html (404; the artikel.html page works)

## Overnight check (morning of 24 December)
- Gas day 22 December: EU 54.95% full (bar width "width:54.95%"; text "55,0 % EU gesamt, Gastag 22.12.2026 … 622 von 1.132 TWh · Ausspeicherung (−0,29 Prozentpunkte) · Wert vorläufig") — https://gasspeicherkarte.de/gasspeicher-europa (footer "Letzter Gastag: 22. Dezember 2026. Zuletzt abgeglichen: 23.12.2026, 20:15 Uhr"; read 2026-12-24T04:07Z). Provisional.
- Gas day 23 December not yet published (AGSI+ publishes it at 19:30 CET on 24 December). AGSI+ itself was not readable: public page script-loaded, API refuses without key ("Invalid or missing API key", read 04:07Z). The Swiss BFE file still ended at gas day 21 (EU 55.2%, 625.5 TWh) at 04:07Z.
- 54.95% is still above the 2021 comparison figure of 54.7% supplied by the desk (not independently re-read this morning); not to be called a record low on this reading.
