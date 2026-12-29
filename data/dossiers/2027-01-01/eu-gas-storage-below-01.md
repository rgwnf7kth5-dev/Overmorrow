# eu-gas-storage-below-01 (secondary claim, binary, derived from eu-gas-storage-level-01, story eu-gas-storage)

- **Claim:** EU gas storage is below 54.50% full at the end of gas day 30 December 2026 (06:00 CET on 31 December), according to Gas Infrastructure Europe's AGSI+ data.
- **Criterion:** YES if the value that settles eu-gas-storage-level-01 (the EU aggregate 'full' percentage for the gas day labelled 30 December 2026, which ends at 06:00 CET on 31 December, first read by the resolver from AGSI+ or, if AGSI+ cannot be read, from a page or news agency reproducing it, between 19:00 CET on 31 December 2026 and 05:00 CET on 2 January 2027) is 54.49% or lower; NO if it is 54.50% or higher. The value is taken exactly as eu-gas-storage-level-01 takes it: the earliest value read on AGSI+ in that window counts, whatever a mirror or news agency showed earlier or later, and a mirror or news agency is used only if AGSI+ cannot be read at any time in that window (then its earliest reading counts); a value shown with more than two decimals is rounded to two (54.496 = 54.50); a value readable only to one decimal is taken as it stands (54.5 = 54.50, so NO; 54.4 = YES). Later revisions do not count. Pending while no value for that gas day is shown in the window; if none is shown by 05:00 CET on 2 January 2027, the value first published for that gas day decides by the same rules.
- **Derivation:** from eu-gas-storage-level-01, event "<", x = 54.5.
- **Event window:** gas day 30 December, 2026-12-30T06:00+01:00 to 2026-12-31T06:00+01:00. Publication expected 2026-12-31 19:30 CET.
- **Deadline (resolves by):** 2027-01-02T05:00+01:00
- **Written:** 2026-12-29T19:33Z. Read times are UTC. Case key: eu-gas-storage-winter-2026. Slip class: stats-release.

## Threshold
- 54.50% is the half-point line nearest the main claim's reference (54.53%). The line of the 26 December edition was the same number for an earlier gas day.
- From 54.68% on gas day 28 the level must fall by more than 0.18 point in two gas days, 0.09 a day: 0.36 times the pre-holiday pace (0.250) and 1.19 times the pace of the last seven gas days (0.076).

## Schedule
- A gas day runs 06:00 to 06:00 CET and carries the date on which it starts; gas day 30 December ends at 06:00 on Thursday 31 December. AGSI+ publishes daily at 19:30 CET with a second update at 23:00 — https://www.gie.eu/transparency-platform/GIE_API_documentation_v007.pdf (read by the first dossier of this case 2026-12-23T17:59Z; not re-read today, the reader does not open PDF files).
- 31 December: AGSI+'s own notices list no interruption or holiday schedule; the only December notice is a change of capacity from 1 January — https://agsi.gie.eu/api/news (notice of 2026-12-28 12:00, read 2026-12-29T18:02Z) "UGS Jemgum (EWE) : Increase WGV and storage capacity as of 01/01/2027" (300 GWh from 06:00 CET on 1 January, so after this gas day). Publication ran through Christmas: gas days 24 to 28 December all appeared. No source states the hour for 31 December specifically.
- Mirrors can lag: on 29 December gas day 28 was on none of the pages read at 20:15 CET and on two of them (gaslevel.eu, gasalpha.com) at 20:33 CET; gasspeicherkarte.de still lagged; on 27 December one mirror was a day behind at 21:22 CET.

## Facts
All facts are in data/dossiers/2027-01-01/eu-gas-storage-level-01.md. The essentials:
- Gas day 27 December: 54.78%, −0.04 point on the day — https://gasspeicherkarte.de/gasspeicher-europa (read 2026-12-29T17:58Z) "Ausspeicherung (−0,04 Prozentpunkte)".
- Gas day 28 December, the regular evening release: 54.68%, 619 of 1,132 TWh, net withdrawal 1,050 GWh, down 0.10 point — https://www.gaslevel.eu/ (modified 2026-12-29T19:21Z, read 19:33Z) "EU gas storage is 54.7 % full, 619 of 1,132 TWh, against 63.7% a year ago"; "On 28 December 2026 Europe took 1.1 TWh out of storage"; page data ["2026-12-28",-1050,54.68].
- Daily changes since 21 December, points: −0.30, −0.30, −0.17, 0.00, +0.04, +0.04, −0.04, −0.10 — page data of https://www.gaslevel.eu/ (read 19:33Z).
- Gas day 30 December is forecast mild and windy north of the Alps (Amsterdam 7.5 °C, Paris 8.6, Berlin 7.9), Milan 4.1 °C with little wind — https://api.met.no/weatherapi/locationforecast/2.0/compact (run of 2026-12-29T17:18Z, read 18:02Z).

## Base rate
- Class: years 2011–2025 in which the fall per day from gas day 28 to gas day 30 December was more than 0.36 times the mean daily fall of gas days 17–23 December: 12 of 15 (2011, 2012, 2014, 2015, 2016, 2017, 2018, 2019, 2020, 2023, 2024, 2025), rate 0.80, n = 15 — computed from https://www.bfe-ogd.ch/ogd102_fuellstand_gasspeicher.csv.
- In absolute points: the fall exceeded 0.18 point in 12 of 15 years (2011, 2012, 2014, 2015, 2016, 2017, 2018, 2019, 2020, 2023, 2024, 2025); the pre-holiday pace was faster than this year's in 10 of them.
- Wider class: for every December gas day 2011–2025 as target, the level ended more than 0.03 point below the two-day extrapolation of the seven-day pace in 195 of 465 cases, 0.42 (overlapping days). It ignores the return to work after the holidays; that is how this case differs.

## Our record for this kind of question
### Our record for this kind of question (dossier)
Class stats-release: 50 resolved claims in our editions before 2027-01-01; 60% came true.

## Case record
## Case record: eu-gas-storage-winter-2026
Earlier claims of this running story in our editions, oldest first (5; 1 still pending). Outcomes are from data/resolutions.
- edition 2026-12-26 (events of 2026-12-25), eu-gas-storage-below-545-26: EU gas storage below 54.5% — did not happen
- edition 2026-12-26 (events of 2026-12-25), eu-gas-storage-level-26: EU gas storage fill level at Christmas — measured 54.74
- edition 2026-12-27 (events of 2026-12-26), eu-gas-storage-below-54-27: EU gas storage below its 2021 level for the date — did not happen
- edition 2026-12-27 (events of 2026-12-26), eu-gas-storage-level-27: EU gas storage fill level after Christmas — measured 54.84
- edition 2026-12-30 (events of 2026-12-29), eu-gas-storage-level-30: EU gas storage fill level after the holidays — pending

## Schedule slip
```
class                         prior   own         rate (P that the event slips)
stats-release                 0.01    0/139       0.001  [estimate]
```
- The gas day ends whatever happens; only the publication can be late, and then the claim is pending, never NO.

## Risks
- Near the line the first reading decides, and first readings this month differed from later ones by up to 0.09 point; later revisions do not count.
- The mirror's visible text has one decimal: "54,5 %" means 54.50 and NO; the bar width in the page source gives two decimals and should be read first.
- Faster withdrawals on working days push towards YES; continued injection in Germany and Austria and mild, windy weather towards NO.

## Missing
- An analysts' consensus.

## Sources
- As in data/dossiers/2027-01-01/eu-gas-storage-level-01.md.
