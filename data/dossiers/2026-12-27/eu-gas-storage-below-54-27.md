# eu-gas-storage-below-54-27 (derived from eu-gas-storage-level-27)

- **Claim (yes/no, derived):** EU gas storage is below the level of the same date in 2021 (54.10%), the lowest for the date on record, at the end of gas day 26 December 2026 (06:00 CET on 27 December), according to Gas Infrastructure Europe's AGSI+ data.
- **Criterion:** YES if the value that settles eu-gas-storage-level-27 (the EU aggregate 'full' percentage for the gas day labelled 26 December 2026, which ends at 06:00 CET on 27 December, first read by the resolver from AGSI+ or a page or news agency reproducing it between 19:00 CET on 27 December and 05:00 CET on 29 December 2026) is 54.09% or lower; NO if it is 54.10% or higher. The threshold is fixed at 54.10%: it is the EU level at the end of gas day 26 December 2021 (54.1%, 602.9 TWh in the Swiss Federal Office of Energy's file of AGSI data), the lowest for that gas day in 2011–2025, and it is not read again; a different figure for 2021 shown by any source does not change it. The value is taken exactly as eu-gas-storage-level-27 takes it: the earliest reading in that window counts, and AGSI+ itself prevails over a mirror or news agency read at the same time or showing a different figure for the same gas day; a value shown with more than two decimals is rounded to two (54.096 = 54.10); a value readable only to one decimal is taken as it stands (54.1 = 54.10, so NO; 54.0 = YES). Later revisions do not count. Pending while no value for that gas day is shown in the window; if none is shown by 05:00 CET on 29 December, the value first published for that gas day decides by the same rules.
- **Derivation:** from eu-gas-storage-level-27, event "<", x = 54.1.
- **Event window:** gas day 26 December, 2026-12-26T06:00+01:00 to 2026-12-27T06:00+01:00. Publication expected 2026-12-27 19:30 CET.
- **Deadline (resolves by):** 2026-12-29T05:00+01:00
- **Written:** 2026-12-24T19:27Z. Read times are UTC. Case key: eu-gas-storage-winter-2026. Slip class: stats-release.
- This claim is frozen on Friday morning 25 December, two days before the event: the slip and late-news risk is larger than usual.

## Threshold
- The desk proposed 54.0. The reference value of the main claim is 54.31% and its scale 0.58 pt. 54.0 lies 0.31 pt (0.5 of a scale) below the reference; the level of gas day 26 December 2021, 54.10%, lies 0.21 pt (0.4 of a scale) below it. Both are within one scale; the 2021 level is the closer one and is the line a reader cares about ("lowest for the date since the series began in 2011"), so it is used, as the desk's brief asks. The claim id keeps the desk's "below-54".
- Where 54.10 comes from: the Swiss Federal Office of Energy's file of AGSI data gives 54.1% and 602.9 TWh for 26 December 2021; divided by the capacity implied by the file for that month (1,114.3–1,114.4 TWh) this is 54.10–54.11 — https://www.bfe-ogd.ch/ogd102_fuellstand_gasspeicher.csv (file of 2026-12-24T09:00Z, downloaded 17:21Z). AGSI+ itself could not be read for 2021 (key needed); the criterion therefore fixes the number.
- 26 December 2021 is the lowest level for that gas day in 2011–2025; next are 2025 (64.62), 2017 (65.77), 2016 (65.99) (same file).

## Schedule
- As for the main claim: gas day 26 December ends at 06:00 CET on Sunday 27 December; AGSI+ publishes at 19:30 CET with a second update at 23:00 — https://www.gie.eu/transparency-platform/GIE_API_documentation_v007.pdf (read by the earlier dossier 2026-12-23T17:59Z).

## Facts
All facts, the daily table, weather and LNG are in data/dossiers/2026-12-27/eu-gas-storage-level-27.md. The essentials:
- Gas day 22 December 2026: 54.95% (55.0%, 622.2 TWh), −0.29 pt on the day — https://gasspeicherkarte.de/gasspeicher-europa (read 2026-12-24T17:57Z and 19:22Z) "55,0 % EU gesamt, Gastag 22.12.2026 … Ausspeicherung (−0,29 Prozentpunkte) · Wert vorläufig". Gas day 23 was not yet shown at 20:23 CET on 24 December.
- On gas day 22 December the EU was 0.71 pt below the same day of 2021 (55.66). 2021 then fell 0.60, 0.34, 0.28 and 0.34 pt on gas days 23–26 December, 1.57 in all.
- To be below 54.10% after four more gas days the level must fall by more than 0.85 pt, 0.21 pt a day. Daily falls 16–22 December 2026: 0.26, 0.34, 0.29, 0.16 (Sat), 0.17 (Sun), 0.30, 0.29; mean 0.259 (computed from the Swiss file).
- If gas day 23 falls by the weekly mean (0.259), gas days 24–26 must lose more than 0.59 pt together, 0.197 a day, which is 0.76 of the weekly mean.
- Weather on 24–26 December: 9–11 °C daily means in Paris and Amsterdam, 6–9 °C in Berlin, 5–7 °C in Prague and Milan, 3–4 °C in Warsaw; less wind on 25 and 26 December than on Christmas Eve — https://api.met.no/weatherapi/locationforecast/2.0/compact (model run 2026-12-24T17:15Z, read 17:58Z).

## Base rate
- Class: the three holiday gas days themselves. The fall per day on 24–26 December was more than 0.76 of the mean daily fall of the week before (17–23 December) in 3 of 15 years, 20% (2020, 2024, 2025; n = 15, 2011–2025) — computed from https://www.bfe-ogd.ch/ogd102_fuellstand_gasspeicher.csv. In the last two years the holiday fall was large (ratios 0.89 and 1.35).
- Same question, other measure: a four-day extrapolation of the seven-day mean fall, target day 26 December only: the level ended less than 0.19 pt above the extrapolation (which is what "below 54.10" needs in 2026, the plain rule giving 53.91) in 2 of 15 years (2024, 2025).
- Wider class: the same extrapolation for every December gas day 2011–2025 as target: the level ended less than 0.19 pt above it in 274 of 465 cases, 59% (overlapping days). This class ignores the holidays, when the fall usually slows; that is how this case differs from it.
- In absolute points the fall from gas day 22 to gas day 26 December exceeded 0.85 pt in 8 of 15 years (2011, 2014, 2016, 2018, 2020, 2021, 2024, 2025), but the preceding week was then usually faster than this year's 0.26 pt a day.

## Our record for this kind of question
### Our record for this kind of question (dossier)
Class stats-release: 46 resolved claims in our editions before 2026-12-27; 61% came true.

## Case record
## Case record: eu-gas-storage-winter-2026
Earlier claims of this running story in our editions, oldest first (2; 2 still pending). Outcomes are from data/resolutions.
- edition 2026-12-26 (events of 2026-12-25), eu-gas-storage-below-545-26: EU gas storage below 54.5% — pending
- edition 2026-12-26 (events of 2026-12-25), eu-gas-storage-level-26: EU gas storage fill level at Christmas — pending

- Under the block: the earlier threshold claim asked about 54.50% on gas day 24 December; this one asks about 54.10% on gas day 26 December. Not the same question.

## Schedule slip
```
class                         prior   own         rate (P that the event slips)
stats-release                 0.01    0/128       0.001  [estimate]
```
- Only the publication can be late; then the claim is pending, never NO.

## Risks
- The first AGSI+ figure can differ from later ones by a few hundredths (up to 0.09 pt this month); near 54.10 that can decide. The first reading counts.
- The mirror's visible text has one decimal: "54,1 %" there is taken as 54.10 and means NO; the bar width in the page source gives two decimals and should be read first.
- Other pages may quote 26 December 2021 with a slightly different second decimal; the criterion fixes 54.10.
- A cold or calm turn on 25–26 December, or a large fall on gas day 23, moves the level towards the line; the two unknown gas days 24 and 25 are published only after the freeze.

## Sources
- data/dossiers/2026-12-27/eu-gas-storage-level-27.md (full list)
- https://gasspeicherkarte.de/gasspeicher-europa
- https://www.bfe-ogd.ch/ogd102_fuellstand_gasspeicher.csv
- https://api.met.no/weatherapi/locationforecast/2.0/compact
- https://www.gie.eu/transparency-platform/GIE_API_documentation_v007.pdf (from the earlier dossier)
