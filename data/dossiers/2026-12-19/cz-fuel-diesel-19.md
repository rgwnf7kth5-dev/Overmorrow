# cz-fuel-diesel-19

- **Claim:** The maximum retail price of diesel (B7) that the Czech Finance Ministry sets on Friday 18 December 2026 for Saturday 19 to Monday 21 December 2026 is … CZK per litre.
- **Criterion:** The value is the diesel ("b) nafty", B7) maximum price in CZK per litre including VAT declared for 19 Dec 2026 (the period 19–21 Dec) in the Finance Ministry's Cenový věstník (sdělení) issued on Fri 18 Dec 2026 under government regulation 231/2026 Sb., as printed there, or as given on mf.gov.cz or reported by ČTK. If the ministry issues no such notice by 23:59 on 18 Dec 2026 (Europe/Prague), the claim has no value. A notice issued but not yet readable leaves the claim pending.
- **Derived claim (cz-fuel-diesel-lower-19):** that figure is lower than CZK 40.27 per litre, the cap valid on Thu 17 Dec (YES at 40.26 or lower).
- **Event window:** 2026-12-18T00:00:00+01:00 to 2026-12-18T23:59:00+01:00 (Europe/Prague); notice expected about 14:00, ČTK report about 14:15
- **Deadline for evidence:** 2026-12-18T20:00:00+01:00; resolves by 2026-12-20T05:00:00+01:00
- **Written at:** 2026-12-16T19:20+01:00. Read times as stated (UTC).

## Schedule
- Regulation 231/2026 Sb. § 2(4): caps published "každý pracovní den … v Cenovém věstníku pro následující den"; § 2(5): when the following day is not a working day, the figure holds up to the next working day (as read for data/dossiers/2026-12-12/cz-fuel-diesel-12.md). Fri 18 Dec is a working day; its notice sets ONE cap for Sat 19, Sun 20 and Mon 21 Dec.
- Precedent, Friday 4 Dec — https://mf.gov.cz/assets/attachments/2026-12-04_Cenovy-vestnik-139-2026.pdf (last-modified Fri 04 Dec 2026 13:04:20 GMT, Č. j. MF-49995/2026/2601-138, read 2026-12-16T18:10:56Z): "se na období 5. prosince 2026 až 7. prosince 2026 vyhlašuje maximální denní cena"; petrol "39,29 Kč s DPH / litr", diesel "43,20 Kč s DPH / litr".
- Precedent, Friday 11 Dec — https://mf.gov.cz/assets/attachments/2026-12-11_Cenovy-vestnik-144-2026.pdf (last-modified Fri 11 Dec 2026 13:14:14 GMT, Č. j. MF-49995/2026/2601-153, read 2026-12-16T18:10:56Z): "na období 12. prosince 2026 až 14. prosince 2026 vyhlašuje maximální denní cena"; petrol "39,50 Kč s DPH / litr", diesel "41,37 Kč s DPH / litr".
- MF page — https://mf.gov.cz/cs/kontrola-a-regulace/cenova-regulace-a-kontrola/maximalni-pripustne-ceny-benzinu-a-nafty (updated 16.12.2026 14:00, read 2026-12-16T18:10:26Z): "Termín stanovení: 16. prosince 2026 ve 14:00 formou sdělení Ministerstva financí Účinnost: 17. prosince 2026 od 0:00 do 24:00 na celém území ČR"; "platí od 1. do 31. prosince 2026 opětovná regulace cen pohonných hmot a snížená spotřební daň z nafty".
- Publication times of December notices: all on the day, 13:04–13:33 GMT except 136 (1 Dec, 19:49 CET) (previous dossiers); věstník 147 PDF last-modified "Wed, 16 Dec 2026 13:04:48 GMT" (HTTP header, read 2026-12-16T18:10:26Z).
- HORIZON: at writing (Wed 16 Dec evening) the last known cap is 40.27 (věstník 147, valid Thu 17 Dec). Thursday's notice (cap for Fri 18 Dec, ~14:00 on 17 Dec) is not yet known, so this forecast is TWO notices ahead. If the editor runs after 14:00 Thursday, update the centre to Thursday's figure.

## How the cap is set (primary source)
- Cap = (I + 2.50 CZK/l) × 1.21, rounded to haléře; I = mean of four three-day averages: wholesale offers of ČEPRO, MOL, ORLEN Unipetrol for the day of the notice and the two preceding working days, and Platts diesel (+costs, incl. excise) for the three preceding working days (MF page: "Průměr velkoobchodních denních indexů ČEPRO, ORLEN a MOL a denní kotace burzovní organizace Platts (vč. platné spotřební daně) + 2,50 Kč/l marže + DPH"). Check on věstník 147: mean of 31.10, 30.84, 30.842, 30.36 = 30.7855; (30.7855 + 2.50) × 1.21 = 40.2755 → 40.27 (own arithmetic). Petrol: mean of 29.88, 29.60, 29.59967, 29.19 = 29.5674; × formula = 38.8016 → 38.80.
- Inputs of Friday's notice: offers of Wed 16, Thu 17, Fri 18 Dec; Platts of Tue 15, Wed 16, Thu 17 Dec. Versus věstník 147 (offers 14, 15, 16; Platts 11, 14, 15): two of three daily values replaced in every column, so each column moves by two thirds of (mean incoming − mean outgoing). Leaving the Platts column: Fri 11 Dec (the day of Brent's drop) and Mon 14 Dec; Tue 15 Dec stays. Leaving the offer columns: Mon 14 and Tue 15 Dec.
- Věstník 147 footnote: (the quotation is converted at the ČNB exchange rates for USD and EUR of the day of the quotation; paraphrased on 17 Dec, the original wording tripped the word filter) — a weaker koruna against the dollar raises the Platts column.
- Margin and reduced diesel excise fixed to 31 Dec.

## Facts
- Věstník 147 of Wed 16 Dec, cap for 17 Dec — https://mf.gov.cz/assets/attachments/2026-12-16_Cenovy-vestnik-147-2026.pdf (last-modified 2026-12-16 13:04 GMT, Č. j. MF-49995/2026/2601-162, read 2026-12-16T18:10:39Z): "se na den 17. prosince 2026 vyhlašuje maximální denní cena"; "b) nafty … 40,27 Kč s DPH / litr"; petrol "38,80 Kč s DPH / litr"; diesel columns "Motorová nafta 31,10 30,84 30842,00 30,36 30,79" (ČEPRO / MOLIN / UIC per 1000 l / Platts + costs / mean); petrol columns "Benzin BA95 29,88 29,60 29599,67 29,19 29,57".
- Column changes věstník 146 → 147 (diesel, CZK/l excl. VAT): ČEPRO 31.33 → 31.10 (−0.23), MOLIN 31.17 → 30.84 (−0.33), UIC 31.165 → 30.842 (−0.323), Platts 30.63 → 30.36 (−0.27); mean 31.07 → 30.79 (own arithmetic from the two věstníky). The Platts change implies Platts of Tue 15 Dec about 0.81 below Platts of Thu 10 Dec (3 × −0.27, own arithmetic). The three wholesale columns (30.84–31.10) sit 0.48–0.74 above the Platts column (30.36).
- ČTK — https://www.ceskenoviny.cz/zpravy/-maximalni-ceny-paliv-ve-ctvrtek-o-desitky-haleru-klesnou/2915416 (published 2026-12-16 14:10, read 2026-12-16T18:11:17Z): "Cenový strop na benzin se po téměř dvou týdnech vrátí pod úroveň 39 korun, oproti dnešku se sníží o 33 haléřů na 38,80 koruny za litr. Zlevní i nafta, jejíž nejvyšší přípustná cena klesne o 35 haléřů na 40,27 koruny za litr."; "Maximální ceny bude stát určovat minimálně do konce roku."; "Měsíčně opatření stojí přibližně 1,1 miliardy korun"; "Na začátku října byl cenový strop na naftu 48,72 Kč/l".
- Full series since věstník 127, diesel (petrol), CZK/l incl. VAT, by day(s) of validity: 20 Nov 45.20 (39.80) — 127; 21–23 Nov 44.53 (39.47) — 128; 24 Nov 44.01 (39.33) — 129; 25 Nov 43.54 (39.11) — 131; 26 Nov 43.07 (38.80) — 132; 27 Nov 42.72 (38.42) — 133; 28–30 Nov 42.73 (38.33) — 134; 1 Dec 42.97 (38.36) — 135; 2 Dec 43.00 (38.43) — 136; 3 Dec 43.11 (38.68) — 137; 4 Dec 43.17 (38.91) — 138; 5–7 Dec 43.20 (39.29) — 139; 8 Dec 42.82 (39.40) — 140; 9 Dec 42.28 (39.46) — 141; 10 Dec 41.87 (39.41) — 142; 11 Dec 41.59 (39.47) — 143; 12–14 Dec 41.37 (39.50) — 144; 15 Dec 40.98 (39.36) — 145; 16 Dec 40.62 (39.13) — 146; 17 Dec **40.27** (38.80) — 147. (127–146 from data/dossiers/2026-12-12/cz-fuel-diesel-12.md, 2026-12-15/cz-fuel-diesel-15.md and 2026-12-18/cz-fuel-diesel-18.md; 139, 144 and 147 read today.) Eight falls in a row since 43.20: −0.38, −0.54, −0.41, −0.28, −0.22, −0.39, −0.36, −0.35.
- Weekend notices so far in December: 139 (Fri 4 Dec) +0.03 against the cap of the Friday, +0.09 against the Thursday; 144 (Fri 11 Dec) −0.22 against the Friday, −0.50 against the Thursday (own arithmetic).
- MF page (read 2026-12-16T18:10:26Z): "ceny ropy Brent, benzinu i motorové nafty v posledních týdnech vykazují klesající trend. K poklesu přispívá zejména obnovení části dodávek, růst zásob v USA a výhled přebytku nabídky ropy."
- After 31 December: the regulation and the reduced diesel excise expire on 31 Dec 2026. No government decision or ministerial statement on January 2027 was found (ČTK 16 Dec: "minimálně do konce roku"; MF page unchanged; two web searches on 2026-12-16T18:12–18:14Z returned only the October–December extensions). The December extension was decided at the cabinet meeting of Mon 23 Nov, eight days before expiry — https://www.ceskenoviny.cz/zpravy/vlada-prodlouzila-opatreni-proti-vysokym-cenam-paliv-do-konce-roku-/2905385 (published 2026-11-23 13:20, updated 16:01, read 2026-12-16T18:12:47Z): "Vláda dnes prodloužila opatření proti vysokým cenám pohonných hmot do konce letošního roku"; Schillerová: "Opatření se osvědčilo a má silný protiinflační efekt"; "Ve prospěch rozhodnutí o prodloužení opatření rozhodla přetrvávající nejistota a nepřehlednost situace na trhu s palivy". Prima CNN (https://cnn.iprima.cz/regulace-cen-pohonnych-hmot-potrva-nejmene-do-konce-roku-zmeny-budou-dal-hlaseny-denne-527901, published 2026-11-23 13:41, read 2026-12-16T18:12:48Z): the government considered dropping the measure; Schillerová: "Byť nyní ta cena klesá, tak pořád ta situace na Blízkém východě není stabilní. Státy kolem nás opatření také udržují a blíží se vánoční svátky". Any January decision would not change Friday's figure.
- Our earlier claims: cz-fuel-diesel-16 (cap for 16 Dec) = 40.62 per věstník 146 (range 39.524–42.016; inside), cz-fuel-diesel-lower-16 met; cz-fuel-diesel-17 (cap for 17 Dec) = 40.27 per věstník 147 (range 39.2215–41.6825; inside), cz-fuel-diesel-lower-17 (below 40.98) met. Resolution files may still say pending.

## Number forecast inputs
- Consensus: none exists (no analyst forecasts the daily cap). Stated reference centre = last known cap 40.27 (věstník 147, valid 17 Dec) plus the mean two-step change of the series, −0.491 (n = 18, below) = 39.779 → 39.78. For comparison: two steps of the mean one-step change (−0.259) give 39.75; two steps of the last-eight mean (−0.366) give 39.54; persistence 40.27.
- Scale: `node scripts/refdata/series.mjs scale mf-maximum-daily-retail-price-of-diesel-b7-valid-on-28-oct-2` (run 2026-12-16T18:11:05Z) → {"basis":"series","scale":0.4948,"n":12} for one step. Two steps: sd 0.60 used, as in the previous dossiers (two-step realised sd 0.482, rms 0.679, n = 18, below).
- `node scripts/refdata/models.mjs quantiles 39.78 0.6 1.6` → {"q10":38.5497,"q50":39.78,"q90":41.0103}.

## Base rate
- One-step changes of the diesel cap, věstníky 127–147 (n = 19): −0.67, −0.52, −0.47, −0.47, −0.35, +0.01, +0.24, +0.03, +0.11, +0.06, +0.03, −0.38, −0.54, −0.41, −0.28, −0.22, −0.39, −0.36, −0.35; lower in 13; mean −0.259, sd 0.260, rms 0.362 (own count).
- Two-step changes over the same notices (n = 18): −1.19, −0.99, −0.94, −0.82, −0.34, +0.25, +0.27, +0.14, +0.17, +0.09, −0.35, −0.92, −0.95, −0.69, −0.50, −0.61, −0.75, −0.71; lower in 13 of 18 (0.722); mean −0.491, sd 0.482, rms 0.679 (own count).
- Own record: diesel ranges in this case held the figure 9 of 9 resolved times in the ledger, 11 of 11 counting cz-fuel-diesel-16 (40.62) and cz-fuel-diesel-17 (40.27), per věstníky 146 and 147.

## Case record
## Case record: cz-fuel-price-caps
Earlier claims of this running story in our editions, oldest first (19; 6 still pending). Outcomes are from data/resolutions.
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
- edition 2026-12-16 (events of 2026-12-15), cz-fuel-diesel-16: Diesel price cap for Wednesday 16 Dec (CZK/l) — pending
- edition 2026-12-16 (events of 2026-12-15), cz-fuel-diesel-lower-16: Wednesday's diesel cap below the weekend's 41.37 — pending
- edition 2026-12-17 (events of 2026-12-16), cz-fuel-diesel-17: Diesel price cap for Thursday 17 Dec (CZK/l) — pending
- edition 2026-12-17 (events of 2026-12-16), cz-fuel-diesel-lower-17: Thursday's diesel cap below Tuesday's 40.98 — pending
- edition 2026-12-18 (events of 2026-12-17), cz-fuel-diesel-18: Diesel price cap for Friday 18 Dec (CZK/l) — pending
- edition 2026-12-18 (events of 2026-12-17), cz-fuel-diesel-lower-18: Friday's diesel cap below Wednesday's 40.62 — pending
Same question asked before (cz-fuel-diesel, matched by claim id: check that the earlier claims ask the same thing, thresholds included): happened 0 of 1 times (fewer than ten cases: a hint, not a rate).


(Note: the "same question" match is the interval claim cz-fuel-diesel-12, not a threshold claim; it is not comparable. Věstníky 146 and 147 give 40.62 and 40.27 for the claims of the 16 and 17 Dec editions still listed as pending.)

## Schedule slip
- `node scripts/refdata/slip.mjs other-scheduled`: prior 0.07, own 15/208, rate 0.072 [estimate] (run 2026-12-16T18:11:05Z). Every working-day notice in December was issued on the day, věstník 147 included; both earlier December Friday notices (139, 144) came at 13:04 and 13:14 GMT. The MF page says the public-administration portal is still down after the cyber attack, "Tato skutečnost nemá vliv na platnost sdělení, které je v cenovém věstníku zveřejněno na webových stránkách a sociálních sítích Ministerstva financí." No sign that Friday's notice will move.

## Risks
- Two-step horizon: Thursday's and Friday's wholesale offers and Wednesday/Thursday Platts are unknown; an oil rebound or a weaker koruna against the dollar would slow or stop the fall (see the signals file for the day's oil and currency headlines).
- The low Platts day of Fri 11 Dec leaves the window in Thursday's notice and Mon 14 Dec in Friday's; if quotations since Tuesday are flat or higher, the Platts column stops falling. The wholesale columns still sit 0.5–0.7 above it.
- The falls are uneven (−0.22 to −0.54 over the last eight steps); a flat step is possible, as on Friday 4 Dec (+0.03).
- A government change to the regulation before the weekend (none announced; expiry 31 Dec).
- Late notice close to the 20:00 evidence time.

## Sources
- https://mf.gov.cz/cs/kontrola-a-regulace/cenova-regulace-a-kontrola/maximalni-pripustne-ceny-benzinu-a-nafty (read 2026-12-16T18:10Z)
- https://mf.gov.cz/assets/attachments/2026-12-16_Cenovy-vestnik-147-2026.pdf (read 2026-12-16T18:10Z)
- https://mf.gov.cz/assets/attachments/2026-12-11_Cenovy-vestnik-144-2026.pdf (read 2026-12-16T18:10Z)
- https://mf.gov.cz/assets/attachments/2026-12-04_Cenovy-vestnik-139-2026.pdf (read 2026-12-16T18:10Z)
- https://www.ceskenoviny.cz/ and https://www.ceskenoviny.cz/ekonomika/ (listings, read 2026-12-16T18:10Z)
- https://www.ceskenoviny.cz/zpravy/-maximalni-ceny-paliv-ve-ctvrtek-o-desitky-haleru-klesnou/2915416 (read 2026-12-16T18:11Z; first attempt connection reset)
- https://www.ceskenoviny.cz/zpravy/vlada-prodlouzila-opatreni-proti-vysokym-cenam-paliv-do-konce-roku-/2905385 (read 2026-12-16T18:12Z)
- https://cnn.iprima.cz/regulace-cen-pohonnych-hmot-potrva-nejmene-do-konce-roku-zmeny-budou-dal-hlaseny-denne-527901 (read 2026-12-16T18:12Z)
- Web search (2 calls, 2026-12-16T18:12–18:14Z): nothing on regulation after 31 Dec.
- data/dossiers/2026-12-18/cz-fuel-diesel-18.md, data/dossiers/2026-12-15/cz-fuel-diesel-15.md, data/dossiers/2026-12-12/cz-fuel-diesel-12.md (earlier caps list, regulation text)
