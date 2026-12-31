# cz-ccs-diesel-4100-03

- **Claim:** The average price of diesel at Czech filling stations on Sunday 3 January 2027, the third day without price caps and with the full excise duty, is 41.00 CZK per litre or more according to CCS. (Binary claim, derived from cz-ccs-diesel-03: value > 40.995.)
- **Criterion:** YES if the average price of diesel in the Czech Republic for 3 January 2027 according to CCS is 41.00 CZK per litre or more; NO if it is 40.99 or less (to two decimals). The figure is the entry for 03.01.2027 in the daily tables at [address 1 in the signals file] (column 'Nafta reálné ceny') or [address 2 in the signals file], or the one ČTK (ceskenoviny.cz or a medium carrying ČTK) or another Czech news medium quoting CCS gives as the national average for Sunday 3 January 2027. If they differ, ČTK decides. Averages for other days or for the whole weekend, regional averages, premium fuels, surveys of single stations and data from other companies do not count. The first figure published for 3 January counts even if it appears days later; until one is published the claim stays pending, and a missing figure never makes it NO.
- **Event window:** 2027-01-03T00:00:00+01:00 to 2027-01-03T23:59:00+01:00 (Europe/Prague).
- **Deadline for evidence:** expected by 2027-01-04T19:00:00+01:00; resolves by 2027-01-05T05:00:00+01:00.
- **Written at:** 2026-12-31T19:02:16+01:00. Read times are UTC. Case key: cz-fuel-price-caps.

## Facts
- All facts, the schedule, the stand-in (40.70) and the scale (0.60) are in data/dossiers/2027-01-03/cz-ccs-diesel-03.md. This claim is computed from that interval.
- Why 41.00: it is the round level nearest the stand-in 40.70 (0.30 away; 40.00 is 0.70 away), and the level XTB named: the duty "může cenu nafty posunout nad 41 Kč za litr" — https://www.ceskenoviny.cz/zpravy/2920912 (published 2026-12-30 11:49, read 2026-12-31T17:57:34Z). It is half a scale above the stand-in. The limit 40.995 makes "41.00 or more" exact at two decimals.
- Needed from the last average (39.48 on 30 December): +1.52, that is 65% of the tax rise of 2.35 CZK with VAT.

## Base rate
- hint (n = 2): after both excise rises the average had gained more than 1.52 early: +2.25 by day three (July 2026), +1.68 by day two (August 2023), each time with fast-rising wholesale prices; now wholesale has fallen.
- Wider class: four-day changes, 3 November to 30 December 2026: 0 of 37 were +1.52 or more (overlapping pairs, no tax change among them, mostly falling prices).

## Our record for this kind of question
### Our record for this kind of question (dossier)
Class stats-release: 51 resolved claims in our editions before 2027-01-03; 59% came true.

## Case record
## Case record: cz-fuel-price-caps
Earlier claims of this running story in our editions, oldest first (30; 5 still pending). Outcomes are from data/resolutions.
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
- edition 2026-12-16 (events of 2026-12-15), cz-fuel-diesel-16: Diesel price cap for Wednesday 16 Dec (CZK/l) — measured 40.62
- edition 2026-12-16 (events of 2026-12-15), cz-fuel-diesel-lower-16: Wednesday's diesel cap below the weekend's 41.37 — happened
- edition 2026-12-17 (events of 2026-12-16), cz-fuel-diesel-17: Diesel price cap for Thursday 17 Dec (CZK/l) — measured 40.27
- edition 2026-12-17 (events of 2026-12-16), cz-fuel-diesel-lower-17: Thursday's diesel cap below Tuesday's 40.98 — happened
- edition 2026-12-18 (events of 2026-12-17), cz-fuel-diesel-18: Diesel price cap for Friday 18 Dec (CZK/l) — measured 40.13
- edition 2026-12-18 (events of 2026-12-17), cz-fuel-diesel-lower-18: Friday's diesel cap below Wednesday's 40.62 — happened
- edition 2026-12-19 (events of 2026-12-18), cz-fuel-diesel-19: Diesel price cap for the weekend 19–21 Dec (CZK/l) — measured 40.3
- edition 2026-12-19 (events of 2026-12-18), cz-fuel-diesel-lower-19: Weekend diesel cap below Thursday's 40.27 — did not happen
- edition 2026-12-22 (events of 2026-12-21), cz-fuel-diesel-22: Diesel price cap for Tuesday 22 December — measured 40.6
- edition 2026-12-22 (events of 2026-12-21), cz-fuel-diesel-lower-22: Diesel cap lower than at the weekend — did not happen
- edition 2026-12-22 (events of 2026-12-21), cz-fuel-regulation-extended-22: Cabinet extends fuel price caps beyond 31 December on Monday — did not happen
- edition 2026-12-23 (events of 2026-12-22), cz-fuel-diesel-23: Diesel price cap for Wednesday 23 December — measured 40.76
- edition 2026-12-31 (events of 2026-12-30), cz-fuel-diesel-cap-31: Last diesel price cap, for Thursday 31 December — pending
- edition 2027-01-01 (events of 2026-12-31), cz-ccs-diesel-01: Average diesel price as the caps end — pending
- edition 2027-01-01 (events of 2026-12-31), cz-ccs-diesel-3950-01: Diesel averages 39.50 CZK or more — pending
- edition 2027-01-02 (events of 2027-01-01), cz-ccs-diesel-02: Average diesel price on day one without caps — pending
- edition 2027-01-02 (events of 2027-01-01), cz-ccs-diesel-4000-02: Diesel averages 40 CZK or more on 1 January — pending

## Schedule slip
- Class stats-release: prior 0.01, own 0/142, rate 0.001 [estimate]. Forecast two days ahead (freeze on Friday morning 1 January). See the main dossier.

## Risks
- As in the main dossier: slow repricing over a holiday weekend, falling wholesale prices, crude's jump on 31 December, and a possible gap in the daily table.

## Sources
- See data/dossiers/2027-01-03/cz-ccs-diesel-03.md.
