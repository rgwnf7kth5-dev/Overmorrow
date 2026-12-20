# cz-fuel-diesel-23

- **Claim:** The maximum retail price of diesel (B7) that the Czech Finance Ministry sets on Tuesday 22 December 2026 for Wednesday 23 December 2026 is CZK … per litre incl. VAT. (Interval claim.)
- **Criterion:** The value is the diesel ("b) nafty", B7) maximum price in CZK per litre including VAT declared in the Finance Ministry's Cenový věstník issued on Tue 22 Dec 2026 under government regulation 231/2026 Sb. for 23 Dec 2026, as printed there, or as given on mf.gov.cz or reported by ČTK. If no such notice is issued by 23:59 on 22 Dec 2026 (Europe/Prague), the claim has no value. A notice issued but not yet readable leaves the claim pending.
- **Event window:** 2026-12-22T00:00+01:00 to 2026-12-22T23:59+01:00 (Europe/Prague); notice expected about 14:00 CET (věstník PDFs carry last-modified times 13:04–14:05 GMT in December), ČTK report about 14:15–14:25.
- **Deadline for evidence:** 2026-12-22T15:30+01:00 (later is fine up to 23:59); resolves by 2026-12-24T05:00+01:00.
- **Written at:** 2026-12-20T19:05+01:00. Read times UTC. Case key: cz-fuel-price-caps (daily successor of cz-fuel-diesel-22).
- **Horizon:** TWO notices ahead of the last known cap. Last known: 40.30 (věstník 149, valid 19–21 Dec). Monday 21 Dec's notice (cap for 22 Dec; our claim cz-fuel-diesel-22) is not known tonight.

## Schedule
- Regulation 231/2026 Sb. § 2(4): caps published each working day in the Cenový věstník for the following day (as read for data/dossiers/2026-12-12/cz-fuel-diesel-12.md). Věstník 149 cites "nařízení vlády č. 231/2026 Sb., kterým se vydává cenový výměr regulující ceny některých pohonných hmot pro období od 1. prosince 2026 až 31. prosince 2026" — https://mf.gov.cz/assets/attachments/2026-12-18_Cenovy-vestnik-149-2026.pdf (re-read 2026-12-20T17:58Z). Tue 22 Dec is a working day and 23 Dec lies inside the regulation's period, so a Tuesday notice is due regardless of any decision about January.
- Calendar note (own reading of the calendar): Wed 23 Dec is a working day; 24–26 Dec are public holidays, so Tuesday's notice should cover 23 Dec only and Wednesday's notice the holiday block. Nothing official says so yet.
- MF page — https://mf.gov.cz/cs/kontrola-a-regulace/cenova-regulace-a-kontrola/maximalni-pripustne-ceny-benzinu-a-nafty (still "aktualizován 18.12.2026 14:00", read 2026-12-20T17:57:35Z): "Termín stanovení: 18. prosince 2026 ve 14:00 formou sdělení Ministerstva financí Účinnost: 19. prosince 2026 od 00:00 až 21. prosince 2026 do 24:00 na celém území ČR"; "platí od 1. do 31. prosince 2026 opětovná regulace cen pohonných hmot a snížená spotřební daň z nafty".
- Publication times (HTTP last-modified, read 2026-12-20T17:58Z): věstník 147 "Wed, 16 Dec 2026 13:04:48 GMT"; 148 "Thu, 17 Dec 2026 13:25:12 GMT"; 149 "Fri, 18 Dec 2026 14:04:38 GMT". Every December working day has had its notice on the day, including both days after the Orlen cyberattack.

## How the cap is set (primary source)
- MF page (read 2026-12-20T17:57:35Z): "Maximální přípustná maloobchodní cena je stanovena jako součet následujících tří hodnot: Průměr velkoobchodních denních indexů ČEPRO, ORLEN a MOL a denní kotace burzovní organizace Platts (vč. platné spotřební daně) + 2,50 Kč/l marže + DPH."
- MF release of 23 Nov — https://mf.gov.cz/cs/ministerstvo/media/tiskove-zpravy/2026/vlada-rozhodla-o-prodlouzeni-regulace-cen-pohonnyc-65850 (published 2026-11-23 13:05, read 2026-12-19T17:54:02Z, carried from cz-fuel-diesel-22): "Maximální cena se vypočte jako součet průměrné velkoobchodní ceny z třídenního klouzavého průměru čtyř referenčních zdrojů (indexy PKN ORLEN/Unipetrol, MOL/MOLIN, ČEPRO a kalkulované ceny na základě kotací Platts) a regulované marže ve výši 2,50 Kč za litr. Výsledná cena zahrnuje DPH a zaokrouhluje se na celé haléře dolů."
- So cap = (I + 2.50) × 1.21, rounded down; I = mean of four three-day averages (CZK/l excl. VAT, incl. excise). Check on věstník 149: (31.16 + 30.73 + 30.464 + 30.87)/4 = 30.806; (30.806 + 2.50) × 1.21 = 40.300 → 40.30 (own arithmetic). A 0.10 move of I moves the cap by 0.121; a 0.10 move of one column moves it by about 0.03.
- Windows (method of data/dossiers/2026-12-19/cz-fuel-diesel-19.md: wholesale offers of the notice day and the two preceding working days; Platts of the three preceding working days). Věstník 149 (Fri 18): offers 16, 17, 18 Dec; Platts 15, 16, 17 Dec. Monday 21 notice: offers 17, 18, 21; Platts 16, 17, 18. **Tuesday 22 notice (this claim): offers 18, 21, 22 Dec; Platts 17, 18, 21 Dec.** Against věstník 149, two of the three daily values are replaced in every column (offers 16 and 17 → 21 and 22; Platts 15 and 16 → 18 and 21). Only one day per column (offers 18 Dec, Platts 17 Dec) is common to 149 and Tuesday's notice.
- Level needed (own arithmetic): an unchanged cap 40.30 needs I ≈ 30.81; 39.84 needs I ≈ 30.43 (−0.38 on the mean of the four columns).

## Orlen / Unipetrol index (UIC) after the cyberattack
- Věstník 149, footnote *** (re-read 2026-12-20T17:58Z): "Z důvodu kybernetického útoku byla pro výpočet maximálních cen použita poslední známá hodnota velkoobchodních indexů ORLEN – Unipetrol Index …" (line cut in the PDF text; on 19 Dec the same footnote was read to end "Czech").
- MF page (read 2026-12-20T17:57:35Z): "Vzhledem ke kybernetickému útoku na společnost ORLEN byla pro výpočet maximální ceny použita poslední známá hodnota velkoobchodního indexu Unipetrol Index Czech (UIC). S ohledem na možné technické problémy akceptujeme pro 18.-21.12. uplatnění cen odpovídajících maximálním přípustným cenám stanoveným pro 17. prosince 2026." Nothing on the MF page about 22 Dec onward.
- UIC diesel column (three-day average, CZK/1000 l): 147: 30842.00; 148: 30626.00; 149: 30464.00 (re-read 2026-12-20T17:58Z). As worked out yesterday (inference): 149's value is consistent with all three days of Friday's window carrying one frozen value.
- Orlen Unipetrol restored wholesale terminals on Friday morning — ČTK https://www.ceskenoviny.cz/zpravy/orlen-unipetrol-obnovil-provoz-vydejnich-terminalu-zasobovani-pump-je-plynule/2917114 (published 2026-12-18 09:46, updated 10:10, read 2026-12-19T17:53:32Z): "Provozovatel tuzemských rafinerií Orlen Unipetrol dnes ráno obnovil provoz velkoobchodních výdejních terminálů, který ve čtvrtek narušil kybernetický útok."
- oEnergetice — https://oenergetice.cz/zahranicni/kyberneticky-utok-zasahl-skupinu-orlen-problemy-hlasil-i-cesky-unipetrol (published 2026-12-18 06:19, read 2026-12-20T17:58:35Z): "Dopad útoku v Česku se projevil především v omezení služeb společnosti Orlen Unipetrol pro velkoobchodní zákazníky. Ta zaznamenala omezení při vyřizování požadavků velkoobchodních zákazníků na prodej a expedici pohonných hmot."
- CyberDelegate — https://www.cyberdelegate.com/cyberattack-disrupts-orlen-operations-across-central-europe-halts-gas-trading/ (published 2026-12-18 07:15 UTC, read 2026-12-20T17:58:35Z): "By Thursday evening, ORLEN said fuel dispatch from its storage depots had resumed after a temporary interruption. Its MyORLEN customer platform was also reported unavailable, with the company indicating that electronic systems would be restored gradually."
- ČTK (Rzeczpospolita) — https://www.ceskenoviny.cz/zpravy/hackeri-kteri-utocili-na-orlen-a-tauron-chteli-vykupne-pise-polsky-list/2917601 (published 2026-12-18 16:25, read 2026-12-20T17:57:48Z): "Ačkoli se dopady útoků na skupiny Orlen a Tauron podařilo zvládnout, obě společnosti se stále vypořádávají s následky."
- The UIC index is normally public on the company's website — Echo24/ČTK, spokesman Pavel Kaidl — https://www.echo24.cz/a/Hcdni/zpravy-domov-babis-tepe-cerpadlare-kvuli-cenam-paliv-pujcili-jsme-vam-ropu-tak-budte-fer-vzkazal (published 2026-04-09 16:05, read 2026-12-20T17:58:38Z): "Velkoobchodní ceny pohonných hmot skupiny Orlen Unipetrol se dlouhodobě odvíjejí od cenového indexu UIC, který je od roku 2016 veřejně dostupný na webu společnosti." The company site refused our reader tonight ("Request Rejected", 2026-12-20T17:58:47Z), so whether UIC publication has resumed is not known. Nothing found (ČTK listing to 20 Dec 14:53, one web search) on the UIC since Friday.
- Consequence: if the UIC stays frozen at 30464, that column does not move on Tuesday; if fresh values for 18, 21, 22 Dec are used, it could move several tenths either way (each 0.30 in that column ≈ 0.09 on the cap).

## Facts
- Věstník 149 of Fri 18 Dec, cap for 19–21 Dec — https://mf.gov.cz/assets/attachments/2026-12-18_Cenovy-vestnik-149-2026.pdf (re-read 2026-12-20T17:58Z): "období 19. prosince 2026 až 21. prosince 2026 vyhlašuje maximální denní cena"; diesel "40,30 Kč s DPH / litr"; petrol "38,73 Kč s DPH / litr"; columns "Motorová nafta 31,16 30,73 30464,00 30,87 30,81" (ČEPRO / MOLIN / UIC per 1000 l / Platts + costs / mean); "Benzin BA95 29,83 29,47 29355,67 29,39 29,51".
- Věstník 148 of Thu 17 Dec, cap for 18 Dec — https://mf.gov.cz/assets/attachments/2026-12-17_Cenovy-vestnik-148-2026.pdf (re-read 2026-12-20T17:58Z): "na den 18. prosince 2026"; diesel "40,13 Kč s DPH / litr"; columns "Motorová nafta 31,00 30,63 30626,00 30,44 30,67".
- Věstník 147 of Wed 16 Dec, cap for 17 Dec — https://mf.gov.cz/assets/attachments/2026-12-16_Cenovy-vestnik-147-2026.pdf (read 2026-12-20T17:58Z): "na den 17. prosince 2026"; diesel "40,27 Kč s DPH / litr"; columns "Motorová nafta 31,10 30,84 30842,00 30,36 30,79".
- Column moves, diesel, CZK/l excl. VAT (own arithmetic, 147 → 148 → 149): ČEPRO 31.10 → 31.00 → 31.16; MOLIN 30.84 → 30.63 → 30.73; UIC 30.842 → 30.626 → 30.464 (frozen in 149); Platts 30.36 → 30.44 → 30.87. The Platts step 148 → 149 (+0.43) means Platts of Thu 17 Dec was about 1.29 above Mon 14 Dec. Thu 17 Dec Platts stays in Tuesday's window; Tue 15 and Wed 16 (the low days) both leave it.
- ČTK — https://www.ceskenoviny.cz/zpravy/cenove-stropy-na-pohonne-hmoty-o-vikendu-mirne-vzrostou/2915416 (published 2026-12-18 14:23, read 2026-12-19T17:53:30Z): "Nejvyšší přípustná cena nafty se oproti dnešku zvýší o 17 haléřů na 40,30 koruny za litr."; "Maximální ceny bude stát určovat minimálně do konce roku. O případném prodloužení opatření by vláda mohla rozhodovat v příštím týdnu."
- Pump prices: CCS data for Wed 16 Dec, diesel average 39.49 CZK/l — ČTK https://www.ceskenoviny.cz/zpravy/pohonne-hmoty-v-cesku-v-uplynulem-tydnu-zlevnily-nafta-v-prumeru-temer-o-dve-kc/2916980 (published 2026-12-17 11:53, updated 12:31, read 2026-12-19T17:54:58Z): "O 1,84 koruny na průměrných 39,49 koruny za litr se snížila cena nafty."
- Weekend news (ČTK economy listing, read 2026-12-20T17:57:36Z, items to 20 Dec 14:53): no item on fuel caps, wholesale prices or Orlen since 18 Dec 17:29.
- Full series, diesel (petrol), CZK/l incl. VAT, by day(s) of validity — věstník: 20 Nov 45.20 — 127; 21–23 Nov 44.53 — 128; 24 Nov 44.01 — 129; 25 Nov 43.54 — 131; 26 Nov 43.07 — 132; 27 Nov 42.72 — 133; 28–30 Nov 42.73 — 134; 1 Dec 42.97 (38.36) — 135; 2 Dec 43.00 (38.43) — 136; 3 Dec 43.11 (38.68) — 137; 4 Dec 43.17 (38.91) — 138; 5–7 Dec 43.20 (39.29) — 139; 8 Dec 42.82 (39.40) — 140; 9 Dec 42.28 (39.46) — 141; 10 Dec 41.87 (39.41) — 142; 11 Dec 41.59 (39.47) — 143; 12–14 Dec 41.37 (39.50) — 144; 15 Dec 40.98 (39.36) — 145; 16 Dec 40.62 (39.13) — 146; 17 Dec 40.27 (38.80) — 147; 18 Dec 40.13 (38.68) — 148; 19–21 Dec **40.30** (38.73) — 149. (147–149 re-read tonight; 127–146 from data/dossiers/2026-12-22/cz-fuel-diesel-22.md and earlier dossiers, each from the MF věstník.)

## Regulation after 31 December (Monday's cabinet)
- **No decision yet** (it is Sunday). The government's meetings page lists "Program schůze vlády dne 21. 12. 2026" and "Dodatek č. 1 programu schůze vlády dne 21. 12. 2026" — https://vlada.gov.cz/cz/vlada/jednani-vlady/ (read 2026-12-20T18:00:11Z); the programme on ODok answers "Požadavek byl zablokován" (read 2026-12-20T18:00:13Z), so whether the fuel item is on it is not known. Latest wording: ČTK 18 Dec "by vláda mohla rozhodovat v příštím týdnu" (above). One web search (2026-12-20) found nothing newer than November on January. Our separate claim cz-fuel-regulation-extended-22 covers Monday's decision. Any decision on January does not change the formula or the cap for 23 Dec (regulation 231/2026 runs to 31 Dec).
- Related: the Senate returned the bill on an extraordinary tax on refinery margins to the Chamber on 16 Dec — ČTK listing item "Senát chce změnit konstrukci daně pro rafinerie, úpravy posoudí Sněmovna" (16 Dec 19:05, https://www.ceskenoviny.cz/zpravy/senat-chce-zmenit-konstrukci-dane-pro-rafinerie-upravy-posoudi-snemovna/2916688, listing read 2026-12-20T17:57:36Z; article not opened). No effect on 23 Dec.

## Consensus and surprise size
- Consensus: none exists (no analyst forecasts the daily cap). **Reference value = last known cap 40.30 (věstník 149) plus the mean TWO-step change of the series, −0.465 (n = 20, below) = 39.835 → 39.84.** For comparison: persistence 40.30; last cap plus twice the mean one-step change (2 × −0.233) gives 39.83; last-ten mean two-step change (−0.594) gives 39.71.
- Two-step changes of the diesel cap (cap two notices later minus cap now, věstníky 127–149, own count from the series above): −1.19, −0.99, −0.94, −0.82, −0.34, +0.25, +0.27, +0.14, +0.17, +0.09, −0.35, −0.92, −0.95, −0.69, −0.50, −0.61, −0.75, −0.71, −0.49, +0.03. **n = 20; mean −0.465; sd 0.471; rms 0.653**; lower in 14 of 20; largest absolute 1.19. Residuals around a drift forecast (change − 2 × mean one-step) have rms 0.459. Last ten: mean −0.594, sd 0.288.
- One-step changes (věstníky 127–149): −0.67, −0.52, −0.47, −0.47, −0.35, +0.01, +0.24, +0.03, +0.11, +0.06, +0.03, −0.38, −0.54, −0.41, −0.28, −0.22, −0.39, −0.36, −0.35, −0.14, +0.17; n = 21, mean −0.233, sd 0.264, rms 0.348.
- Series scale (one step): `node scripts/refdata/series.mjs scale mf-maximum-daily-retail-price-of-diesel-b7-valid-on-28-oct-2` (run 2026-12-20T17:57Z) → {"basis":"series","scale":0.4475,"n":15}. Two-step version: 0.4475 × √2 = **0.633**.
- **Recommended scale for the two-step horizon: 0.633 (series scale × √2).** Reasons: it is the sourced series figure scaled for two independent one-step surprises; it sits between the empirical two-step sd (0.471) and rms (0.653), and close to the rms; the drift that the reference assumes broke on Friday (+0.17), and the UIC column may unfreeze, both arguing against the narrower sd. Alternative: empirical two-step rms 0.653 (n = 20).
- `node scripts/refdata/models.mjs quantiles 39.84 0.6329 1.6` → {"q10":38.5422,"q50":39.84,"q90":41.1378}. With 0.653: {"q10":38.501,"q50":39.84,"q90":41.179}.

## Base rate
- Two-step changes of the diesel cap, věstníky 127–149: lower in 14 of 20 (own count, above). One-step: lower in 14 of 21.
- Own record: every resolved diesel interval claim in this case held the figure (12 of 12 resolved in the ledger's earlier-figures list, signals file; cz-fuel-diesel-19 = 40.30 also inside its range per věstník 149).

## Our record for this kind of question
### Our record for this kind of question (dossier)
Class other-scheduled: 204 resolved claims in our editions before 2026-12-23; 61% came true.

## Case record
## Case record: cz-fuel-price-caps
Earlier claims of this running story in our editions, oldest first (24; 5 still pending). Outcomes are from data/resolutions.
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
- edition 2026-12-19 (events of 2026-12-18), cz-fuel-diesel-19: Diesel price cap for the weekend 19–21 Dec (CZK/l) — pending
- edition 2026-12-19 (events of 2026-12-18), cz-fuel-diesel-lower-19: Weekend diesel cap below Thursday's 40.27 — pending
- edition 2026-12-22 (events of 2026-12-21), cz-fuel-diesel-22: Diesel price cap for Tuesday 22 December — pending
- edition 2026-12-22 (events of 2026-12-21), cz-fuel-diesel-lower-22: Diesel cap lower than at the weekend — pending
- edition 2026-12-22 (events of 2026-12-21), cz-fuel-regulation-extended-22: Cabinet extends fuel price caps beyond 31 December on Monday — pending
Same question asked before (cz-fuel-diesel, matched by claim id: check that the earlier claims ask the same thing, thresholds included): happened 0 of 1 times (fewer than ten cases: a hint, not a rate).

(Note: the "same question" match is the interval claim cz-fuel-diesel-12, not comparable. Věstník 149 gives 40.30, so cz-fuel-diesel-19 is inside its range and cz-fuel-diesel-lower-19 not met; the ledger still lists both as pending.)

## Schedule slip
- `node scripts/refdata/slip.mjs other-scheduled` (run 2026-12-20T17:59Z): prior 0.07, own 15/223, rate 0.067 [estimate]. Every December working-day notice was issued on the day, including after the Orlen cyberattack (Friday's at 14:04 GMT, about an hour late). The MF showed it can compute the cap without a fresh UIC value. No sign that Tuesday's notice will move. A possible change: with 24–26 Dec holidays the MF might in principle bundle days differently, but 23 Dec is a working day and needs its own cap under § 2(4).

## Risks
- Two steps ahead: Monday's notice (unknown tonight) and Tuesday's both add noise; two of three daily values in each column change versus věstník 149.
- Drift break: the reference assumes the falling drift (mean −0.233 per step) resumes; it failed on Friday (+0.17), and the Platts column rose 0.43 in the last step. Thu 17 Dec Platts (high) stays in Tuesday's window; Fri 18 and Mon 21 come in. Oil headlines for 16–18 Dec pointed up (signals file, background).
- UIC: fresh Orlen index values in place of the frozen 30464 could move that column several tenths either way; staying frozen keeps it fixed.
- The MF tolerance note covers "18.-21.12."; how the MF treats the UIC from 22 Dec is not stated.
- Weekend: news over the weekend enters Monday's and Tuesday's wholesale offers and Monday's Platts (in Tuesday's window).
- A cabinet decision on Monday about January does not change the formula for 23 Dec; no change of formula was announced.
- Late notice (Friday's came at 15:04 CET).

## Sources
- https://mf.gov.cz/cs/kontrola-a-regulace/cenova-regulace-a-kontrola/maximalni-pripustne-ceny-benzinu-a-nafty (read 2026-12-20T17:57Z)
- https://mf.gov.cz/assets/attachments/2026-12-18_Cenovy-vestnik-149-2026.pdf (read 2026-12-20T17:58Z)
- https://mf.gov.cz/assets/attachments/2026-12-17_Cenovy-vestnik-148-2026.pdf (read 2026-12-20T17:58Z)
- https://mf.gov.cz/assets/attachments/2026-12-16_Cenovy-vestnik-147-2026.pdf (read 2026-12-20T17:58Z)
- https://mf.gov.cz/cs/ministerstvo/media/tiskove-zpravy/2026/vlada-rozhodla-o-prodlouzeni-regulace-cen-pohonnyc-65850 (read 2026-12-19T17:54Z, carried)
- https://www.ceskenoviny.cz/ekonomika/ (listing, read 2026-12-20T17:57Z)
- https://www.ceskenoviny.cz/zpravy/hackeri-kteri-utocili-na-orlen-a-tauron-chteli-vykupne-pise-polsky-list/2917601 (read 2026-12-20T17:57Z)
- https://www.ceskenoviny.cz/zpravy/cenove-stropy-na-pohonne-hmoty-o-vikendu-mirne-vzrostou/2915416 (read 2026-12-19T17:53Z, carried)
- https://www.ceskenoviny.cz/zpravy/orlen-unipetrol-obnovil-provoz-vydejnich-terminalu-zasobovani-pump-je-plynule/2917114 (read 2026-12-19T17:53Z, carried)
- https://www.ceskenoviny.cz/zpravy/pohonne-hmoty-v-cesku-v-uplynulem-tydnu-zlevnily-nafta-v-prumeru-temer-o-dve-kc/2916980 (read 2026-12-19T17:54Z, carried)
- https://oenergetice.cz/zahranicni/kyberneticky-utok-zasahl-skupinu-orlen-problemy-hlasil-i-cesky-unipetrol (read 2026-12-20T17:58Z)
- https://www.cyberdelegate.com/cyberattack-disrupts-orlen-operations-across-central-europe-halts-gas-trading/ (read 2026-12-20T17:58Z)
- https://www.echo24.cz/a/Hcdni/zpravy-domov-babis-tepe-cerpadlare-kvuli-cenam-paliv-pujcili-jsme-vam-ropu-tak-budte-fer-vzkazal (read 2026-12-20T17:58Z)
- https://cnn.iprima.cz/regulace-cen-pohonnych-hmot-potrva-nejmene-do-konce-roku-zmeny-budou-dal-hlaseny-denne-527901 (published 2026-11-23, read 2026-12-20T17:58Z; November extension, nothing on January)
- https://vlada.gov.cz/cz/vlada/jednani-vlady/ (read 2026-12-20T18:00Z)
- https://www.odok.gov.cz/portal/zvlady/jednani-detail/2026-12-21 (blocked, 2026-12-20T18:00Z)
- https://www.orlenunipetrol.cz/cs (refused, "Request Rejected", 2026-12-20T17:58Z)
- data/dossiers/2026-12-22/cz-fuel-diesel-22.md and earlier cz-fuel-diesel dossiers (earlier caps, regulation text)
- Web searches (3, 2026-12-20): Orlen/UIC wholesale after the cyberattack; regulation in January 2027; wholesale diesel and analysts before Christmas — nothing newer than 18 Dec on wholesale or January.
