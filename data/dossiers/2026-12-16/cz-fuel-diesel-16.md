# cz-fuel-diesel-16

- **Claim:** The maximum retail price of diesel (B7) that the Czech Finance Ministry sets on Tuesday 15 December 2026 for Wednesday 16 December 2026 is … CZK per litre.
- **Criterion:** The value is the diesel ("b) nafty", B7) maximum price in CZK per litre including VAT declared in the Finance Ministry's Cenový věstník (sdělení) issued on Tue 15 Dec 2026 under government regulation 231/2026 Sb. for 16 Dec 2026, as printed there, or as given on mf.gov.cz or reported by ČTK. If the ministry issues no such notice by 23:59 on 15 Dec 2026 (Europe/Prague), the claim has no value. A notice issued but not yet readable leaves the claim pending.
- **Derived claim (cz-fuel-diesel-lower-16):** that figure is lower than CZK 41.37 per litre, the cap valid Sat 12 – Mon 14 Dec (YES at 41.36 or lower).
- **Event window:** 2026-12-15T00:00:00+01:00 to 2026-12-15T23:59:00+01:00 (Europe/Prague); notice expected about 14:00
- **Deadline for evidence:** 2026-12-15T20:00:00+01:00; resolves by 2026-12-17T05:00:00+01:00
- **Written at:** 2026-12-14T05:15+01:00. Read times as stated (UTC).

## Schedule
- Regulation 231/2026 Sb. § 2(4): caps published "každý pracovní den … v Cenovém věstníku pro následující den" (see data/dossiers/2026-12-15/cz-fuel-diesel-15.md). Tue 15 Dec is a working day; its notice sets the cap for Wed 16 Dec.
- MF page — https://mf.gov.cz/cs/kontrola-a-regulace/cenova-regulace-a-kontrola/maximalni-pripustne-ceny-benzinu-a-nafty (updated 11.12.2026 14:00, read 2026-12-14T04:08:39Z): "Termín stanovení: 11. prosince 2026 ve 14:00 formou sdělení Ministerstva financí Účinnost: 12. prosince 2026 od 00:00 – 14. prosince 2026 do 24:00"; "platí od 1. do 31. prosince 2026 opětovná regulace cen pohonných hmot a snížená spotřební daň z nafty".
- Publication times of December notices: all on the day, 13:04–13:33 GMT except 136 (1 Dec, 19:49 CET) (previous dossier).
- HORIZON: at the freeze (Mon 14 Dec morning) the last known cap is 41.37 (věstník 144, valid 12–14 Dec). Monday's notice (cap for Tue 15 Dec, ~14:00 today) is not yet known, so this forecast is TWO notices ahead. If the editor runs after 14:00 Monday, update the centre to Monday's figure.

## How the cap is set (primary source)
- Cap = (I + 2.50 CZK/l) × 1.21, rounded down to haléře; I = mean of four three-day averages: wholesale offers of ČEPRO, MOL, ORLEN Unipetrol for the day of the notice and the two preceding working days, and Platts diesel (+costs, incl. excise) for the three preceding working days (MF page: "Průměr velkoobchodních denních indexů ČEPRO, ORLEN a MOL a denní kotace burzovní organizace Platts (vč. platné spotřební daně) + 2,50 Kč/l marže + DPH").
- Inputs of Tuesday's notice: offers of Fri 11, Mon 14, Tue 15 Dec; Platts of Thu 10, Fri 11, Mon 14 Dec. Versus věstník 144 (offers 9–11, Platts 8–10): two of three daily values replaced in every column, so each column moves by two thirds of (mean incoming − mean outgoing).
- Margin and reduced diesel excise fixed to 31 Dec.

## Facts
- Věstník 144 of Fri 11 Dec, cap 12–14 Dec — https://mf.gov.cz/assets/attachments/2026-12-11_Cenovy-vestnik-144-2026.pdf (published 2026-12-11 13:14 GMT, read 2026-12-12T17:54Z per previous dossier): diesel 41.37; columns ČEPRO 32.05 / MOLIN 31.72 / UIC 31.721 / Platts 31.29.
- ČTK — https://www.ceskenoviny.cz/zpravy/maximalni-cena-nafty-klesne-i-o-vikendu-benzin-naopak-mirne-zdrazi/2912031 (published 2026-12-11 14:15, listed on https://www.ceskenoviny.cz/ekonomika/ read 2026-12-14T04:11Z): "se státem určovaná cena sníží o 22 haléřů na 41,37 koruny za litr"; "Maximální ceny bude stát určovat minimálně do konce roku."
- ČTK — https://www.ceskenoviny.cz/zpravy/ceny-ropy-se-propadly-nejnize-od-srpna-brent-ztraci-temer-pet-procent/2914059 (published 2026-12-11 09:19, read 2026-12-12T17:54Z): Brent about −5 %, "pod 86 dolarů za barel", lowest since August, after the change of Israeli PM and a US House resolution aimed at ending the war with Iran. Friday's Platts and the 14–15 Dec wholesale offers enter Tuesday's notice; Friday's quotation enters already on Monday.
- MF page (read 2026-12-14T04:08:39Z): "ceny ropy Brent, benzinu i motorové nafty v posledních týdnech vykazují klesající trend".
- No newer oil or diesel report on ČTK's economy listing after 11 Dec 14:15 (read 2026-12-14T04:11Z); weekend/Monday price action unknown.
- Diesel caps since 5 Dec: 43.20 → 42.82 → 42.28 → 41.87 → 41.59 → 41.37 (five falls in a row, shrinking: −0.38, −0.54, −0.41, −0.28, −0.22).

## Number forecast inputs
- Consensus: none exists. Reference: persistence 41.37, plus the recent drift (mean one-step change −0.239, n = 16; −0.136 over last 10) and the Friday oil drop, which feeds two of three daily values in each column. Centre chosen 40.80 (≈ two steps of −0.28).
- Scale: `node scripts/refdata/series.mjs scale mf-maximum-daily-retail-price-of-diesel-b7-valid-on-28-oct-2` (run 2026-12-14T04:09Z) → {"basis":"series","scale":0.5033,"n":11} for one step. Two steps: sd 0.60 used (between √2 × realised one-step sd 0.28 = 0.40 and √2 × series scale = 0.71).
- `node scripts/refdata/models.mjs quantiles 40.8 0.6 1.6` → q10 39.57, q50 40.80, q90 42.03.
- Derived: `models.mjs derive 39.5697 40.8 42.0303 '<' 41.37` → 0.724.

## Base rate
- One-step changes of the diesel cap, věstníky 127–144 (n = 16): lower in 10 (0.625). Two-step changes over the same notices (n = 15): lower in 10 of 15 (own count from the list in data/dossiers/2026-12-15/cz-fuel-diesel-15.md): −1.19, −0.99, −0.94, −0.82, −0.34, +0.25, +0.27, +0.14, +0.17, +0.09, −0.35, −0.92, −0.95, −0.69, −0.50; mean −0.451, sd 0.503 (supports sd 0.60 with widening).
- Own record: diesel ranges in this case held the figure 7 of 7 resolved times (incl. 12 Dec 41.37 inside 40.566–42.654).

## Case record
## Case record: cz-fuel-price-caps
- Earlier claims (data/editions; outcomes from data/resolutions): cz-diesel-20 measured 45.2; cz-fuelcap-ext-20 did not happen; cz-diesel-21 44.53; cz-fuel-24 happened; cz-safe-24 happened; cz-diesel-max-1 (2 Dec ed.) 42.97; cz-diesel-max-1 (3 Dec ed.) 43; cz-diesel-max-6 43.2; cz-diesel-lower-8 happened; cz-diesel-max-8 42.82; cz-fuel-diesel-12 measured 41.37 (věstník 144); cz-fuel-diesel-15 (cap for 15 Dec) pending — published today ~14:00.

## Schedule slip
- `node scripts/refdata/slip.mjs` other-scheduled: rate 0.074 [estimate] (run 2026-12-14T04:09Z). Every working-day notice in December was issued on the day. The cyber attack on the public-administration portal did not stop publication on mf.gov.cz (MF page).

## Risks
- Two-step horizon: Monday's and Tuesday's daily inputs unknown; an oil rebound after Friday's drop would stop the fall.
- A government change to the regulation (none announced).
- Late notice close to 20:00 evidence time.
