# eu-gas-storage-below-545-26 (derived from eu-gas-storage-level-26)

- **Claim (yes/no, derived):** EU gas storage is below 54.50% full at the end of gas day 24 December 2026 (06:00 CET on 25 December), according to Gas Infrastructure Europe's AGSI+ data.
- **Criterion:** YES if the value that settles eu-gas-storage-level-26 (the EU aggregate 'full' percentage for the gas day labelled 24 December 2026, which ends at 06:00 CET on 25 December, first read by the resolver from AGSI+ or a page or news agency reproducing it between 19:00 CET on 25 December and 05:00 CET on 27 December 2026) is 54.49% or lower; NO if it is 54.50% or higher. Later revisions do not count. If only a one-decimal figure can be read, 54.4 or lower is YES, 54.6 or higher is NO, and 54.5 leaves the claim pending until a two-decimal value is found. Pending while no value for that gas day is shown.
- **Derivation:** from eu-gas-storage-level-26, event "<", x = 54.5.
- **Event window:** gas day 24 December, 2026-12-24T06:00+01:00 to 2026-12-25T06:00+01:00. Publication expected 2026-12-25 19:30 CET.
- **Deadline (resolves by):** 2026-12-27T05:00+01:00
- **Written:** 2026-12-23T18:05Z. Read times are UTC. Case key: eu-gas-storage-winter-2026. Slip class: stats-release.

## Threshold
- 54.5 is kept. The reference value of the main claim is 54.58% and its scale 0.44 pt, so 54.5 lies 0.08 pt (0.2 of a scale) away. 55.0 and 54.0 are farther away.
- For the text of the story another line matters too: 24 December 2021 stood at about 54.72%, the lowest for the date in 2011–2025 (https://www.bfe-ogd.ch/ogd102_fuellstand_gasspeicher.csv, read 2026-12-23T17:58Z).

## Schedule
- As for the main claim: gas day 24 December ends at 06:00 CET on 25 December; AGSI+ publishes at 19:30 CET with a second update at 23:00 — https://www.gie.eu/transparency-platform/GIE_API_documentation_v007.pdf (read 2026-12-23T17:59Z).

## Facts
All facts, the daily table, weather and LNG are in data/dossiers/2026-12-26/eu-gas-storage-level-26.md. The essentials:
- Gas day 21 December: 55.24%, −0.30 pt on the day — https://gasspeicherkarte.de/gasspeicher-europa (read 2026-12-23T17:55Z). To be below 54.50% after three more gas days the level must fall by more than 0.74 pt, or 0.247 pt a day.
- Daily falls, 15–21 December: 0.31, 0.26, 0.34, 0.29, 0.16 (Sat), 0.17 (Sun), 0.30; mean 0.261 (computed from https://www.bfe-ogd.ch/ogd102_fuellstand_gasspeicher.csv).
- Weather: mild and stormy in Germany, cooler in Italy and Hungary than on 19–21 December (main dossier).

## Base rate
- Class: all December gas days 2011–2025, three-day extrapolation of the seven-day mean fall. Applied to 2026, the plain rule gives 54.46%; the level then ends below 54.50% if the error is under +0.04 pt. That was so in 49% of cases (226 of 465, overlapping days) — computed from https://www.bfe-ogd.ch/ogd102_fuellstand_gasspeicher.csv.
- Narrower class: the same for the target day 24 December only: 2 of 15 years (2021, 2025). In most of these years a weekend fell in the gap or the weather turned mild.
- hint (n = 5): years when 22–24 December were all weekdays, as in 2026 (2014, 2015, 2020, 2021, 2025): 2 of 5.
- In absolute points, the fall from 21 to 24 December exceeded 0.74 pt in 8 of 15 years (2011, 2012, 2014, 2016, 2017, 2021, 2024, 2025; 2020 was on the line at 0.74), but the preceding week was then usually faster than this year's 0.26 pt a day.

## Our record for this kind of question
### Our record for this kind of question (dossier)
Class stats-release: 46 resolved claims in our editions before 2026-12-26; 61% came true.

## Case record
## Case record: eu-gas-storage-winter-2026
No earlier claim of this case in our editions.

## Schedule slip
```
class                         prior   own         rate (P that the event slips)
stats-release                 0.01    0/125       0.001  [estimate]
```

## Risks
- The line runs almost through the reference value; differences of a few hundredths between the 19:30 and 23:00 updates can decide.
- The mirror's visible text has one decimal; "54,5 %" there does not settle the claim, the two-decimal value does.

## Sources
- data/dossiers/2026-12-26/eu-gas-storage-level-26.md (full list)
- https://gasspeicherkarte.de/gasspeicher-europa
- https://www.bfe-ogd.ch/ogd102_fuellstand_gasspeicher.csv
- https://www.gie.eu/transparency-platform/GIE_API_documentation_v007.pdf
