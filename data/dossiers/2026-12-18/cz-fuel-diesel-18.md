# cz-fuel-diesel-18

- **Claim:** The maximum retail price of diesel (B7) that the Czech Finance Ministry sets on Thursday 17 December 2026 for Friday 18 December 2026 is … CZK per litre.
- **Criterion:** The value is the diesel ("b) nafty", B7) maximum price in CZK per litre including VAT declared in the Finance Ministry's Cenový věstník (sdělení) issued on Thu 17 Dec 2026 under government regulation 231/2026 Sb. for 18 Dec 2026, as printed there, or as given on mf.gov.cz or reported by ČTK. If the ministry issues no such notice by 23:59 on 17 Dec 2026 (Europe/Prague), the claim has no value. A notice issued but not yet readable leaves the claim pending.
- **Derived claim (cz-fuel-diesel-lower-18):** that figure is lower than CZK 40.62 per litre, the cap valid on Wed 16 Dec (YES at 40.61 or lower).
- **Event window:** 2026-12-17T00:00:00+01:00 to 2026-12-17T23:59:00+01:00 (Europe/Prague); notice expected about 14:00, ČTK report about 14:15
- **Deadline for evidence:** 2026-12-17T20:00:00+01:00; resolves by 2026-12-19T05:00:00+01:00
- **Written at:** 2026-12-15T19:00+01:00. Read times as stated (UTC).

## Schedule
- Regulation 231/2026 Sb. § 2(4): caps published "každý pracovní den … v Cenovém věstníku pro následující den" (see data/dossiers/2026-12-15/cz-fuel-diesel-15.md); věstník 146 itself cites "§ 2 odst. 4 nařízení vlády č. 231/2026 Sb., kterým se vydává cenový výměr regulující ceny některých pohonných hmot pro období od 1. prosince 2026 až 31. prosince 2026". Thu 17 Dec is a working day; its notice sets the cap for Fri 18 Dec only (Friday's notice covers the weekend).
- MF page — https://mf.gov.cz/cs/kontrola-a-regulace/cenova-regulace-a-kontrola/maximalni-pripustne-ceny-benzinu-a-nafty (updated 15.12.2026 14:00, read 2026-12-15T17:53:57Z): "Termín stanovení: 15. prosince 2026 ve 14:00 formou sdělení Ministerstva financí Účinnost: 16. prosince 2026 od 0:00 do 24:00 na celém území ČR"; "platí od 1. do 31. prosince 2026 opětovná regulace cen pohonných hmot a snížená spotřební daň z nafty".
- Publication times of December notices: all on the day, 13:04–13:33 GMT except 136 (1 Dec, 19:49 CET) (previous dossiers); věstník 146 PDF last-modified "Tue, 15 Dec 2026 13:08:17 GMT" (HTTP header, read 2026-12-15T17:54:07Z).
- HORIZON: at writing (Tue 15 Dec evening) the last known cap is 40.62 (věstník 146, valid Wed 16 Dec). Wednesday's notice (cap for Thu 17 Dec, ~14:00 on 16 Dec) is not yet known, so this forecast is TWO notices ahead. If the editor runs after 14:00 Wednesday, update the centre to Wednesday's figure.

## How the cap is set (primary source)
- Cap = (I + 2.50 CZK/l) × 1.21, rounded to haléře; I = mean of four three-day averages: wholesale offers of ČEPRO, MOL, ORLEN Unipetrol for the day of the notice and the two preceding working days, and Platts diesel (+costs, incl. excise) for the three preceding working days (MF page: "Průměr velkoobchodních denních indexů ČEPRO, ORLEN a MOL a denní kotace burzovní organizace Platts (vč. platné spotřební daně) + 2,50 Kč/l marže + DPH"). Check on věstník 146: mean of 31.33, 31.17, 31.165, 30.63 = 31.07375; (31.07375 + 2.50) × 1.21 = 40.624 → 40.62 (own arithmetic).
- Inputs of Thursday's notice: offers of Tue 15, Wed 16, Thu 17 Dec; Platts of Mon 14, Tue 15, Wed 16 Dec. Versus věstník 146 (offers 11, 14, 15; Platts 10, 11, 14): two of three daily values replaced in every column, so each column moves by two thirds of (mean incoming − mean outgoing). Leaving the Platts column: Thu 10 Dec (before Brent's drop) and Fri 11 Dec (the day of the drop); Mon 14 Dec stays. Leaving the offer columns: Fri 11 and Mon 14 Dec.
- Věstník 146 footnote: Platts is converted with ČNB exchange rates for USD and EUR "účinné ke dni kotace" — a weaker koruna against the dollar raises the Platts column.
- Margin and reduced diesel excise fixed to 31 Dec.

## Facts
- Věstník 146 of Tue 15 Dec, cap for 16 Dec — https://mf.gov.cz/assets/attachments/2026-12-15_Cenovy-vestnik-146-2026.pdf (last-modified 2026-12-15 13:08 GMT, read 2026-12-15T17:54Z): "b) nafty … 40,62 Kč s DPH / litr"; petrol "39,13 Kč s DPH / litr"; diesel columns "Motorová nafta 31,33 31,17 31165,00 30,63 31,07" (ČEPRO / MOLIN / UIC per 1000 l / Platts + costs / mean); petrol columns "Benzin BA95 30,08 29,92 29916,67 29,45 29,84".
- Column changes věstník 145 → 146 (diesel, CZK/l excl. VAT): ČEPRO 31.70 → 31.33 (−0.37), MOLIN 31.40 → 31.17 (−0.23), UIC 31.403 → 31.165 (−0.238), Platts 30.97 → 30.63 (−0.34); mean 31.37 → 31.07 (own arithmetic from the two věstníky). The Platts change implies Platts of Mon 14 Dec about 1.02 below Platts of Wed 9 Dec (3 × −0.34, own arithmetic); the step before implied Fri 11 Dec about 0.96 below Tue 8 Dec.
- ČTK — https://www.ceskenoviny.cz/zpravy/cenove-stropy-na-paliva-ve-stredu-opet-klesnou-benzin-se-priblizi-39-kcl/2915416 (published 2026-12-15 14:15, read 2026-12-15T17:55:56Z): "Maximální cena nafty se sníží o 36 haléřů na 40,62 koruny za litr. Litr benzinu pak řidiči natankují nejvýše za 39,13 koruny, tedy o 23 haléřů levněji než dnes"; "Maximální ceny bude stát určovat minimálně do konce roku."; "Na začátku října byl cenový strop na naftu 48,72 Kč/l".
- The ten most recent notices, diesel (petrol), CZK/l incl. VAT: 3 Dec 43.11 (38.68) — 137; 4 Dec 43.17 (38.91) — 138; 5–7 Dec 43.20 (39.29) — 139; 8 Dec 42.82 (39.40) — 140; 9 Dec 42.28 (39.46) — 141; 10 Dec 41.87 (39.41) — 142; 11 Dec 41.59 (39.47) — 143; 12–14 Dec 41.37 (39.50) — 144; 15 Dec 40.98 (39.36) — 145; 16 Dec **40.62** (39.13) — 146. (137–145 from data/dossiers/2026-12-15/cz-fuel-diesel-15.md and data/dossiers/2026-12-17/cz-fuel-diesel-17.md; 146 read today.) Seven falls in a row since 43.20: −0.38, −0.54, −0.41, −0.28, −0.22, −0.39, −0.36.
- Background, oil — kurzy.cz midday note https://zpravy.kurzy.cz/885835-12-h-evropa-vcetne-bcpp-klesa-nedari-se-bankam-meny-nejiste-ropa-klesa-k-83-usd-zlato-se/ (published 2026-12-15 12:11, read 2026-12-15T17:55:57Z), headline: "ropa klesá k 83 USD". ČTK on 11 Dec (https://www.ceskenoviny.cz/zpravy/ceny-ropy-se-propadly-nejnize-od-srpna-brent-ztraci-temer-pet-procent/2914059, published 2026-12-11 09:19, per previous dossiers; still on the ČTK front listing read 2026-12-15T17:54Z): Brent about −5 %, "pod 86 dolarů za barel", lowest since August.
- Background, koruna — kurzy.cz comment https://zpravy.kurzy.cz/885921-koruna-zustava-u-24-50-czk-eur-komentar/ (published 2026-12-15 17:03, read 2026-12-15T17:55:59Z): "Česká koruna se obchodovala poblíž 24,50 CZK/EUR"; "Eurodolarový pár se po celý den obchodoval poblíž 1,075 USD/EUR"; ECB and ČNB decide on rates on Thursday. kurzy.cz USD history page https://www.kurzy.cz/kurzy-men/historie/USD-americky-dolar/ (read 2026-12-15T17:56Z): "Minimum za období 20.291 (28.1.2026), maximum za období 22.815 (15.12.2026)" — the page lists 15 Dec as the day of the dollar's highest rate (CZK 22.815) of its listed period.
- MF page (read 2026-12-15T17:53:57Z): "ceny ropy Brent, benzinu i motorové nafty v posledních týdnech vykazují klesající trend. K poklesu přispívá zejména obnovení části dodávek, růst zásob v USA a výhled přebytku nabídky ropy."
- ČTK front listing (https://www.ceskenoviny.cz/, read 2026-12-15T17:54:30Z): no oil-price story newer than 11 Dec 09:19 besides the cap story of 15 Dec 14:15. The economy listing https://www.ceskenoviny.cz/ekonomika/ was unreachable (connection reset).
- Our earlier claims: cz-fuel-diesel-15 (cap for 15 Dec) = 40.98 per věstník 145 (range 40.098–42.168; inside), cz-fuel-diesel-lower-15 met; cz-fuel-diesel-16 (cap for 16 Dec) = 40.62 per věstník 146 (range 39.524–42.016; inside), cz-fuel-diesel-lower-16 (below 41.37) met. Resolution files may still say pending.

## Number forecast inputs
- Consensus: none exists. Reference: persistence 40.62, plus the recent drift (mean one-step change −0.254, n = 18; last seven steps mean −0.369) and the further fall of oil reported at midday on 15 Dec, against a dollar at its period high in koruna terms. Centre chosen 40.00 (≈ two steps of −0.31; the two-step mean −0.478 would give 40.14, the last-seven drift 39.88).
- Scale: `node scripts/refdata/series.mjs scale mf-maximum-daily-retail-price-of-diesel-b7-valid-on-28-oct-2` (run 2026-12-15T17:54:34Z) → {"basis":"series","scale":0.5033,"n":11} for one step. Two steps: sd 0.60 used, as in the previous dossiers (two-step realised sd 0.494, rms 0.677, n = 17, below).
- `node scripts/refdata/models.mjs quantiles 40 0.6 1.6` → q10 38.7697, q50 40.00, q90 41.2303.

## Base rate
- One-step changes of the diesel cap, věstníky 127–146 (n = 18): lower in 12; mean −0.254, sd 0.266 (own count, adding 146 to the list in data/dossiers/2026-12-15/cz-fuel-diesel-15.md).
- Two-step changes over the same notices (n = 17): lower in 12 of 17 (0.706): −1.19, −0.99, −0.94, −0.82, −0.34, +0.25, +0.27, +0.14, +0.17, +0.09, −0.35, −0.92, −0.95, −0.69, −0.50, −0.61, −0.75; mean −0.478, sd 0.494 (own count).
- Own record: diesel ranges in this case held the figure 8 of 8 resolved times, 10 of 10 counting cz-fuel-diesel-15 (40.98) and cz-fuel-diesel-16 (40.62), per věstníky 145 and 146.

## Case record
## Case record: cz-fuel-price-caps
Earlier claims of this running story in our editions, oldest first (17; 6 still pending). Outcomes are from data/resolutions.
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
- edition 2026-12-17 (events of 2026-12-16), cz-fuel-diesel-17: Diesel price cap for Thursday 17 Dec (CZK/l) — pending
- edition 2026-12-17 (events of 2026-12-16), cz-fuel-diesel-lower-17: Thursday's diesel cap below Tuesday's 40.98 — pending
Same question asked before (cz-fuel-diesel, matched by claim id: check that the earlier claims ask the same thing, thresholds included): happened 0 of 1 times (fewer than ten cases: a hint, not a rate).


(Note: the "same question" match is the interval claim cz-fuel-diesel-12, not a threshold claim; it is not comparable. Věstníky 145 and 146 give 40.98 and 40.62 for the claims of the 15 and 16 Dec editions still listed as pending.)

## Schedule slip
- `node scripts/refdata/slip.mjs other-scheduled`: rate 0.074 [estimate] (15/203; run 2026-12-15T17:54:34Z). Every working-day notice in December was issued on the day, věstník 146 included. The MF page says the public-administration portal is still down after the cyber attack, "Tato skutečnost nemá vliv na platnost sdělení, které je v cenovém věstníku zveřejněno na webových stránkách a sociálních sítích Ministerstva financí."

## Risks
- Two-step horizon: Wednesday's and Thursday's wholesale offers and Tuesday/Wednesday Platts are unknown; an oil rebound would stop the fall.
- The Friday 11 Dec drop day leaves the Platts window; if quotations since Monday are flat, the Platts column falls only by what Monday to Wednesday lie below 10–11 Dec. A weaker koruna against the dollar works against the fall.
- The falls are uneven (−0.22 to −0.54 over the last seven steps); a flat step is possible.
- A government change to the regulation (none announced).
- Late notice close to 20:00 evidence time.

## Sources
- https://mf.gov.cz/cs/kontrola-a-regulace/cenova-regulace-a-kontrola/maximalni-pripustne-ceny-benzinu-a-nafty (read 2026-12-15T17:53Z)
- https://mf.gov.cz/assets/attachments/2026-12-15_Cenovy-vestnik-146-2026.pdf (read 2026-12-15T17:54Z)
- https://mf.gov.cz/assets/attachments/2026-12-14_Cenovy-vestnik-145-2026.pdf (per previous dossier)
- https://www.ceskenoviny.cz/ (read 2026-12-15T17:54Z)
- https://www.ceskenoviny.cz/zpravy/cenove-stropy-na-paliva-ve-stredu-opet-klesnou-benzin-se-priblizi-39-kcl/2915416 (read 2026-12-15T17:55Z)
- https://www.ceskenoviny.cz/zpravy/ceny-ropy-se-propadly-nejnize-od-srpna-brent-ztraci-temer-pet-procent/2914059 (per previous dossier)
- https://www.kurzy.cz/zpravy/ (read 2026-12-15T17:54Z)
- https://zpravy.kurzy.cz/885835-12-h-evropa-vcetne-bcpp-klesa-nedari-se-bankam-meny-nejiste-ropa-klesa-k-83-usd-zlato-se/ (read 2026-12-15T17:55Z)
- https://zpravy.kurzy.cz/885921-koruna-zustava-u-24-50-czk-eur-komentar/ (read 2026-12-15T17:55Z)
- https://www.kurzy.cz/kurzy-men/historie/USD-americky-dolar/ (read 2026-12-15T17:56Z)
- Unreachable: https://www.ceskenoviny.cz/ekonomika/ (connection reset, 2026-12-15T17:53Z)
- data/dossiers/2026-12-17/cz-fuel-diesel-17.md, data/dossiers/2026-12-16/cz-fuel-diesel-16.md, data/dossiers/2026-12-15/cz-fuel-diesel-15.md (earlier caps list)
