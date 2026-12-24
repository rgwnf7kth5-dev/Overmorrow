# eu-gas-storage-below-545-26 (derived from eu-gas-storage-level-26)

- **Claim (yes/no, derived):** EU gas storage is below 54.50% full at the end of gas day 24 December 2026 (06:00 CET on 25 December), according to Gas Infrastructure Europe's AGSI+ data.
- **Criterion:** YES if the value that settles eu-gas-storage-level-26 (the EU aggregate 'full' percentage for the gas day labelled 24 December 2026, which ends at 06:00 CET on 25 December, first read by the resolver from AGSI+ or a page or news agency reproducing it between 19:00 CET on 25 December and 05:00 CET on 27 December 2026) is 54.49% or lower; NO if it is 54.50% or higher. Later revisions do not count. If only a one-decimal figure can be read, 54.4 or lower is YES, 54.6 or higher is NO, and 54.5 leaves the claim pending until a two-decimal value is found. Pending while no value for that gas day is shown.
- **Derivation:** from eu-gas-storage-level-26, event "<", x = 54.5.
- **Event window:** gas day 24 December, 2026-12-24T06:00+01:00 to 2026-12-25T06:00+01:00. Publication expected 2026-12-25 19:30 CET.
- **Deadline (resolves by):** 2026-12-27T05:00+01:00
- **Written:** 2026-12-23T18:05Z. Read times are UTC. Case key: eu-gas-storage-winter-2026. Slip class: stats-release.

## Threshold
- 54.5 is kept. The reference value of the main claim is 54.58% and its scale 0.44 pt, so 54.5 lies 0.08 pt (0.2 of a scale) away. 55.0 and 54.0 are farther away.
- For the text of the story another line matters too: 24 December 2021 stood at about 54.72%, the lowest for the date in 2011–2025 (https://www.bfe-ogd.ch/ogd102_fuellstand_gasspeicher.csv, read 2026-12-23T17:58Z).

## Schedule
- As for the main claim: gas day 24 December ends at 06:00 CET on 25 December; AGSI+ publishes at 19:30 CET with a second update at 23:00 — https://www.gie.eu/transparency-platform/GIE_API_documentation_v007.pdf (read 2026-12-23T17:59Z).

## Facts
All facts, the daily table, weather and LNG are in data/dossiers/2026-12-26/eu-gas-storage-level-26.md. The essentials:
- Gas day 21 December: 55.24%, −0.30 pt on the day — https://gasspeicherkarte.de/gasspeicher-europa (read 2026-12-23T17:55Z). To be below 54.50% after three more gas days the level must fall by more than 0.74 pt, or 0.247 pt a day.
- Daily falls, 15–21 December: 0.31, 0.26, 0.34, 0.29, 0.16 (Sat), 0.17 (Sun), 0.30; mean 0.261 (computed from https://www.bfe-ogd.ch/ogd102_fuellstand_gasspeicher.csv).
- Weather: mild and stormy in Germany, cooler in Italy and Hungary than on 19–21 December (main dossier).

## Base rate
- Class: all December gas days 2011–2025, three-day extrapolation of the seven-day mean fall. Applied to 2026, the plain rule gives 54.46%; the level then ends below 54.50% if the error is under +0.04 pt. That was so in 49% of cases (226 of 465, overlapping days) — computed from https://www.bfe-ogd.ch/ogd102_fuellstand_gasspeicher.csv.
- Narrower class: the same for the target day 24 December only: 2 of 15 years (2021, 2025). In most of these years a weekend fell in the gap or the weather turned mild.
- hint (n = 5): years when 22–24 December were all weekdays, as in 2026 (2014, 2015, 2020, 2021, 2025): 2 of 5.
- In absolute points, the fall from 21 to 24 December exceeded 0.74 pt in 8 of 15 years (2011, 2012, 2014, 2016, 2017, 2021, 2024, 2025; 2020 was on the line at 0.74), but the preceding week was then usually faster than this year's 0.26 pt a day.

## Our record for this kind of question
### Our record for this kind of question (dossier)
Class stats-release: 46 resolved claims in our editions before 2026-12-26; 61% came true.

## Case record
## Case record: eu-gas-storage-winter-2026
No earlier claim of this case in our editions.

## Schedule slip
```
class                         prior   own         rate (P that the event slips)
stats-release                 0.01    0/125       0.001  [estimate]
```

## Risks
- The line runs almost through the reference value; differences of a few hundredths between the 19:30 and 23:00 updates can decide.
- The mirror's visible text has one decimal; "54,5 %" there does not settle the claim, the two-decimal value does.


## Added after the vendors’ search (evening of 2026-12-23)

Facts named by other vendors’ models in their own search (12 listed) and confirmed by our own agent on the page it read. Facts already in this dossier, facts that could not be confirmed on a read page, undated pages, forecasts, prices and opinions were left out. None of them is decisive under PLANNER step 12 (the event is not cancelled, moved or settled), so the evening figures stand.

- GasAlpha, reading GIE AGSI+, shows the EU aggregate at 55.0% full (622 TWh) for gas day Tuesday 22 December 2026, with a storage change of -3.3 TWh on the day, 11.5 pts below last year and 18.6 pts below the five-year average. Only one decimal is shown; 622 TWh of 1,132.36 TWh implies roughly 54.9-55.0%. The 54.95% two-decimal figure attributed to gasspeicher.app could not be read (site returns 403). — https://gasalpha.com/eu-storage (published 2026-12-23T19:33Z (page built Dec 23, 2026 19:33 UTC), read 2026-12-23T20:13:13Z) "55.0% full (622 TWh), -11.5 pts vs last year, -18.6 pts vs the 5-year average, -3.3 TWh on the day."
- gaslevel.eu, from GIE AGSI+, reports EU storage 55.0% full for 22 December 2026 and a net withdrawal of 3.3 TWh on gas day 22 December, the 56th consecutive withdrawal day; down 1.8 points over the week. — https://www.gaslevel.eu/ (published 2026-12-23T19:20:42Z (modified), read 2026-12-23T20:13:08Z) "On 22 December 2026 Europe took 3.3 TWh out of storage , 56 days in a row now ... EU storage: 55.0 % full, 623 of 1,132 TWh , down 1.8 points this week ( latest, 22 December 2026 )"
- GasAlpha (GIE ALSI) shows EU LNG send-out, 7-day average, at 4,760 GWh/d as of gas day 22 December 2026 versus 4,530 GWh/d a year earlier (the vendor's 4,770 was presumably the previous day's build; current page says 4,760). — https://gasalpha.com/eu-storage (published 2026-12-23T19:33Z, read 2026-12-23T20:13:13Z) "EU LNG send-out, 7-day avg 4,760 GWh/d last year 4,530 · terminals 45% full"
- viborc.com's AGSI snapshot for gas day 21 December 2026 gives a net EU withdrawal of 3,366.2 GWh/day (55.24%, 625.5 TWh of 1,132.4 TWh). — https://viborc.com/europe-gas-storage-reserves-capacities-by-country-daily/ (published 2026-12-22T17:30:00Z (modified), read 2026-12-23T20:14:04Z) "EU storage filled 55.24 % ... Gas in storage 625.5 TWh Working-gas capacity 1132.4 TWh Net withdrawal 3366.2 GWh/day Daily fill change -0.30 percentage points"
- EnergyRiskIQ, from AGSI+, gives the seven-gas-day change in EU storage through gas day 21 December 2026 as -1.83 pp, with an average net withdrawal of 2,964 GWh/d over those seven days. — https://energyriskiq.com/gas-storage-levels-in-europe (published 2026-12-22 (snapshot 'Published 22 Dec 2026'; page modified 2026-12-23), read 2026-12-23T20:13:43Z) "Change 7d -1.83 pp vs seven gas days earlier 7-day net withdrawal 2,964 GWh/d"
- Voltstack's archive of first AGSI+ reads gives 628.9093 TWh for gas day 20 December and 625.4915 TWh for gas day 21 December 2026 (unchanged in later reads); gas day 19 December was first read at 631.0975 TWh, later 630.8271. — https://voltstack.energy/insights/eu-gas-storage-tracker-winter-2026 (published page updated 23 Dec 2026 (metadata says 2026-06-20, live page), read 2026-12-23T20:13:08Z) "21 Dec 625.4915 625.4915 0.0000 no 20 Dec 628.9093 628.9093 0.0000 no 19 Dec 631.0975 630.8271 -0.2704 yes"
- Global Energy Flow's direct GIE read put EU storage at 55.73% for gas day 19 December 2026, with a net withdrawal of about 1,798 GWh/d on that gas day. — https://global-energy-flow.com/storage/trajectory/ (published 2026-12-21 (modified; 'Reviewed 21 December'), read 2026-12-23T20:13:56Z) "GEF's direct GIE read puts storage at 55.73% (status 20 Dec, gas day 19 Dec) ... with a net withdrawal of about 1,798 GWh/d on the latest gas day"
- Sputnik, citing GIE, reported EU storage at 55.73% (631.1 TWh) 'as of December 20' (i.e. end of gas day 19), against 67.5% a year earlier and a 74.6% five-year average. — https://sputnikglobe.com/20261222/eu-approaches-christmas-with-half-empty-gas-reserves---gie-1125284736.html (published 2026-12-22T06:09Z, read 2026-12-23T20:13:45Z) "As of December 20, underground storage levels stood at 55.73%, holding 631.1 terawatt-hours of gas."
- Aeternus Power, citing GIE, reported EU storage at 55.8% (about 632 TWh) on 18 December 2026, the lowest for the date in GIE records going back to 2011. — https://aeternuspower.com/europe-gas-storage-december-2026/ (published 2026-12-19T00:00:00+01:00, read 2026-12-23T20:13:57Z) "On 18 December 2026, the EU's gas storage sites were 55.8% full ... That is the lowest level for the date in GIE's records, which go back to 2011."
- A reproduction of the EIA 'Today in Energy' note (AJOT newsroom, 21 Dec 2026) says EU-wide storage began winter about 75% full on 31 October 2026, against 81% a year earlier, the lowest for the time of year since 2012. EIA's own page refused scripted reading. — https://www.ajot.com/news/eu-natural-gas-storage-levels-are-the-lowest-since-2012 (published 2026-12-21T12:56:00-05:00, read 2026-12-23T20:14:24Z) "EU-wide storage beginning the winter season about 75% full as of October 31 compared with 81% at the same time in 2025"
- EU Insider, citing S&P Global Energy CERA, reported the EU imported 5.1 million tonnes of LNG in the first two weeks of December 2026, up about 19% year on year. — https://www.euinsider.eu/news/europe-gas-storage-record-low-lng-imports-surge-2026 (published 2026-12-17 (date shown on page), read 2026-12-23T20:14:04Z) "The EU alone took in 5.1 million tonnes in the first two weeks of the month, up about 19% on the same period last year, according to S&P Global Energy CERA."

Not added: Gasspeicher.app reported EU aggregate storage at 54.95% for gas day 22 December. (https://gasspeicher.app/en/; HTTP 403 to read.mjs; search snippet still showed gas day 21/12. Only one-decimal 55.0% / 622 TWh for gas day 22 confirmed elsewhere (GasAlp); GasAlpha reported a 3.4 TWh storage draw for gas day 22 December. (https://gasalpha.com/eu-storage; Page now shows -3.3 TWh for gas day 22 (confirmed in that form above), not 3.4.); Germany fell to 44.41% on gas day 21 December (two decimals). (vertexaisearch redirect (fact 6); Redirect returned 403; only 44.4% (one decimal) seen, already in dossier.); Voltstack: gas day 20 December 2026 55.5%, 11.7 pts below 67.2% on gas day 20 December 2025. (https://voltstack.energy/insights/european-gas-power-statistics-2026; Live page now shows gas day 21 (55.2% vs 66.9% a year earlier); 67.2% not on any page read. 55.5% already in dossier.); UK Met Office 23 December update pointing to unusually mild Christmas Eve weather (vendor reasoning). (none given; Not read; no URL; UK outside EU aggregate; also a forecast.); AGSI+ carries forward prior-day volumes for late reporters on the first read (Google reasoning). (vertexaisearch redirects; No page read states it; GIE docs say late operators are included at the 23:00 update. Unconfirmed.); 9 of 11 overlapping two-day spans 9-21 Dec saw large enough withdrawals (OpenAI reasoning). (https://voltstack.energy/insights/eu-gas-storage-tracker-winter-2026; Vendor's own computation (base-rate analysis), not a stated fact; dropped.).

## Sources
- data/dossiers/2026-12-26/eu-gas-storage-level-26.md (full list)
- https://gasspeicherkarte.de/gasspeicher-europa
- https://www.bfe-ogd.ch/ogd102_fuellstand_gasspeicher.csv
- https://www.gie.eu/transparency-platform/GIE_API_documentation_v007.pdf

## Overnight check (morning of 24 December)
- Gas day 22 December: EU 54.95% full (bar width "width:54.95%"; text "55,0 % EU gesamt, Gastag 22.12.2026 … 622 von 1.132 TWh · Ausspeicherung (−0,29 Prozentpunkte) · Wert vorläufig") — https://gasspeicherkarte.de/gasspeicher-europa (footer "Letzter Gastag: 22. Dezember 2026. Zuletzt abgeglichen: 23.12.2026, 20:15 Uhr"; read 2026-12-24T04:07Z). Provisional.
- Gas day 23 December not yet published (AGSI+ publishes it at 19:30 CET on 24 December). AGSI+ itself was not readable: public page script-loaded, API refuses without key ("Invalid or missing API key", read 04:07Z). The Swiss BFE file still ended at gas day 21 (EU 55.2%, 625.5 TWh) at 04:07Z.
- 54.95% is still above the 2021 comparison figure of 54.7% supplied by the desk (not independently re-read this morning); not to be called a record low on this reading.
