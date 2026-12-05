# cz-diesel-max-8
- **Claim:** The maximum retail price of diesel (B7) that the Czech Finance Ministry sets on Monday 7 December 2026 for Tuesday 8 December 2026 is … CZK per litre.
- **Criterion:** The value is the diesel ("b) nafty", B7) maximum price in CZK per litre including VAT declared for 8 Dec 2026 in the Finance Ministry's Cenový věstník (sdělení o vyhlášení maximálních cen pohonných hmot) issued on Mon 7 Dec 2026 under government regulation 231/2026 Sb., as printed there, or as given on mf.gov.cz or reported by ČTK. If the ministry issues no notice with a diesel maximum for 8 Dec by 23:59 on 7 Dec 2026 (Europe/Prague), the claim has no value. Issued but not yet readable leaves it pending.
- **Derived claim (cz-diesel-lower-8):** that figure is lower than CZK 43.20 per litre, the cap valid 5–7 Dec.
- **Event window:** 2026-12-07T00:00:00+01:00 to 2026-12-07T23:59:00+01:00 (Europe/Prague); notice expected about 14:00
- **Deadline for evidence:** 2026-12-07T20:00:00+01:00; resolves by 2026-12-09T05:00:00+01:00
- **Written at:** 2026-12-05T19:05+01:00

## Schedule
- Regulation 231/2026 Sb. § 2(4): "Ministerstvo financí každý pracovní den zveřejní maximální cenu benzinu na litr, maximální cenu nafty na litr a aritmetické průměry I ØPHM v Cenovém věstníku pro následující den." In force 1–31 Dec 2026 (§ 3) — https://e-sbirka.gov.cz/sb/2026/231?zalozka=text (regulation of 2026-11-23, text read through the e-Sbírka fragment API 2026-12-05T18:00Z). Monday 7 Dec is a working day; the notice issued that day is for Tuesday 8 Dec.
- § 2(5): when the following day is not a working day the figure also holds for all days up to the next working day — hence the Friday notice for 5–7 Dec; the Monday notice is a one-day figure.
- MF page "Maximální přípustné ceny benzinu a nafty" (updated 4.12.2026 14:00, read 2026-12-05T17:58:40Z) — https://mf.gov.cz/cs/kontrola-a-regulace/cenova-regulace-a-kontrola/maximalni-pripustne-ceny-benzinu-a-nafty "Termín stanovení: 4. prosince 2026 ve 14:00 formou sdělení Ministerstva financí Účinnost: 5. prosince 2026 od 00:00 – 7. prosince 2026 do 24:00"; "platí od 1. do 31. prosince 2026 opětovná regulace cen pohonných hmot".
- Publication times of the PDFs (HTTP last-modified, GMT): 136 Tue 1 Dec 18:49 (19:49 CET, late); 137 Wed 2 Dec 13:24; 138 Thu 3 Dec 13:25; 139 Fri 4 Dec 13:04 (read 2026-12-05T17:58Z). ČTK reported Friday's figures at 14:18 CET.
- The previous Monday notices came out on the day: věstník 135 of Mon 30 Nov (cap for 1 Dec), věstník 129 of Mon 23 Nov (cap for 24 Nov).

## How the cap is set (primary source)
- Regulation 231/2026 § 2(2): "C PHM = (I ØPHM + RM PHM) + 21 % z (I ØPHM + RM PHM)"; I is the mean of "a) aritmetický průměr nabídkových cen … 3 největších velkoobchodních dodavatelů … pro aktuální a 2 předcházející pracovní dny (Unipetrol Index Czech, MOLIN (Mol cenový index), ZÁKLADNÍ CENY ČEPRO) a b) aritmetický průměr cen kalkulovaných na bázi denní kotace … Platts Barges CIF NWE High za předcházející 3 pracovní dny navýšený o přirážku 90 USD/t pro naftu"; petrol: Platts Barges FOB Rotterdam High + 92 USD/t; "RM PHM je regulovaná marže, která činí 2,5 Kč/l" — e-Sbírka (above).
- § 2(3): excise as in force on the day the cap applies; ČNB rate of the quotation day; density 845 kg/m3 diesel, 755 kg/m3 petrol. § 2(6): rounded down to whole haléře. § 2(7): "Není-li známa některá vstupní hodnota … použije se poslední zveřejněná hodnota."
- So Monday's notice (for 8 Dec) uses: wholesale offers of Thu 3, Fri 4 and Mon 7 Dec (drops Wed 2 Dec, adds Mon 7 Dec); Platts quotations of Wed 2, Thu 3 and Fri 4 Dec (drops Tue 1 Dec, adds Fri 4 Dec). Friday's wholesale offers are already in the current cap; what is new on Monday is Friday's Platts quotation and Monday's wholesale offers. The input is therefore not Friday's wholesale price alone.
- In practice the ministry averages the four columns (three wholesalers and Platts) with equal weight (own check on věstník 139): diesel (33.42 + 33.10 + 33.100 + 33.20)/4 = 33.205; (33.205 + 2.50) × 1.21 = 43.203 → 43.20, matches. Petrol (30.11 + 29.95 + 29.952 + 29.90)/4 = 29.978; (29.978 + 2.50) × 1.21 = 39.298 → 39.29, matches; a 50/50 weighting of (a) and (b) would give 39.26, which was not published.
- Margin 2.50 CZK/l and the reduced diesel excise (8.011 CZK/l; "o 1,939 Kč/l, což včetně DPH představuje 2,35 Kč/l") are fixed for all of December (MF page above). No change between 7 and 8 Dec.

## Facts — caps of the last ten working-day notices (Cenový věstník, CZK/l incl. VAT)
Format: valid for — diesel cap / petrol cap (diesel index columns ČEPRO / MOLIN / UIC / Platts+costs; mean). All PDFs at https://mf.gov.cz/assets/attachments/<date>_Cenovy-vestnik-<no>-2026.pdf, text read 2026-12-05T17:59Z.
- 21–23 Nov — 44.53 / 39.47 (34.63 / 34.24 / 34.233 / 34.13; 34.31) — věstník 128 of Fri 20 Nov
- 24 Nov — 44.01 / 39.33 (34.23 / 33.71 / 33.710 / 33.84; 33.87) — věstník 129 of Mon 23 Nov
- 25 Nov — 43.54 / 39.11 (33.84 / 33.34 / 33.339 / 33.42; 33.49) — věstník 131 of 24 Nov
- 26 Nov — 43.07 / 38.80 (33.44 / 33.00 / 33.001 / 32.97; 33.10) — věstník 132 of 25 Nov
- 27 Nov — 42.72 / 38.42 (33.09 / 32.74 / 32.740 / 32.68; 32.81) — věstník 133 of 26 Nov
- 28–30 Nov — 42.73 / 38.33 (32.97 / 32.76 / 32.764 / 32.79; 32.82) — věstník 134 of Fri 27 Nov
- 1 Dec — 42.97 / 38.36 (33.17 / 32.90 / 32.898 / 33.10; 33.02) — věstník 135 of Mon 30 Nov
- 2 Dec — 43.00 / 38.43 (33.28 / 32.88 / 32.877 / 33.15; 33.05) — věstník 136 of 1 Dec
- 3 Dec — 43.11 / 38.68 (33.39 / 32.93 / 32.925 / 33.28; 33.13) — věstník 137 of 2 Dec
- 4 Dec — 43.17 / 38.91 (33.44 / 32.98 / 32.983 / 33.33; 33.18) — věstník 138 of 3 Dec
- 5–7 Dec — **43.20 / 39.29** (33.42 / 33.10 / 33.100 / 33.20; 33.21) — https://mf.gov.cz/assets/attachments/2026-12-04_Cenovy-vestnik-139-2026.pdf (published Fri 4 Dec 13:04 GMT, Č. j. MF-49995/2026/2601-138, read 2026-12-05T17:58Z) "na období 5. prosince 2026 až 7. prosince 2026 … b) nafty … 43,20 Kč s DPH / litr."
- Steps, diesel (own arithmetic): -0.52, -0.47, -0.47, -0.35, +0.01, +0.24, +0.03, +0.11, +0.06, +0.03. Ten steps: mean -0.13, sd 0.29, root mean square 0.31; largest 0.52. Five rises in a row since 1 Dec, the last four under 0.12.
- Steps, petrol: -0.14, -0.22, -0.31, -0.38, -0.09, +0.03, +0.07, +0.25, +0.23, +0.38.
- Monday notices only (hint, n = 2 in this table): -0.52 (23 Nov), +0.24 (30 Nov).
- Last step by column, diesel (138 → 139): ČEPRO -0.02, MOLIN +0.12, UIC +0.117, Platts -0.13. The Platts column fell for the first time since 26 Nov (it dropped the 30 Nov quotation and took in 3 Dec).
- ČTK on Friday's notice — https://www.ceskenoviny.cz/zpravy/cenove-stropy-pro-paliva-o-vikendu-opet-vzrostou-vyrazneji-zdrazi-benzin/2908791 (published 2026-12-04 14:18, read 2026-12-05T17:58:41Z) "Nejvyšší přípustná cena nafty u čerpacích stanic bude oproti dnešku o tři haléře vyšší na 43,20 Kč/l. Jde o ceny pro celý víkend a pondělí." … "Maximální ceny rostou po celý tento týden."
- Pump prices are below the cap: CCS average diesel 41.92 CZK/l, Natural 95 37.32 CZK/l (week to Thu 3 Dec) — ČTK https://www.ceskenoviny.cz/zpravy/paliva-v-cr-v-tydnu-opet-zlevnila-benzin-je-za-3732-kcl-a-nafta-za-4192-kcl/2910218 (published 2026-12-03 11:53, read 2026-12-05T18:00:55Z) "Za naftu teď řidiči dají průměrně 41,92 Kč".

## Facts — inputs on Thu 3 and Fri 4 Dec (settled daily closes; context for the formula, not a subject of the claim)
- Source: Yahoo Finance chart API, https://query1.finance.yahoo.com/v8/finance/chart/HO%3DF?range=10d&interval=1d (also RB%3DF, BZ%3DF, CZK%3DX), read 2026-12-05T17:58:45Z; last trade Fri 4 Dec 21:59 GMT, so all values are settled.
- NY Harbor ULSD futures (USD/gal): 30 Nov 3.6458; 1 Dec 3.7557; 2 Dec 3.7633; 3 Dec 3.5901 (-4.6%); 4 Dec 3.4600 (-3.6%). Friday's close is 7.9% below Tuesday 1 Dec.
- Brent (USD/bbl): 1 Dec 94.79; 2 Dec 95.33; 3 Dec 92.94 (-2.5%); 4 Dec 91.63 (-1.4%).
- RBOB gasoline (USD/gal): 1 Dec 2.5338; 2 Dec 2.5749; 3 Dec 2.5128; 4 Dec 2.4644.
- USD/CZK: 1 Dec 22.392; 2 Dec 22.396; 3 Dec 22.424; 4 Dec 22.490.
- The Platts CIF NWE diesel quotations themselves and the daily offers of ČEPRO, MOL and ORLEN Unipetrol are not public pages we could read (ceproas.cz unreachable, orlenunipetrol.cz refused, molcesko.cz empty). The New York futures are a stand-in for direction only.
- How the stand-in tracked the Platts column so far (own arithmetic, quote part of the column about 23.5 CZK/l): swap 26 Nov→1 Dec column implies +0.39, stand-in +0.47; 27 Nov→2 Dec +0.15 vs +0.47; 30 Nov→3 Dec -0.39 vs -0.25. Same sign each time, size off by up to 0.3 per swap (0.1 on the column, 0.03 on the cap).
- How the wholesale columns moved on the last swap (4 Dec offers replacing 1 Dec offers): ČEPRO -0.06, MOLIN +0.36, UIC +0.35 on the daily offer, although the stand-in had fallen 4.6% on 3 Dec — wholesale offers followed the fall weakly or with a lag.

## Number forecast
- Consensus: none exists (no analyst forecasts the daily cap). Reference value = the last published cap, 43.20 (věstník 139, valid 5–7 Dec), as in earlier editions.
- Scale: `node scripts/refdata/series.mjs scale mf-maximum-daily-retail-price-of-diesel-b7-valid-on-28-oct-2` (run 2026-12-05T17:59Z) → {"basis":"series","scale":0.5467,"n":8}. Realised one-day step: sd 0.29, rms 0.31 (ten steps above).
- `node scripts/refdata/models.mjs quantiles 43.20 0.5467 1.6` → q10 42.079, q50 43.2, q90 44.321.
- Own sketch from the formula (not a consensus; the two new inputs are not known):
  - Platts column: drops 1 Dec, adds 4 Dec. Stand-in in CZK terms fell 7.5% between those two days → about -1.75 CZK/l on the daily quotation, -0.58 on the three-day column, -0.15 on the four-column mean, **-0.18 on the cap** if the wholesale columns do not move → about 43.02.
  - Wholesale columns: drop the 2 Dec offers, add Monday's. If Monday's offers follow the two-day fall in full, each column falls about as much as Platts → cap about **42.50**; with half pass-through about 42.75.
  - A rise above 43.20 needs Monday's wholesale offers to be higher than the 2 Dec offers by more than the Platts column loses (about +0.26 per litre on each of the three offers), or Friday's European diesel quotation not to have followed New York.

## Base rate
- Own record on direction (pipeline/reference-classes.json, as quoted in the 6 Dec dossier): regulated-cap-rises-next-day yes 1 / no 1; regulated-cap-falls-next-day yes 4 / no 0 — hint (n = 2 and n = 4).
- Wider class: one-day steps of the diesel cap in the věstník series 20 Nov–4 Dec above: fell in 4 of 10, rose in 6 of 10 (n = 10, source: věstníky 128–139). How this case differs: the stand-in for the incoming Platts quotation is 7.9% below the outgoing one, the largest such gap in the period.

## Case record
## Case record: cz-fuel-price-caps
Earlier claims of this running story in our editions, oldest first (8; 1 still pending). Outcomes are from data/resolutions.
- edition 2026-11-20 (events of 2026-11-19), cz-diesel-20: Diesel price cap for Friday — measured 45.2
- edition 2026-11-20 (events of 2026-11-19), cz-fuelcap-ext-20: Cabinet extends fuel price caps on 19 Nov — did not happen (the event did not take place in the window)
- edition 2026-11-21 (events of 2026-11-20), cz-diesel-21: Diesel price cap for the weekend — measured 44.53
- edition 2026-11-24 (events of 2026-11-23), cz-fuel-24: Fuel caps extended beyond November — happened
- edition 2026-11-24 (events of 2026-11-23), cz-safe-24: Cabinet approves joining SAFE round two — happened
- edition 2026-12-02 (events of 2026-12-01), cz-diesel-max-1: Diesel price cap for Tuesday 1 December — measured 42.97
- edition 2026-12-03 (events of 2026-12-02), cz-diesel-max-1: Diesel price cap for Wednesday — measured 43
- edition 2026-12-06 (events of 2026-12-05), cz-diesel-max-6: Diesel price cap for Saturday — pending

Note: the diesel claims asked the same kind of question (daily or weekend cap, same source). The pending cz-diesel-max-6 came out at 43.20 (věstník 139). The cabinet and SAFE claims asked different yes/no questions. Earlier diesel-cap claims are also filed under the case keys cz-fuel-price-cap (13 claims, 28 Oct–18 Nov) and cz-fuel-cap (6 claims, 10–16 Nov).

## Schedule slip
- `node scripts/refdata/slip.mjs other-scheduled` (run 2026-12-05T17:59Z): prior 0.07, own 12/146, rate 0.082 [estimate]. The ministry has issued a notice every working day of December (136–139); the 1 Dec file came late (19:49 CET) but the same day. No sign of a move for Monday 7 Dec.

## Announced changes to the regulation
- None found for 7–8 Dec. The regulation, the 2.50 CZK/l margin and the reduced diesel excise run to 31 Dec 2026 (regulation 231/2026 § 3; MF page). ČTK 4 Dec: "Vláda minulý týden prodloužila opatření proti vysokým cenám pohonných hmot do konce roku"; cost about 1.1 bn CZK a month. No decision on January 2027 was found (one WebSearch, 2026-12-05).

## Risks
- European diesel (Platts CIF NWE) on Friday may not have fallen as much as New York futures; the stand-in has been off by up to 0.3 CZK/l per swap.
- Monday's wholesale offers are unknown until Monday morning and have followed falls weakly (4 Dec); a rebound in oil on Monday morning would lift them.
- Rounding down to whole haléře; věstník 136 showed an unexplained 0.01 difference.
- A late notice (as on 1 Dec, 19:49 CET) would still be inside the 20:00 evidence time only narrowly.
- If the cabinet (regular Monday meeting) changed the regulation with immediate effect, the figure for 8 Dec could be set differently; nothing of the kind is announced.

## Sources
- https://e-sbirka.gov.cz/sb/2026/231?zalozka=text (text via https://e-sbirka.gov.cz/sbr-cache/dokumenty-sbirky/%2Fsb%2F2026%2F231/fragmenty?cisloStranky=0, read 2026-12-05T18:00Z)
- https://mf.gov.cz/cs/kontrola-a-regulace/cenova-regulace-a-kontrola/maximalni-pripustne-ceny-benzinu-a-nafty (read 2026-12-05T17:58:40Z)
- https://mf.gov.cz/assets/attachments/ — Cenový věstník 128, 129, 131–139/2026 (PDF text, read 2026-12-05T17:58–17:59Z)
- https://www.ceskenoviny.cz/zpravy/cenove-stropy-pro-paliva-o-vikendu-opet-vzrostou-vyrazneji-zdrazi-benzin/2908791 (read 2026-12-05T17:58:41Z)
- https://www.ceskenoviny.cz/zpravy/paliva-v-cr-v-tydnu-opet-zlevnila-benzin-je-za-3732-kcl-a-nafta-za-4192-kcl/2910218 (read 2026-12-05T18:00:55Z)
- https://query1.finance.yahoo.com/v8/finance/chart/ (HO%3DF, RB%3DF, BZ%3DF, CZK%3DX, EURCZK%3DX; read 2026-12-05T17:58:45Z)
- data/dossiers/2026-12-06/cz-diesel-max-6.md; pipeline/reference-data/series.json
- Unreachable: ceproas.cz (connection reset), orlenunipetrol.cz (request rejected), molcesko.cz (empty page), a Czech finance portal wholesale page (404)
- WebSearch: 2 (regulation after December; wholesale prices 4 Dec)
