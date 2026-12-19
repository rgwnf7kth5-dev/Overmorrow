# cz-fuel-diesel-22

> **Wording as proposed in the planning file (evening desk, 19 December 2026, after the dossier was written) for claim cz-fuel-diesel-lower-22:** The maximum retail price of diesel that the Czech Finance Ministry sets on Monday 21 December 2026 for Tuesday 22 December 2026 is lower than CZK 40.30 per litre, the cap valid from Saturday 19 to Monday 21 December 2026.
> **Criterion:** YES if the diesel maximum price for 22 Dec 2026 in the Cenový věstník issued on 21 Dec 2026 is 40.29 CZK/l or lower; NO if 40.30 or higher, or if no such notice is issued by 23:59 on 21 Dec 2026 (Europe/Prague). A notice issued but not yet readable leaves the claim pending.

> **Wording as proposed in the planning file (evening desk, 19 December 2026, after the dossier was written):** The maximum retail price of diesel (B7) that the Czech Finance Ministry sets on Monday 21 December 2026 for Tuesday 22 December 2026 is CZK … per litre incl. VAT. (Interval claim.)
> **Criterion:** The value is the diesel ('b) nafty', B7) maximum price in CZK per litre including VAT declared in the Finance Ministry's Cenový věstník issued on Mon 21 Dec 2026 under government regulation 231/2026 Sb. for 22 Dec 2026, as printed there, or as given on mf.gov.cz or reported by ČTK. If no such notice is issued by 23:59 on 21 Dec 2026 (Europe/Prague), the claim has no value. A notice issued but not yet readable leaves the claim pending.

- **Claim:** The maximum retail price of diesel (B7) that the Czech Finance Ministry sets on Monday 21 December 2026 for Tuesday 22 December 2026 lies within the stated range (CZK per litre incl. VAT).
- **Criterion:** The diesel ("b) nafty", B7) maximum price in CZK/l incl. VAT declared in the Finance Ministry's Cenový věstník issued on Mon 21 Dec 2026 under government regulation 231/2026 Sb. for 22 Dec 2026, as printed there, on mf.gov.cz or reported by ČTK. If no such notice is issued by 23:59 on 21 Dec 2026 (Europe/Prague) the claim has no value; a notice issued but not yet readable leaves the claim pending.
- **Event window:** 2026-12-21T00:00+01:00 to 2026-12-21T23:59+01:00 (Europe/Prague); notice expected about 14:00 CET (13:00–14:05 GMT in December), ČTK report about 14:15–14:25.
- **Deadline for evidence:** 2026-12-21T20:00+01:00; resolves by 2026-12-23T05:00+01:00.
- **Written at:** 2026-12-19T18:58+01:00. Read times UTC. Case key: cz-fuel-price-caps.

## Schedule
- Regulation 231/2026 Sb. § 2(4): caps published each working day in the Cenový věstník for the following day (as read for data/dossiers/2026-12-12/cz-fuel-diesel-12.md); věstník 149 itself cites "§ 2 odst. 4 nařízení vlády č. 231/2026 Sb., kterým se vydává cenový výměr regulující ceny některých pohonných hmot pro období od 1. prosince 2026 až 31. prosince 2026". Mon 21 Dec is a working day; Tue 22 Dec lies inside the regulation's period, so a Monday notice is due regardless of any decision on January.
- MF page — https://mf.gov.cz/cs/kontrola-a-regulace/cenova-regulace-a-kontrola/maximalni-pripustne-ceny-benzinu-a-nafty (updated 18.12.2026 14:00, read 2026-12-19T17:52:45Z): "Termín stanovení: 18. prosince 2026 ve 14:00 formou sdělení Ministerstva financí Účinnost: 19. prosince 2026 od 00:00 až 21. prosince 2026 do 24:00 na celém území ČR"; "platí od 1. do 31. prosince 2026 opětovná regulace cen pohonných hmot a snížená spotřební daň z nafty".
- Publication times: věstník 148 PDF last-modified "Thu, 17 Dec 2026 13:25:12 GMT"; věstník 149 PDF last-modified "Fri, 18 Dec 2026 14:04:38 GMT" (HTTP headers, read 2026-12-19T17:53Z) — Friday's came about 40–60 minutes later than usual, the day after the cyberattack on Orlen. Every December working day has had its notice on the day.
- Monday precedents in December: věstník 140 (Mon 7 Dec, cap for 8 Dec) and 145 (Mon 14 Dec, cap for 15 Dec) were issued on the day (previous dossiers).

## How the cap is set (primary source)
- MF page (read 2026-12-19T17:52:45Z): "Maximální přípustná maloobchodní cena je stanovena jako součet následujících tří hodnot: Průměr velkoobchodních denních indexů ČEPRO, ORLEN a MOL a denní kotace burzovní organizace Platts (vč. platné spotřební daně) + 2,50 Kč/l marže + DPH."
- MF release of 23 Nov — https://mf.gov.cz/cs/ministerstvo/media/tiskove-zpravy/2026/vlada-rozhodla-o-prodlouzeni-regulace-cen-pohonnyc-65850 (published 2026-11-23 13:05, read 2026-12-19T17:54:02Z): "Maximální cena se vypočte jako součet průměrné velkoobchodní ceny z třídenního klouzavého průměru čtyř referenčních zdrojů (indexy PKN ORLEN/Unipetrol, MOL/MOLIN, ČEPRO a kalkulované ceny na základě kotací Platts) a regulované marže ve výši 2,50 Kč za litr. Výsledná cena zahrnuje DPH a zaokrouhluje se na celé haléře dolů."
- So cap = (I + 2.50) × 1.21, rounded down; I = mean of four three-day averages (excl. VAT, incl. excise). Check on věstník 149: (31.16 + 30.73 + 30.464 + 30.87)/4 = 30.806; (30.806 + 2.50) × 1.21 = 40.300 → 40.30 (own arithmetic). Each 0.10 CZK/l move in one column moves the cap by about 0.03.
- Windows (as worked out in data/dossiers/2026-12-19/cz-fuel-diesel-19.md): wholesale offers of the notice day and the two preceding working days; Platts for the three preceding working days. Monday's notice: offers of Thu 17, Fri 18, Mon 21 Dec; Platts of Wed 16, Thu 17, Fri 18 Dec. Versus věstník 149 (offers 16, 17, 18; Platts 15, 16, 17), one daily value is replaced in each column: offers Wed 16 → Mon 21, Platts Tue 15 → Fri 18. A Monday notice is therefore an ordinary one-working-day step; only the calendar gap (Friday's wholesale day to Monday's) is longer.

## Orlen / Unipetrol index (UIC) after the cyberattack
- Věstník 149, footnote *** (read 2026-12-19T17:53Z): "Z důvodu kybernetického útoku byla pro výpočet maximálních cen použita poslední známá hodnota velkoobchodních indexů ORLEN – Unipetrol Index Czech." So Friday's cap was NOT computed normally: the UIC column used the last known value.
- MF page (read 2026-12-19T17:52:45Z): "Vzhledem ke kybernetickému útoku na společnost ORLEN byla pro výpočet maximální ceny použita poslední známá hodnota velkoobchodního indexu Unipetrol Index Czech (UIC). S ohledem na možné technické problémy akceptujeme pro 18.-21.12. uplatnění cen odpovídajících maximálním přípustným cenám stanoveným pro 17. prosince 2026."
- Věstník 148 (Thu 17 Dec) carries no such footnote.
- UIC diesel column (three-day average, CZK/1000 l): 147: 30842.00; 148: 30626.00; 149: 30464.00. Petrol UIC: 29599.67; 29429.00; 29355.67. Own arithmetic (inference, not stated by the MF): 149's value equals the 16 Dec daily index if the 17 and 18 Dec values were both set equal to it — i.e. consistent with all three days in Friday's window carrying one frozen value (30464 diesel, 29355.67 petrol); the exact day of the "poslední známá hodnota" is not stated.
- Orlen Unipetrol restored wholesale terminals on Friday morning — ČTK https://www.ceskenoviny.cz/zpravy/orlen-unipetrol-obnovil-provoz-vydejnich-terminalu-zasobovani-pump-je-plynule/2917114 (published 2026-12-18 09:46, updated 10:10, read 2026-12-19T17:53:32Z): "Provozovatel tuzemských rafinerií Orlen Unipetrol dnes ráno obnovil provoz velkoobchodních výdejních terminálů, který ve čtvrtek narušil kybernetický útok."; "Bližší informace o útoku společnost nesdělila." Nothing found on whether the UIC index publication has resumed; whether Monday's notice uses fresh UIC values or the frozen one is not known tonight. If the index stays frozen, the UIC column in Monday's notice does not move (30464 again); if fresh values for 17, 18 and 21 Dec are used, the UIC column could jump either way.

## Facts
- Věstník 149 of Fri 18 Dec, cap for 19–21 Dec — https://mf.gov.cz/assets/attachments/2026-12-18_Cenovy-vestnik-149-2026.pdf (Č. j. MF-49995/2026/2601-168, read 2026-12-19T17:53Z): "se na období 19. prosince 2026 až 21. prosince 2026 vyhlašuje maximální denní cena"; "b) nafty … 40,30 Kč s DPH / litr"; petrol "38,73 Kč s DPH / litr"; columns "Motorová nafta 31,16 30,73 30464,00 30,87 30,81" (ČEPRO / MOLIN / UIC per 1000 l / Platts + costs / mean); "Benzin BA95 29,83 29,47 29355,67 29,39 29,51". **40.30 verified.**
- Věstník 148 of Thu 17 Dec, cap for 18 Dec — https://mf.gov.cz/assets/attachments/2026-12-17_Cenovy-vestnik-148-2026.pdf (Č. j. MF-49995/2026/2601-165, read 2026-12-19T17:53Z): "se na den 18. prosince 2026 vyhlašuje maximální denní cena"; diesel "40,13 Kč s DPH / litr"; petrol "38,68 Kč s DPH / litr"; columns "Motorová nafta 31,00 30,63 30626,00 30,44 30,67".
- ČTK — https://www.ceskenoviny.cz/zpravy/cenove-stropy-na-pohonne-hmoty-o-vikendu-mirne-vzrostou/2915416 (published 2026-12-18 14:23, read 2026-12-19T17:53:30Z): "Nejvyšší přípustná cena nafty se oproti dnešku zvýší o 17 haléřů na 40,30 koruny za litr. Benzin pak zdraží o pět haléřů na 38,73 koruny za litr. Jde o ceny na víkend a pondělí."; "Maximální ceny bude stát určovat minimálně do konce roku. O případném prodloužení opatření by vláda mohla rozhodovat v příštím týdnu."
- Column moves, diesel, CZK/l excl. VAT (own arithmetic from věstníky 147, 148, 149): ČEPRO 31.10 → 31.00 → 31.16; MOLIN 30.84 → 30.63 → 30.73; UIC 30.842 → 30.626 → 30.464 (frozen in 149); Platts 30.36 → 30.44 → 30.87. Platts step 148 → 149 = +0.43, i.e. Platts of Thu 17 Dec about 1.29 above Platts of Mon 14 Dec (3 × 0.43). The Platts column (30.87) now sits above MOLIN and the frozen UIC and 0.29 below ČEPRO.
- Direction of Monday's inputs (one value replaced per column): Platts: Fri 18 Dec replaces Tue 15 Dec; the 148 → 149 step shows quotations rising into 17 Dec (above), and the oil and dollar headlines for 16–18 Dec (signals file, background) point the same way. Offers: Mon 21 Dec replaces Wed 16 Dec; ČEPRO and MOLIN rose on the 148 → 149 step (+0.16, +0.10). No source gives Friday's Platts or Monday's offers.
- Pump prices: CCS data for Wed 16 Dec, diesel average 39.49 CZK/l (−1.84 on the week), Natural 95 at 37.19 — ČTK https://www.ceskenoviny.cz/zpravy/pohonne-hmoty-v-cesku-v-uplynulem-tydnu-zlevnily-nafta-v-prumeru-temer-o-dve-kc/2916980 (published 2026-12-17 11:53, updated 12:31, read 2026-12-19T17:54:58Z): "O 1,84 koruny na průměrných 39,49 koruny za litr se snížila cena nafty."
- Full December series, diesel (petrol), CZK/l incl. VAT, by day(s) of validity — věstník: 1 Dec 42.97 (38.36) — 135; 2 Dec 43.00 (38.43) — 136; 3 Dec 43.11 (38.68) — 137; 4 Dec 43.17 (38.91) — 138; 5–7 Dec 43.20 (39.29) — 139; 8 Dec 42.82 (39.40) — 140; 9 Dec 42.28 (39.46) — 141; 10 Dec 41.87 (39.41) — 142; 11 Dec 41.59 (39.47) — 143; 12–14 Dec 41.37 (39.50) — 144; 15 Dec 40.98 (39.36) — 145; 16 Dec 40.62 (39.13) — 146; 17 Dec 40.27 (38.80) — 147; 18 Dec 40.13 (38.68) — 148; 19–21 Dec **40.30** (38.73) — 149. (135–147 from data/dossiers/2026-12-19/cz-fuel-diesel-19.md and earlier dossiers; 148 and 149 read tonight.) November tail: 20 Nov 45.20 — 127; 21–23 Nov 44.53 — 128; 24 Nov 44.01 — 129; 25 Nov 43.54 — 131; 26 Nov 43.07 — 132; 27 Nov 42.72 — 133; 28–30 Nov 42.73 — 134.
- The run of eight falls ended: −0.14 on Thursday's notice, then +0.17 on Friday's (first rise since 4 Dec).
- Our earlier claims: cz-fuel-diesel-18 (cap for 18 Dec) = 40.13 per věstník 148 (range 38.792–41.282; inside). cz-fuel-diesel-19 (cap for 19–21 Dec) = 40.30 per věstník 149 (range 38.68–41.172; inside); cz-fuel-diesel-lower-19 (below 40.27) NOT met (40.30). The ledger still lists both as pending.

## Number forecast inputs
- Consensus: none exists (no analyst forecasts the daily cap). Reference value = last cap 40.30 (věstník 149) plus the mean one-step change of the series, −0.233 (n = 21, below) = 40.067 → **40.07**. For comparison: persistence 40.30; last-eight mean step (−0.248) gives 40.05; the mean Friday→Monday change (−0.263, n = 4, below) gives 40.04.
- Previous value: 40.30 (19–21 Dec); before it 40.13 (18 Dec), 40.27 (17 Dec).
- Scale: `node scripts/refdata/series.mjs scale mf-maximum-daily-retail-price-of-diesel-b7-valid-on-28-oct-2` (run 2026-12-19T17:55:12Z) → {"basis":"series","scale":0.4475,"n":15}.
- Friday→Monday changes (Monday's notice against the preceding Friday/weekend cap; own count): 23 Nov notice 44.01 vs 44.53 = −0.52; 30 Nov notice 42.97 vs 42.73 = +0.24; 7 Dec notice 42.82 vs 43.20 = −0.38; 14 Dec notice 40.98 vs 41.37 = −0.39. n = 4, mean −0.263, sd 0.341, rms 0.395 — hint only; both below the series scale 0.4475, so the longer calendar gap has not produced larger moves so far. (In working-day terms Monday's notice is a one-step change; see "How the cap is set".)
- `node scripts/refdata/models.mjs quantiles 40.07 0.4475 1.6` → {"q10":39.1524,"q50":40.07,"q90":40.9876}.

## Base rate
- One-step changes of the diesel cap, věstníky 127–149 (n = 21): −0.67, −0.52, −0.47, −0.47, −0.35, +0.01, +0.24, +0.03, +0.11, +0.06, +0.03, −0.38, −0.54, −0.41, −0.28, −0.22, −0.39, −0.36, −0.35, −0.14, +0.17; lower in 14 of 21; mean −0.233, sd 0.265, rms 0.348 (own count). Largest absolute step 0.67.
- Own record: diesel ranges in this case held the figure in every resolved case (11 of 11 interval claims in the ledger below, 12 counting cz-fuel-diesel-19 = 40.30 inside 38.68–41.172).

## Case record
## Case record: cz-fuel-price-caps
Earlier claims of this running story in our editions, oldest first (21; 2 still pending). Outcomes are from data/resolutions.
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
Same question asked before (cz-fuel-diesel, matched by claim id: check that the earlier claims ask the same thing, thresholds included): happened 0 of 1 times (fewer than ten cases: a hint, not a rate).

(Note: the "same question" match is the interval claim cz-fuel-diesel-12, not a threshold claim; not comparable. Věstník 149 gives 40.30 for the two claims still listed as pending: cz-fuel-diesel-19 inside its range, cz-fuel-diesel-lower-19 not met.)

## Schedule slip
- `node scripts/refdata/slip.mjs other-scheduled` (run 2026-12-19T17:55Z): prior 0.07, own 15/223, rate 0.067 [estimate]. Every December working-day notice was issued on the day, including Thursday's and Friday's after the Orlen cyberattack (Friday's about an hour later than usual, 14:04 GMT). The MF page shows it can compute the cap without a fresh UIC value. No sign that Monday's notice will move.

## Risks
- UIC: a return of fresh Orlen index values (for 17, 18, 21 Dec) in place of the frozen value could move that column by several tenths in either direction; staying frozen keeps it fixed.
- The Platts column rose 0.43 in Friday's notice; if Friday 18 Dec quotations stayed high, the column rises again when Tue 15 Dec drops out — the series' falling drift (mean −0.23) may not apply now that two of the last two steps were flat-to-up.
- Weekend gap: news over the weekend does not enter Monday's Platts window (Wed–Fri), but does enter Monday's wholesale offers.
- A government decision on Monday about January (claim cz-fuel-regulation-extended-22) does not change the formula for 22 Dec; a change of the formula itself was not announced.
- Late notice close to the 20:00 evidence time (Friday's came at 15:04 CET).

## Sources
- https://mf.gov.cz/cs/kontrola-a-regulace/cenova-regulace-a-kontrola/maximalni-pripustne-ceny-benzinu-a-nafty (read 2026-12-19T17:52Z)
- https://mf.gov.cz/assets/attachments/2026-12-18_Cenovy-vestnik-149-2026.pdf (read 2026-12-19T17:53Z)
- https://mf.gov.cz/assets/attachments/2026-12-17_Cenovy-vestnik-148-2026.pdf (read 2026-12-19T17:53Z)
- https://mf.gov.cz/cs/kontrola-a-regulace/cenova-regulace-a-kontrola/cenovy-vestnik/2026/cenovy-vestnik-149-2026-66299 (link listed on the MF page; not opened)
- https://mf.gov.cz/cs/ministerstvo/media/tiskove-zpravy/2026/vlada-rozhodla-o-prodlouzeni-regulace-cen-pohonnyc-65850 (read 2026-12-19T17:54Z)
- https://www.ceskenoviny.cz/ekonomika/ (listing, read 2026-12-19T17:53Z)
- https://www.ceskenoviny.cz/zpravy/cenove-stropy-na-pohonne-hmoty-o-vikendu-mirne-vzrostou/2915416 (read 2026-12-19T17:53Z)
- https://www.ceskenoviny.cz/zpravy/orlen-unipetrol-obnovil-provoz-vydejnich-terminalu-zasobovani-pump-je-plynule/2917114 (read 2026-12-19T17:53Z)
- https://www.ceskenoviny.cz/zpravy/pohonne-hmoty-v-cesku-v-uplynulem-tydnu-zlevnily-nafta-v-prumeru-temer-o-dve-kc/2916980 (read 2026-12-19T17:54Z; second attempt connection reset)
- data/dossiers/2026-12-19/cz-fuel-diesel-19.md, data/dossiers/2026-12-18/cz-fuel-diesel-18.md, data/dossiers/2026-12-12/cz-fuel-diesel-12.md (earlier caps, regulation text)
- Unreachable: www.ceskenoviny.cz/ front page (connection reset); some ceskenoviny.cz articles intermittently (connection reset).
