# cz-diesel-max-1
- **Claim:** The maximum retail price of diesel (B7) that the Czech Finance Ministry sets for Wednesday 2 December 2026 is … CZK per litre.
- **Criterion:** The value is the diesel ("b) nafty", B7) maximum price in CZK per litre including VAT valid on 2 Dec 2026, as printed in the Finance Ministry's Cenový věstník (sdělení o vyhlášení maximálních cen pohonných hmot) issued under government regulation 231/2026 Sb., normally on Tue 1 Dec 2026 at about 14:00, or as given on mf.gov.cz or reported by ČTK. If no maximum diesel price is valid on 2 Dec 2026, the claim fails (no value). Pending if issued but not yet readable.
- **Event window:** 2026-12-01T00:00:00+01:00 to 2026-12-02T23:59:00+01:00 (Europe/Prague); announcement expected Tue 1 Dec ~14:00
- **Deadline for evidence:** 2026-12-01T15:30:00+01:00; resolves by 2026-12-03T05:00:00+01:00
- **Written at:** 2026-11-30T18:15Z

## Schedule
- MF release 23 Nov (https://mf.gov.cz/cs/ministerstvo/media/tiskove-zpravy/2026/vlada-rozhodla-o-prodlouzeni-regulace-cen-pohonnyc-65850, read 2026-11-29 per the earlier dossier): "Úřad tak bude i v prosinci každý pracovní den vyhlašovat maximální ceny benzinu a nafty pro následující den ... Toto opatření potrvá až do 31. prosince 2026." Tuesday 1 Dec is a working day, so a notice for Wed 2 Dec is due on 1 Dec.
- MF page (updated 30.11.2026 14:00, read 2026-11-30T17:49Z, https://mf.gov.cz/cs/kontrola-a-regulace/cenova-regulace-a-kontrola/maximalni-pripustne-ceny-benzinu-a-nafty): "Termín stanovení: 30. listopadu 2026 ve 14:00 formou sdělení Ministerstva financí Účinnost: 1. prosince 2026 od 00:00 do 24:00". The notice of 30 Nov covered one day only, so the 2 Dec cap is a new notice. Regulation NV 231/2026 Sb. is in force 1-31 Dec.
- PDF last-modified times of recent notices (GMT): 135 (for 1 Dec) Mon 30 Nov 13:13 (curl -I read 2026-11-30T17:49Z); the earlier ones 13:06-18:29 (see previous dossier). So the 2 Dec notice is expected about 14:00-15:00 CET on Tue 1 Dec.

## How the cap is set
- Formula (MF page above): average of daily indices ČEPRO, ORLEN (UIC) and MOL (MOLIN) wholesale and Platts quotation (incl. excise) + 2.50 CZK/l margin + VAT 21%, rounded down to whole haléře. Index columns are three-day moving averages (věstník table).
- Check (own arithmetic): věstník 135 diesel mean 33.02 → (33.02 + 2.50) × 1.21 = 42.979 → 42.97. Matches.

## Facts — recent diesel caps (Cenový věstník, CZK/l incl. VAT)
Format: valid for — cap (ČEPRO / MOLIN / UIC per litre / Platts+costs; mean).
- 21–23 Nov — 44.53 (case ledger)
- 24 Nov — 44.01 (34.23 / 33.71 / 33.710 / 33.84; 33.87) — https://mf.gov.cz/assets/attachments/2026-11-23_Cenovy-vestnik-129-2026.pdf
- 25 Nov — 43.54 (33.84 / 33.34 / 33.339 / 33.42; 33.49) — .../2026-11-24_Cenovy-vestnik-131-2026.pdf
- 26 Nov — 43.07 (33.44 / 33.00 / 33.001 / 32.97; 33.10) — .../2026-11-25_Cenovy-vestnik-132-2026.pdf
- 27 Nov — 42.72 (33.09 / 32.74 / 32.740 / 32.68; 32.81) — .../2026-11-26_Cenovy-vestnik-133-2026.pdf
- 28–30 Nov — 42.73 (32.97 / 32.76 / 32.764 / 32.79; 32.82) — .../2026-11-27_Cenovy-vestnik-134-2026.pdf
- 1 Dec — **42.97** (33.17 / 32.90 / 32.898 / 33.10; 33.02) — https://mf.gov.cz/assets/attachments/2026-11-30_Cenovy-vestnik-135-2026.pdf (PDF text read 2026-11-30T17:49Z, Č. j. MF-49995/2026/2601-126): "na den 1. prosince 2026 se vyhlašuje maximální denní cena ... b) nafty ... 42,97 Kč s DPH / litr." Petrol 38.36.
- Steps (own arithmetic): -0.52, -0.47, -0.47, -0.35, +0.01, +0.24. In the last step the four columns rose ČEPRO +0.20, MOLIN +0.14, UIC +0.134, Platts +0.31 (mean +0.20).
- Day-to-day change in the six recorded steps: mean -0.26, standard deviation 0.31, root mean square 0.39 (own arithmetic from the figures above).

## Facts — inputs
- Yahoo Finance daily closes (https://query1.finance.yahoo.com/v8/finance/chart/HO%3DF?range=10d&interval=1d and BZ%3DF, CZK%3DX, read 2026-11-30T17:54Z; 30 Nov close may be partial): NY Harbor ULSD (USD/gal) 24 Nov 3.7030, 25 Nov 3.7025, 27 Nov 3.7145, 30 Nov 3.6622. Brent (USD/bbl) 25 Nov 94.61, 27 Nov 95.44, 30 Nov 88.73 (-7% on the day). USD/CZK 25 Nov 22.266, 30 Nov 22.400.
- Reading of the windows (own, as in the previous dossier, unverified for NV 231/2026): the notice of 1 Dec uses wholesale offers of 27 and 30 Nov and 1 Dec against 26, 27, 30 Nov (so each wholesale column moves by (1 Dec offer − 26 Nov offer)/3), and Platts of 26, 27, 30 Nov against 25, 26, 27 (change (30 Nov − 25 Nov)/3). The ULSD proxy for the Platts column converts to about -0.11 CZK/l over that span (21.78 → 21.67), i.e. about -0.04 on the column; the Brent fall on 30 Nov points the same way but the proxy has tracked loosely.
- The ČEPRO and MOL offers of 1 Dec are unknown at writing.
- MF page: pump prices should stay below the caps ("přistupovali jen ve výjimečných případech").

## Base rate
- No reference class for interval claims on the cap. Own count of steps since 21 Nov: four falls, two rises (+0.01, +0.24).
- Consensus: none (no analyst forecasts daily caps). Consensus-equivalent used: persistence = last published cap 42.97 (věstník 135, URL above).

## Case record
## Case record: cz-fuel-price-caps
Earlier claims of this running story in our editions, oldest first (6; 1 still pending). Outcomes are from data/resolutions.
- edition 2026-11-20 (events of 2026-11-19), cz-diesel-20: Diesel price cap for Friday — measured 45.2
- edition 2026-11-20 (events of 2026-11-19), cz-fuelcap-ext-20: Cabinet extends fuel price caps on 19 Nov — did not happen (the event did not take place in the window)
- edition 2026-11-21 (events of 2026-11-20), cz-diesel-21: Diesel price cap for the weekend — measured 44.53
- edition 2026-11-24 (events of 2026-11-23), cz-fuel-24: Fuel caps extended beyond November — happened
- edition 2026-11-24 (events of 2026-11-23), cz-safe-24: Cabinet approves joining SAFE round two — happened
- edition 2026-12-02 (events of 2026-12-01), cz-diesel-max-1: Diesel price cap for Tuesday 1 December — pending

## Schedule slip
- `node scripts/refdata/slip.mjs other-scheduled` (2026-11-30): prior 0.07, own 12/131, rate 0.091 [estimate]. MF has issued a notice every working day since 1 Oct and the 1 Dec notice came on time (14:00). Weekday notice for 2 Dec on 1 Dec: no sign of a move.

## Number forecast
- Consensus-equivalent: 42.97 (last published cap, věstník 135). Own sketch (not published): −0.05 to −0.20 on the cap given Monday's fall in Brent and ULSD, i.e. about 42.77–42.92; not a consensus.
- Scale: `node scripts/refdata/series.mjs scale mf-maximum-daily-retail-price-of-diesel-b7-valid-on-28-oct-2` (run 2026-11-30) → basis series, scale 0.6235, n = 6. The realised one-day step sd (0.31) is smaller than this scale.
- `node scripts/refdata/models.mjs quantiles 42.97 0.6235 1.6` → q10 41.69, q50 42.97, q90 44.25. (Centred at 42.85: 41.57 / 42.85 / 44.13.)

## Risks
- Wholesale offers of 1 Dec; oil moves over 30 Nov-1 Dec (Brent -7% on 30 Nov, possibly reversed). First weeks under the December regulation: windows assumed unchanged.
- Rounding down to whole haléře.

## Sources
- https://mf.gov.cz/cs/kontrola-a-regulace/cenova-regulace-a-kontrola/maximalni-pripustne-ceny-benzinu-a-nafty
- https://mf.gov.cz/assets/attachments/2026-11-30_Cenovy-vestnik-135-2026.pdf and the věstník PDFs 129, 131-134 (URLs above)
- https://mf.gov.cz/cs/ministerstvo/media/tiskove-zpravy/2026/vlada-rozhodla-o-prodlouzeni-regulace-cen-pohonnyc-65850
- https://query1.finance.yahoo.com/v8/finance/chart/ (HO%3DF, BZ%3DF, CZK%3DX)
- data/dossiers/2026-12-02/cz-diesel-max-1.md (method), pipeline/reference-data/series.json
