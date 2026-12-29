# pl-cpi-below-nov-01 (secondary claim, binary, derived from pl-cpi-flash-dec-01, story pl-flash-cpi)

- **Claim:** GUS's flash estimate, published on 31 December 2026, puts Poland's annual consumer price inflation (CPI) in December 2026 below November's 3.1%, that is, at 3.0% or lower.
- **Criterion:** YES if Statistics Poland (GUS) publishes the flash estimate of the December 2026 CPI ('Szybki szacunek wskaźnika cen towarów i usług konsumpcyjnych w grudniu 2026 r.') on 31 December 2026 (by 23:59 CET) and the annual rate for all items printed in it, to one decimal, is 3.0% or lower. NO if it is 3.1% or higher, or if GUS does not publish the flash estimate by 23:59 CET on 31 December 2026. The threshold is fixed at 3.1%, November's final figure as published on 15 December 2026. The harmonised index, core inflation, the monthly change and later revisions do not count. If the estimate was published in time but cannot be read by the deadline, the claim stays pending.
- **Event window:** 2026-12-31T09:30:00+01:00 to 2026-12-31T23:59:00+01:00 (Europe/Warsaw).
- **Deadline (resolves by):** 2027-01-02T05:00:00+01:00
- **Written:** 2026-12-29T19:20+01:00 (Europe/Paris). Read times are UTC. Case key: pl-cpi (new). Slip class: stats-release.

## Schedule
- CONFIRMED by GUS. Its release calendar lists for 31 December 2026 "Szybki szacunek wskaźnika cen towarów i usług konsumpcyjnych w grudniu 2026 r." (Ceny, Informacja Sygnalna) — https://new.stat.gov.pl/calendarium-custom-search?keyword=&ct=publications&sort_by=date_desc&results_per_page=1000&page=0&calendar_only=1&date_from=2026-12-31&date_to=2026-12-31 (calendar feed behind new.stat.gov.pl, read 2026-12-29T18:02Z; the entry itself was read in the same feed with a longer date range).
- Hour 09:30 CET, not 10:00: "Wszystkie "Opracowania sygnalne" GUS od 18.03.2026 publikowane są o godz. 09:30" — https://stat.gov.pl/kalendarium/31-12-2026.html (undated, read 2026-12-29T17:58Z). dpa-AFX agrees: "09:30 POL: Verbraucherpreise 12/26 (vorläufig)" — https://www.finanznachrichten.de/nachrichten-2026-12/70460889-wochenvorschau-termine-bis-8-januar-2027-016.htm (read 2026-12-29T17:58Z).
- Expected address, by the pattern of earlier months (not yet live): https://publikacje.new.stat.gov.pl/portal-publikacje/szybki-szacunek-wskaznika-cen-towarow-i-uslug-konsumpcyjnych-w-grudniu-2026-r

## Facts
- Derived claim: its outcome follows from the figure in pl-cpi-flash-dec-01; all facts are in data/dossiers/2027-01-01/pl-cpi-flash-dec-01.md.
- November 2026: 3.1% in the flash and the final figure — https://publikacje.new.stat.gov.pl/portal-publikacje/wskazniki-cen-towarow-i-uslug-konsumpcyjnych-w-listopadzie-2026-r (published 2026-12-15, read 2026-12-29T18:02Z) "w listopadzie 2026 r. wzrosły o 3,1%".
- November's index stood 3.1% above December 2025, so a fall of 0.1% or more on the month gives about 3.0% or lower and an unchanged index about 3.1% (our arithmetic from GUS's November release; ± 0.1 for rounding). In December 2025 the index was unchanged on the month.
- Named forecasts: Bank Millennium (21 December) and mBank (15 December) close to 3.1%; ING (15 December) slightly above November; Finwire's model (28 December) 2.9% — https://www.bankmillennium.pl/documents/d/guest/weekly261221, https://comparic.pl/inflacja-spadla-do-31-r-r-gus-potwierdza-co-dalej-z-cenami-w-grudniu/, https://think.ing.com/snaps/poland-core-inflation-holds-near-3-as-energy-shock-fails-to-spread/, https://finwire.pl/artykuly/inflacja-grudzien-2026-prognoza.
- Fuel is about 4-5% cheaper than in November on the month's average, by our arithmetic roughly −0.25 to −0.3 point on the CPI.

## Base rate
- Flash annual rate lower than the previous month's final rate: 11 of 19 flash releases (58%), March 2025–November 2026 (2025: April, May, July, August, October, November, December; 2026: May, June, October, November) — GUS flash releases and the chart of final rates in GUS's November 2026 flash PDF, https://publikacje.new.stat.gov.pl/portal-publikacje/szybki-szacunek-wskaznika-cen-towarow-i-uslug-konsumpcyjnych-w-listopadzie-2026-r. This case differs: much of 2025 was a steady disinflation, while the 2026 moves followed fuel prices and fuel taxes, which did not change in December.

## Our record for this kind of question
### Our record for this kind of question (dossier)
Class stats-release: 50 resolved claims in our editions before 2027-01-01; 60% came true.

## Case record: pl-cpi
No earlier claim of this case in our editions. (Related: pl-nbp-rates, pl-retail-sales.)

## Schedule slip
```
class                         prior   own         rate (P that the event slips)
stats-release                 0.01    0/139       0.001  [estimate]
```
- No sign that the date may move: 31 December is a normal working day for GUS and the December 2025 flash also came out on 31 December.

## Risks
- A stronger monthly rise in food or services than in December 2025 would offset the cheaper fuel and leave the rate at 3.1% or above.

## Missing
- A survey consensus.

## Sources
- As in data/dossiers/2027-01-01/pl-cpi-flash-dec-01.md.
