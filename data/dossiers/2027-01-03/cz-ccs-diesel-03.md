# cz-ccs-diesel-03

- **Claim:** The average price of diesel at Czech filling stations on Sunday 3 January 2027, the third day without price caps and with the full excise duty, is … CZK per litre according to CCS. (Interval claim, MAIN.)
- **Criterion:** The value is the average price of diesel in the Czech Republic for 3 January 2027 according to CCS, in CZK per litre, to two decimals. The figure is the entry for 03.01.2027 in the daily tables at [address 1 in the signals file] (column 'Nafta reálné ceny') or [address 2 in the signals file], or the one ČTK (ceskenoviny.cz or a medium carrying ČTK) or another Czech news medium quoting CCS gives as the national average for Sunday 3 January 2027. If they differ, ČTK decides. Averages for other days or for the whole weekend, regional averages, premium fuels, surveys of single stations and data from other companies do not count. The first figure published for 3 January counts even if it appears days later; until one is published the claim stays pending.
- **Event window:** 2027-01-03T00:00:00+01:00 to 2027-01-03T23:59:00+01:00 (Europe/Prague).
- **Deadline for evidence:** expected by 2027-01-04T19:00:00+01:00; resolves by 2027-01-05T05:00:00+01:00.
- **Written at:** 2026-12-31T19:02:16+01:00. Read times are UTC. Case key: cz-fuel-price-caps.

## Schedule
- The caps and the lower duty end with 31 December, so Sunday 3 January is the third day without them. Finance Ministry — https://mf.gov.cz/cs/ministerstvo/media/tiskove-zpravy/2026/vlada-rozhodla-o-ukonceni-regulace-cen-pohonnych-h-66310 (published 2026-12-21 14:45, read 2026-12-30T20:12:44Z by yesterday's desk) "Od 1. ledna 2027 tak Ministerstvo financí přestane vyhlašovat maximální přípustné ceny benzinu a nafty".
- **Does the daily table have Sunday rows? Yes, every one.** Daily table [address 1 in the signals file] (undated page, read 2026-12-31T17:57:02Z): 6 December 41.95, 13 December 40.48, 20 December 39.21, 27 December 39.47; also all four Sundays from 8 to 29 November. Fridays and Saturdays have had no row since 4 December (4, 5, 11, 12, 18, 19, 25, 26 December), so 1 and 2 January will probably be missing and the next row after 31 December would be Sunday's.
- **When does a row appear? The next day.** The value for 29 December was missing at 2026-12-29T18:02Z and present at 2026-12-30T17:55Z; the value for 30 December was present, and that for 31 December missing, at 2026-12-31T17:57Z. The average of a Sunday was quoted by Novinky on the next Monday twice: 27 December (published 2026-12-28 14:03Z) and 19 July (published 2026-07-20 10:25Z, updated 13:56Z). So the figure for 3 January is expected on Monday 4 January.
- **Not certain:** the table pairs the daily cap with the average, and from 1 January there is no cap. Whether it keeps adding rows was not tested. The one-year history [address 2 in the signals file] did carry rows in the uncapped weeks from 20 July to 30 September (yesterday's dossier), but the reading script does not print its rows (checked 2026-12-31T17:57:11Z).
- ČTK's weekly report is due about 6-7 January and normally gives the day before, not Sunday.

## Facts
- Last averages — daily table (read 2026-12-31T17:57:02Z) "30.12.2026 40.76 39.48 29.12.2026 40.82 39.48 28.12.2026 40.92 39.47 27.12.2026 40.92 39.47 24.12.2026 40.92 39.36". The average for 31 December (cap 40.52) was not yet published.
- Tax — ČTK, https://www.ceskenoviny.cz/zpravy/2921316 (published 2026-12-31 13:26, read 2026-12-31T17:57:13Z) "stát snížil spotřební daň na naftu z původních 9,95 Kč na 8,011 Kč za litr". The return is worth 2.35 CZK with VAT — ČTK, https://www.ceskenoviny.cz/zpravy/2918249 (published 2026-12-21 16:55, read 2026-12-30T17:58:48Z) "tlak na zdražení nafty o 2,35 Kč na litr včetně DPH".
- **What the chains say.** Globus, same ČTK report of 31 December: "Ke zdražení však nedojde hned 1. ledna, ale až v průběhu prvních dnů nového roku a očekáváme, že bude pouze mírné". Orlen confirmed only higher diesel sales. An attendant of a Tank Ono station in Sokolov: "Ani my nevíme, jak se ceny změní". No statement on January prices by Orlen, MOL, Shell, OMV or EuroOil was found, and at the time of writing midnight had not come.
- Tank Ono sold diesel at 37.90 on 29 December — Deník, https://www.denik.cz/ekonomika/cesko-ekonomika-novy-rok-zdrazeni-nafta-zvyseni-spotrebni-dane/ (published 2026-12-30 15:09, read 2026-12-31T17:59:21Z) "Nízkonákladová síť Tank ONO ji nabízela ještě levněji, za 37,90 koruny".
- **Analysts.** Tyleček, XTB (Deník, above): "V prvních lednových dnech odhaduji růst průměru o jednu až dvě koruny, později se ale nárůst daně promítne téměř v plné výši"; from 39.48 that is 40.48 to 41.48. Tyleček, ČTK, https://www.ceskenoviny.cz/zpravy/2920912 (published 2026-12-30 11:49, read 2026-12-31T17:57:34Z): the duty "může cenu nafty posunout nad 41 Kč za litr", but "bude nabíhat postupně vzhledem k doplňování zásobníků". Novák, Citfin (Deník): up 2 to 2.50 "v prvních lednových týdnech", about 42 CZK in the first half of January. Tomčiak, Finlord — https://www.novinky.cz/clanek/ekonomika-cas-natankovat-regulace-cen-u-pump-konci-zdrazi-hlavne-nafta-40615685 (published 2026-12-28 14:03Z, read 2026-12-31T17:59:20Z): diesel "může zdražit o 2,30 koruny".
- Stations may sell older stock — https://www.arecenze.cz/clanky/stat-konci-s-regulaci-cen-paliv-dotkne-se-to-vsech-ridici-dieselu-navic-prijdou-od-1-ledna-o-vyhodu/ (published 2026-12-27 12:17Z, read 2026-12-31T17:59:22Z) "Čerpací stanice tak mohou ještě v lednu prodávat zásoby nafty, které byly zdaněny nižší sazbou".
- **Wholesale is falling:** ČEPRO's diesel list price [address 3 in the signals file] (read 2026-12-31T17:57:12Z) "31,72 24.12.2026 31,47 29.12.2026 31,03 30.12.2026 30,68 31.12.2026": down 0.79 since 29 December (0.96 with VAT) and 1.04 since 24 December.
- **Crude turned up on 31 December** — ČTK, https://www.ceskenoviny.cz/zpravy/2921249 (published 2026-12-31 10:30, read 2026-12-31T17:57:36Z): Brent at nearly 88.70 USD, "proti středě vykazoval nárůst o 5,1 procenta".
- **July 2026 (duty +2.35 with VAT, end of caps, Monday 20 July)**, daily averages (one-year history, read 2026-12-30T17:58:43Z by yesterday's desk): 19.7 39.99; day one 40.76 (+0.77); day two 41.67 (+0.91); **day three 42.24 (+0.57, cumulative +2.25)**; 26.7 43.77 (+3.78). Checks: Novinky gives 39.99 for 19 July and 43.77 for 26 July; its report of 30 July (43.90, up 1.66 in a week) implies 42.24 for 22 July — https://www.novinky.cz/clanek/ekonomika-nafta-po-skonceni-regulace-prudce-zdrazila-40590484 (published 2026-07-30 12:32Z, read 2026-12-31T17:58:20Z). Wholesale was then soaring: "Za minulý týden vzrostla velkoobchodní cena nafty o tři koruny na litr" — https://www.novinky.cz/clanek/ekonomika-pumpari-po-konci-regulace-rychle-zvysuji-ceny-40588836 (published 2026-07-20 10:25Z, read 2026-12-31T17:58:22Z).
- Single stations on 20 July: MOL in České Budějovice up 3.60 against Friday, but Orlen in České Budějovice, EuroOil and Tank Ono in Jindřichův Hradec and stations in Liberec unchanged — ČTK in Blesk, https://www.blesk.cz/clanek/zpravy-politika/844264/pumpari-po-konci-stropu-skokove-zdrazili-nafta-vystrelila-o-vic-nez-3-koruny.html (published 2026-07-20 15:37, read 2026-12-31T17:59:18Z) "Také v Karlovarském kraji se ceny paliv po skončení státní regulace měnily jen minimálně".
- **August 2023 (duty +1.50, about 1.80 with VAT, Tuesday 1 August):** day one +0.71 to 33.95 — ČTK, https://www.ceskenoviny.cz/zpravy/2396556 (published 2023-08-02 07:12, read 2026-12-30T17:57:56Z), so 33.24 on 31 July; day two 34.92, cumulative +1.68 — ČTK, https://www.ceskenoviny.cz/zpravy/2396982 (published 2023-08-03 07:20, read 2026-12-31T17:57:32Z) "ve středu téměř o korunu"; 9 August 36.71 (+3.47) — https://www.ceskenoviny.cz/zpravy/2399445 (published 2023-08-10 07:26, read 2026-12-31T17:57:33Z). **The average for day three (3 August) was not found.** Wholesale was rising fast then too.
- **October 2026, the reverse (duty -2.35, caps, Thursday 1 October):** 30.9 49.44; day one 48.38 (-1.06); day two 48.15; day three 48.02 (cumulative -1.42); 7.10 47.44 (-2.00) (one-year history, read 2026-12-30).

## Base rate
- hint (n = 2): after the two excise rises the average had gained 2.25 by day three (July 2026) and 1.68 by day two (August 2023; day three not known). Both came with fast-rising wholesale prices.
- Wider class: all four-day changes of the average readable in the table, 3 November to 30 December 2026: n = 37, mean -0.74, largest rise +0.19. A rise of 1.52 or more (needed from 39.48 to 41.00) occurred 0 times; a rise of 0.52 or more (to 40.00) 0 times. The class differs because it contains no tax change and mostly falling prices.

## Consensus and usual surprise
- **Stand-in 40.70, not a consensus.** No analysts' consensus for the day exists. Stand-in 40.70 = 39.48 (CCS average for 30 December) + 1.53 (65% of the 2.35 CZK tax rise incl. VAT; 65% = mean share of the first week's price move that had come through by day three in July and October 2026: 60% and 71%) - 0.31 (65% of half of the 0.96 CZK, incl. VAT, by which ČEPRO's diesel list price fell from 29 to 31 December; half, because crude oil rose about 5% on 31 December).
- Share of the first week's move reached by day three: July 2026 2.25 of 3.78 (60%); October 2026 1.42 of 2.00 (71%); August 2023 by day two 1.68 of 3.47 (48%). Simpler readings: no wholesale correction 41.01; full correction 40.38; July's +2.25 repeated 41.73; XTB's +1 to +2, 40.48 to 41.48.
- **Scale 0.60.** Own computation from the daily CCS averages: four-day changes in December 2026, sd 0.49 (n = 11; from 30 December to 3 January is four days), combined in squares with 0.27, the spread (sd 0.115) of the share of the first week's move passed on early in three episodes (July 2026 60% and October 2026 71% by day three, August 2023 48% by day two) times 2.35 CZK, gives 0.56; rounded up to 0.60 because the class has three cases. Check: all four-day changes 3 November-30 December 2026: sd 0.63 (n = 37).
- Four-day changes from December starting days: 2.12 +0.03; 3.12 -0.01; 6.12 -0.92; 9.12 -0.85; 10.12 -0.62; 13.12 -1.16; 16.12 -0.28; 17.12 -0.10; 20.12 +0.15; 23.12 +0.19; 24.12 +0.11. All 37 pairs: sd 0.63.
- Start quantiles (scale 0.60, factor 1.6): q10 39.4697, q50 40.70, q90 41.9303.

## Our record for this kind of question
### Our record for this kind of question (dossier)
Class stats-release: 51 resolved claims in our editions before 2027-01-03; 59% came true.

## Case record
## Case record: cz-fuel-price-caps
Earlier claims of this running story in our editions, oldest first (30; 5 still pending). Outcomes are from data/resolutions.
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
- edition 2027-01-02 (events of 2027-01-01), cz-ccs-diesel-02: Average diesel price on day one without caps — pending
- edition 2027-01-02 (events of 2027-01-01), cz-ccs-diesel-4000-02: Diesel averages 40 CZK or more on 1 January — pending
- Note under the block: the earlier claims asked about the daily cap or about the average on 30 December and 1 January. None asked about 3 January or the level 41.00.

## Schedule slip
- `node scripts/refdata/slip.mjs stats-release`: prior 0.01, own 0/142, rate 0.001 [estimate].
- The class covers official statistics; here the price exists on the day whatever happens, and only its publication can be late.
- **Weekend:** the edition is frozen on Friday morning 1 January, so this is forecast two days ahead. Still to come on Friday morning: the average for 31 December and first reports from stations after midnight. After the freeze: repricing on Friday to Sunday, the first deliveries at the full duty, the course of crude oil and any strike on Iran.

## Risks
- Holiday and weekend: fewer deliveries, so older stock may last longer than after a Monday or Tuesday change.
- Falling wholesale prices until 31 December; against that, crude's jump on 31 December and free margins, above all on motorways.
- The tax episodes are three, and none fell on a holiday weekend.
- The daily table may stop when the caps end, or lose Sunday rows as it lost Fridays and Saturdays; then only media quoting CCS remain and the claim stays pending.

## Sources
- https://www.ceskenoviny.cz/zpravy/2921316
- https://www.ceskenoviny.cz/zpravy/2921249
- https://www.ceskenoviny.cz/zpravy/2920912
- https://www.ceskenoviny.cz/zpravy/2918249
- https://www.ceskenoviny.cz/zpravy/2396556
- https://www.ceskenoviny.cz/zpravy/2396982
- https://www.ceskenoviny.cz/zpravy/2399445
- https://www.ceskenoviny.cz/zpravy/2852642
- https://www.ceskenoviny.cz/zpravy/2894572
- https://www.ceskenoviny.cz/zpravy/2888192
- https://mf.gov.cz/cs/ministerstvo/media/tiskove-zpravy/2026/vlada-rozhodla-o-ukonceni-regulace-cen-pohonnych-h-66310
- https://www.novinky.cz/clanek/ekonomika-cas-natankovat-regulace-cen-u-pump-konci-zdrazi-hlavne-nafta-40615685
- https://www.novinky.cz/clanek/ekonomika-pumpari-po-konci-regulace-rychle-zvysuji-ceny-40588836
- https://www.novinky.cz/clanek/ekonomika-nafta-je-drazsi-nez-pred-regulaci-a-znovu-stoji-vic-nez-benzin-40589916
- https://www.novinky.cz/clanek/ekonomika-nafta-po-skonceni-regulace-prudce-zdrazila-40590484
- https://www.novinky.cz/clanek/ekonomika-pohonne-hmoty-v-cesku-vyrazne-zdrazily-40439599
- https://www.denik.cz/ekonomika/cesko-ekonomika-novy-rok-zdrazeni-nafta-zvyseni-spotrebni-dane/
- https://www.blesk.cz/clanek/zpravy-politika/844264/pumpari-po-konci-stropu-skokove-zdrazili-nafta-vystrelila-o-vic-nez-3-koruny.html
- https://www.arecenze.cz/clanky/stat-konci-s-regulaci-cen-paliv-dotkne-se-to-vsech-ridici-dieselu-navic-prijdou-od-1-ledna-o-vyhodu/
- https://autotrip.cz/pohonne-hmoty-prestaly-zlevnovat-2026/
- https://energozrouti.cz/clanek/zdrazeni-benzinu-a-nafty-od-ledna
- https://loudavymkrokem.cz/od-ledna-tankujete-bez-cenoveho-stropu-u-nafty-konci-i-danova-uleva-235-kc-na-litr/
- https://ratum.cz/dnes/pohonne-hmoty/
- Daily table, one-year history and ČEPRO prices: addresses in the signals file.
- Read only by yesterday's desk (2026-12-30), taken over from its dossier: ČTK 2918249 and 2396556, the ministry's release, and the one-year history for July and October 2026.
- Unreachable: mbenzin.cz (connection error). The Tank Ono price page opens without its prices.
- Web searches for this story: 3.

## Added overnight (morning of 1 January 2027)
- ČEPRO's diesel list (wholesale) price for 1 January 2027 is 32.89 CZK per litre without VAT, against 30.68 on 31 December: +2.21 CZK, while the excise step is +1.94 CZK without VAT, so the wholesaler passed on the whole duty rise and about 0.27 CZK more. The evening's argument that wholesale prices were falling (ČEPRO −0.96 incl. VAT from 29 to 31 December) no longer holds. [ČEPRO list price table, address in the signals file] (read 2027-01-01T03:59Z).
- Brent crude rose 7.1% to about 90.3 USD a barrel on 31 December on reports that President Trump is weighing new strikes on Iran. ČTK — https://www.ceskenoviny.cz/zpravy/cena-ropy-brent-se-dnes-zvysila-o-7-za-rok-stoupla-temer-o-polovinu/2 (published 2026-12-31 21:58); Novinky — https://www.novinky.cz/clanek/ekonomika-ceny-ropy-prudce-vzrostly-40616326.
- The CCS average for 31 December had not been published by 04:00Z on 1 January; the last average remains 39.48 for 30 December (the cap for 31 December was 40.52). [address 1 in the signals file].
