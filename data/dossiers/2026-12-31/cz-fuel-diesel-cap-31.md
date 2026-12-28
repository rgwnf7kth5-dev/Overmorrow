# cz-fuel-diesel-cap-31

- **Claim:** The maximum permissible retail price of diesel (B7) that the Czech Finance Ministry sets on Wednesday 30 December 2026 for Thursday 31 December 2026, the last day of the price regulation, is … CZK per litre including VAT. (Interval claim, MAIN and only claim.)
- **Criterion:** The value is the diesel ('b) nafty', B7) maximum price in CZK per litre including VAT, to two decimals, for 31 December 2026, in the Finance Ministry's notice (Cenový věstník) issued on Wednesday 30 December 2026 (00:00–23:59 Europe/Prague) under government regulation 231/2026 Sb., as printed there, or as given on mf.gov.cz or reported by ČTK. If the sources differ, the notice decides. If no notice setting a diesel maximum for 31 December 2026 is issued between 00:00 and 23:59 on 30 December 2026 (Europe/Prague), including because that maximum was already set earlier, the claim has no value and counts as not published. A notice that was issued on 30 December but cannot yet be read leaves the claim pending.
- **Event window:** 2026-12-30T00:00+01:00 to 2026-12-30T23:59+01:00 (Europe/Prague); notice expected about 14:00 CET, ČTK report about 14:10–14:25.
- **Deadline for evidence:** 2026-12-30T15:30+01:00 (later is fine up to 23:59); resolves by 2027-01-01T05:00+01:00.
- **Written at:** 2026-12-28T19:00:49+01:00. Read times UTC. Case key: cz-fuel-price-caps. Facts marked "read 2026-12-26" or "read 2026-12-27" are carried over from data/dossiers/2026-12-30/cz-fuel-diesel-cap-30.md and were not re-read.
- **Horizon:** TWO notices ahead of the last known cap (40.82, valid 29 December). Tuesday's notice (cap for 30 December, due about 14:00 on 29 December) is not known at the evening freeze.

## Schedule
- Regulation 231/2026 Sb. § 2(4) — https://e-sbirka.gov.cz/sb/2026/231?zalozka=text (text read through the e-Sbírka fragment interface, https://e-sbirka.gov.cz/sbr-cache/dokumenty-sbirky/%2Fsb%2F2026%2F231/fragmenty?cisloStranky=0 , regulation of 23 Nov 2026, read 2026-12-26T18:02:36Z): "Ministerstvo financí každý pracovní den zveřejní maximální cenu benzinu na litr, maximální cenu nafty na litr a aritmetické průměry IØPHM v Cenovém věstníku pro následující den."; § 2(5): "V případě, že následující den podle odstavců 2 a 4 není dnem pracovním, použije se maximální cena … také pro všechny dny následující po tomto dni až do nejblíže následujícího pracovního dne."; § 3(2): "Toto nařízení pozbývá platnosti uplynutím dne 31. prosince 2026."
- The ministry's page — https://mf.gov.cz/cs/kontrola-a-regulace/cenova-regulace-a-kontrola/maximalni-pripustne-ceny-benzinu-a-nafty ("aktualizován 28.12.2026 14:00", read 2026-12-28T17:55:05Z): "Termín stanovení: 28. prosince 2026 ve 14:00 … Účinnost: 29. prosince 2026 od 00:00 do 24:00"; "od 1. do 31. prosince 2026".
- **Monday's notice covers one day only** — Cenový věstník 154, https://mf.gov.cz/assets/attachments/2026-12-28_Cenovy-vestnik-154-2026.pdf (PDF last modified 2026-12-28 13:09:36 GMT, read 2026-12-28T17:55Z): "Sdělení Ministerstva financí o vyhlášení maximálních cen pohonných hmot na den 29. prosince 2026." So the caps for 30 and 31 December were not set together with it, and the daily rhythm has resumed after the holiday.
- Own reading: Wednesday 30 December is an ordinary Czech working day and 31 December lies inside the regulation, so a notice for 31 December is due on Wednesday. It is the last one. The ministry has not announced that notice separately.
- Could it come with Tuesday's notice? § 2(4) sets the price "pro následující den" on each working day; § 2(5) extends a price only over days that are not working days. Thursday 31 December is a working day. No sign of a joint notice was found on the ministry's page, in věstník 154, or in ČTK's report. A look at Tuesday's notice settles it.
- Hour: the last fuel notices carry PDF times of 14:05 (No. 151), 14:10 (No. 152), 14:05 (No. 153) and 14:09 CET (No. 154). ČTK reported No. 154 at 14:17.

## How the cap is set (primary source)
- Regulation 231/2026 Sb. § 2(2) (e-Sbírka, as above, read 2026-12-26T18:02:36Z): "Maximální cena benzinu nebo nafty na litr se pro následující den stanoví podle vzorce CPHM = (IØPHM + RMPHM) + 21 % z (IØPHM + RMPHM)"; IØPHM is the arithmetic mean of "a) aritmetický průměr nabídkových cen benzinu nebo nafty se spotřební daní bez daně z přidané hodnoty 3 největších velkoobchodních dodavatelů veřejně přístupným čerpacím stanicím pro aktuální a 2 předcházející pracovní dny (Unipetrol Index Czech, MOLIN (Mol cenový index), ZÁKLADNÍ CENY ČEPRO) a b) aritmetický průměr cen kalkulovaných na bázi denní kotace Platts Barges FOB Rotterdam High za předcházející 3 pracovní dny navýšený o přirážku 92 USD/t pro benzin nebo … Platts Barges CIF NWE High za předcházející 3 pracovní dny navýšený o přirážku 90 USD/t pro naftu"; "RMPHM je regulovaná marže, která činí 2,5 Kč/l".
- § 2(3): excise as in force on the day the cap applies; conversion at the ČNB rate of the quotation day (if none, the preceding working day's); density "755 kg/m3 pro benzin" and "845 kg/m3 pro naftu". § 2(6): "se zaokrouhlují na celé haléře dolů". § 2(7): "Není-li známa některá vstupní hodnota použitá při výpočtu aritmetického průměru IØPHM, použije se poslední zveřejněná hodnota."
- So cap = (I + 2.50) × 1.21, rounded down; I = mean of four three-day averages (three wholesale offer indices and the Platts column), CZK/l without VAT, with excise. Check on věstník 154 (own arithmetic): diesel (31.60 + 31.07 + 31.10733 + 31.19)/4 = 31.2418; (31.2418 + 2.50) × 1.21 = 40.828 → 40.82. A move of 0.10 in one column moves the cap by 0.03; a change of 1.00 CZK/l in one day's offer of all three wholesalers moves it by 0.30.
- **Days that enter Wednesday's calculation (own reading):** wholesale offers of 28, 29 and 30 December; Platts quotations of 23, 28 and 29 December (three preceding Czech working days). Věstník 154 used offers of 22, 23 and 28 December and, by our reconstruction, Platts quotations of 21, 22 and 23 December.
- **Known on the evening of 28 December:** the wholesale offers of 28 December and the Platts quotation of 23 December (both inside printed averages). **Known on Tuesday 29 December after 14:00:** the offers of 29 December and the Platts quotation of 28 December, through Tuesday's averages. **Known only on Wednesday:** the offers of 30 December and the Platts quotation of 29 December. If Platts does not quote on 28 December, § 2(7) applies the last published value.

## Facts
- Věstník 154, cap for 29 December — https://mf.gov.cz/assets/attachments/2026-12-28_Cenovy-vestnik-154-2026.pdf (issued 2026-12-28, read 2026-12-28T17:55Z): diesel "40,82 Kč s DPH / litr", petrol "39,20 Kč s DPH / litr"; columns "Motorová nafta 31,60 31,07 31107,33 31,19 31,24" (ČEPRO, MOL, Unipetrol per 1,000 l, Platts plus costs, mean).
- ČTK confirms — https://www.ceskenoviny.cz/zpravy/cenovy-strop-na-naftu-o-deset-haleru-klesne-u-benzinu-se-naopak-mirne-zvysi/2920283 (published 2026-12-28 14:17, read 2026-12-28T17:55:06Z): "Cenový strop na naftu v úterý proti předchozím pěti dnům o deset haléřů klesne, u čerpacích stanic řidiči za litr nafty zaplatí maximálně 40,82 koruny."; "Maximální ceny bude stát určovat do konce roku."
- **Last two weeks, diesel cap by notice (change from the previous notice):** 14 Dec 40.98 (−0.39); 15 Dec 40.62 (−0.36); 16 Dec 40.27 (−0.35); 17 Dec 40.13 (−0.14); 18 Dec 40.30 (+0.17); 21 Dec 40.60 (+0.30); 22 Dec 40.76 (+0.16); 23 Dec 40.92 (+0.16); 28 Dec 40.82 (−0.10). Each applies from the day after the notice. Monday's was the first fall after four rises.
- **Diesel cap in every fuel notice since 1 October** (No., date of issue, CZK/l; own reading of the PDFs, all re-read 2026-12-28T17:56Z; 59 notices at https://mf.gov.cz/assets/attachments/YYYY-MM-DD_Cenovy-vestnik-N-2026.pdf): No. 91 (10-01) 48.58; No. 92 (10-02) 48.54; No. 93 (10-05) 48.38; No. 95 (10-06) 47.97; No. 96 (10-07) 47.23; No. 97 (10-08) 47.29; No. 98 (10-09) 47.67; No. 99 (10-12) 48.36; No. 100 (10-13) 48.61; No. 101 (10-14) 48.63; No. 102 (10-15) 48.77; No. 103 (10-16) 48.89; No. 104 (10-19) 48.67; No. 105 (10-20) 48.61; No. 107 (10-21) 48.60; No. 108 (10-22) 48.70; No. 109 (10-23) 48.69; No. 110 (10-26) 48.96; No. 112 (10-27) 49.46; No. 113 (10-29) 49.69; No. 114 (10-30) 49.45; No. 115 (11-02) 49.35; No. 116 (11-03) 49.00; No. 117 (11-04) 48.79; No. 118 (11-05) 47.91; No. 119 (11-06) 47.28; No. 120 (11-09) 46.70; No. 121 (11-10) 46.40; No. 122 (11-11) 45.87; No. 123 (11-12) 45.49; No. 124 (11-13) 45.38; No. 125 (11-16) 45.73; No. 126 (11-18) 45.68; No. 127 (11-19) 45.20; No. 128 (11-20) 44.53; No. 129 (11-23) 44.01; No. 131 (11-24) 43.54; No. 132 (11-25) 43.07; No. 133 (11-26) 42.72; No. 134 (11-27) 42.73; No. 135 (11-30) 42.97; No. 136 (12-01) 43.00; No. 137 (12-02) 43.11; No. 138 (12-03) 43.17; No. 139 (12-04) 43.20; No. 140 (12-07) 42.82; No. 141 (12-08) 42.28; No. 142 (12-09) 41.87; No. 143 (12-10) 41.59; No. 144 (12-11) 41.37; No. 145 (12-14) 40.98; No. 146 (12-15) 40.62; No. 147 (12-16) 40.27; No. 148 (12-17) 40.13; No. 149 (12-18) 40.30; No. 151 (12-21) 40.60; No. 152 (12-22) 40.76; No. 153 (12-23) 40.92; No. 154 (12-28) 40.82.
- Which columns moved from věstník 153 to 154 (own arithmetic on the printed averages): ČEPRO 31.54 → 31.60; MOL 31.15 → 31.07; Unipetrol 31.173 → 31.107; Platts 31.42 → 31.19. The Platts column made most of the fall.
- **Daily values behind the averages (own reconstruction, an inference, not ministry figures).** Consecutive notices share two of three days, so the printed averages of 59 notices determine the daily values up to three constants per column, which were fixed by choosing the smoothest daily path (least squares). Result, CZK/l: offers of 28 December about ČEPRO 31.76, MOL 30.96, Unipetrol 30.99, mean 31.24 (23 December: 31.45; 22 December: 31.09); Platts column 21 Dec 31.14, 22 Dec 31.54, 23 Dec 30.89. The Platts values follow the gasoil closes below. Single days for one wholesaler are uncertain by a tenth or two; the mean less so.
- Test of the method (own computation): for 38 earlier notices the daily values were rebuilt with the data then available and held flat for two notices. The two-notice change had an rms error of 0.46 against 0.71 for an unchanged cap; in the last 18 cases 0.35 against 0.52. The direction was right in 29 of 38.
- Closing prices of a Czech financial data portal (read 2026-12-26T18:05Z; 23:00 readings, not Platts and not settlements; address in the signals file). Low-sulphur gasoil, USD/t: 15 Dec 962.87; 16 Dec 998.25; 17 Dec 1,030.37; 18 Dec 1,028.87; 21 Dec 1,026.50; 22 Dec 1,044.37; 23 Dec 1,006.37; 24 Dec 971.50. No close for 28 December could be read. The portal answered with a browser check on 27 and 28 December and was not re-read. The direction and size of the 24 December fall are supported by US heating oil (next line).
- US heating oil (NYMEX-based prices) — https://tradingeconomics.com/commodity/heating-oil (read 2026-12-28T17:58Z): note of 24 December "US heating oil prices hovered around $3.30 per gallon, holding on to recent losses"; note of 28 December "held at around $3.16 per gallon, not far from their lowest level since late June"; "Heating Oil rose to 3.16 USD/Gal on December 28, 2026, up 0.05% from the previous day." So distillate prices fell by about 4% between the note of 24 December and that day's close and were about flat on Monday.
- Brent — https://tradingeconomics.com/commodity/brent-crude-oil (read 2026-12-28T17:58Z): "Brent fell to 89.70 USD/Bbl on December 28, 2026, down 1.21% from the previous day." An intraday reading, not a settlement. Settlements: 23 December 90.65 (−3.46%) — https://www.nationthailand.com/news/world/40075000 (published 2026-12-24 07:02 +07, read 2026-12-28T17:58:59Z) "to settle at US$90.65 a barrel"; 24 December 90.80 — https://www.nationthailand.com/news/world/40075037 (published 2026-12-25, read 2026-12-27).
- ČNB daily fixing, CZK per USD: 22 Dec 22.854; 23 Dec 22.915; 28 Dec 22.963 (list No. 247, read 2026-12-28T17:55Z). The dollar's rise adds about 0.05 CZK/l to a Platts value of the same dollar price.
- Gasoil futures: ICE Futures Europe — https://www.ice.com/publicdocs/futures/IFEu_Christmas_New_Year_Trading_Hours_2026.pdf (read 2026-12-27T20:22Z): "Monday 28 December 2026 The Exchange will be OPEN for trading (Regular hours and Settlement periods) EXCEPT for the following contracts"; Low Sulphur Gasoil is not among the exceptions.
- Pump prices — Novinky https://www.novinky.cz/clanek/ekonomika-cas-natankovat-regulace-cen-u-pump-konci-zdrazi-hlavne-nafta-40615685 (published 2026-12-28 14:03 UTC, read 2026-12-28T17:55:07Z): "diesel se v neděli podle společnosti CCS … prodával za průměrných 39,47 koruny, tak litr Naturalu 95 stál 37,79 koruny." The average diesel price is 1.35 below the cap for 29 December.
- The cap of 31 December is the last with the reduced excise: diesel excise returns from 8.011 to 9.95 CZK/l on 1 January (ČTK, above: "z původních 9,95 koruny na 8,011 koruny za litr"). § 2(3) uses the excise in force on the day the cap applies, so the higher rate does not enter this cap.

## What the ministry said about the end of the regulation
- MF release — https://mf.gov.cz/cs/ministerstvo/media/tiskove-zpravy/2026/vlada-rozhodla-o-ukonceni-regulace-cen-pohonnych-h-66310 (published 2026-12-21 14:45, read 2026-12-28T17:59:00Z): "mimořádná regulace cen pohonných hmot i dočasné snížení spotřební daně z motorové nafty skončí k 31. prosinci 2026"; "Od 1. ledna 2027 tak Ministerstvo financí přestane vyhlašovat maximální přípustné ceny benzinu a nafty".

## Consensus and usual surprise
- **Stand-in for a consensus: 40.59.** No analysts' consensus exists. Stand-in, own arithmetic: last known cap 40.82 (věstník 154, valid 29 December) minus 0.23 = 40.59. The daily inputs were worked out from the ministry's printed three-day averages; the wholesale offers are held flat at the 28 December level (mean of ČEPRO, MOL and Orlen Unipetrol 31.24 CZK/l) and the Platts column takes the 23 December value (30.89) once and that value lowered by the gasoil fall of 24 December (−34.87 USD/t, 845 kg/m3, 22.963 CZK/USD: 30.27) twice. Persistence would give 40.82; without the 24 December fall 40.72.
- Working: offers 31.76, 30.96, 30.99; Platts (30.89 + 30.27 + 30.27)/3 = 30.47; mean 31.045; (31.045 + 2.50) × 1.21 = 40.59.
- Sensitivity: unchanged cap 40.82; everything flat at the last reconstructed day (no fall on 24 December) 40.72; the offers of 29 and 30 December also falling by the part of the 24 December drop not yet seen in the offers of 28 December (−0.47) 40.31; the method of the dossier of 30 December (all days valued at the 24 December gasoil close, times 0.74) 40.17. That method would have given −0.27 for Monday's notice; the actual change was −0.10.
- **Usual surprise:** Standard deviation of the change of the diesel cap over two consecutive notices, all fuel notices from 1 October to 28 December 2026 (věstníky 91–154; n = 57 overlapping changes, sd 0.607, mean −0.270, rms 0.659), rounded to 0.61; own computation from the Finance Ministry's Cenový věstník PDFs (https://mf.gov.cz/assets/attachments/), listed in the dossier. Notices of December only: sd 0.49 (n = 18). For comparison the one-step series mf-maximum-daily-retail-price-of-diesel-b7-valid-on-28-oct-2 has scale 0.4945 (n = 18). Range of the 57 changes: −1.51 to +1.07; overlapping changes are not independent.
- Start quantiles (scale 0.61, factor 1.6): q10 39.3392, q50 40.59, q90 41.8408 (range 4.1 scales).

## Base rate
- Two-notice changes of the diesel cap, notices of 1 October to 28 December: lower in 34 of 57 (60%), never equal; December notices: lower in 9 of 18 (50%), mean −0.22. Source: the notices listed above.
- One-notice changes: lower in 36 of 58 (62%). Consecutive changes tend to have the same sign (correlation 0.67), because the averages overlap.

## Our record for this kind of question
### Our record for this kind of question (dossier)
Class other-scheduled: 229 resolved claims in our editions before 2026-12-31; 62% came true.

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
- `node scripts/refdata/slip.mjs other-scheduled` (run 2026-12-28T17:58Z):
```
class                         prior   own         rate (P that the event slips)
other-scheduled               0.07    15/262      0.058  [estimate]
```
- Every working day from 1 October to 23 December has a fuel notice issued that day (check in the dossier of 30 December), and so does 28 December. Nothing found points to a missing or an earlier notice for 31 December.

## Risks
- Two of three wholesale offer days (29 and 30 December) and two of three Platts days (28 and 29 December) are unknown at the freeze.
- Tankers were attacked again over the weekend and the US struck Cuba on Monday; a price jump on Tuesday would enter one Platts day and two offer days.
- The wholesalers may pass the fall of 24 December on more fully on 29 and 30 December, which would push the cap towards 40.3.
- The ministry could set the cap for 31 December already on Tuesday; then the claim has no value. Check Tuesday's notice before publication.

## Missing
- Tuesday's notice (cap for 30 December).
- The wholesalers' daily offers and the Platts quotations themselves; which days the ministry counts for Platts over the holidays; whether Platts quotes on 28 December.
- A gasoil close for 28 December.

## Sources
- https://mf.gov.cz/cs/kontrola-a-regulace/cenova-regulace-a-kontrola/maximalni-pripustne-ceny-benzinu-a-nafty
- https://mf.gov.cz/assets/attachments/2026-12-28_Cenovy-vestnik-154-2026.pdf and the earlier notices listed above
- https://www.ceskenoviny.cz/zpravy/cenovy-strop-na-naftu-o-deset-haleru-klesne-u-benzinu-se-naopak-mirne-zvysi/2920283
- https://mf.gov.cz/cs/ministerstvo/media/tiskove-zpravy/2026/vlada-rozhodla-o-ukonceni-regulace-cen-pohonnych-h-66310
- https://www.novinky.cz/clanek/ekonomika-cas-natankovat-regulace-cen-u-pump-konci-zdrazi-hlavne-nafta-40615685
- https://e-sbirka.gov.cz/sb/2026/231?zalozka=text (read 2026-12-26)
- https://tradingeconomics.com/commodity/heating-oil
- https://tradingeconomics.com/commodity/brent-crude-oil
- https://www.nationthailand.com/news/world/40075000
- https://www.nationthailand.com/news/world/40075037 (read 2026-12-27)
- https://www.ice.com/publicdocs/futures/IFEu_Christmas_New_Year_Trading_Hours_2026.pdf (read 2026-12-27)
- Unreachable: ceproas.cz (connection reset); barchart.com gasoil pages (no text); the Czech data portal (browser check).
- Web searches (3, 2026-12-28): oil and gasoil prices of 28 December.
