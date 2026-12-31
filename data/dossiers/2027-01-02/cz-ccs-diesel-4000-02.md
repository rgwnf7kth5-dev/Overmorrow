# cz-ccs-diesel-4000-02

- **Claim:** The average price of diesel at Czech filling stations on Friday 1 January 2027, the first day without price caps and with the full excise duty, is 40.00 CZK per litre or more according to CCS. (Binary claim, derived from cz-ccs-diesel-02: value > 39.995.)
- **Criterion:** YES if the average price of diesel in the Czech Republic for 1 January 2027 according to CCS is 40.00 CZK per litre or more; NO if it is 39.99 or less (to two decimals). The figure is the one ČTK (ceskenoviny.cz or a medium carrying ČTK) or another Czech news medium quoting CCS gives as the national average for 1 January 2027, or the entry for 01.01.2027 in the daily tables at [address 1 in the signals file] (column 'Nafta reálné ceny') or [address 2 in the signals file]. If they differ, ČTK decides. Averages for other days, regional averages, premium fuels, surveys of single stations and data from other companies do not count. The first figure published for 1 January counts even if it appears days later; until one is published the claim stays pending, and a missing figure never makes it NO.
- **Event window:** 2027-01-01T00:00:00+01:00 to 2027-01-01T23:59:00+01:00 (Europe/Prague).
- **Deadline for evidence:** 2027-01-02T12:00:00+01:00 at the earliest; resolves by 2027-01-08T05:00:00+01:00.
- **Written at:** 2026-12-30T19:01:44+01:00. Read times are UTC. Case key: cz-fuel-price-caps.

## Schedule
- The caps and the reduced duty end with 31 December; ČTK, https://www.ceskenoviny.cz/zpravy/2920283 (published 2026-12-30 14:05, read 2026-12-30T17:57:40Z): "Cenový strop určilo ministerstvo financí naposledy, od ledna už regulace platit nebude."
- **Does the daily table have a row for the day? Doubtful.** The same portal's one-year price history [address in the signals file] (354 rows, 29 December 2025 to 29 December 2026, read 2026-12-30T17:58:43Z) has rows for public holidays: 1 January 2026 (32.63), 1 and 8 May, 6 July, 28 September, 28 October (48.06), 17 November (44.64), 24 December (39.36). Up to the end of November only 3 days of the year are missing (16 January, 16 March, 28 August). Since 1 December nine are: Tuesday 1 December and EVERY Friday and Saturday (4, 5, 11, 12, 18, 19, 25, 26 December). All of them were still absent on 30 December. 1 January 2027 is a Friday; if the pattern holds, neither 1 nor 2 January gets a row, and the next is that of Sunday 3 January.
- When a row appears: the value for 29 December was missing at 2026-12-29T18:02Z and present at 2026-12-30T17:55:26Z; ČTK had it at 11:49 on 30 December. So the value for a day becomes known on the next day at the earliest.
- **ČTK precedent for a first-day figure:** after the excise rise of Tuesday 1 August 2023 ČTK gave the average for that very day the next morning — https://www.ceskenoviny.cz/zpravy/2396556 (published 2023-08-02 07:12, read 2026-12-30T17:57:56Z): "Od pondělí 31. července do úterý 1. srpna, kdy se v Česku zvýšila spotřební daň na naftu, stoupla průměrná cena dieselu o 71 haléřů na 33,95 koruny za litr." In July 2026 Novinky quoted the CCS average of Sunday 19 July on Monday 20 July; no article giving the average of Monday 20 July itself was found (the table has it).
- ČTK's regular weekly report came on Wednesday 30 December, with averages for 29 December; the next is due about 6–7 January, normally with the day before. It may not state 1 January.

## Facts
- Last level — ČTK, https://www.ceskenoviny.cz/zpravy/2920912 (published 2026-12-30 11:49, updated 12:48, read 2026-12-30T17:55:28Z): "Nafta stála v úterý v průměru 39,48 koruny za litr a byla tak o 22 haléřů dražší než o týden dřív."
- Diesel averages in December — the daily table [address in the signals file] (read 2026-12-30T17:55:26Z): 15.12 40.08; 16.12 39.49; 17.12 39.32; 20.12 39.21; 21.12 39.22; 22.12 39.26; 23.12 39.28; 24.12 39.36; 27.12 39.47; 28.12 39.47; 29.12 39.48.
- Last cap, for 31 December — ČTK 2920283 (above): "Maximální cena nafty v poslední den letošního roku klesne na 40,52 koruny za litr, oproti dnešku je to o 24 haléřů méně." The average of 29 December is 1.04 below it.
- Tax — same report: "stát snížil spotřební daň na naftu z původních 9,95 Kč na 8,011 koruny za litr"; ČTK, https://www.ceskenoviny.cz/zpravy/2918249 (published 2026-12-21 16:55, read 2026-12-30T17:58:48Z): "tlak na zdražení nafty o 2,35 Kč na litr včetně DPH".
- **July 2026, end of the first regulation and return of the same duty (+2.35 with VAT) on Monday 20 July**, daily CCS averages (the same portal's one-year price history [address in the signals file], read 2026-12-30T17:58:43Z): 15.7 37.57; 16.7 37.97; 17.7 39.04; 18.7 39.89; 19.7 39.99 (last capped day); **20.7 40.76 (+0.77)**; 21.7 41.67 (+0.91); 22.7 42.24 (+0.57); 23.7 42.73 (+0.49); 24.7 43.30 (+0.57); 25.7 43.70 (+0.40); 26.7 43.77 (+0.07); 27.7 43.80. The values for 19, 22 and 26 July agree with those quoted by Novinky and ČTK.
- That week was one of rising wholesale prices — Novinky, https://www.novinky.cz/clanek/ekonomika-pumpari-po-konci-regulace-rychle-zvysuji-ceny-40588836 (published 2026-07-20 10:25Z, read 2026-12-30T17:55:29Z): "Za minulý týden vzrostla velkoobchodní cena nafty o tři koruny na litr". Single stations on the first day: MOL Bohdalecká, Prague, +3.60 against Friday; Orlen Průhonice +2.00; EuroOil Žižkov +2.00; OMV Ostrava +1.00 (same article).
- **August 2023, excise +1.50 (about 1.80 with VAT) on Tuesday 1 August**: +0.71 on the first day (ČTK, above). Second day "téměř o korunu" — https://www.novinky.cz/clanek/ekonomika-pohonne-hmoty-v-cesku-vyrazne-zdrazily-40439599 (published 2023-08-03 08:43Z, read 2026-12-30T17:57:57Z). Wholesale prices were rising then too — https://www.ceskenoviny.cz/zpravy/2399445 (published 2023-08-10 07:26, read 2026-12-30T17:57:54Z).
- **October 2026, the reverse: duty -2.35 with VAT and caps from Thursday 1 October**: 30.9 49.44; 1.10 48.38 (-1.06); 2.10 48.15; 3.10 48.02; 7.10 47.44 (same price history).
- First-day change as a share of the tax change: July 2026 33%, August 2023 39%, October 2026 45% (own computation; other price movements not removed).
- Wholesale now — ČEPRO's list price of diesel (same portal, read 2026-12-30T17:56:56Z): "31,48 23.12.2026 31,72 24.12.2026 31,47 29.12.2026 31,03 30.12.2026", a fall of 0.69 in six days (0.83 with VAT). In July the direction was the opposite.
- XTB, Jiří Tyleček, ČTK 30 December (above): the return of the duty "může cenu nafty posunout nad 41 Kč za litr"; "Zdražení se však nemusí projevit v plném rozsahu a bude nabíhat postupně vzhledem k doplňování zásobníků". Novinky, https://www.novinky.cz/clanek/ekonomika-cas-natankovat-regulace-cen-u-pump-konci-zdrazi-hlavne-nafta-40615685 (published 2026-12-28 14:03Z, read 2026-12-30T17:55:32Z): "Nafta během prvních lednových dnů zdraží v průměru o korunu až o dvě"; some stations may reprice on New Year's Day, others with the next delivery. Finlord, Boris Tomčiak (same article): up to 2.30.
- Deník, https://www.denik.cz/ekonomika/cesko-ekonomika-novy-rok-zdrazeni-nafta-zvyseni-spotrebni-dane/ (published 2026-12-30 15:09, read 2026-12-30T18:00:02Z): Citfin, Miroslav Novák: "V prvních lednových týdnech proto čekám růst cen nafty v průměru o dva až 2,50 koruny", about 42 CZK in the first half of January; Creditas, Petr Dufek: the effect "spíše pozvolný".
- No statement by Purple Trading on the first days of January was found; on 17 December Petr Lajsek expected diesel below 40 CZK — https://www.ceskenoviny.cz/zpravy/2916980 (published 2026-12-17 11:53, read 2026-12-30T17:58:47Z).

## Base rate
- hint (n = 2): days on which the diesel excise rose: the CCS average rose by 0.71 and 0.77 on the first day; both exceed the 0.52 that separates 39.48 (29 December) from 40.00. Wider class: three-day changes of the average (as from 29 December to 1 January), whole year: 67 of 340 (20%) were +0.52 or more; one-day changes: 27 of 345 (8%). Source: the one-year price history; own count, overlapping pairs. The wider class differs because almost none of its days had a tax change.

## Consensus and usual surprise
- **Stand-in 40.22.** No analysts' consensus for the day exists. Stand-in 40.22: the last CCS daily average, 39.48 CZK/l for 29 December, plus 0.74, the mean first-day change on the two earlier days when the diesel excise rose (20 July 2026 +0.77, 1 August 2023 +0.71).
- Analysts speak of "the first days" (+1 to +2) or "the first weeks" (+2 to +2.50), not of the first day. Range of the first-day arithmetic: 39.48 + 0.71 = 40.19 to 39.48 + 45% of 2.35 = 40.54.
- **Scale 0.45.** Own computation from the daily CCS averages: two-day change of the diesel average in December 2026, sd 0.38 (n = 10; from 29 to 31 December), combined in squares with the sd 0.19 of the size of the first-day change on the three days when the excise changed (+0.77 on 20 July 2026, +0.71 on 1 August 2023, -1.06 on 1 October 2026), gives 0.42; rounded up to 0.45 because the class has three cases. Check: ordinary one-day changes, 30 December 2025 to 29 December 2026: sd 0.38 (n = 345).
- **The class of episodes is tiny:** two excise rises and one cut. In both rises wholesale prices were climbing; now they fall. None was a public holiday.
- Table behind the scale (CZK/l): two-day changes ending in December's readable days, by starting day: 6.12 -0.29; 7.12 -0.62; 8.12 -0.63; 13.12 -0.40; 14.12 -0.92; 15.12 -0.76; 20.12 +0.05; 21.12 +0.06; 22.12 +0.10; 27.12 +0.01. Since 20 December alone the changes are under 0.11.
- One-day changes over the year: sd 0.38, mean 0.02, from -2.75 to +1.25 (n = 345); three-day changes: sd 0.87 (n = 340).
- Start quantiles (scale 0.45, factor 1.6): q10 39.2973, q50 40.22, q90 41.1427.

## Our record for this kind of question
### Our record for this kind of question (dossier)
Class stats-release: 50 resolved claims in our editions before 2027-01-02; 60% came true.

## Case record
## Case record: cz-fuel-price-caps
Earlier claims of this running story in our editions, oldest first (28; 3 still pending). Outcomes are from data/resolutions.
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
- edition 2027-01-01 (events of 2026-12-31), cz-ccs-diesel-01: Average diesel price as the caps end — pending
- edition 2027-01-01 (events of 2026-12-31), cz-ccs-diesel-3950-01: Diesel averages 39.50 CZK or more — pending
- Note: the earlier claims asked about the daily CAP or, on 30 December, about the average under the caps. None asked about a price without caps.

## Schedule slip
- `node scripts/refdata/slip.mjs stats-release`:
```
class                         prior   own         rate (P that the event slips)
stats-release                 0.01    0/139       0.001  [estimate]
```
- The class covers official statistics. The price exists on the day whatever is published, but the figure for a holiday Friday may appear late or not at all (see Schedule).

## Risks
- No row in the table and no media report for 1 January: the claim then stays pending. This is the main risk (see Schedule).
- New Year's Day: fewer deliveries, and stations sell stock taxed at the lower rate, so repricing may wait until Saturday or Monday.
- Falling wholesale prices reduce the pressure; on the other side the end of the caps allows higher margins, above all on motorways.
- The averages for 30 and 31 December were not yet known at the time of writing; they replace the starting point when published.

## Sources
- https://www.ceskenoviny.cz/zpravy/2920912
- https://www.ceskenoviny.cz/zpravy/2920283
- https://www.ceskenoviny.cz/zpravy/2918249
- https://www.ceskenoviny.cz/zpravy/2916980
- https://www.ceskenoviny.cz/zpravy/2851700
- https://www.ceskenoviny.cz/zpravy/2888192
- https://www.ceskenoviny.cz/zpravy/2396556
- https://www.ceskenoviny.cz/zpravy/2396982
- https://www.ceskenoviny.cz/zpravy/2399445
- https://www.novinky.cz/clanek/ekonomika-pohonne-hmoty-v-cesku-vyrazne-zdrazily-40439599
- https://www.novinky.cz/clanek/ekonomika-pumpari-po-konci-regulace-rychle-zvysuji-ceny-40588836
- https://www.novinky.cz/clanek/ekonomika-nafta-je-drazsi-nez-pred-regulaci-a-znovu-stoji-vic-nez-benzin-40589916
- https://www.novinky.cz/clanek/ekonomika-nafta-po-skonceni-regulace-prudce-zdrazila-40590484
- https://www.novinky.cz/clanek/ekonomika-cas-natankovat-regulace-cen-u-pump-konci-zdrazi-hlavne-nafta-40615685
- https://www.novinky.cz/clanek/ekonomika-posledni-cenove-stropy-na-paliva-benzin-mirne-zdrazi-nafta-zlevni-40616134
- https://ct24.ceskatelevize.cz/clanek/ekonomika/paliva-v-cesku-v-uplynulem-tydnu-vyrazne-zdrazila-375877
- https://cnn.iprima.cz/ceny-na-pumpach-opet-leti-vzhuru-517656
- https://www.denik.cz/ekonomika/cesko-ekonomika-novy-rok-zdrazeni-nafta-zvyseni-spotrebni-dane/
- https://www.denik.cz/ekonomika/cena-nafty-klesa-benzin-vyvoj-po-novem-roce-odhady/
- https://www.xtb.com/cz/trzni-analyzy/zpravy-z-trhu/nafta-zlevnila-pod-40-korun-po-novem-roce-vsak-zdrazi
- Daily table, one-year price history and ČEPRO prices: addresses in the signals file.
- Unreachable: penize.cz (403); ccs.cz (403, per the earlier dossier and the sweep).
- Web searches for this story: 5 (2026-12-30).


## Added after the vendors' search (evening of 2026-12-30)

Confirmed on the pages below by our own agent (claude-opus-5-5, finished 2026-12-30T20:16:34Z). Leads came from other vendors' models; none of their figures is used. Nothing here is decisive (no cancellation, move out of the window or settled outcome).

- The Finance Ministry's release of 21 December 2026: the cabinet decided that fuel-price regulation and the diesel excise waiver of 1.939 CZK/l (2.35 CZK with VAT) both end on 31 December; from 1 January the ministry stops setting maximum prices. — https://mf.gov.cz/cs/ministerstvo/media/tiskove-zpravy/2026/vlada-rozhodla-o-ukonceni-regulace-cen-pohonnych-h-66310 (published 2026-12-21T14:45+01:00, read 2026-12-30T20:12:44Z) "Od 1. ledna 2027 tak Ministerstvo financí přestane vyhlašovat maximální přípustné ceny benzinu a nafty"
- Excise liability arises when fuel is released into free tax circulation, not at the pump, so stations can still sell in January diesel taxed at the lower rate (a source for the risk already named in the dossier). — https://www.arecenze.cz/clanky/stat-konci-s-regulaci-cen-paliv-dotkne-se-to-vsech-ridici-dieselu-navic-prijdou-od-1-ledna-o-vyhodu/ (published 2026-12-27T12:17:47Z, read 2026-12-30T20:12:51Z) "Čerpací stanice tak mohou ještě v lednu prodávat zásoby nafty, které byly zdaněny nižší sazbou."

Dropped as undated: the CCS daily price table value (the same third-party table site used for the series) for 2 January 2026 (32.33 CZK/l). Other facts were already in the dossier.
