# cz-fuel-diesel-15

- **Claim:** The maximum retail price of diesel (B7) that the Czech Finance Ministry sets on Monday 14 December 2026 for Tuesday 15 December 2026 is … CZK per litre.
- **Criterion:** The value is the diesel ("b) nafty", B7) maximum price in CZK per litre including VAT declared for 15 Dec 2026 in the Finance Ministry's Cenový věstník issued on Mon 14 Dec 2026 under government regulation 231/2026 Sb., as printed there, or as given on mf.gov.cz or reported by ČTK. If the ministry issues no notice with a diesel maximum for 15 Dec by 23:59 on 14 Dec 2026 (Europe/Prague), the claim has no value. A notice issued but not yet readable leaves the claim pending.
- **Derived claim (cz-fuel-diesel-lower-15):** that figure is lower than CZK 41.37 per litre, the cap valid Sat 12 – Mon 14 Dec (YES at 41.36 or lower).
- **Event window:** 2026-12-14T00:00:00+01:00 to 2026-12-14T23:59:00+01:00 (Europe/Prague); notice expected about 14:00
- **Deadline for evidence:** 2026-12-14T20:00:00+01:00; resolves by 2026-12-16T05:00:00+01:00
- **Written at:** 2026-12-12T19:00+01:00. Read times as stated (UTC).

## Schedule
- Regulation 231/2026 Sb. § 2(4): the ministry publishes the caps "každý pracovní den … v Cenovém věstníku pro následující den" (as read for data/dossiers/2026-12-08/cz-diesel-max-8.md and data/dossiers/2026-12-12/cz-fuel-diesel-12.md). Mon 14 Dec is a working day; its notice sets the cap for Tue 15 Dec only.
- MF page "Maximální přípustné ceny benzinu a nafty" — https://mf.gov.cz/cs/kontrola-a-regulace/cenova-regulace-a-kontrola/maximalni-pripustne-ceny-benzinu-a-nafty (updated 11.12.2026 14:00, read 2026-12-12T17:53:30Z) "Termín stanovení: 11. prosince 2026 ve 14:00 formou sdělení Ministerstva financí Účinnost: 12. prosince 2026 od 00:00 – 14. prosince 2026 do 24:00"; "platí od 1. do 31. prosince 2026 opětovná regulace cen pohonných hmot".
- Same page: "Portál veřejné správy, na kterém Ministerstvo financí zveřejňuje oficiální sdělení k regulaci cen pohonných hmot, je momentálně nedostupný kvůli kybernetickému útoku. Tato skutečnost nemá vliv na platnost sdělení, které je v cenovém věstníku zveřejněno na webových stránkách a sociálních sítích Ministerstva financí."
- Publication times of the latest PDFs (HTTP last-modified, GMT, read 2026-12-12T17:53Z): 143 Thu 10 Dec 13:04:41; 144 Fri 11 Dec 13:14:14. Earlier: 140 Mon 7 Dec 13:26; 141 Tue 8 Dec 13:05; 142 Wed 9 Dec 13:33; only 136 (1 Dec) came late (19:49 CET), still on the day.
- At the morning freeze of Mon 14 Dec the last known cap is 41.37 (věstník 144, valid 12–14 Dec): the forecast is ONE notice ahead.

## How the cap is set (primary source)
- Regulation 231/2026 § 2(2): cap = (I + 2.50 CZK/l margin) × 1.21; I = mean of four three-day averages: wholesale offers of ČEPRO, MOL (MOLIN) and ORLEN Unipetrol (UIC) for the day of the notice and the two preceding working days, and the Platts diesel quotation (+costs) for the three preceding working days; rounded down to whole haléře (see the 8 and 12 Dec dossiers).
- MF page (read 2026-12-12T17:53:30Z): "Průměr velkoobchodních denních indexů ČEPRO, ORLEN a MOL a denní kotace burzovní organizace Platts (vč. platné spotřební daně) + 2,50 Kč/l marže + DPH."
- Check on věstník 144: (32.05 + 31.72 + 31.721 + 31.29)/4 = 31.695; (31.695 + 2.50) × 1.21 = 41.376 → 41.37, matches. Check on věstník 143: (32.26 + 31.93 + 31.931 + 31.38)/4 = 31.875 → 41.594 → 41.59, matches.
- Inputs of Monday's notice: wholesale offers of Thu 10, Fri 11 and Mon 14 Dec; Platts quotations of Wed 9, Thu 10 and Fri 11 Dec. Against Friday's notice (offers 9–11 Dec, Platts 8–10 Dec), one offer (9 Dec → 14 Dec) and one quotation (8 Dec → 11 Dec) are replaced in each column, so each column moves by one third of (incoming − outgoing daily value).
- Margin 2.50 CZK/l and reduced diesel excise 8.011 CZK/l fixed for all December (MF page; ČTK 11 Dec below). No change before 15 Dec.
- Note: the footnote of věstník 144 refers to "nařízení vlády č. 203/2026 Sb." while its body cites 231/2026 Sb. (věstník 143's footnote says 231/2026); apparently a carried-over reference, no effect on the figure.

## Facts — latest two notices (formula inputs)
- Věstník 143 of Thu 10 Dec, cap for Fri 11 Dec — https://mf.gov.cz/assets/attachments/2026-12-10_Cenovy-vestnik-143-2026.pdf (published 2026-12-10 13:04 GMT, Č. j. MF-49995/2026/2601-150, read 2026-12-12T17:54Z) "se na den 11. prosince 2026 vyhlašuje maximální denní cena … b) nafty … 41,59 Kč s DPH / litr"; petrol 39.47. Diesel columns: ČEPRO 32.26 / MOLIN 31.93 / UIC 31,931.33 per 1000 l / Platts + costs 31.38; mean 31.88. Petrol columns 30.27 / 30.20 / 30,194.00 / 29.85; mean 30.13.
- Věstník 144 of Fri 11 Dec, cap for 12–14 Dec — https://mf.gov.cz/assets/attachments/2026-12-11_Cenovy-vestnik-144-2026.pdf (published 2026-12-11 13:14 GMT, Č. j. MF-49995/2026/2601-153, read 2026-12-12T17:54Z) "se na období 12. prosince 2026 až 14. prosince 2026 vyhlašuje maximální denní cena … b) nafty … 41,37 Kč s DPH / litr"; petrol "39,50 Kč s DPH / litr". Diesel columns: ČEPRO 32.05 / MOLIN 31.72 / UIC 31,721.00 per 1000 l / Platts + costs 31.29; mean 31.69. Petrol columns 30.34 / 30.21 / 30,204.67 / 29.85; mean 30.15.
- ČTK — https://www.ceskenoviny.cz/zpravy/maximalni-cena-nafty-klesne-i-o-vikendu-benzin-naopak-mirne-zdrazi/2912031 (published 2026-12-11 14:15, read 2026-12-12T17:53:59Z) "oproti dnešku se státem určovaná cena sníží o 22 haléřů na 41,37 koruny za litr. Nejvyšší přípustná cena benzinu naopak opět vzroste, a to o tři haléře na 39,50 koruny za litr." … "Jde o ceny pro celý víkend a pondělí." … "Maximální ceny bude stát určovat minimálně do konce roku."

## Facts — how the diesel columns moved (own arithmetic from věstníky 139–144)
- Platts column: 33.20 (5–7 Dec) → 32.60 → 31.88 → 31.52 → 31.38 → 31.29. Implied incoming minus outgoing daily quotation: Fri 4 vs Tue 1 Dec −1.80; Mon 7 vs Wed 2 −2.16; Tue 8 vs Thu 3 −1.08; Wed 9 vs Fri 4 −0.42; Thu 10 vs Mon 7 −0.27 CZK/l. Monday's notice replaces the quotation of Tue 8 Dec with that of Fri 11 Dec.
- ČEPRO column: 33.42 → 33.18 → 32.77 → 32.48 → 32.26 → 32.05 (implied incoming vs outgoing daily offer, last two notices: 10 vs 7 Dec −0.66; 11 vs 8 Dec −0.63). MOLIN: 33.10 → 32.90 → 32.57 → 32.22 → 31.93 → 31.72 (−0.87; −0.63). UIC: 33.100 → 32.899 → 32.568 → 32.212 → 31.931 → 31.721 (−0.843; −0.63).
- Gap: on věstník 144 the three wholesale columns (31.72–32.05) sit 0.43–0.76 CZK/l above the Platts column (31.29); on věstník 142 the gap was 0.7–1.0, on 139 (5–7 Dec) 0.10–0.22.
- A one-step change of the cap ≈ 1.21 × (mean of the four column changes); a 0.01 change in the mean moves the cap by about 0.012 before rounding. The daily input levels themselves are not published (only three-day averages), so Monday's column changes cannot be computed from public data.

## Facts — oil and diesel markets (dated)
- ČTK — https://www.ceskenoviny.cz/zpravy/ceny-ropy-se-propadly-nejnize-od-srpna-brent-ztraci-temer-pet-procent/2914059 (published 2026-12-11 09:19, read 2026-12-12T17:54:11Z) "Ceny ropy dnes prudce klesají, sestoupily tak nejníže od srpna." … "Cena severomořské ropy Brent kolem 9:30 SEČ vykazovala zhruba pětiprocentní pokles a dostala se pod 86 dolarů za barel. … WTI ztrácela zhruba 5,2 procenta a klesla pod 78 dolarů za barel." Reasons given: Gadi Eisenkot replaced Netanyahu as Israeli PM on Thu 10 Dec; the US House passed a resolution aimed at ending the war with Iran. (Intraday Friday morning figure; the Friday close was not read.)
- ČTK, weekly fuel report — https://www.ceskenoviny.cz/zpravy/benzin-v-cesku-za-uplynuly-tyden-o-pul-koruny-zdrazil-nafta-zlevnila/2913598 (published 2026-12-10 12:13, read 2026-12-12T17:57:10Z) CCS averages to 9 Dec: Natural 95 37.83 CZK/l (+0.51), diesel 41.33 (−0.59). Analysts quoted: Petr Lajsek (Purple Trading) "Brent se v posledních dvou týdnech drží i přes mírné výkyvy kolem 90 dolarů za barel"; "U nafty by mohl sestupný trend brzy pokračovat - vývoj z velkoobchodního trhu je stále pozitivní"; Jiří Tyleček (XTB) "současný pokles evropských velkoobchodních cen" and "pokles rafinerských marží"; "Největším rizikem zůstává další eskalace konfliktu na Blízkém východě." (These are statements about pump prices next week, not about the cap.)
- MF page (read 2026-12-12T17:53:30Z): "ceny ropy Brent, benzinu i motorové nafty v posledních týdnech vykazují klesající trend. K poklesu přispívá zejména obnovení části dodávek, růst zásob v USA a výhled přebytku nabídky ropy." Also: "Dodávky nadále ohrožují útoky na tankery v Hormuzském průlivu".
- ČTK markets close — https://www.ceskenoviny.cz/zpravy/prazska-burza-v-zaveru-tydne-klesla-na-nejnizsi-uroven-za-pul-roku/2914348 (published 2026-12-11 17:45, read 2026-12-12T17:54:12Z) koruna "24,48 Kč/EUR a 22,70 Kč/USD" around 17:00, two haléře stronger against both (the Platts column is converted at ČNB rates for the quotation day).
- European diesel (ICE gasoil / Platts NWE) price for 9–11 Dec: no current figure could be read (oilprice.com chart page and barchart LFZ26 gave no figures; the Argus pages found by search are from January 2026, not relevant).

## Facts — the last 17 diesel caps (Cenový věstník, CZK/l incl. VAT; petrol in brackets)
- 20 Nov 45.20 (39.80) — věstník 127
- 21–23 Nov 44.53 (39.47) — 128
- 24 Nov 44.01 (39.33) — 129
- 25 Nov 43.54 (39.11) — 131
- 26 Nov 43.07 (38.80) — 132
- 27 Nov 42.72 (38.42) — 133
- 28–30 Nov 42.73 (38.33) — 134
- 1 Dec 42.97 (38.36) — 135
- 2 Dec 43.00 (38.43) — 136
- 3 Dec 43.11 (38.68) — 137
- 4 Dec 43.17 (38.91) — 138
- 5–7 Dec 43.20 (39.29) — 139
- 8 Dec 42.82 (39.40) — 140
- 9 Dec 42.28 (39.46) — 141
- 10 Dec 41.87 (39.41) — 142
- 11 Dec 41.59 (39.47) — 143 (read 2026-12-12T17:54Z)
- 12–14 Dec **41.37** (39.50) — 144 (read 2026-12-12T17:54Z)
- Sources for 127–142: as listed and read in data/dossiers/2026-12-12/cz-fuel-diesel-12.md (PDFs at https://mf.gov.cz/assets/attachments/<date>_Cenovy-vestnik-<no>-2026.pdf).

## One-step change statistics (own arithmetic, one step = one notice; the horizon of this claim)
- Diesel, one step (16): −0.67, −0.52, −0.47, −0.47, −0.35, +0.01, +0.24, +0.03, +0.11, +0.06, +0.03, −0.38, −0.54, −0.41, −0.28, −0.22.
- n = 16: mean −0.239, sd 0.280, root mean square 0.361, largest absolute 0.67. Fell in 10 of 16 (0.625), rose in 6 of 16. Five falls in a row since 8 Dec (total −1.83, from 43.20 to 41.37); the falls are shrinking (−0.38, −0.54, −0.41, −0.28, −0.22).
- Last 10 steps: mean −0.136, sd 0.263, fell 5 of 10.
- Petrol, one step (16): mean −0.019, sd 0.217.

## Number forecast inputs
- Consensus: none exists (no analyst forecasts the daily cap). Reference value = the last cap known at the freeze, 41.37 (věstník 144, valid 12–14 Dec), as in earlier editions (persistence).
- Scale: `node scripts/refdata/series.mjs scale mf-maximum-daily-retail-price-of-diesel-b7-valid-on-28-oct-2` (run 2026-12-12T17:54:20Z, 0.36 s) → {"basis":"series","scale":0.5036,"n":10}. Realised one-step: sd 0.280, rms 0.361 (n = 16) — narrower than the series scale.

## Base rate
- Class: one-step changes of the diesel cap, věstníky 127–144 (n = 16): lower in 10 of 16 (0.625), higher in 6. Source: the caps listed above.
- Own record (case ledger below): the diesel ranges in this case held the figure 6 of 6 resolved times; the 12 Dec claim (outcome 41.37, our range 40.566–42.654) is still pending in data/resolutions.

## Case record
## Case record: cz-fuel-price-caps
Earlier claims of this running story in our editions, oldest first (11; 1 still pending). Outcomes are from data/resolutions.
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
- edition 2026-12-12 (events of 2026-12-11), cz-fuel-diesel-12: Diesel price cap for the weekend — pending
Same question asked before (cz-fuel-diesel, matched by claim id: check that the earlier claims ask the same thing, thresholds included): happened 0 of 1 times (fewer than ten cases: a hint, not a rate).

## Schedule slip
- `node scripts/refdata/slip.mjs other-scheduled` (run 2026-12-12T17:53Z): prior 0.07, own 13/191, rate 0.068 [estimate].
- The ministry has issued a notice every working day of December (135–144), all on the day. Signs that could move it: the cyber attack that has taken down the Portál veřejné správy (MF page above) — the ministry says the věstník is still published on its own website and social networks; ČTK lists "Vnitro obnovilo po kyberútoku část systémů" (headline on ceskenoviny.cz, 12 Dec). No sign that Monday's notice will not be issued.

## Announced changes to the regulation
- None for 14–15 Dec. Regulation, margin and reduced diesel excise run to 31 Dec 2026 (MF page; ČTK 11 Dec "minimálně do konce roku"). Cost about CZK 1.1bn a month, almost CZK 7bn this year (ČTK 11 Dec, quoting minister Schillerová).

## Risks
- The daily wholesale offer of Mon 14 Dec and the Platts quotation of Fri 11 Dec are not public before the notice; a rebound in European diesel would reverse the fall.
- Rounding down to whole haléře; one unexplained 0.01 difference occurred (věstník 136).
- A late notice (as on 1 Dec, 19:49 CET) would land close to the 20:00 evidence time; the cyber attack on the public administration portal is a new operational factor, though the MF website has kept publishing.
- A cabinet change to the regulation with immediate effect would alter the figure; nothing of the kind is announced.

## Sources
- https://mf.gov.cz/cs/kontrola-a-regulace/cenova-regulace-a-kontrola/maximalni-pripustne-ceny-benzinu-a-nafty (read 2026-12-12T17:53:30Z)
- https://mf.gov.cz/assets/attachments/2026-12-10_Cenovy-vestnik-143-2026.pdf and https://mf.gov.cz/assets/attachments/2026-12-11_Cenovy-vestnik-144-2026.pdf (PDF text, read 2026-12-12T17:54Z)
- https://www.ceskenoviny.cz/zpravy/maximalni-cena-nafty-klesne-i-o-vikendu-benzin-naopak-mirne-zdrazi/2912031 (read 2026-12-12T17:53:59Z)
- https://www.ceskenoviny.cz/zpravy/ceny-ropy-se-propadly-nejnize-od-srpna-brent-ztraci-temer-pet-procent/2914059 (read 2026-12-12T17:54:11Z)
- https://www.ceskenoviny.cz/zpravy/prazska-burza-v-zaveru-tydne-klesla-na-nejnizsi-uroven-za-pul-roku/2914348 (read 2026-12-12T17:54:12Z)
- https://www.ceskenoviny.cz/zpravy/benzin-v-cesku-za-uplynuly-tyden-o-pul-koruny-zdrazil-nafta-zlevnila/2913598 (read 2026-12-12T17:57:10Z)
- https://www.ceskenoviny.cz/ekonomika/ (section listing, read 2026-12-12T17:54:07Z)
- https://www.argusmedia.com/en/news-and-insights/latest-market-news/2773438-european-diesel-market-structure-flips-to-contango and …/2773202-ice-gasoil-futures-and-backwardation-at-eight-month-low (read 2026-12-12T17:57:25Z; both dated January 2026, not used)
- https://oilprice.com/oil-price-charts/ and https://www.barchart.com/futures/quotes/LFZ26/overview (read 2026-12-12T17:57Z; no figures in page text)
- data/dossiers/2026-12-12/cz-fuel-diesel-12.md (caps 127–142, formula); pipeline/reference-data/series.json via series.mjs
- WebSearch: 1 (European gasoil futures 11 Dec; no usable current result)
- Unreachable: none refused; oilprice.com and barchart.com returned no figures
