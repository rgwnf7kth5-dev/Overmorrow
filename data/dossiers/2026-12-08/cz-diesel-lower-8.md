# cz-diesel-lower-8
- **Claim:** The maximum retail price of diesel that the Czech Finance Ministry sets on Monday 7 December 2026 for Tuesday 8 December is lower than CZK 43.20 per litre, the cap valid from 5 to 7 December.
- **Criterion:** YES if the diesel (B7) maximum price in CZK per litre including VAT declared for 8 Dec 2026 in the Finance Ministry's Cenový věstník issued on Mon 7 Dec 2026 (or as given on mf.gov.cz or reported by ČTK) is 43.19 or lower. NO if it is 43.20 or higher, or if no notice with a diesel maximum for 8 Dec is issued by 23:59 on 7 Dec 2026 (Europe/Prague). Issued but not yet readable leaves it pending.
- **Derived from:** cz-diesel-max-8 (event "<", x = 43.20). All facts, schedule, base rate, case record, slip and risks are in data/dossiers/2026-12-08/cz-diesel-max-8.md.
- **Written at:** 2026-12-05T19:05+01:00

## Schedule
- See cz-diesel-max-8.md: regulation 231/2026 § 2(4), notice every working day for the following day — https://e-sbirka.gov.cz/sb/2026/231?zalozka=text (read 2026-12-05T18:00Z).

## Facts
- Cap valid 5–7 Dec: diesel 43.20 CZK/l — https://mf.gov.cz/assets/attachments/2026-12-04_Cenovy-vestnik-139-2026.pdf (published 2026-12-04 14:04 CET, read 2026-12-05T17:58Z) "43,20 Kč s DPH / litr."
- Monday's notice replaces the Platts quotation of 1 Dec with that of 4 Dec and the wholesale offers of 2 Dec with those of 7 Dec (regulation 231/2026 § 2(2)).
- NY Harbor ULSD futures closed at 3.4600 USD/gal on 4 Dec against 3.7557 on 1 Dec (-7.9%); USD/CZK 22.490 against 22.392 — https://query1.finance.yahoo.com/v8/finance/chart/HO%3DF?range=10d&interval=1d (read 2026-12-05T17:58:45Z).
- The diesel cap rose at each of the last five notices (+0.24, +0.03, +0.11, +0.06, +0.03) after falling at the four before (věstníky 129–139).

## Base rate
- Diesel cap lower than the day before: 4 of 10 notices from 23 Nov to 4 Dec (n = 10, věstníky 129–139). This case differs by the size of the fall in the stand-in for the incoming quotation.
- Own record: regulated-cap-falls-next-day yes 4 / no 0 — hint (n = 4).

## Case record
See cz-diesel-max-8.md (block pasted there as it stands; case cz-fuel-price-caps).

## Schedule slip
- other-scheduled: rate 0.082 (12/146, prior 0.07) [estimate], run 2026-12-05T17:59Z.

## Risks
- See cz-diesel-max-8.md: stand-in may misstate Friday's European quotation; Monday's wholesale offers unknown; rounding.

## Sources
- As in cz-diesel-max-8.md.
