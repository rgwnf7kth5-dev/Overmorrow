# cz-diesel-max-1
- **Claim:** The maximum retail price of diesel (B7) that the Czech Finance Ministry sets for Tuesday 1 December 2026 is … CZK per litre.
- **Criterion:** The value is the diesel ("b) nafty", B7) maximum price in CZK per litre including VAT valid on 1 Dec 2026, as printed in the Finance Ministry's Cenový věstník (sdělení o vyhlášení maximálních cen pohonných hmot) issued under government regulation 231/2026 Sb., normally on Mon 30 Nov 2026 at about 14:00, or as given on mf.gov.cz or reported by ČTK. Whatever end date the notice gives does not matter. If no maximum diesel price is valid on 1 Dec 2026, the claim fails (no value). Pending if issued but not yet readable.
- **Event window:** 2026-11-30T00:00:00+01:00 to 2026-12-01T23:59:00+01:00 (Europe/Prague); announcement expected Mon 30 Nov ~14:00
- **Deadline for evidence:** 2026-11-30T15:00:00+01:00; resolves by 2026-12-02T05:00:00+01:00
- **Written at:** 2026-11-29T18:15Z

## Schedule
- The regulation continues in December: MF press release 23 Nov — https://mf.gov.cz/cs/ministerstvo/media/tiskove-zpravy/2026/vlada-rozhodla-o-prodlouzeni-regulace-cen-pohonnyc-65850 (published 2026-11-23 13:05, read 2026-11-29T17:54Z) "Úřad tak bude i v prosinci každý pracovní den vyhlašovat maximální ceny benzinu a nafty pro následující den, přičemž v nepracovní dny se uplatní cena naposledy vyhlášená. Toto opatření potrvá až do 31. prosince 2026." Margin unchanged: "regulované marže ve výši 2,50 Kč za litr. Výsledná cena zahrnuje DPH a zaokrouhluje se na celé haléře dolů."
- Legal basis: "Nařízení vlády č. 231/2026 Sb. Nařízení vlády, kterým se vydává cenový výměr regulující ceny některých pohonných hmot pro období od 1. prosince 2026 do 31. prosince 2026 Vyhlášeno 25. 11. 2026, datum účinnosti 1. 12. 2026 – 31. 12. 2026" — https://www.epravo.cz/top/zakony/sbirka-zakonu/sb/2026/231 (read 2026-11-29T17:55Z; the body text did not render, so the transitional wording for the 30 Nov announcement was not read).
- Diesel excise cut also continues: same MF release "Sazba daně pro dotčené výrobky klesne ze standardních 9,95 Kč/l na 8,011 Kč/l". No excise change between November and December, so the index columns are not shifted by tax.
- The current cap runs to Monday 30 Nov, so the cap for 1 Dec must be newly announced: MF page "Termín stanovení: 27. listopadu 2026 ve 14:00 formou sdělení Ministerstva financí Účinnost: 28. listopadu 2026 od 00:00 – 30. listopadu 2026 do 24:00" — https://mf.gov.cz/cs/kontrola-a-regulace/cenova-regulace-a-kontrola/maximalni-pripustne-ceny-benzinu-a-nafty (updated 2026-11-27 14:00, read 2026-11-29T17:53Z).
- Timing of recent notices (PDF last-modified, GMT): věstník 129 Mon 23 Nov 13:13; 131 Tue 24 Nov 18:29; 132 Wed 25 Nov 13:13; 133 Thu 26 Nov 13:06; 134 Fri 27 Nov 13:34 (curl -I on the PDFs below, read 2026-11-29T17:53Z). So the 1 Dec cap is expected about 14:00–15:00 CET on Mon 30 Nov, after the morning freeze (05:40 CET): **the figure is not known yet and is open.**

## How the cap is set
- Formula (MF release 23 Nov, above): average of four 3-day moving averages (ČEPRO, MOL/MOLIN, ORLEN Unipetrol/UIC wholesale indices incl. excise; Platts-based price + costs) + 2.50 CZK/l margin, × 1.21 VAT, rounded down to whole haléře.
- Check (own arithmetic): věstník 134 diesel average 32.82 → (32.82 + 2.50) × 1.21 = 42.737 → 42.73. Matches.
- Which days move on Monday (own reading of the window rules quoted in the cz-diesel-cap-1 dossier, NV 172/203: wholesale "pro aktuální a 2 předcházející pracovní dny", Platts "za předcházející 3 pracovní dny"): Friday's calculation used wholesale offers of 25, 26, 27 Nov and Platts of 24, 25, 26 Nov; Monday's uses wholesale 26, 27, 30 Nov and Platts 25, 26, 27 Nov. Change in each wholesale column = (30 Nov offer − 25 Nov offer)/3; Platts column = (27 Nov − 24 Nov)/3. Assumes NV 231/2026 keeps the same windows (not verified, text not readable).
- A 0.10 change in the four-source mean moves the cap by about 0.12 CZK/l.

## Facts — recent diesel caps (Cenový věstník, CZK/l incl. VAT)
Format: valid for — cap (ČEPRO / MOLIN / UIC per litre / Platts+costs; mean) — issue. PDFs read 2026-11-29T17:53Z.
- 21–23 Nov — 44.53 (case ledger, cz-diesel-21 measured value)
- 24 Nov — 44.01 (34.23 / 33.71 / 33.710 / 33.84; 33.87) — https://mf.gov.cz/assets/attachments/2026-11-23_Cenovy-vestnik-129-2026.pdf "na den 24. listopadu 2026 … 44,01 Kč s DPH / litr"
- 25 Nov — 43.54 (33.84 / 33.34 / 33.339 / 33.42; 33.49) — https://mf.gov.cz/assets/attachments/2026-11-24_Cenovy-vestnik-131-2026.pdf
- 26 Nov — 43.07 (33.44 / 33.00 / 33.001 / 32.97; 33.10) — https://mf.gov.cz/assets/attachments/2026-11-25_Cenovy-vestnik-132-2026.pdf
- 27 Nov — 42.72 (33.09 / 32.74 / 32.740 / 32.68; 32.81) — https://mf.gov.cz/assets/attachments/2026-11-26_Cenovy-vestnik-133-2026.pdf
- 28–30 Nov — 42.73 (32.97 / 32.76 / 32.764 / 32.79; 32.82) — https://mf.gov.cz/assets/attachments/2026-11-27_Cenovy-vestnik-134-2026.pdf "na období 28. listopadu 2026 až 30. listopadu 2026 vyhlašuje maximální denní cena … b) nafty … 42,73 Kč s DPH / litr."
- Steps (own arithmetic): −0.52, −0.47, −0.47, −0.35, +0.01. The falling run stopped on Friday: in the last step ČEPRO −0.12, MOLIN +0.02, UIC +0.02, Platts +0.11. The four columns are now within 0.21 CZK/l of each other (32.76–32.97), so the earlier catch-up of the wholesale indices to the Platts price is largely done.
- Petrol cap 28–30 Nov: 38.33 (same věstník 134).

## Facts — market inputs
- NY Harbor ULSD futures (HO=F, USD/gal, daily close; Yahoo Finance https://query1.finance.yahoo.com/v8/finance/chart/HO%3DF?range=1mo&interval=1d, read 2026-11-29T17:55Z): 20 Nov 3.9216; 23 Nov 3.6975; 24 Nov 3.7030; 25 Nov 3.7025; 27 Nov 3.6752 (US holiday 26 Nov, short session 27 Nov).
- Brent (BZ=F, USD/bbl, same source, read 17:55Z): 23 Nov 89.37; 24 Nov 91.40; 25 Nov 94.61; 27 Nov 90.84.
- USD/CZK (CZK=X, same source, read 17:55Z): 24 Nov 22.377; 25 Nov 22.266; 26 Nov 22.248; 27 Nov 22.246. (Yahoo rate, not the ČNB fixing used in the formula.)
- Proxy for the Platts column (own arithmetic, USD/gal × USD/CZK ÷ 3.7854): 24 Nov 21.89, 27 Nov 21.60 CZK/l → (27 − 24)/3 ≈ −0.10 on the Platts column → about −0.024 on the mean → about −0.03 on the cap. In the last step the proxy was flat while the Platts column rose 0.11, so the proxy tracks loosely.
- Wholesale columns: depend on Monday 30 Nov offers vs Wednesday 25 Nov offers; not known. Brent was highest on 25 Nov (94.61) and 4% lower on 27 Nov, which points to Monday offers at or below Wednesday's unless prices rise over the weekend.
- OPEC+ meeting on Sunday 29 Nov — fxstreet.cz front page item "Dnes se koná setkání zemí OPEC+" (read 2026-11-29T17:57Z, https://www.fxstreet.cz/denni-kalendar-udalosti.html?action=detail&day_eventid=29405); outcome not known at writing; it can move Monday's wholesale offers.
- Pump prices are below the caps (MF urges stations to stay below; MF page above "Ministerstvo financí vyzývá provozovatele čerpacích stanic, aby k maximálním přípustným cenám přistupovali jen ve výjimečných případech").

## Base rate
- No reference class for interval claims on the cap. Loose own count (věstník series in this and the cz-diesel-cap-1/cz-diesel-19 dossiers): of the five steps since 20 Nov, four falls and one rise of 0.01.

## Case record
## Case record: cz-fuel-price-caps
Earlier claims of this running story in our editions, oldest first (5; 0 still pending). Outcomes are from data/resolutions.
- edition 2026-11-20 (events of 2026-11-19), cz-diesel-20: Diesel price cap for Friday — measured 45.2
- edition 2026-11-20 (events of 2026-11-19), cz-fuelcap-ext-20: Cabinet extends fuel price caps on 19 Nov — did not happen (the event did not take place in the window)
- edition 2026-11-21 (events of 2026-11-20), cz-diesel-21: Diesel price cap for the weekend — measured 44.53
- edition 2026-11-24 (events of 2026-11-23), cz-fuel-24: Fuel caps extended beyond November — happened
- edition 2026-11-24 (events of 2026-11-23), cz-safe-24: Cabinet approves joining SAFE round two — happened

## Schedule slip
- `node scripts/refdata/slip.mjs other-scheduled` (run 2026-11-29T18:02Z): other-scheduled prior 0.07, own 11/129, rate 0.085 [estimate]. `stats-release` 0.002 for comparison. MF has issued a notice every working day since 1 Oct, including the day after each regulation change; the first notice under a new regulation (231/2026) is the only unusual element. If a 1 Dec cap were not announced on 30 Nov, the weekend/last-announced rule could not apply because the 28–30 Nov notice expires on 30 Nov.

## Number forecast (interval / release claims only)
- Consensus: none (no analyst forecasts daily caps). Persistence = 42.73. Own formula sketch (not a published forecast): Platts column ≈ −0.10, wholesale columns −0.0 to −0.1 each → mean −0.03 to −0.08 → cap ≈ 42.63–42.70.
- Scale: `node scripts/refdata/series.mjs scale mf-maximum-daily-retail-price-of-diesel-b7-valid-on-28-oct-2` (run 2026-11-29T17:52Z) → scale 0.6235, n = 6 (series). The other keys (maximum-retail-price-of-diesel-b7-valid-on-11-nov-2026-set-i, …-valid-from-19-nov-2026-set) have n = 1. This is a one-step forecast (Friday's notice known, Monday's open), where single-day steps since 20 Nov were 0.01–0.52.
- `node scripts/refdata/models.mjs quantiles 42.73 0.6235 1.6` → q10 41.45, q50 42.73, q90 44.01. (Centred at 42.65: 41.37 / 42.65 / 43.93.)

## Risks
- Weekend oil news (OPEC+ on 29 Nov, Middle East, Russian refineries) enters Monday's wholesale offers directly.
- First notice under NV 231/2026: if the December regulation changed the averaging windows or sources, the step could differ from the sketch (text not readable here; MF release describes the same method).
- Rounding down to whole haléře.

## Sources
- https://mf.gov.cz/cs/ministerstvo/media/tiskove-zpravy/2026/vlada-rozhodla-o-prodlouzeni-regulace-cen-pohonnyc-65850
- https://mf.gov.cz/cs/kontrola-a-regulace/cenova-regulace-a-kontrola/maximalni-pripustne-ceny-benzinu-a-nafty
- https://mf.gov.cz/cs/kontrola-a-regulace/cenova-regulace-a-kontrola/cenovy-vestnik and …/cenovy-vestnik/2026 (no links rendered)
- https://mf.gov.cz/assets/attachments/2026-11-23_Cenovy-vestnik-129-2026.pdf, 2026-11-24_Cenovy-vestnik-130-2026.pdf (Olomouc city price decision, not fuel), 2026-11-24_Cenovy-vestnik-131-2026.pdf, 2026-11-25_Cenovy-vestnik-132-2026.pdf, 2026-11-26_Cenovy-vestnik-133-2026.pdf, 2026-11-27_Cenovy-vestnik-134-2026.pdf
- https://www.epravo.cz/top/zakony/sbirka-zakonu/sb/2026/231 (heading only), https://www.epravo.cz/top/zakony/sbirka-zakonu/sb/2026/203 (body did not render)
- https://query1.finance.yahoo.com/v8/finance/chart/HO%3DF?range=1mo&interval=1d (also BZ%3DF, CZK%3DX)
- https://www.fxstreet.cz/
- data/dossiers/2026-11-03/cz-diesel-cap-1.md, data/dossiers/2026-11-21/cz-diesel-21.md (method)
