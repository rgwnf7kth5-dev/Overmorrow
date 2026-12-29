# pl-cpi-flash-dec-01 (main claim, interval, story pl-flash-cpi)

- **Claim:** GUS's flash estimate puts Poland's annual consumer price inflation (CPI) in December 2026 at … %.
- **Criterion:** The annual rate of change of consumer prices in Poland for December 2026 (December 2025 = 100, all items, "ogółem"), in % to one decimal, as printed in the flash estimate of Statistics Poland (GUS), 'Szybki szacunek wskaźnika cen towarów i usług konsumpcyjnych w grudniu 2026 r.', due on Thursday 31 December 2026 at 09:30 CET. Only this first release counts: the final December figure (January 2027), the harmonised index (HICP), core inflation, the monthly change and the average for 2026 do not. If GUS's page cannot be read, the figure quoted from the release by a news agency may be used; GUS's release prevails. The claim stays pending while the flash estimate is not published; if it is not published on 31 December 2026, the first release of it decides when it appears.
- **Event window:** 2026-12-31T09:30:00+01:00 to 2026-12-31T23:59:00+01:00 (Europe/Warsaw).
- **Deadline (resolves by):** 2027-01-02T05:00:00+01:00
- **Written:** 2026-12-29T19:20+01:00 (Europe/Paris). Read times are UTC. Case key: pl-cpi (new). Slip class: stats-release.

## Schedule
- CONFIRMED by GUS. Its release calendar lists for 31 December 2026 "Szybki szacunek wskaźnika cen towarów i usług konsumpcyjnych w grudniu 2026 r." (Ceny, Informacja Sygnalna) — https://new.stat.gov.pl/calendarium-custom-search?keyword=&ct=publications&sort_by=date_desc&results_per_page=1000&page=0&calendar_only=1&date_from=2026-12-31&date_to=2026-12-31 (calendar feed behind new.stat.gov.pl, read 2026-12-29T18:02Z; the entry itself was read in the same feed with a longer date range).
- Hour 09:30 CET, not 10:00: "Wszystkie "Opracowania sygnalne" GUS od 18.03.2026 publikowane są o godz. 09:30" — https://stat.gov.pl/kalendarium/31-12-2026.html (undated, read 2026-12-29T17:58Z). dpa-AFX agrees: "09:30 POL: Verbraucherpreise 12/26 (vorläufig)" — https://www.finanznachrichten.de/nachrichten-2026-12/70460889-wochenvorschau-termine-bis-8-januar-2027-016.htm (read 2026-12-29T17:58Z).
- Expected address, by the pattern of earlier months (not yet live): https://publikacje.new.stat.gov.pl/portal-publikacje/szybki-szacunek-wskaznika-cen-towarow-i-uslug-konsumpcyjnych-w-grudniu-2026-r

## Facts
### Starting point
- November 2026, flash: +3.1% y/y, −0.2% m/m; food +0.3% y/y and +0.5% m/m, electricity, gas and other fuels +6.5% and +0.6%, motor fuels +10.1% and −7.6% — https://publikacje.new.stat.gov.pl/portal-publikacje/szybki-szacunek-wskaznika-cen-towarow-i-uslug-konsumpcyjnych-w-listopadzie-2026-r (published 2026-11-30, read 2026-12-29T18:02Z; table from the PDF linked there) "wzrosły o 3,1% (wskaźnik cen 103,1) … a w porównaniu z poprzednim miesiącem spadły o 0,2%".
- November 2026, final: the same, 3.1% y/y and −0.2% m/m; services +5.3%, goods +2.3% y/y — https://publikacje.new.stat.gov.pl/portal-publikacje/wskazniki-cen-towarow-i-uslug-konsumpcyjnych-w-listopadzie-2026-r (published 2026-12-15, read 2026-12-29T18:02Z) "w listopadzie 2026 r. wzrosły o 3,1% w porównaniu z analogicznym miesiącem ub. roku (przy wzroście cen usług o 5,3% i towarów o 2,3%)".
- Path of the annual rate in 2026 (final, January-October): 2.1, 2.1, 3.0, 3.2, 3.1, 2.5, 3.0, 3.4, 4.1, 3.5; November 3.1 — chart in GUS's November flash PDF, linked from https://publikacje.new.stat.gov.pl/portal-publikacje/szybki-szacunek-wskaznika-cen-towarow-i-uslug-konsumpcyjnych-w-listopadzie-2026-r. The flash equalled the final figure except in September (4.0, then 4.1).
- Core inflation 3.2% in November after 2.9% in October (NBP) — https://finwire.pl/artykuly/inflacja-ponizej-gornego-pasma-celu-nbp-bgk-grudzien-2026 (published 2026-12-23, read 2026-12-29T18:09Z) "Według NBP wzrosła w listopadzie do 3,2% r/r z 2,9% w październiku".

### Base effect
- December 2025: 0.0% m/m, 2.4% y/y in flash and final alike; food 0.0%, household energy 0.0%, motor fuels −0.9% m/m; services +0.2%, goods −0.1% — https://publikacje.new.stat.gov.pl/portal-publikacje/szybki-szacunek-wskaznika-cen-towarow-i-uslug-konsumpcyjnych-w-grudniu-2025-r (published 2025-12-31, read 2026-12-29T18:02Z) and https://publikacje.new.stat.gov.pl/portal-publikacje/wskazniki-cen-towarow-i-uslug-konsumpcyjnych-w-grudniu-2025-r (published 2026-01-15, read 2026-12-29T18:02Z) "W porównaniu z poprzednim miesiącem ceny towarów i usług pozostały na niezmienionym poziomie".
- In November 2026 prices were 3.1% above December 2025 (index 103.1, December 2025 = 100) — GUS final release, PDF https://publikacje.new.stat.gov.pl/sites/default/files/2026-12/wskazniki_cen_towarow_i_uslug_konsumpcyjnych_w_listopadzie_2026_r.pdf (published 2026-12-15, read 2026-12-29T18:05Z). Our arithmetic: the December annual rate is therefore about 3.1 plus the monthly change: −0.3% gives 2.8; −0.2% 2.9; −0.1% 3.0; 0.0% 3.1; +0.1% 3.2; +0.2% 3.3 (each ± 0.1 for rounding).

### Motor fuel (cheaper than in November, mainly diesel)
- Average pump prices, EU Oil Bulletin, zlotys per litre. Petrol 95: 5.83 on 23 November, 5.82 on 14 December, 5.80 on 21 December (5.76 a year earlier) — https://finwire.pl/cena-benzyny (modified 2026-12-29, read 2026-12-29T18:04Z). Diesel: 7.25, 6.77 and 6.71 (6.05 a year earlier) — https://finwire.pl/cena-diesla (modified 2026-12-29, read 2026-12-29T18:04Z) "Miesiąc wcześniej 23.11.2026 7,25 zł -54 gr -7,4%".
- LPG 3.75 on 21 December, 3.79 on 14 December, peak 3.96 on 16 November — https://finwire.pl/ceny-paliw (read 2026-12-29T18:02Z).
- Official maximum prices, our daily average from the ministry's notices listed at https://finwire.pl/ceny-paliw (read 2026-12-29T18:04Z): petrol 95 6.04 in November and 5.92 on 1-30 December (−2.0%); diesel 7.59 and 7.01 (−7.6%). The same averages fell 10.7% and 5.2% from October to November, when GUS measured −7.6% for motor fuels.
- Fuel took 0.47 point off the CPI in November (−7.6% m/m) — GUS final release, PDF above, chart of contributions "Paliwa i smary do prywatnych środków transportu -0,47". The implied weight is about 6%.
- Our arithmetic: fuel about 4-5% cheaper on the month takes roughly 0.25-0.3 point off the CPI, against about 0.05 in December 2025. With everything else unchanged, as in December 2025, the annual rate comes to about 2.9%; each 0.1% on the month in food, services and the rest adds about 0.1.
- Fuel taxes did not change between November and December: the third edition of the CPN package has run since 3 October — https://biznes.interia.pl/gospodarka/news-wiadomo-co-dalej-z-programem-cpn-ogloszono-wyczekiwana-decyz,nId,23593385 (published 2026-12-29T13:24+01:00, read 2026-12-29T18:02Z) "Trzecia edycja rządowego pakietu została uruchomiona 3 października". On 29 December the government kept the 8% VAT and the maximum prices for January but let the excise cut lapse; this does not touch December — https://www.money.pl/finanse/pakiet-cpn-przedluzony-ale-juz-bez-nizszej-akcyzy-tak-komentuja-to-w-sieci-7366905198422432a.html (published 2026-12-29T17:29Z, read 2026-12-29T18:02Z) "Od stycznia pakiet Ceny Paliwa Niżej będzie zawierał obniżony VAT. Akcyza wróci do poprzednich stawek".

### Food, household energy, the rest
- Food (weight 25.9% — GUS final release PDF) rose 0.5% on the month in November, ending five months of annual deflation — https://think.ing.com/snaps/poland-core-inflation-holds-near-3-as-energy-shock-fails-to-spread/ (published 2026-12-15, read 2026-12-29T17:58Z) "November also marked the end of five consecutive months of deflation in food and non-alcoholic beverages". Finwire assumes +0.7% in December, against 0.0% in December 2025.
- Household electricity and gas tariffs do not change in December — https://finwire.pl/artykuly/inflacja-grudzien-2026-prognoza (published 2026-12-24, modified 2026-12-28T15:03Z, read 2026-12-29T17:58Z) "Taryfy prądu i gazu zatwierdzane przez URE w grudniu 2026 się nie zmieniają". The decisions for 2027 apply from January.
- Core prices have been broadly flat on the month for three months; ING links November's rise in the annual core rate to package holidays — same ING page "core prices have remained broadly unchanged over the past three months".

## Consensus and usual surprise
- **No survey consensus for December was found.** The PAP Biznes calendar of 21 December was found in search but could not be read; the one consensus-type calendar we did read (Bank Millennium) prints only the previous figure for this release.
- Named forecasts:
  - Bank Millennium, 21 December: close to November's 3.1% — https://www.bankmillennium.pl/documents/d/guest/weekly261221 (dated 2026-12-21, read 2026-12-29, about 18:10Z) "Według naszej prognozy będzie ona zbliżona do odczytu za listopad (3,1% r/r)".
  - mBank, about 15 December: similar to November — https://comparic.pl/inflacja-spadla-do-31-r-r-gus-potwierdza-co-dalej-z-cenami-w-grudniu/ (published 2026-12-15T12:05Z, read 2026-12-29T18:00Z) "mBank spodziewa się w grudniu inflacji na zbliżonym poziomie".
  - ING, 15 December: slightly higher than November — https://think.ing.com/snaps/poland-core-inflation-holds-near-3-as-energy-shock-fails-to-spread/ "We expect inflation to rise slightly in December".
  - Finwire (a financial website's own model), fixed on 28 December: 2.9%, −0.18% m/m, with fuel −5.2% m/m; an earlier version of the same page said 3.0% — https://finwire.pl/artykuly/inflacja-grudzien-2026-prognoza "Finwire Nowcast prognozuje inflację CPI w grudniu 2026 na 2,9% r/r".
- **Stand-in: 3.1, not a consensus**: the middle of the four, two at about 3.1, one slightly above, one at 2.9. Three of the four date from 21 December or earlier.
- **Usual surprise (scale): 0.25 point** = root mean square of GUS flash minus published consensus over the last 12 flash releases (October 2025–November 2026); over all 19 since March 2025 it is 0.22, over the nine of 2026 0.28. Mean −0.09 (last 12: −0.13). The flash was below consensus in 14 of 19, equal in one, above in four; five of the last seven were below. GUS publishes no flash for January and February.

| Month | GUS flash | Consensus | Difference | Consensus source (note) |
|---|---|---|---|---|
| Mar 2025 | 4.9 | 5.05 | -0.15 | https://xyz.pl/inflacja-w-marcu-nizsza-od-prognoz-znikaja-kolejne-przeszkody-dla-rozpoczecia-cyklu-obnizek-stop/ ("5-5,1 proc.", midpoint) |
| Apr 2025 | 4.2 | 4.3 | -0.10 | https://xyz.pl/dzieje-sie/inflacja-w-kwietniu-2025-r-dane-gus-1687 ("na poziomie 4,3 proc.") |
| May 2025 | 4.1 | 4.2 | -0.10 | https://xyz.pl/niespodziewany-wzrost-inwestycji-inflacja-spada-szybciej-od-prognoz/ ("Konsensus zakładał inflację na poziomie 4,2 proc.") |
| Jun 2025 | 4.1 | 4 | +0.10 | https://xyz.pl/dzieje-sie/inflacja-w-polsce-w-czerwcu-sa-najnowsze-dane-1103 (PAP Biznes, range 3.9-4.2) |
| Jul 2025 | 3.1 | 2.85 | +0.25 | https://300gospodarka.pl/news/inflacja-w-lipcu-dane-gus ("2,85 proc.") |
| Aug 2025 | 2.8 | 2.9 | -0.10 | https://300gospodarka.pl/news/inflacja-08-2025-dane-gus |
| Sep 2025 | 2.9 | 3 | -0.10 | https://xyz.pl/dzieje-sie/inflacja-konsumencka-we-wrzesniu-2467 |
| Oct 2025 | 2.8 | 2.9 | -0.10 | https://xyz.pl/dzieje-sie/inflacja-w-pazdzierniku-2025-r-8178 (PAP) |
| Nov 2025 | 2.4 | 2.6 | -0.20 | https://xyz.pl/dzieje-sie/inflacja-w-listopadzie-w-2025-r-dane-gus-9292 (PAP) |
| Dec 2025 | 2.4 | 2.5 | -0.10 | https://xyz.pl/dzieje-sie/inflacja-w-grudniu-u-celu-nbp-2051 |
| Mar 2026 | 3.0 | 3.3 | -0.30 | https://xyz.pl/dzieje-sie/inflacja-w-marcu-2026-r-1833 (PAP) |
| Apr 2026 | 3.2 | 3 | +0.20 | https://xyz.pl/dzieje-sie/inflacja-w-kwietniu-2026-r-poznalismy-szybki-szacunek-gus-2470 (PAP) |
| May 2026 | 3.1 | 3.7 | -0.60 | https://xyz.pl/nanoanalizy/sensacyjny-odczyt-inflacja-nizsza-o-06-pkt-proc-od-prognoz-4115 (3.6-3.7 also in 300gospodarka; another xyz.pl item gives 3.2 for PAP, which contradicts both and was not used) |
| Jun 2026 | 2.5 | 2.7 | -0.20 | https://xyz.pl/dzieje-sie/inflacja-w-czerwcu-2026-r-poznalismy-szybki-szacunek-gus-2933 (PAP; Pekao quotes 2.8) |
| Jul 2026 | 3.0 | 3 | 0.00 | https://300gospodarka.pl/news/inflacja-lipiec-2026-wstepne-dane-gus ("zgodny z konsensusem rynkowym" (no figure printed)) |
| Aug 2026 | 3.4 | 3.1 | +0.30 | https://300gospodarka.pl/news/inflacja-sierpien-2026-finalne-dane-i-pkb |
| Sep 2026 | 4.0 | 4.1 | -0.10 | https://xyz.pl/dzieje-sie/inflacja-we-wrzesniu-dotarla-do-kolejnej-granicy-sa-najnowsze-dane-gus-3871 (PAP) |
| Oct 2026 | 3.5 | 3.7 | -0.20 | https://xyz.pl/dzieje-sie/inflacja-w-pazdzierniku-ponizej-prognoz-3949 |
| Nov 2026 | 3.1 | 3.3 | -0.20 | https://xyz.pl/dzieje-sie/inflacja-w-listopadzie-nizsza-od-prognoz-gus-podal-nowe-dane-2639 (PAP) |

- Flash figures: GUS releases, pattern https://publikacje.new.stat.gov.pl/portal-publikacje/szybki-szacunek-wskaznika-cen-towarow-i-uslug-konsumpcyjnych-w-listopadzie-2026-r (read 2026-12-29T18:02-18:12Z); May, June, July and September 2025 from the articles in the table. All articles read 2026-12-29T18:06-18:13Z.
- No Polish CPI series in our reference data.
- Start quantiles, `node scripts/refdata/models.mjs quantiles 3.1 0.25 1.6`: q10 2.59, q50 3.10, q90 3.61.

## Base rate
- None for an interval claim. The flash and final December figures were equal in 2025 (2.4).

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
- Higher than the stand-in: food rising faster than in the flat December of 2025; package holidays and other services; fuel weighing less in GUS's sample than in the bulletin; diesel at the pump rose again after 17 December (maximum price 6.79 to 6.97 on 24 December).
- Lower than the stand-in: diesel is about 7% cheaper than a month ago and the bank forecasts give no fuel assumption; consensus forecasts have been too high in most months since spring 2025; vegetables surprised on the low side in May and June.

## Missing
- A survey consensus (PAP Biznes, Reuters, Bloomberg) and the December forecasts of PKO BP, Pekao, Credit Agricole and Erste.
- Unreachable: strefainwestorow.pl (PAP Biznes copy), bankier.pl, investing.com, e-petrol.pl, bosbank.pl, isbnews.pl, fxstreet.com, intellinews.com, credit-agricole.pl, the Nasdaq economic calendar. tradingeconomics.com and biznes.pap.pl opened without content.

## Sources
- GUS: the calendar, https://publikacje.new.stat.gov.pl/portal-publikacje/szybki-szacunek-wskaznika-cen-towarow-i-uslug-konsumpcyjnych-w-listopadzie-2026-r, https://publikacje.new.stat.gov.pl/portal-publikacje/wskazniki-cen-towarow-i-uslug-konsumpcyjnych-w-listopadzie-2026-r, https://publikacje.new.stat.gov.pl/sites/default/files/2026-12/wskazniki_cen_towarow_i_uslug_konsumpcyjnych_w_listopadzie_2026_r.pdf, https://publikacje.new.stat.gov.pl/portal-publikacje/szybki-szacunek-wskaznika-cen-towarow-i-uslug-konsumpcyjnych-w-grudniu-2025-r, https://publikacje.new.stat.gov.pl/portal-publikacje/wskazniki-cen-towarow-i-uslug-konsumpcyjnych-w-grudniu-2025-r; the flash releases for the months in the table
- https://www.bankmillennium.pl/documents/d/guest/weekly261221
- https://think.ing.com/snaps/poland-core-inflation-holds-near-3-as-energy-shock-fails-to-spread/
- https://comparic.pl/inflacja-spadla-do-31-r-r-gus-potwierdza-co-dalej-z-cenami-w-grudniu/
- https://finwire.pl/artykuly/inflacja-grudzien-2026-prognoza; https://finwire.pl/nowcast; https://finwire.pl/ceny-paliw; https://finwire.pl/cena-benzyny; https://finwire.pl/cena-diesla
- https://www.money.pl/finanse/pakiet-cpn-przedluzony-ale-juz-bez-nizszej-akcyzy-tak-komentuja-to-w-sieci-7366905198422432a.html
- https://biznes.interia.pl/gospodarka/news-wiadomo-co-dalej-z-programem-cpn-ogloszono-wyczekiwana-decyz,nId,23593385
- https://www.finanznachrichten.de/nachrichten-2026-12/70460889-wochenvorschau-termine-bis-8-januar-2027-016.htm
- https://think.ing.com/articles/poland-investment-props-up-growth-as-cheaper-fuel-drags-inflation-lower/
- The articles of xyz.pl and 300gospodarka.pl in the table
