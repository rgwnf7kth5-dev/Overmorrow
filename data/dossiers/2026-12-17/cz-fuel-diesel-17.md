# cz-fuel-diesel-17

- **Claim:** The maximum retail price of diesel (B7) that the Czech Finance Ministry sets on Wednesday 16 December 2026 for Thursday 17 December 2026 is … CZK per litre.
- **Criterion:** The value is the diesel ("b) nafty", B7) maximum price in CZK per litre including VAT declared in the Finance Ministry's Cenový věstník (sdělení) issued on Wed 16 Dec 2026 under government regulation 231/2026 Sb. for 17 Dec 2026, as printed there, or as given on mf.gov.cz or reported by ČTK. If the ministry issues no such notice by 23:59 on 16 Dec 2026 (Europe/Prague), the claim has no value. A notice issued but not yet readable leaves the claim pending.
- **Derived claim (cz-fuel-diesel-lower-17):** that figure is lower than CZK 40.98 per litre, the cap valid on Tue 15 Dec (YES at 40.97 or lower).
- **Event window:** 2026-12-16T00:00:00+01:00 to 2026-12-16T23:59:00+01:00 (Europe/Prague); notice expected about 14:00
- **Deadline for evidence:** 2026-12-16T20:00:00+01:00; resolves by 2026-12-18T05:00:00+01:00
- **Written at:** 2026-12-14T19:05+01:00. Read times as stated (UTC).

## Schedule
- Regulation 231/2026 Sb. § 2(4): caps published "každý pracovní den … v Cenovém věstníku pro následující den" (see data/dossiers/2026-12-15/cz-fuel-diesel-15.md). Wed 16 Dec is a working day; its notice sets the cap for Thu 17 Dec.
- MF page — https://mf.gov.cz/cs/kontrola-a-regulace/cenova-regulace-a-kontrola/maximalni-pripustne-ceny-benzinu-a-nafty (updated 14.12.2026 14:00, read 2026-12-14T17:57:32Z): "Termín stanovení: 14. prosince 2026 ve 14:00 formou sdělení Ministerstva financí Účinnost: 15. prosince 2026 od 0:00 do 24:00 na celém území ČR"; "platí od 1. do 31. prosince 2026 opětovná regulace cen pohonných hmot a snížená spotřební daň z nafty".
- Publication times of December notices: all on the day, 13:04–13:33 GMT except 136 (1 Dec, 19:49 CET) (previous dossiers); věstník 145 PDF last-modified "Mon, 14 Dec 2026 13:30:40 GMT" (HTTP header, read 2026-12-14T17:58:08Z).
- HORIZON: at writing (Mon 14 Dec evening) the last known cap is 40.98 (věstník 145, valid Tue 15 Dec). Tuesday's notice (cap for Wed 16 Dec, ~14:00 on 15 Dec) is not yet known, so this forecast is TWO notices ahead. If the editor runs after 14:00 Tuesday, update the centre to Tuesday's figure.

## How the cap is set (primary source)
- Cap = (I + 2.50 CZK/l) × 1.21, rounded down to haléře; I = mean of four three-day averages: wholesale offers of ČEPRO, MOL, ORLEN Unipetrol for the day of the notice and the two preceding working days, and Platts diesel (+costs, incl. excise) for the three preceding working days (MF page: "Průměr velkoobchodních denních indexů ČEPRO, ORLEN a MOL a denní kotace burzovní organizace Platts (vč. platné spotřební daně) + 2,50 Kč/l marže + DPH"). Check on věstník 145: (31.37 + 2.50) × 1.21 = 40.98.
- Inputs of Wednesday's notice: offers of Mon 14, Tue 15, Wed 16 Dec; Platts of Fri 11, Mon 14, Tue 15 Dec. Versus věstník 145 (offers 10, 11, 14; Platts 9, 10, 11): two of three daily values replaced in every column, so each column moves by two thirds of (mean incoming − mean outgoing). Friday 11 Dec (the day of Brent's drop) stays in the Platts column; the outgoing Platts days 9 and 10 Dec are from before the drop.
- Margin and reduced diesel excise fixed to 31 Dec.

## Facts
- Věstník 145 of Mon 14 Dec, cap for 15 Dec — https://mf.gov.cz/assets/attachments/2026-12-14_Cenovy-vestnik-145-2026.pdf (page https://mf.gov.cz/cs/kontrola-a-regulace/cenova-regulace-a-kontrola/cenovy-vestnik/2026/cenovy-vestnik-145-2026-66227 dated "14.12.2026 14:00"; PDF read 2026-12-14T17:58Z): "b) nafty … 40,98 Kč s DPH / litr"; petrol "39,36 Kč s DPH / litr"; diesel columns "Motorová nafta 31,70 31,40 31403,00 30,97 31,37" (ČEPRO / MOLIN / UIC per 1000 l / Platts + costs / mean).
- Column changes věstník 144 → 145 (diesel, CZK/l excl. VAT): ČEPRO 32.05 → 31.70 (−0.35), MOLIN 31.72 → 31.40 (−0.32), UIC 31.721 → 31.403 (−0.318), Platts 31.29 → 30.97 (−0.32); mean 31.69 → 31.37 (own arithmetic from the two věstníky). The Platts change implies Platts of Fri 11 Dec about 0.96 below Platts of Tue 8 Dec (3 × −0.32, own arithmetic).
- ČTK — https://www.ceskenoviny.cz/zpravy/cenove-stropy-na-paliva-v-utery-klesnou-nafta-bude-po-delsi-dobe-pod-41-kc/2915416 (published 2026-12-14 14:15, read 2026-12-14T17:58:17Z): "Maximální cena nafty bude po delší době pod 41 korunami, oproti dnešku klesne o 39 haléřů na 40,98 koruny za litr"; "Zastaví se také prosincové zdražování benzinu, který zlevní o 14 haléřů na 39,36 koruny za litr"; "Maximální ceny bude stát určovat minimálně do konce roku."
- ČTK — https://www.ceskenoviny.cz/zpravy/ceny-ropy-se-propadly-nejnize-od-srpna-brent-ztraci-temer-pet-procent/2914059 (published 2026-12-11 09:19, read 2026-12-12T17:54Z per previous dossier; still listed on https://www.ceskenoviny.cz/ekonomika/ read 2026-12-14T17:58Z): Brent about −5 %, "pod 86 dolarů za barel", lowest since August.
- MF page (read 2026-12-14T17:57:32Z): "ceny ropy Brent, benzinu i motorové nafty v posledních týdnech vykazují klesající trend. K poklesu přispívá zejména obnovení části dodávek, růst zásob v USA a výhled přebytku nabídky ropy."
- No newer oil or diesel report on ČTK's economy listing after 11 Dec 09:19 other than the cap story of 14 Dec 14:15 (listing read 2026-12-14T17:58Z); Monday's oil price action is not reported there.
- Diesel caps since 5 Dec: 43.20 → 42.82 → 42.28 → 41.87 → 41.59 → 41.37 → 40.98 (six falls in a row: −0.38, −0.54, −0.41, −0.28, −0.22, −0.39). Our earlier claim cz-fuel-diesel-15 (cap for 15 Dec) is therefore measurable at 40.98 per věstník 145 (range 40.098–42.168; inside), and cz-fuel-diesel-lower-15 (below 41.37) is met; resolution files may still say pending.

## Number forecast inputs
- Consensus: none exists. Reference: persistence 40.98, plus the recent drift (mean one-step change −0.248, n = 17; last six steps mean −0.37) and the Platts days of 9–10 Dec (before the Friday oil drop) leaving the window. Centre chosen 40.40 (≈ two steps of −0.29; two-step mean −0.461 would give 40.52, last-six drift would give 40.24).
- Scale: `node scripts/refdata/series.mjs scale mf-maximum-daily-retail-price-of-diesel-b7-valid-on-28-oct-2` (run 2026-12-14T17:58Z) → {"basis":"series","scale":0.5033,"n":11} for one step. Two steps: sd 0.60 used, as in the previous dossier (two-step realised sd 0.505, n = 16, below).
- `node scripts/refdata/models.mjs quantiles 40.4 0.6 1.6` → q10 39.1697, q50 40.40, q90 41.6303.

## Base rate
- One-step changes of the diesel cap, věstníky 127–145 (n = 17): lower in 11 (own count, adding 145 to the list in data/dossiers/2026-12-15/cz-fuel-diesel-15.md).
- Two-step changes over the same notices (n = 16): lower in 11 of 16: −1.19, −0.99, −0.94, −0.82, −0.34, +0.25, +0.27, +0.14, +0.17, +0.09, −0.35, −0.92, −0.95, −0.69, −0.50, −0.61; mean −0.461, sd 0.505 (own count).
- Own record: diesel ranges in this case held the figure 8 of 8 resolved times, 9 of 9 counting cz-fuel-diesel-15 (40.98 inside 40.098–42.168, per věstník 145).

## Case record
## Case record: cz-fuel-price-caps
Earlier claims of this running story in our editions, oldest first (15; 4 still pending). Outcomes are from data/resolutions.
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
- edition 2026-12-15 (events of 2026-12-14), cz-fuel-diesel-15: Diesel price cap for Tuesday — pending
- edition 2026-12-15 (events of 2026-12-14), cz-fuel-diesel-lower-15: Tuesday's diesel cap below the weekend's — pending
- edition 2026-12-16 (events of 2026-12-15), cz-fuel-diesel-16: Diesel price cap for Wednesday 16 Dec (CZK/l) — pending
- edition 2026-12-16 (events of 2026-12-15), cz-fuel-diesel-lower-16: Wednesday's diesel cap below the weekend's 41.37 — pending
Same question asked before (cz-fuel-diesel, matched by claim id: check that the earlier claims ask the same thing, thresholds included): happened 0 of 1 times (fewer than ten cases: a hint, not a rate).

(Note: the "same question" match is the interval claim cz-fuel-diesel-12, not a threshold claim; it is not comparable.)

## Schedule slip
- `node scripts/refdata/slip.mjs other-scheduled`: rate 0.074 [estimate] (15/201; run 2026-12-14T17:58Z). Every working-day notice in December was issued on the day, věstník 145 included. The MF page says the public-administration portal is still down after the cyber attack, "Tato skutečnost nemá vliv na platnost sdělení, které je v cenovém věstníku zveřejněno na webových stránkách a sociálních sítích Ministerstva financí."

## Risks
- Two-step horizon: Tuesday's and Wednesday's wholesale offers and Monday/Tuesday Platts are unknown; an oil rebound after Friday's drop would stop the fall.
- The falls are uneven (−0.28, −0.22, then −0.39); a flat step is possible once the Friday drop is fully in the window.
- A government change to the regulation (none announced).
- Late notice close to 20:00 evidence time.

## Sources
- https://mf.gov.cz/cs/kontrola-a-regulace/cenova-regulace-a-kontrola/maximalni-pripustne-ceny-benzinu-a-nafty (read 2026-12-14T17:57Z)
- https://mf.gov.cz/cs/kontrola-a-regulace/cenova-regulace-a-kontrola/cenovy-vestnik/2026/cenovy-vestnik-145-2026-66227 (read 2026-12-14T17:57Z)
- https://mf.gov.cz/assets/attachments/2026-12-14_Cenovy-vestnik-145-2026.pdf (read 2026-12-14T17:58Z)
- https://mf.gov.cz/assets/attachments/2026-12-11_Cenovy-vestnik-144-2026.pdf (per previous dossier)
- https://www.ceskenoviny.cz/ekonomika/ (read 2026-12-14T17:58Z)
- https://www.ceskenoviny.cz/zpravy/cenove-stropy-na-paliva-v-utery-klesnou-nafta-bude-po-delsi-dobe-pod-41-kc/2915416 (read 2026-12-14T17:58Z)
- https://www.ceskenoviny.cz/zpravy/ceny-ropy-se-propadly-nejnize-od-srpna-brent-ztraci-temer-pet-procent/2914059 (per previous dossier)
- data/dossiers/2026-12-16/cz-fuel-diesel-16.md, data/dossiers/2026-12-15/cz-fuel-diesel-15.md (earlier caps list)
