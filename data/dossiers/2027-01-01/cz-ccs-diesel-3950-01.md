# cz-ccs-diesel-3950-01

- **Claim:** The average price of diesel at Czech filling stations on Wednesday 30 December 2026 according to CCS, the figure ČTK is due to report on Thursday 31 December, is 39.50 CZK per litre or more. (Binary claim, derived from cz-ccs-diesel-01: value > 39.495.)
- **Criterion:** YES if the average price of diesel in the Czech Republic for 30 December 2026 according to CCS is 39.50 CZK per litre or more; NO if it is 39.49 or less. The figure is taken from ČTK's weekly fuel report (ceskenoviny.cz) if that report, published between 05:30 on 30 December and 23:59 on 31 December 2026 (Europe/Prague), gives the national average for 30 December (row ČR of its table headed 'k 30. prosinci 2026', or the text). If ČTK publishes no report in that time, or its report gives the average for another day, the figure is the entry for 30.12.2026 in the column 'Nafta reálné ceny' of the daily table at [address in the signals file]. If both give a figure for 30 December and they differ, ČTK decides. Averages for other days, regional averages, maximum prices set by the ministry and premium fuels do not count. If no figure for 30 December can be read from either source, the claim stays pending.
- **Event window:** 2026-12-30T05:30+01:00 to 2026-12-31T23:59+01:00 (Europe/Prague).
- **Deadline for evidence:** 2026-12-31T13:00+01:00 expected; resolves by 2027-01-02T05:00+01:00.
- **Written at:** 2026-12-29T19:03:29+01:00. Read times are UTC. Case key: cz-fuel-price-caps.

## Schedule
- ČTK's weekly fuel report uses CCS data and normally appears on Thursday about noon with the averages of the day before. The report of 31 December has not been announced; the day is an inference from the pattern.
- Weekly reports since the caps began (publication; day of the averages; petrol / diesel, CZK/l; each read 2026-12-29T17:58–18:00Z):
  - Thu 15 Oct 12:05; 14 Oct; 45.83 / 47.44 — https://www.ceskenoviny.cz/zpravy/2888192
  - Thu 22 Oct 13:15 (updated version); 21 Oct; 44.85 / 47.63 — https://www.ceskenoviny.cz/zpravy/2889968
  - Thu 29 Oct 12:16; 28 Oct; 43.70 / 48.06 — https://www.ceskenoviny.cz/zpravy/2894572
  - Thu 5 Nov 12:55 (updated version); 4 Nov; 42.39 / 48.08 — https://www.ceskenoviny.cz/zpravy/2897723
  - Thu 12 Nov 14:43; 11 Nov; 39.70 / 45.53 — https://www.ceskenoviny.cz/zpravy/2901193
  - Thu 19 Nov (report itself not opened; figures from ČTK of 20 Nov); 18 Nov; 39.54 / 44.68 — https://www.ceskenoviny.cz/zpravy/2903907
  - Thu 26 Nov 12:01; 25 Nov; 38.13 / 42.82 — https://www.ceskenoviny.cz/zpravy/2907035
  - Thu 3 Dec 11:53; 2 Dec; 37.32 / 41.92 — https://www.ceskenoviny.cz/zpravy/2910218
  - Thu 10 Dec 12:13; 9 Dec; 37.83 / 41.33 — https://www.ceskenoviny.cz/zpravy/2913598
  - Thu 17 Dec 11:53; 16 Dec; 37.19 / 39.49 — https://www.ceskenoviny.cz/zpravy/2916980
  - Wed 23 Dec 12:29; 22 Dec; 37.61 / 39.26 — https://www.ceskenoviny.cz/zpravy/2919262
  - Thu 8 Oct: report not found; the report of 15 October gives diesel "tedy stejně jako před týdnem", so 47.44 for 7 October, and petrol 0.57 lower, so 45.26. No level was read for 1 October; the report of 29 October says diesel fell by "dvě koruny" in the first week.
- The table heading states the day: "Průměrné ceny pohonných hmot v ČR k 16. prosinci 2026" (report of 17 December), "k 22. prosinci 2026" (report of Wednesday 23 December). The early report before Christmas therefore carried Tuesday's averages.
- Earlier year-ends: Thursday 25 December 2025 at 11:46, a public holiday, averages "k 24. prosinci 2025" (33.35 / 32.62) — https://www.ceskenoviny.cz/zpravy/2764505 . Thursday 4 January 2024 at 07:27 — https://www.ceskenoviny.cz/zpravy/2461155 . Thursday 2 January 2020 — https://www.novinky.cz/clanek/ekonomika-benzin-a-nafta-posledni-dva-tydny-zdrazuji-40308597 . A reprint of ČTK/CCS data on Friday 27 December 2024 — https://www.autojournal.cz/paliva-v-poslednim-tydnu-zdrazila/ . No report published on 30 or 31 December of any year, and none for the turn of 2025/26 or 2024/25, was found; this is not evidence that there was none.
- Daily source: the Czech financial data portal's daily table (address in the signals file and in the claim's criterion) lists the maximum and the actual average price for each day back to 2 November. Its values agree with ČTK's on every Wednesday compared (4, 11, 18, 25 November; 2, 9, 16 December) and on 22 December, and with the CCS figure quoted by Novinky for Sunday 27 December. In December it has no values for most Fridays and Saturdays. The value for 29 December was not there at 18:02Z on 29 December.

## Facts
- Last daily averages — the Czech financial data portal's daily table (address in the signals file and in the claim's criterion) (read 2026-12-29T18:02:12Z): diesel "28.12.2026 40.92 39.47 27.12.2026 40.92 39.47 24.12.2026 40.92 39.36"; petrol 37.83 on 28 December, 37.79 on 27 December.
- Daily averages, petrol/diesel, latest first (same source, day.month): 28.12 37.83/39.47; 27.12 37.79/39.47; 24.12 37.73/39.36; 23.12 37.60/39.28; 22.12 37.61/39.26; 21.12 37.54/39.22; 20.12 37.55/39.21; 17.12 37.57/39.32; 16.12 37.19/39.49; 15.12 37.80/40.08; 14.12 37.86/40.41; 13.12 37.93/40.48; 10.12 37.84/41.03; 09.12 37.83/41.33; 08.12 37.76/41.66; 07.12 37.63/41.95; 06.12 37.58/41.95; 03.12 37.36/41.96; 02.12 37.32/41.92; 30.11 37.34/41.88; 29.11 37.33/41.85; 28.11 37.35/41.87; 27.11 37.42/41.95; 26.11 37.81/42.23; 25.11 38.13/42.82; 24.11 38.37/43.24; 23.11 38.53/43.66; 22.11 38.58/43.69; 21.11 38.62/43.75; 20.11 39.00/44.30; 19.11 39.31/44.59; 18.11 39.54/44.68; 17.11 39.55/44.64; 16.11 39.59/44.60; 15.11 39.62/44.60; 14.11 39.61/44.62; 13.11 39.69/44.73; 12.11 39.79/45.05; 11.11 39.70/45.53; 10.11 40.16/46.02; 09.11 40.50/46.51; 08.11 40.56/46.55; 07.11 40.60/46.57; 06.11 41.18/47.24; 05.11 41.89/47.90; 04.11 42.39/48.08; 03.11 42.98/48.21; 02.11 43.13/48.21.
- ČTK, 23 December — https://www.ceskenoviny.cz/zpravy/paliva-v-cr-v-tydnu-opet-zlevnila-benzin-je-v-prumeru-za-3761-kcl/2919262 (published 2026-12-23 12:29, read 2026-12-29T17:58:11Z): "Nafta od minulého úterý zlevnila v průměru o 82 haléřů, za litr tak řidiči dají průměrně 39,26 Kč, plyne z údajů společnosti CCS".
- Novinky, 28 December — https://www.novinky.cz/clanek/ekonomika-cas-natankovat-regulace-cen-u-pump-konci-zdrazi-hlavne-nafta-40615685 (published 2026-12-28T14:03Z, read 2026-12-29T17:58:50Z): "diesel se v neděli podle společnosti CCS, která ceny sleduje, prodával za průměrných 39,47 koruny, tak litr Naturalu 95 stál 37,79 koruny."
- Caps — https://www.ceskenoviny.cz/zpravy/cenovy-strop-na-naftu-o-sest-haleru-klesne-u-benzinu-se-zvysi/2920283 (published 2026-12-29 14:17, read 2026-12-29T17:58:25Z): "za litr nafty řidiči u čerpacích stanic zaplatí maximálně 40,76 koruny … Nejvyšší cena benzinu naopak opět mírně vzroste, tentokrát o sedm haléřů na 39,27 koruny"; "Ve středu tak ministerstvo zveřejní cenové stropy naposledy." The diesel average of 28 December is 1.29 below the cap for 30 December.
- Wholesale, three-day averages behind the cap, diesel, CZK per litre without VAT (ČEPRO, MOL, Orlen Unipetrol, Platts column, mean): notice of 29 December 31.56, 31.16, 31.197, 30.84, 31.19 — https://mf.gov.cz/assets/attachments/2026-12-29_Cenovy-vestnik-155-2026.pdf (read 2026-12-29T18:02Z); notice of 28 December 31.60, 31.07, 31.107, 31.19, 31.24 (dossier of the cap claim, 2026-12-31).
- ČEPRO's daily list price of diesel (same portal, read 2026-12-29T17:58:05Z): "31,60 22.12.2026 31,48 23.12.2026 31,72 24.12.2026 31,47 29.12.2026". The fall of 0.25 from 24 to 29 December is 0.30 with VAT. Petrol: 30.12 on both days.
- Analysts, ČTK 23 December (above), Jiří Tyleček, XTB: "Do konce roku očekávám mírné zdražení nafty směrem ke 40 Kč za litr, benzin by se mohl přiblížit 38 Kč". Petr Lajsek, Purple Trading, on 17 December expected diesel below 40 CZK — https://www.ceskenoviny.cz/zpravy/2916980 (read 2026-12-29T17:58:37Z). No Orlen Unipetrol statement on the last week was found.
- After the caps — Novinky (above), Tyleček: "Nafta během prvních lednových dnů zdraží v průměru o korunu až o dvě"; some stations may reprice on New Year's Day, others with the next delivery. When the first regulation ended in July, "zvedly se ceny už v úvodní den, ale na jednotlivých pumpách různě". No report of stations raising prices before 1 January was found.
- Excise: diesel duty returns from 8.011 to 9.95 CZK/l on 1 January; the difference is up to 2.35 CZK with VAT (ČTK, 23 December; duty rates also in ČTK, 29 December). It does not apply on 30 December.

## Base rate
- Two-day changes of the diesel average, 37 pairs from 2 November to 28 December: a rise in 7 (19%), a rise of 0.03 or more in 6 (16%), largest rise 0.10 (22 to 24 December), largest fall 1.33 (5 to 7 November). Source: the daily table; own count. The pairs overlap and most belong to a period of falling prices.
- hint (n = 3): two-day pairs starting on or after 20 December: +0.05, +0.06, +0.10. The wider class is the 37 pairs above; this case differs because the slide of November and early December had stopped.

## Consensus and usual surprise
- **Stand-in for a consensus: 39.47.** No analysts' consensus exists. Stand-in: the last readable daily CCS average, 39.47 CZK/l for Monday 28 December (the same as on Sunday 27 December), carried forward two days.
- **Usual surprise 0.40:** Standard deviation of the two-day change of the CCS diesel average (value of day t+2 minus day t), all 37 pairs readable in the daily table for 2 November to 28 December 2026: sd 0.396, mean -0.434, rms 0.584; rounded to 0.40. Own computation. December pairs only: sd 0.38 (n = 9). Week-on-week changes in the ČTK reports, 7 October to 22 December: sd 0.97 (n = 11), too wide for a value two days ahead.
- One-day changes: sd 0.23 (n = 42), for use if the average of 29 December becomes known.
- Start quantiles (scale 0.40, factor 1.6): q10 38.6498, q50 39.47, q90 40.2902.
- Threshold 39.50: 0.03 above the stand-in, 0.24 above ČTK's last weekly figure (39.26). The cap for 30 December is 40.76.

## Our record for this kind of question
### Our record for this kind of question (dossier)
Class stats-release: 50 resolved claims in our editions before 2027-01-01; 60% came true.

## Case record
## Case record: cz-fuel-price-caps
Earlier claims of this running story in our editions, oldest first (26; 1 still pending). Outcomes are from data/resolutions.
- edition 2026-11-20 (events of 2026-11-19), cz-diesel-20: Diesel price cap for Friday — measured 45.2
- edition 2026-11-20 (events of 2026-11-19), cz-fuelcap-ext-20: Cabinet extends fuel price caps on 19 Nov — did not happen (the event did not take place in the window)
- edition 2026-11-21 (events of 2026-11-20), cz-diesel-21: Diesel price cap for the weekend — measured 44.53
- edition 2026-11-24 (events of 2026-11-23), cz-fuel-24: Fuel caps extended beyond November — happened
- edition 2026-11-24 (events of 2026-11-23), cz-safe-24: Cabinet approves joining SAFE round two — happened
- edition 2026-12-02 (events of 2026-12-01), cz-diesel-max-1: Diesel price cap for Tuesday 1 December — measured 42.97
- edition 2026-12-03 (events of 2026-12-02), cz-diesel-max-1: Diesel price cap for Wednesday — measured 43
- edition 2026-12-06 (events of 2026-12-05), cz-diesel-max-6: Diesel price cap for Saturday — measured 43.2
- edition 2026-12-08 (events of 2026-12-07), cz-diesel-lower-8: Diesel cap for Tuesday below Monday's — happened
- edition 2026-12-08 (events of 2026-12-07), cz-diesel-max-8: Diesel price cap for Tuesday — measured 42.82
- edition 2026-12-12 (events of 2026-12-11), cz-fuel-diesel-12: Diesel price cap for the weekend — measured 41.37
- edition 2026-12-15 (events of 2026-12-14), cz-fuel-diesel-15: Diesel price cap for Tuesday — measured 40.98
- edition 2026-12-15 (events of 2026-12-14), cz-fuel-diesel-lower-15: Tuesday's diesel cap below the weekend's — happened
- edition 2026-12-16 (events of 2026-12-15), cz-fuel-diesel-16: Diesel price cap for Wednesday 16 Dec (CZK/l) — measured 40.62
- edition 2026-12-16 (events of 2026-12-15), cz-fuel-diesel-lower-16: Wednesday's diesel cap below the weekend's 41.37 — happened
- edition 2026-12-17 (events of 2026-12-16), cz-fuel-diesel-17: Diesel price cap for Thursday 17 Dec (CZK/l) — measured 40.27
- edition 2026-12-17 (events of 2026-12-16), cz-fuel-diesel-lower-17: Thursday's diesel cap below Tuesday's 40.98 — happened
- edition 2026-12-18 (events of 2026-12-17), cz-fuel-diesel-18: Diesel price cap for Friday 18 Dec (CZK/l) — measured 40.13
- edition 2026-12-18 (events of 2026-12-17), cz-fuel-diesel-lower-18: Friday's diesel cap below Wednesday's 40.62 — happened
- edition 2026-12-19 (events of 2026-12-18), cz-fuel-diesel-19: Diesel price cap for the weekend 19–21 Dec (CZK/l) — measured 40.3
- edition 2026-12-19 (events of 2026-12-18), cz-fuel-diesel-lower-19: Weekend diesel cap below Thursday's 40.27 — did not happen
- edition 2026-12-22 (events of 2026-12-21), cz-fuel-diesel-22: Diesel price cap for Tuesday 22 December — measured 40.6
- edition 2026-12-22 (events of 2026-12-21), cz-fuel-diesel-lower-22: Diesel cap lower than at the weekend — did not happen
- edition 2026-12-22 (events of 2026-12-21), cz-fuel-regulation-extended-22: Cabinet extends fuel price caps beyond 31 December on Monday — did not happen
- edition 2026-12-23 (events of 2026-12-22), cz-fuel-diesel-23: Diesel price cap for Wednesday 23 December — measured 40.76
- edition 2026-12-31 (events of 2026-12-30), cz-fuel-diesel-cap-31: Last diesel price cap, for Thursday 31 December — pending

## Schedule slip
- `node scripts/refdata/slip.mjs stats-release`:
```
class                         prior   own         rate (P that the event slips)
stats-release                 0.01    0/139       0.001  [estimate]
```
- The class covers official statistics; this is a news agency report on a company's data, with no published calendar. A missing or early report does not change the day asked about: the daily table then decides.

## Risks
- ČTK may publish on Wednesday with Tuesday's averages, as before Christmas, or skip the week; the daily table may be updated late, leaving the claim pending.
- ČEPRO's list price fell after 24 December, which may reach the pumps by 30 December.
- Stations may raise prices ahead of the higher duty, or drivers' demand before 1 January may support them; the caps limit any rise.

## Sources
- https://www.ceskenoviny.cz/zpravy/paliva-v-cr-v-tydnu-opet-zlevnila-benzin-je-v-prumeru-za-3761-kcl/2919262
- https://www.ceskenoviny.cz/zpravy/cenovy-strop-na-naftu-o-sest-haleru-klesne-u-benzinu-se-zvysi/2920283
- https://www.novinky.cz/clanek/ekonomika-cas-natankovat-regulace-cen-u-pump-konci-zdrazi-hlavne-nafta-40615685
- https://mf.gov.cz/assets/attachments/2026-12-29_Cenovy-vestnik-155-2026.pdf
- https://www.ceskenoviny.cz/zpravy/2888192
- https://www.ceskenoviny.cz/zpravy/2889968
- https://www.ceskenoviny.cz/zpravy/2894572
- https://www.ceskenoviny.cz/zpravy/2897723
- https://www.ceskenoviny.cz/zpravy/2901193
- https://www.ceskenoviny.cz/zpravy/2903907
- https://www.ceskenoviny.cz/zpravy/2907035
- https://www.ceskenoviny.cz/zpravy/2910218
- https://www.ceskenoviny.cz/zpravy/2913598
- https://www.ceskenoviny.cz/zpravy/2916980
- https://www.ceskenoviny.cz/zpravy/2764505 ; https://www.ceskenoviny.cz/zpravy/2461155
- Daily table and ČEPRO prices: addresses in the signals file.
- Unreachable: ccs.cz (403), mbenzin.cz (connection error).
- Web searches: 4 (2026-12-29).


## Added after the vendors' search (evening of 2026-12-29)

Confirmed on the pages below by our own agent (claude-opus-5-5, finished 2026-12-29T20:45:29Z). Leads came from other vendors' models; none of their figures is used. Nothing here is decisive (no cancellation, move out of the window or settled outcome).

- ČTK's fuel report of 23 December 2026 said the state has regulated fuel prices since the start of October and, under the cabinet's decision of Monday 21 December, will keep doing so until the end of the year. — https://www.ceskenoviny.cz/zpravy/2919262 (published 2026-12-23T12:29 (Prague), read 2026-12-29T21:42:01+01:00) "Od počátku října stát reguluje ceny paliv a bude tak činit podle pondělního rozhodnutí vlády do konce roku."
