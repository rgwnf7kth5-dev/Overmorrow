# eu-gas-storage-below-2021-29 (derived from eu-gas-storage-level-29)

- **Claim (yes/no, derived):** EU gas storage is below the level of the same date in 2021 (53.80%), the lowest for the date on record, at the end of gas day 27 December 2026 (06:00 CET on 28 December), according to Gas Infrastructure Europe's AGSI+ data.
- **Criterion:** YES if the value that settles eu-gas-storage-level-29 (the EU aggregate 'full' percentage for the gas day labelled 27 December 2026, which ends at 06:00 CET on 28 December, first read by the resolver from AGSI+ or a page or news agency reproducing it between 19:00 CET on 28 December and 05:00 CET on 30 December 2026) is 53.79% or lower; NO if it is 53.80% or higher. The threshold is fixed at 53.80%: it is the EU level at the end of gas day 27 December 2021 (53.8%, 599.6 TWh in the Swiss Federal Office of Energy's file of AGSI data), the lowest for that gas day in 2011–2025, and it is not read again; a different figure for 2021 shown by any source does not change it. The value is taken exactly as eu-gas-storage-level-29 takes it: the earliest reading in that window counts, and AGSI+ itself prevails over a mirror or news agency read at the same time or showing a different figure for the same gas day; a value shown with more than two decimals is rounded to two (53.796 = 53.80); a value readable only to one decimal is taken as it stands (53.8 = 53.80, so NO; 53.7 = YES). Later revisions do not count. Pending while no value for that gas day is shown in the window; if none is shown by 05:00 CET on 30 December, the value first published for that gas day decides by the same rules.
- **Derivation:** from eu-gas-storage-level-29, event "<", x = 53.8.
- **Event window:** gas day 27 December, 2026-12-27T06:00+01:00 to 2026-12-28T06:00+01:00. Publication expected 2026-12-28 19:30 CET.
- **Deadline (resolves by):** 2026-12-30T05:00+01:00
- **Written:** 2026-12-26T18:25Z. Read times are UTC. Case key: eu-gas-storage-winter-2026. Slip class: stats-release.
- The desk asked for gas day 28 December and the level of 28 December 2021. Gas day 28 ends at 06:00 on Tuesday 29 December, outside the edition's window; the claim follows the main claim to gas day 27 December (see the design note in data/dossiers/2026-12-29/eu-gas-storage-level-29.md). For gas day 28 the 2021 level is 53.57% (file: 53.6%, 597.0 TWh).

## Threshold
- Where 53.80 comes from: the Swiss Federal Office of Energy's file of AGSI data gives 53.8% and 599.6 TWh for 27 December 2021; divided by the one capacity consistent with all the file's one-decimal percentages of December 2021 (1,114.3 TWh) this is 53.80–53.81 (599.55–599.65 TWh gives 53.804–53.812) — https://www.bfe-ogd.ch/ogd102_fuellstand_gasspeicher.csv (file of 2026-12-26T09:00Z, downloaded 18:01Z) "2021-12-27,EU,599.6,53.8". AGSI+ itself could not be read for 2021 (https://agsi.gie.eu/api, read 2026-12-26T18:03Z: "Invalid or missing API key"); the criterion therefore fixes the number at the file's published 53.8. If AGSI+ shows 53.81 for 2021, a 2026 value of exactly 53.80 would be NO here although it is a hundredth under 2021: a narrow edge, stated for the resolver.
- 27 December 2021 is the lowest level for that gas day in 2011–2025; next are 2025 (64.16), 2017 (65.42), 2016 (65.56) (same file).
- Distance from the main claim's reference: 54.28 − 53.80 = 0.48 pt, 1.1 times its scale (0.44).

## Schedule
- As for the main claim: gas day 27 December ends at 06:00 CET on Monday 28 December; AGSI+ publishes at 19:30 CET with a second update at 23:00 — https://www.gie.eu/transparency-platform/GIE_API_documentation_v007.pdf (read by the first dossier of this case 2026-12-23T17:59Z).

## Facts
All facts, the daily table, weather and supply are in data/dossiers/2026-12-29/eu-gas-storage-level-29.md. The essentials:
- Gas day 24 December 2026: 54.74% (54.7%, 620 of 1,132 TWh), unchanged on the day, provisional — https://gasspeicherkarte.de/gasspeicher-europa (read 2026-12-26T18:01Z and 18:16Z) "54,7 % EU gesamt, Gastag 24.12.2026 54,7 % 620 von 1.132 TWh · unverändert (±0,00 Prozentpunkte) · Wert vorläufig"; bar width in the page source 54.74%. Gas day 25 was not yet shown.
- 2026 against 2021 on the same gas days: 22 December 54.91 against 55.66 (0.76 below); 23 December 54.74 against 55.06 (0.32 below); 24 December 54.74 against 54.72 (0.02 ABOVE). 2021 then fell 0.28, 0.34 and 0.30 pt on gas days 25–27 December, 0.92 in all, to 53.80 (Swiss file).
- To be below 53.80% after three more gas days the level must fall by more than 0.94 pt, 0.31 pt a day. Daily falls 15–24 December 2026: 0.31, 0.26, 0.34, 0.29, 0.16 (Sat), 0.20 (Sun), 0.31, 0.29, 0.17, 0.00 (Christmas Eve); mean of the week 17–23 December 0.250 (computed from the Swiss file). A fall of 0.31 a day is 1.25 times that week's mean; in the last ten gas days only 17 December (0.34) exceeded it.
- Germany injected on Christmas Eve: +0.37 pt, injection 987 GWh against withdrawal 67 GWh — https://gasspeicherkarte.de/gasspeicher-fuellstand-deutschland (read 2026-12-26T18:04Z) "110,5 von 247,4 TWh · Einspeicherung (+0,37 Prozentpunkte)".
- Weather on 27 December (daily means): Amsterdam 7.7 °C, Paris 8.9, Berlin 5.7, Prague 5.0, Milan 2.4, Warsaw 2.8; wind 4–7 m/s in Amsterdam, Berlin, Paris and Prague — https://api.met.no/weatherapi/locationforecast/2.0/compact (model run 2026-12-26T17:23Z, read 18:04Z). Polar air is forecast for New Year's Eve, after this gas day — https://www.wetter.com/deutschland/ (published 2026-12-26T14:37+01:00, read 18:06Z) "Bis Mittwoch bleibt es eher mild, windig und zeitweise nass, doch an Silvester kühlt es deutlich ab".

## Base rate
- Class: the three holiday gas days themselves. The fall per day on gas days 25–27 December was more than 1.25 times the mean daily fall of the week before (17–23 December) in 1 of 15 years, 7% (2025, ratio 1.38; n = 15, 2011–2025) — computed from https://www.bfe-ogd.ch/ogd102_fuellstand_gasspeicher.csv. It was above 1 in three years (2020, 2024, 2025).
- Same question in absolute points: the fall from gas day 24 to gas day 27 December exceeded 0.94 pt in 4 of 15 years (2014 1.01; 2020 0.95; 2024 0.99; 2025 1.51; 2021 fell 0.92), but the week before was then faster than this year's 0.25 pt a day in each of them.
- Wider class: a three-day extrapolation of the seven-day mean fall for every December gas day 2011–2025 as target (the plain rule gives 54.14 for 2026): the level ended more than 0.34 pt below the extrapolation, which is what "below 53.80" needs, in 84 of 465 cases, 18% (overlapping days); with gas day 27 December as the target in 1 of 15 years (2025). This wider class ignores the holidays, when the fall usually slows; that is how this case differs from it.
- In the two earlier years with no fall on Christmas Eve (2019, 2022) the level fell by 0.20 pt and rose by 0.20 pt over gas days 25–27 (hint, n = 2).

## Our record for this kind of question
### Our record for this kind of question (dossier)
Class stats-release: 48 resolved claims in our editions before 2026-12-29; 63% came true.

## Case record
## Case record: eu-gas-storage-winter-2026
Earlier claims of this running story in our editions, oldest first (4; 4 still pending). Outcomes are from data/resolutions.
- edition 2026-12-26 (events of 2026-12-25), eu-gas-storage-below-545-26: EU gas storage below 54.5% — pending
- edition 2026-12-26 (events of 2026-12-25), eu-gas-storage-level-26: EU gas storage fill level at Christmas — pending
- edition 2026-12-27 (events of 2026-12-26), eu-gas-storage-below-54-27: EU gas storage below its 2021 level for the date — pending
- edition 2026-12-27 (events of 2026-12-26), eu-gas-storage-level-27: EU gas storage fill level after Christmas — pending

- Under the block: the claim of the 27 December edition asked the same kind of question one gas day earlier (below 54.10%, the 2021 level of gas day 26 December); it resolves on the evening of 27 December, after this claim is frozen. With gas day 24 at 54.74%, that claim needs a fall of more than 0.64 pt in two gas days.

## Schedule slip
```
class                         prior   own         rate (P that the event slips)
stats-release                 0.01    0/134       0.001  [estimate]
```
- Only the publication can be late; then the claim is pending, never NO.

## Risks
- The first AGSI+ figure can differ from later ones by a few hundredths (gas days 19–23 December were each lowered by 0.02–0.03 pt; up to 0.09 pt this month); near 53.80 that can decide. The first reading counts.
- The mirror's visible text has one decimal: "53,8 %" there is taken as 53.80 and means NO; the bar width in the page source gives two decimals and should be read first.
- Other pages may quote 27 December 2021 with a slightly different second decimal (53.81); the criterion fixes 53.80.
- A cold or calm turn on 26–27 December moves the level towards the line; the gas days 25 and 26 are published only on the evenings of 26 and 27 December, the second after the freeze.

## Sources
- data/dossiers/2026-12-29/eu-gas-storage-level-29.md (full list)
- https://gasspeicherkarte.de/gasspeicher-europa ; https://gasspeicherkarte.de/gasspeicher-fuellstand-deutschland
- https://www.bfe-ogd.ch/ogd102_fuellstand_gasspeicher.csv
- https://agsi.gie.eu/api (no data without a key)
- https://api.met.no/weatherapi/locationforecast/2.0/compact ; https://www.wetter.com/deutschland/
- https://www.gie.eu/transparency-platform/GIE_API_documentation_v007.pdf (from the earlier dossier)
