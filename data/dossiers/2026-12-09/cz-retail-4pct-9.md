# cz-retail-4pct-9
- **Claim:** Czech retail sales excluding motor vehicles grew by 4.0% or more year on year in October 2026, according to ČSÚ's first estimate.
- **Criterion:** YES if the real, working-day-adjusted year-on-year change of retail sales excluding motor vehicles for October 2026 in the first sentence of ČSÚ's release "Maloobchod – říjen 2026", published on 8 Dec 2026, is 4.0% or higher. NO if it is 3.9% or lower, or if ČSÚ does not publish the release by 23:59 Prague time on 8 Dec 2026. Later revisions do not count. If the page cannot be read the claim stays pending.
- **Deadline:** 2026-12-08T23:59:00+01:00. Release 09:00 Prague.
- **Written at:** 2026-12-06T18:10Z
- Derived from the interval claim cz-retail-oct-9 (same figure, event "> 3.95"; ČSÚ publishes one decimal). Full facts in `data/dossiers/2026-12-09/cz-retail-oct-9.md`.

## Why this line
- 4.0 sits at the working centre (no poll yet) and just under September's 4.1; "does growth stay at four percent" is the round line, and analysts' full-year views cluster around "about four percent" — https://www.ceskenoviny.cz/zpravy/2869894 (published 2026-09-04, read 2026-12-06T17:59Z) "Za celý letošní rok analytici předpokládají růst maloobchodních tržeb kolem čtyř procent."

## Schedule
- https://csu.gov.cz/rychle-informace/maloobchod-zari-2026 (published 2026-11-05, read 2026-12-06T17:58Z) "Termín zveřejnění další RI: 8. 12. 2026"; https://csu.gov.cz/produkty/newsletter-49-kalendarni-tyden-2026 (dated 2026-12-04, read 2026-12-06T17:58Z) "8. 12. Maloobchod - říjen 2026".

## Facts
- September 2026, first release: +4.1% y/y, +0.1% m/m — https://csu.gov.cz/rychle-informace/maloobchod-zari-2026 (published 2026-11-05, read 2026-12-06T17:58Z) "Maloobchodní tržby se v září reálně meziročně zvýšily o 4,1 % a meziměsíčně o 0,1 %." Analysts polled by Bloomberg had expected 4.7 (address in the signals file of cz-retail-oct-9).
- First releases of 2026: 5.0, 4.1, 4.9, 1.6, 4.7, 3.6, 4.8, 4.3, 4.1 (January–September; ČSÚ release pages listed in the main dossier, read 2026-12-06T17:58Z).
- Base: October 2025 +2.8% y/y, +0.4% m/m (first release) — https://csu.gov.cz/rychle-informace/maloobchod-rijen-2025 (published 2025-12-05, read 2026-12-06T17:58Z). Own arithmetic: holding 4.1 needs about +0.4% m/m in October 2026; August and September brought +0.2 and +0.1.
- Real wages Q3 2026 +3.7% — https://csu.gov.cz/rychle-informace/prumerne-mzdy-3-ctvrtleti-2026 (published 2026-12-04, read 2026-12-06T18:01Z). Consumer confidence November 104.5 (+0.2) — https://csu.gov.cz/rychle-informace/konjunkturalni-pruzkumy-listopad-2026 (published 2026-11-24, read 2026-12-06T18:01Z).
- Fuel relief restored from October after real fuel sales fell 4.5% y/y in September (ČSÚ page above; Raiffeisenbank comment, address in the signals file of cz-retail-oct-9).
- ING, 4 Dec: "continued robust retail sales in October", no number — https://think.ing.com/articles/cee-cca-week-ahead-turkey-rate-decision-and-inflation-data-from-hungary-and-czech-republic/ (read 2026-12-06T17:58Z).
- No analysts' poll for October found on 6 Dec; the morning must look for it. Usual surprise about 1.0 pp (rms of eight sourced releases; 0.38 for 2026 alone) — main dossier.

## Base rate
- Class `stats-release-beats-threshold` (pipeline/reference-classes.json): own record 23 yes, 12 no (n = 35), rate 0.66; no outside rate. This case differs: the line is set at an arithmetic centre, not at a polled consensus.
- Hint (n = 9): first releases of 2026 at 4.0 or more: 7 of 9 (not April 1.6, June 3.6). Over the twelve latest first releases (October 2025–September 2026): 8 of 12 (also not October 2025 2.8, December 2025 1.8). Source: ČSÚ release pages.

## Case record
## Case record: cz-retail-sales
Earlier claims of this running story in our editions, oldest first (1; 0 still pending). Outcomes are from data/resolutions.
- edition 2026-11-06 (events of 2026-11-05), cz-retail-sep-1: Czech retail sales, September — measured 4.1

## Schedule slip
- `node scripts/refdata/slip.mjs stats-release`: prior 0.01, own 0/100, rate 0.002 [estimate]. No sign of a move.

## Risks
- The line is at the centre: a tenth either way decides it. September's own m/m pace (+0.1) against the October 2025 base (+0.4) points just under 4; cheaper fuel and internet sales point over.
- Only the first figure counts; revisions of 0.1–0.3 point are usual.

## Sources
- https://csu.gov.cz/rychle-informace/maloobchod-zari-2026
- https://csu.gov.cz/produkty/newsletter-49-kalendarni-tyden-2026
- https://csu.gov.cz/rychle-informace/maloobchod-rijen-2025
- https://csu.gov.cz/rychle-informace/prumerne-mzdy-3-ctvrtleti-2026
- https://csu.gov.cz/rychle-informace/konjunkturalni-pruzkumy-listopad-2026
- https://think.ing.com/articles/cee-cca-week-ahead-turkey-rate-decision-and-inflation-data-from-hungary-and-czech-republic/
- https://www.ceskenoviny.cz/zpravy/2869894
- and all sources of data/dossiers/2026-12-09/cz-retail-oct-9.md
