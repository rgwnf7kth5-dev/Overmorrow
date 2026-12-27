# cz-fuel-diesel-cap-30

- **Claim:** The maximum permissible retail price of diesel (B7) that the Czech Finance Ministry sets on Tuesday 29 December 2026 for Wednesday 30 December 2026 is … CZK per litre including VAT. (Interval claim, MAIN and only claim.)
- **Criterion:** The value is the diesel ('b) nafty', B7) maximum price in CZK per litre including VAT, to two decimals, for 30 December 2026, in the Finance Ministry's notice (Cenový věstník) issued on Tuesday 29 December 2026 (00:00–23:59 Europe/Prague) under government regulation 231/2026 Sb., as printed there, or as given on mf.gov.cz or reported by ČTK. If the sources differ, the notice decides. If no notice setting a diesel maximum for 30 December 2026 is issued by 23:59 on 29 December 2026 (Europe/Prague), the claim has no value and counts as not published. A notice that was issued on 29 December but cannot yet be read leaves the claim pending.
- **Event window:** 2026-12-29T00:00+01:00 to 2026-12-29T23:59+01:00 (Europe/Prague); notice expected about 14:00 CET, ČTK report about 14:10–14:25.
- **Deadline for evidence:** 2026-12-29T15:30+01:00 (later is fine up to 23:59); resolves by 2026-12-31T05:00+01:00.
- **Written at:** 2026-12-27T21:24:26+01:00. Read times UTC. Case key: cz-fuel-price-caps. Facts marked "read 2026-12-26" are carried over from data/dossiers/2026-12-29/cz-fuel-diesel-cap-lower-29.md and were not re-read.
- **Horizon:** TWO notices ahead of the last known cap (40.92, valid 24–28 December). Monday's notice (cap for 29 December) is not known at the freeze.

## Schedule
- Regulation 231/2026 Sb. § 2(4) — https://e-sbirka.gov.cz/sb/2026/231?zalozka=text (text read through the e-Sbírka fragment interface, https://e-sbirka.gov.cz/sbr-cache/dokumenty-sbirky/%2Fsb%2F2026%2F231/fragmenty?cisloStranky=0 , regulation of 23 Nov 2026, read 2026-12-26T18:02:36Z): "Ministerstvo financí každý pracovní den zveřejní maximální cenu benzinu na litr, maximální cenu nafty na litr a aritmetické průměry IØPHM v Cenovém věstníku pro následující den."; § 2(5): "V případě, že následující den podle odstavců 2 a 4 není dnem pracovním, použije se maximální cena … také pro všechny dny následující po tomto dni až do nejblíže následujícího pracovního dne."; § 3(2): "Toto nařízení pozbývá platnosti uplynutím dne 31. prosince 2026."
- The ministry's page is unchanged since 23 December — https://mf.gov.cz/cs/kontrola-a-regulace/cenova-regulace-a-kontrola/maximalni-pripustne-ceny-benzinu-a-nafty ("aktualizován 23.12.2026 14:00", read 2026-12-27T20:21:14Z): "Termín stanovení: 23. prosince 2026 ve 14:00 … Účinnost: 24. prosince 2026 od 00:00 – 28. prosince 2026 do 24:00".
- Own reading of the calendar: Tuesday 29 December is an ordinary working day and 30 December lies inside the regulation's period, so a notice for 30 December only is due on Tuesday. It is the last but one: the notice of 30 December sets the cap for 31 December, the last day. The ministry has published no separate timetable for the week.
- Hour: the page gives 14:00; the last three fuel notices carry PDF last-modified times 13:04:45 GMT (No. 151, 21 Dec), 13:09:52 GMT (No. 152, 22 Dec) and 13:04:47 GMT (No. 153, 23 Dec), i.e. 14:05–14:10 CET (headers read 2026-12-26T18:01Z). ČTK reported No. 153 at 14:10. No. 149 on 18 Dec (after the Orlen cyberattack) came at 15:04 CET.

## How the cap is set (primary source)
- Regulation 231/2026 Sb. § 2(2) (e-Sbírka, as above, read 2026-12-26T18:02:36Z): "Maximální cena benzinu nebo nafty na litr se pro následující den stanoví podle vzorce CPHM = (IØPHM + RMPHM) + 21 % z (IØPHM + RMPHM)"; IØPHM is the arithmetic mean of "a) aritmetický průměr nabídkových cen benzinu nebo nafty se spotřební daní bez daně z přidané hodnoty 3 největších velkoobchodních dodavatelů veřejně přístupným čerpacím stanicím pro aktuální a 2 předcházející pracovní dny (Unipetrol Index Czech, MOLIN (Mol cenový index), ZÁKLADNÍ CENY ČEPRO) a b) aritmetický průměr cen kalkulovaných na bázi denní kotace Platts Barges FOB Rotterdam High za předcházející 3 pracovní dny navýšený o přirážku 92 USD/t pro benzin nebo … Platts Barges CIF NWE High za předcházející 3 pracovní dny navýšený o přirážku 90 USD/t pro naftu"; "RMPHM je regulovaná marže, která činí 2,5 Kč/l".
- § 2(3): excise as in force on the day the cap applies; conversion at the ČNB rate of the quotation day (if none, the preceding working day's); density "755 kg/m3 pro benzin" and "845 kg/m3 pro naftu". § 2(6): "se zaokrouhlují na celé haléře dolů". § 2(7): "Není-li známa některá vstupní hodnota použitá při výpočtu aritmetického průměru IØPHM, použije se poslední zveřejněná hodnota."
- MF page (read 2026-12-26T18:01:21Z): "Průměr velkoobchodních denních indexů ČEPRO, ORLEN a MOL a denní kotace burzovní organizace Platts (vč. platné spotřební daně) + 2,50 Kč/l marže + DPH."
- So cap = (I + 2.50) × 1.21, rounded down; I = mean of four three-day averages (three wholesale offer indices and the Platts column), CZK/l excl. VAT incl. excise. Check on věstník 153 (own arithmetic): diesel (31.54 + 31.15 + 31.17267 + 31.42)/4 = 31.3207; (31.3207 + 2.50) × 1.21 = 40.923 → 40.92. Petrol (30.04 + 29.82 + 29.84233 + 29.81)/4 = 29.8781; × → 39.177 → 39.17. A move of 0.10 in I moves the cap by 0.121; a move of 0.10 in one column moves it by 0.03; a change of 1.00 CZK/l in one day's offer of all three wholesalers moves the cap by 0.30.
- **Which days enter Tuesday's calculation (own reading of § 2(2); the ministry does not print the days):** wholesale offers of Tue 29, Mon 28 and Wed 23 December. Věstník 153 used 21, 22 and 23 December, so two of three daily values change in each wholesale column: 21 and 22 leave, 28 and 29 enter.
- Platts column, three preceding working days: 22, 23 and 28 December if Czech working days are meant; 23, 24 and 28 December if quotation days are counted. Věstník 153 used 18, 21 and 22 December. A missing quotation is replaced by the last published value (§ 2(7)). Which reading applies, and whether Platts publishes on 28 December, could not be verified (its holiday note returned HTTP 403).
- The daily inputs are not public in a form we could read; the notices print three-day averages only.

## Facts
- Věstník 153, cap for 24–28 December — https://mf.gov.cz/assets/attachments/2026-12-23_Cenovy-vestnik-153-2026.pdf (re-read 2026-12-27T20:21Z): diesel "40,92 Kč s DPH / litr"; columns "Motorová nafta 31,54 31,15 31172,67 31,42 31,32".
- ČTK confirms — https://www.ceskenoviny.cz/zpravy/cenove-stropy-na-pohonne-hmoty-na-dalsich-pet-dni-opet-mirne-vzrostou/2918439 (published 2026-12-23 14:10, read 2026-12-27T20:22:34Z): "Nejvyšší přípustná cena nafty se oproti dnešku zvýší o 16 haléřů na 40,92 koruny za litr."
- **Diesel cap in every fuel notice since 1 October** (No., date of issue, CZK/l; own reading of all 58 PDFs at https://mf.gov.cz/assets/attachments/YYYY-MM-DD_Cenovy-vestnik-N-2026.pdf, 2026-12-27T20:21Z): No. 91 (10-01) 48.58; No. 92 (10-02) 48.54; No. 93 (10-05) 48.38; No. 95 (10-06) 47.97; No. 96 (10-07) 47.23; No. 97 (10-08) 47.29; No. 98 (10-09) 47.67; No. 99 (10-12) 48.36; No. 100 (10-13) 48.61; No. 101 (10-14) 48.63; No. 102 (10-15) 48.77; No. 103 (10-16) 48.89; No. 104 (10-19) 48.67; No. 105 (10-20) 48.61; No. 107 (10-21) 48.60; No. 108 (10-22) 48.70; No. 109 (10-23) 48.69; No. 110 (10-26) 48.96; No. 112 (10-27) 49.46; No. 113 (10-29) 49.69; No. 114 (10-30) 49.45; No. 115 (11-02) 49.35; No. 116 (11-03) 49.00; No. 117 (11-04) 48.79; No. 118 (11-05) 47.91; No. 119 (11-06) 47.28; No. 120 (11-09) 46.70; No. 121 (11-10) 46.40; No. 122 (11-11) 45.87; No. 123 (11-12) 45.49; No. 124 (11-13) 45.38; No. 125 (11-16) 45.73; No. 126 (11-18) 45.68; No. 127 (11-19) 45.20; No. 128 (11-20) 44.53; No. 129 (11-23) 44.01; No. 131 (11-24) 43.54; No. 132 (11-25) 43.07; No. 133 (11-26) 42.72; No. 134 (11-27) 42.73; No. 135 (11-30) 42.97; No. 136 (12-01) 43.00; No. 137 (12-02) 43.11; No. 138 (12-03) 43.17; No. 139 (12-04) 43.20; No. 140 (12-07) 42.82; No. 141 (12-08) 42.28; No. 142 (12-09) 41.87; No. 143 (12-10) 41.59; No. 144 (12-11) 41.37; No. 145 (12-14) 40.98; No. 146 (12-15) 40.62; No. 147 (12-16) 40.27; No. 148 (12-17) 40.13; No. 149 (12-18) 40.30; No. 151 (12-21) 40.60; No. 152 (12-22) 40.76; No. 153 (12-23) 40.92.
- Gasoil futures trade on Monday 28 December: ICE Futures Europe — https://www.ice.com/publicdocs/futures/IFEu_Christmas_New_Year_Trading_Hours_2026.pdf (read 2026-12-27T20:22Z): "Monday 28 December 2026 The Exchange will be OPEN for trading (Regular hours and Settlement periods) EXCEPT for the following contracts"; Low Sulphur Gasoil and Brent are not among the exceptions. On 24 December gasoil settled early, at "12:28-12:30 (GMT)". Tuesday 29 December is a full trading day.
- Brent, 24 December — The Nation https://www.nationthailand.com/news/world/40075037 (published 2026-12-25 07:14 +07, read 2026-12-27T20:22:31Z): "Brent crude … edged up 15 US cents, or 0.17 per cent, to settle at US$90.80 a barrel in London"; "Both benchmarks had fallen more than 3 per cent on December 23." This settlement contradicts the portal's evening Brent reading below (−1.26% on 24 December).
- Closing prices of a Czech financial data portal (read 2026-12-26T18:05Z; 23:00 readings, not Platts and not settlements; address in the signals file). Low-sulphur gasoil, USD/t: 15 Dec 962.87; 16 Dec 998.25; 17 Dec 1,030.37; 18 Dec 1,028.87; 21 Dec 1,026.50; 22 Dec 1,044.37; 23 Dec 1,006.37; 24 Dec 971.50. No trading on 25–27 December, so these are still the newest prices. The portal asked for a browser check on 27 December and was not re-read; the 24 December figure has no second source.
- ČNB fixing, CZK per USD: 21 Dec 22.875; 22 Dec 22.854; 23 Dec 22.915, still the latest list (read 2026-12-27T20:21Z).
- Weekend news: the ČTK economy listing (https://www.ceskenoviny.cz/ekonomika/, read 2026-12-27T20:21:15Z) has nothing on oil, fuel or the caps after 23 December 17:02. The Nation (above) reports a tanker hit off Sohar on 24 December. The search made on 27 December showed no oil price report later than 24 December.
- Pump prices: CCS averages for 23 Dec, Natural 95 37.61 CZK/l, diesel 39.26 — ČTK https://www.ceskenoviny.cz/zpravy/paliva-v-cr-v-tydnu-opet-zlevnila-benzin-je-v-prumeru-za-3761-kcl/2919262 (published 2026-12-23 12:29, read 2026-12-26T18:07:49Z): "Průměrná cena nejprodávanějšího benzinu Natural 95 klesla u čerpacích stanic o 19 haléřů na 37,61 koruny za litr. Nafta od minulého úterý zlevnila v průměru o 82 haléřů, za litr tak řidiči dají průměrně 39,26 Kč". Both averages are below the caps (by 1.56 and 1.66), so Monday's notice changes a ceiling few stations touch.
- **Did that first notice move with the wholesale change?** Own test with the gasoil closes of the same portal (a proxy, not the ministry's inputs): for each of the 14 notices, the close of the last trading day before the notice minus the close of the trading day before the offer day that leaves the window (in an ordinary week: Friday minus Tuesday). Proxy change in USD/t → change of the diesel cap: 5 Oct −17.1 → −0.16; 12 Oct +12.3 → +0.69; 19 Oct −17.4 → −0.22; 26 Oct +30.9 → +0.27; 29 Oct −17.9 → **+0.23**; 2 Nov −14.6 → −0.10; 9 Nov −67.7 → −0.58; 16 Nov +12.6 → +0.35; 18 Nov −44.4 → −0.05; 23 Nov −32.6 → −0.52; 30 Nov +17.9 → +0.24; 7 Dec −102.1 → −0.38; 14 Dec −70.8 → −0.39; 21 Dec +66.0 → +0.30. **The diesel cap moved in the proxy's direction in 13 of 14 cases**; the exception is 29 October, the first notice after the 28 October holiday. When the proxy fell (9 cases) the cap fell 8 times; when it rose (5 cases) the cap rose 5 times. In the five cases where the proxy fell by more than 30 USD/t the cap fell every time, by 0.05 to 0.58.

## What the ministry said about the last days of the regulation
- MF release of 21 Dec — https://mf.gov.cz/cs/ministerstvo/media/tiskove-zpravy/2026/vlada-rozhodla-o-ukonceni-regulace-cen-pohonnych-h-66310 (published 2026-12-21 14:45, read 2026-12-26T18:01:23Z): "Vláda na svém zasedání dne 21.12.2026 rozhodla, že mimořádná regulace cen pohonných hmot i dočasné snížení spotřební daně z motorové nafty skončí k 31. prosinci 2026."; "Od 1. ledna 2027 tak Ministerstvo financí přestane vyhlašovat maximální přípustné ceny benzinu a nafty a marže prodejců se vrátí do standardního tržního režimu."
- Nothing in the release, on the MF page or in ČTK changes the method or the daily rhythm for 28–31 December: the regulation simply runs out (§ 3(2)). The notices still due are those of 28, 29 and 30 December (for 29, 30 and 31 December).
- ČTK 21 Dec — https://www.ceskenoviny.cz/zpravy/vladni-opatreni-proti-vysokym-cenam-paliv-koncem-roku-skonci/2918249 (published 2026-12-21 16:55, read 2026-12-26T18:08:45Z): "Stávající opatření proti drahým palivům potrvají do 31. prosince."; Schillerová: "Situace na světových trzích se stabilizuje, vývoz ropy se z velké části obnovil. S koncem roku proto ukončíme cenovou regulaci pohonných hmot."
- Novinky 21 Dec — https://www.novinky.cz/clanek/ekonomika-regulace-cen-benzinu-a-nafty-od-noveho-roku-skonci-40614955 (published 2026-12-21 12:26 UTC, read 2026-12-26T18:08:46Z): "Od 1. ledna skončí denní stropy i regulovaná marže u pohonných hmot."; the minister said the cabinet "bude situaci na trhu pohonných hmot po Novém roce bedlivě sledovat a v případě potřeby je připravený s k osvědčeným nástrojům regulace vrátit."
- The excise on diesel returns from 8.011 to 9.95 CZK/l on 1 January (ČTK 23 Dec, above); that does not touch the cap for 29 December, which uses the excise "účinné pro den, pro který se stanovují maximální ceny" (§ 2(3)).

## Reference and usual surprise
- No analysts' consensus exists. Own reference: last known cap 40.92 (věstník 153, valid 24–28 December) minus 0.60 = 40.32. The ministry's formula was applied to a gasoil price proxy (closes 18 Dec 1,028.87, 21 Dec 1,026.50, 22 Dec 1,044.37, 23 Dec 1,006.37, 24 Dec 971.50 USD/t; 845 kg/m3; 22.915 CZK/USD): offers of 21 and 22 December leave and those of 28 and 29 December enter, valued at the 24 December close held flat; Platts days 22, 23 and 28 December; result −0.81, times 0.74, the pass-through measured over 14 earlier notices. Persistence would give 40.92.
- Working (own arithmetic, an inference, not a ministry figure): offers column mean 995.8 against 1,033.2 USD/t = −0.73 CZK/l on each wholesale column; Platts column 1,007.4 against 1,033.2 = −0.50; mean of four columns −0.67; × 1.21 = −0.81 on the cap; × 0.74 = −0.60. The 0.74 is the slope (through the origin) of cap changes on proxy changes in the 14 first notices after a gap (0.00578 CZK per USD/t) divided by the slope the formula implies (0.00781).
- Sensitivity of the reference (same method): Platts days 23, 24 and 28 instead: 40.22. Gasoil 3% higher on 28 December: 40.49; 3% lower: 40.15. The 24 December close left out and 23 December held flat: 40.67.
- **Usual surprise:** Standard deviation of the change of the diesel cap over two consecutive notices, all fuel notices from 1 October to 23 December 2026 (věstníky 91–153; n = 56 overlapping changes, sd 0.611, mean −0.276, rms 0.665), own computation from the Finance Ministry's Cenový věstník PDFs (https://mf.gov.cz/assets/attachments/), listed in the dossier. Notices of 1–23 December only: sd 0.50 (n = 17). For comparison the one-step series scale is 0.4945 (n = 18). Range of the 56 changes: −1.51 to +1.07; the overlapping changes are not independent.

## Base rate
- Two-notice changes of the diesel cap, 1 October to 23 December: lower in 34 of 56 (61%); notices of December: lower in 9 of 17 (53%).
- Tuesday notices or equivalents (the second notice after a gap) against the last cap before the gap: lower in 9 of 13 (69%), changes −0.57, +0.94, −0.28, +0.77, −0.01, −0.45, −0.88, −0.53, −0.99, +0.27, −0.92, −0.75, +0.46 (mean −0.23, sd 0.66).

## Our record for this kind of question
### Our record for this kind of question (dossier)
Class other-scheduled: 226 resolved claims in our editions before 2026-12-30; 63% came true.

## Case record
## Case record: cz-fuel-price-caps
Earlier claims of this running story in our editions, oldest first (25; 0 still pending). Outcomes are from data/resolutions.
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

## Schedule slip
- `node scripts/refdata/slip.mjs other-scheduled` (run 2026-12-27T20:22Z): prior 0.07, own 15/254, rate 0.059 [estimate].
- Every working day from 1 October to 23 December has a fuel notice issued that day (own check of the PDFs above). Nothing found points to a missing notice on 29 December.

## Risks
- Monday's and Tuesday's wholesale offers do not exist yet, and two of three days in each wholesale column depend on them; a price move on 28 December or on Tuesday morning enters directly.
- The gasoil fall of 24 December (−3.5%) comes from one portal in thin trading, while Brent settled slightly higher that day; without it the reference is 0.35 higher.
- Wholesalers may pass a fall on slowly, as after the 28 October holiday; the offer of 23 December stays in the window.
- When the edition is read, Monday's notice will be known: it shares two of three offer days with Tuesday's.

## Sources
- https://mf.gov.cz/cs/kontrola-a-regulace/cenova-regulace-a-kontrola/maximalni-pripustne-ceny-benzinu-a-nafty
- https://mf.gov.cz/assets/attachments/2026-12-23_Cenovy-vestnik-153-2026.pdf and the notices listed above
- https://e-sbirka.gov.cz/sb/2026/231?zalozka=text (read 2026-12-26)
- https://mf.gov.cz/cs/ministerstvo/media/tiskove-zpravy/2026/vlada-rozhodla-o-ukonceni-regulace-cen-pohonnych-h-66310 (read 2026-12-26)
- https://www.ceskenoviny.cz/zpravy/cenove-stropy-na-pohonne-hmoty-na-dalsich-pet-dni-opet-mirne-vzrostou/2918439
- https://www.ice.com/publicdocs/futures/IFEu_Christmas_New_Year_Trading_Hours_2026.pdf
- https://www.nationthailand.com/news/world/40075037
- Unreachable: https://www.spglobal.com/energy/en/pricing-benchmarks/our-methodology/subscriber-notes/122226-europe-barge-moc-dates-for-christmas-new-year-holidays-2026 (exit 2, HTTP 403); barchart.com gasoil pages (no text); the data portal (browser check).
- Web searches (2, 2026-12-27): oil news of the weekend; gasoil and Platts holiday schedule.
