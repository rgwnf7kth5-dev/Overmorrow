# cz-wage-4
- **Claim:** ČSÚ puts the average gross monthly nominal wage in Q3 2026 … % higher than a year earlier.
- **Criterion:** The year-on-year nominal growth of the average gross monthly wage per full-time-equivalent employee in the national economy ("průměrná hrubá měsíční nominální mzda na přepočtené počty zaměstnanců v národním hospodářství … vzrostla … o X %", one decimal) for Q3 2026, as stated in ČSÚ's rychlá informace "Průměrné mzdy - 3. čtvrtletí 2026" published on 4 Dec 2026 (expected at https://csu.gov.cz/rychle-informace/prumerne-mzdy-3-ctvrtleti-2026). The first published figure decides, including any revision of the base it contains; later revisions do not. If the release does not appear by 4 Dec 23:59 Prague time the claim is void, not NO.
- **Event window:** 2026-12-04T00:00:00+01:00 to 2026-12-04T23:59:00+01:00 (Europe/Prague)
- **Deadline for evidence:** 2026-12-04T14:00:00+01:00 (release customarily in the morning; analysts' comments on fxstreet.cz by midday)
- **Written at:** 2026-12-02T18:10Z

## Schedule
- ČSÚ Q2 2026 wage release: "Termín zveřejnění další RI: 4. prosince 2026"; also "Údaje jsou předběžné. Zpřesněné údaje budou k dispozici v prosinci 2026." — https://csu.gov.cz/rychle-informace/prumerne-mzdy-2-ctvrtleti-2026 (published 2026-09-03, read 2026-12-02T17:54:16Z).
- Raiffeisenbank: "Datum zveřejnění: 4. prosinec" — https://www.fxstreet.cz/zpravodajstvi-211461.html (published 2026-12-02 13:31, read 2026-12-02T17:54:53Z); Fio/Bloomberg calendar lists "Průměrná reálná měsíční mzda (y-y) 3Q" on Fri 4 Dec — https://www.fxstreet.cz/zpravodajstvi-211336.html (read 2026-12-02T17:54:55Z).
- Clock time not printed by ČSÚ; brief says 09:00.

## Facts
- Q2 2026: nominal +6.4% y/y to 51,966 CZK; real +4.3%; CPI 2.0%; wage bill +7.1%, employees +0.7%; +1.6% q/q s.a.; Q1 2026 level revised by almost 2% to 49,328 CZK; H1 +6.2% nominal, +4.3% real — https://csu.gov.cz/rychle-informace/prumerne-mzdy-2-ctvrtleti-2026 (published 2026-09-03, read 2026-12-02T17:54:16Z) "vzrostla průměrná hrubá měsíční nominální mzda … o 6,4 %, reálně vzrostla o 4,3 %".
- Q1 2026 first release: nominal +8.1% to 50,282 CZK, real +6.4% — https://csu.gov.cz/rychle-informace/prumerne-mzdy-1-ctvrtleti-2026 (published 2026-06-04, read 2026-12-02T17:54:24Z) "o 8,1 %, reálně vzrostla o 6,4 %". Revised on 3 Sep to +6.1% nominal, +4.4% real — https://www.fxstreet.cz/zpravodajstvi-206793.html (published 2026-09-03 11:40, read 2026-12-02T17:55:55Z) "nominální růst zpětně snížen na 6,1 procenta".
- Q4 2025: +7.4% nominal to 52,283 CZK, real +5.1% — https://csu.gov.cz/rychle-informace/prumerne-mzdy-4-ctvrtleti-2025 (published 2026-03-06, read 2026-12-02T17:54:27Z); later revised to +6.7% (fxstreet 202356, below).
- Q3 2025 (base quarter): +7.1% nominal to 48,295 CZK, real +4.5% — https://csu.gov.cz/rychle-informace/prumerne-mzdy-3-ctvrtleti-2025 (published 2025-12-04, read 2026-12-02T17:54:25Z) "celkem 48 295 Kč, což je o 3 194 Kč (7,1 %) více".
- Data-source change: medians and deciles suspended because the MPSV ISPV source ended with 2025 and the new Jednotné měsíční hlášení zaměstnavatele is still being validated (ČSÚ Q2 release, same URL) "nový datový zdroj … je teprve zprovozňován a jeho kvalita se ověřuje". Revisions of the past two years were large (2024 and 2025 annual growth cut from 7.2% to 6.6%) — https://www.fxstreet.cz/zpravodajstvi-202356.html (published 2026-06-04 16:07, read 2026-12-02T17:55:58Z).
- Q3 2026 CPI (for real wage): July 1.7%, August 1.9%, September 2.5% y/y (ČSÚ, see cz-cpi-4) → average ≈ 2.0%.
- ČNB raised its rate to 4.00% in November citing core inflation and unit labour costs — https://www.cnb.cz/en/about_cnb/cnblog/The-CNB-increased-interest-rates-inflation-will-rise-at-the-start-of-next-year-but-will-then-start-to-decline-thanks-to-tight-monetary-policy/ (read 2026-12-02T17:57:27Z) "Strong growth in unit labour costs … reflected in elevated core inflation".

## Base rate
- Hint (n = 5): first print within ±0.3 pp of the analysts' median, Q2 2025 – Q2 2026 (table below): 1 of 5 (Q3 2025). Mean surprise +0.34 pp; three upside, two downside.
- Wider class: none of at least 10 cases for wages in our records or reference data. Nearest: all number series in pipeline/reference-data/series.json — pooled surprise 1.335 times our assumed scales (81 surprises). Differs: wages are quarterly, revised heavily this year by the data-source change, and consensus is usually on the real figure.

## Case record
## Case record: cz-wages
No earlier claim of this case in our editions.

(`node scripts/case-ledger.mjs cz-wages --before 2026-12-05 --series cz-wage-4`, run 2026-12-02T17:52Z.)

## Schedule slip
```
stats-release                 0.01    0/89        0.002  [estimate]
```
(`node scripts/refdata/slip.mjs`, run 2026-12-02T17:52Z.) Date printed on the Q2 release; no sign of a move.

## Consensus and surprise size
- Raiffeisenbank: **6.0%** nominal, 4.0% real — https://www.fxstreet.cz/zpravodajstvi-211461.html (published 2026-12-02 13:31, read 2026-12-02T17:54:53Z) "Prognóza: 6,0 % nominálně | 4,0 % reálně Období: 3. čtvrtletí 2026".
- Komerční banka (J. Gec): **6.4%** nominal, 4.3% real; q/q s.a. slowing from 2% to 1.2%; ČNB forecast **6.2%** nominal — https://www.fxstreet.cz/zpravodajstvi-211284.html (published 2026-11-30 08:53, read 2026-12-02T17:55:14Z) "růst průměrné nominální mzdy podle nás dosáhl o 6,4 % … ČNB, která očekává nominální růst o 6,2 % y/y".
- Bloomberg (Fio table, 30 Nov): real **4.3%** (the same as the previous value; may be a placeholder) → ≈ 6.4% nominal with Q3 CPI ≈ 2.0% — https://www.fxstreet.cz/zpravodajstvi-211336.html (read 2026-12-02T17:54:55Z) "Průměrná reálná měsíční mzda (y-y) 3Q 4,3 % 4,3 %".
- ČSOB, ČS, UniCredit, ING, ČTK survey: not found.
- Consensus used: **6.25** (mean of RB 6.0, ČNB 6.2, KB 6.4, Bloomberg-implied 6.4); range 6.0–6.4.
- Consensus history (analysts' median, Bloomberg unless stated; real surprises equal nominal ones because quarterly CPI is known before the release):
  - Q2 2025: real median 4.3, actual 5.3 → **+1.0** — https://www.fxstreet.cz/zpravodajstvi-187609.html (published 2025-09-03 10:06, read 2026-12-02T17:56:13Z) "Trh předpokládal výrazně slabší růst reálných mezd na úrovni 4,3 %".
  - Q3 2025: real median 4.6, actual 4.5 → **−0.1** — https://www.fxstreet.cz/zpravodajstvi-192862.html (published 2025-12-04 10:28, read 2026-12-02T17:56:08Z) "Tržní medián očekával růst reálné mzdy o 4,6 % y/y".
  - Q4 2025: real median 4.7, actual 5.1; nominal consensus 7.0, actual 7.4 → **+0.4** — https://www.fxstreet.cz/zpravodajstvi-197522.html (published 2026-03-06 12:29, read 2026-12-02T17:56:03Z) "Tržní medián očekával růst reálné mzdy o 4,7 % y/y"; https://www.fxstreet.cz/zpravodajstvi-197531.html "analytici v souhrnu přepokládali růst jen sedmiprocentní".
  - Q1 2026: nominal consensus and ČNB 7.0, actual 8.1 → **+1.1** (mostly base revision) — https://www.fxstreet.cz/zpravodajstvi-202355.html (published 2026-06-04 16:05, read 2026-12-02T17:56:01Z) "Oproti tržnímu konsenzu i prognóze ČNB ve výši 7 % y/y".
  - Q2 2026: real median 5.0 (mean 5.08, nine forecasts, lowest 4.4), actual 4.3 → **−0.7** — https://www.fxstreet.cz/zpravodajstvi-206793.html (published 2026-09-03 11:40, read 2026-12-02T17:55:55Z) "medián odhadů analytiků pro růst reálné mzdy pět procent".
- Scale: `node scripts/refdata/series.mjs scale` has no wage series (no records); basis **published**: RMS of the five sourced surprises above = **0.76** pp (n = 5; computed by the desk). For comparison the pooled route (Czech GDP q/q rms 0.1 × 1.335) would be far too small for this indicator.
- `node scripts/refdata/models.mjs quantiles 6.25 0.76 1.6` → `{"q10":4.6916,"q50":6.25,"q90":7.8084}`.

## Risks
- Revisions: ČSÚ said refined data come in December; the Q3 release may revise Q3 2025 (base) and Q1–Q2 2026 levels, as on 3 Sep (Q1 cut from 8.1% to 6.1%). The direction of the revision moves the headline by more than the analysts' spread.
- JMHZ data-source transition: missing administrative inputs led to large revisions this year.
- Bonus timing and public-sector pay (valorisation) can shift Q3; manufacturing wage growth was slowing (5.0% in Q2, RB).
- Consensus is thin (three named figures) and partly anchored on Q2's 6.4%.

## Sources
- https://csu.gov.cz/rychle-informace/prumerne-mzdy-2-ctvrtleti-2026 (read 2026-12-02T17:54:16Z)
- https://csu.gov.cz/rychle-informace/prumerne-mzdy-1-ctvrtleti-2026 (read 2026-12-02T17:54:24Z)
- https://csu.gov.cz/rychle-informace/prumerne-mzdy-3-ctvrtleti-2025 (read 2026-12-02T17:54:25Z)
- https://csu.gov.cz/rychle-informace/prumerne-mzdy-4-ctvrtleti-2025 (read 2026-12-02T17:54:27Z)
- https://www.fxstreet.cz/zpravodajstvi-211461.html, -211336, -211284 (read 2026-12-02T17:54–17:55Z)
- https://www.fxstreet.cz/zpravodajstvi-206800.html (RB, Q2: 6.4 vs RB 7.1 and ČNB 7.3; read 2026-12-02T17:55:50Z), -206804 (Fio/Bloomberg: real 4.3 vs 5.0; read 17:55:52Z), -206793 (read 17:55:55Z), -202356 (read 17:55:58Z), -202355 (read 17:56:01Z), -197522 (read 17:56:03Z), -197531 (read 17:56:05Z), -192862 (read 17:56:08Z), -192855 (Trinity Bank, Q3 2025 real median 4.6; read 17:56:10Z), -187609 (read 17:56:13Z)
- keyword pages https://www.fxstreet.cz/klicova-slova+mesicni-odhady.html, +prumerne-mzdy, +prumerna-mzda (read 2026-12-02T17:55Z)
- https://www.cnb.cz/en/about_cnb/cnblog/The-CNB-increased-interest-rates-inflation-will-rise-at-the-start-of-next-year-but-will-then-start-to-decline-thanks-to-tight-monetary-policy/ (read 2026-12-02T17:57:27Z)

## Unreachable
- https://www.investicniweb.cz/ (exit 2, refused)
- ČNB autumn-forecast xlsx (not linked in reader output); ČNB Q3 wage forecast taken from KB's quote
