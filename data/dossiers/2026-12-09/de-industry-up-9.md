# de-industry-up-9
Claim: German industrial production rose in October from September (a month-on-month change above 0.0%).
Criterion: YES if the headline of the Destatis press release "Produktion im Oktober 2026", published on Tuesday 8 Dec 2026 (Europe/Berlin), gives a change on the previous month of real, seasonally and calendar-adjusted production in industry (Produzierendes Gewerbe) for October 2026 above 0.0% (first release). NO if the published change is 0.0% or negative. NO if Destatis publishes no such release on 8 Dec 2026. Pending if published but not yet readable. Later revisions and the narrower figure excluding energy and construction do not decide.
Deadline: 2026-12-08T23:59:00+01:00 (Europe/Berlin)
Written: 2026-12-06T19:05+01:00
Derived from the interval claim de-industry-oct-9 (same figure, event "> 0.0"); the full facts, table and sources are in data/dossiers/2026-12-09/de-industry-oct-9.md.

## Schedule
- dpa-AFX weekly preview, Tuesday 8 December: "08:00 DEU: Industrieproduktion 10/26" — https://www.ariva.de/news/wochenvorschau-termine-bis-9-dezember-2026-12220528 (published 2026-11-25 17:39, read 2026-12-06T17:59Z). Econoday's event page is dated 2026-12-08 02:00 US Eastern — https://www.cmegroup.com/education/events/econoday/674393 (read 2026-12-06T17:59Z). Destatis's own weekly table could not be read (script-loaded).

## Facts
- September 2026, first release: +0.7% on the month; August revised to +1.0% from +2.0%; Q3 against Q2 −0.4%; car output +17.1% after plant holidays, machinery −6.5%, construction −2.6% — https://www.destatis.de/DE/Presse/Pressemitteilungen/2026/11/PD26_389_421.html (published 2026-11-06, read 2026-12-06T17:59Z) "Produktion im September 2026: +0,7 % zum Vormonat".
- Consensus for October: none published yet (read state 2026-12-06T18:00Z); the morning run must add it.
- Truck toll mileage index, October: −1.6% on September — https://www.verkehrsrundschau.de/nachrichten/transport-logistik/lkw-maut-index-gibt-im-oktober-deutlich-nach-3932731 (published 2026-11-09, read 2026-12-06T17:59Z) "sank der kalender- und saisonbereinigte Lkw-Maut-Fahrleistungsindex um 1,6 Prozent".
- Manufacturing PMI October 54.2 after 53.9, output growth "moderated slightly" but continued — https://www.cmegroup.com/education/events/econoday/674509 (read 2026-12-06T17:59Z).
- October new orders come out on Monday 7 Dec 08:00 (Econoday consensus +1.0% after +4.4%) — https://www.cmegroup.com/education/events/econoday/674522 (read 2026-12-06T18:00Z).

## Base rate
- Class: first-release month-on-month change of German production in industry, last twelve releases (Oct 2025 – Sep 2026): above 0.0 in 7 of 12 (0.58), below in 5 of 12, never exactly 0.0; the consensus had the sign right in 7 of the 11 months in which it was not zero. Source: table in de-industry-oct-9.md (Econoday pages https://www.cmegroup.com/education/events/econoday/674382 … /674392 and Börsen-Zeitung for October 2025). How this case differs: it follows a September lifted by a 17% rebound in car output, and the truck toll index for October fell.
- Hint (n = 2): months that followed a first-release rise of at least 1.5% — Nov 2025 (+0.8 after +1.8) and Sep 2026 (+0.7 after +2.0): both rose; too few for a rate, the wider class is the twelve releases above.

## Case record
## Case record: de-industrial-production
No earlier claim of this case in our editions.

(`node scripts/case-ledger.mjs de-industrial-production --before 2026-12-09 --series de-industry-up-9`, run 2026-12-06T18:00Z.)

## Schedule slip
- `node scripts/refdata/slip.mjs stats-release` (run 2026-12-06T18:00Z): `stats-release  0.01  0/100  0.002  [estimate]`. No sign of a move.

## Risks
- A figure of exactly 0.0% counts as NO.
- Give-back in car output after September's rebound; swings in construction and energy; revision of the September level in the same release.
- Early signals disagree (toll index down, PMI output up); no consensus yet.

## Sources
- See de-industry-oct-9.md; pages cited above: destatis.de PD26_389, ariva.de weekly preview, cmegroup.com Econoday pages 674382–674393, 674509, 674522, verkehrsrundschau.de.
