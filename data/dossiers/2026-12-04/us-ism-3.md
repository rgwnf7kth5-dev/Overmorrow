# us-ism-3
- **Claim (interval):** The ISM Services PMI for November 2026, published on Thu 3 Dec 2026, is … .
- **Criterion:** Value = headline Services PMI for November 2026 in the Institute for Supply Management's Services ISM Report On Business released on 3 Dec 2026 (scheduled 10:00 ET), as published by ISM or reported by a major outlet (Reuters, Bloomberg, CNBC, MarketWatch, investingLive, Newsquawk). Later revisions do not count. Void if the report is not released on 3 Dec 2026 (ET).
- **Event window:** 2026-12-03T10:00-05:00 – 2026-12-03T23:59-05:00 (America/New_York); 10:00 ET = 16:00 CET
- **Deadline for evidence:** 2026-12-03T10:30-05:00; resolves by 2026-12-04T05:00+01:00
- **Written at:** 2026-12-01T18:00Z

## Schedule
- financecalendar.com: "The Institute for Supply Management is scheduled to publish the November 2026 Services PMI on Thursday, 3 December 2026 at 10:00 EST (15:00 UTC)" (notes "Date to be confirmed by the publisher; this is the scheduled date") — https://www.financecalendar.com/event/us-ism-services-pmi-december-2026/ (modified 2026-12-01 12:37Z, read 2026-12-01T17:50:39Z).
- Newsquawk week in focus: "THU : … US ISM Services (Nov), US Factory Orders (Oct)" — https://www.newsquawk.com/headlines/week-in-focus-nov-30th-dec-4th-2026-highlights-include-us-nfp-ism-pmis-nvda-hearings-and-the-spanish-election (published 2026-11-27 18:35Z, read 2026-12-01T17:50:24Z); Newsquawk weekly calendar lists "ISM Services PMI (Nov)" on Thursday — https://www.newsquawk.com/headlines/newsquawk-weekly-economic-calendar---29th-november-4th-december-2026 (published 2026-11-27 11:20Z, read 17:52:40Z).
- ISM (private body) publishes services on the third business day; the manufacturing report ran on schedule on 1 Dec.

## Facts
- Consensus ~54.6, prior 54.5 — financecalendar event page (above) "A consensus forecast is emerging around 54.6, up marginally from October's 54.5 reading … Sources: www.fxmare.com ; www.forexfactory.com". Day list: "ConsensusForecast around 54.6Prior54.5 (October..." — https://www.financecalendar.com/events/2026-12-03/ (read 17:50:33Z). Newsquawk week in focus gives no services consensus, only "the previous ISM Services PMI stood at 54.5". Single consensus source.
- S&P Global flash US services business activity index for November: 54.7 from 56.1; selling-price and input-cost inflation moderated but elevated; services job creation slowed; business confidence improved — Newsquawk week in focus (above) "the flash S&P Global Services Business Activity Index fell to 54.7 from 56.1, while the previous ISM Services PMI stood at 54.5".
- October 2026: 54.5 (from 54.9 in September); employment index 51.4 — financecalendar event page "The October services report recorded a Services PMI of 54.5, down from 54.9 in September. The employment index was 51.4."
- History, result vs consensus (financecalendar past results table, URL above): Feb 56.1 vs 53.5; Mar 54.0 vs 54.9; May 54.5 vs 53.75; Jun 54.0 vs 54.2; Jul 54.1 vs 54.4; Aug 55.4 vs 54.3; Sep 54.9 vs 55.1; Oct 54.5 vs 54.8. Range Feb–Oct 2026 (8 shown): 54.0–56.1. These are as shown by financecalendar (first-release values assumed).
- Related: ISM Manufacturing November due 1 Dec (consensus 55.2, prev 55.5) — data/dossiers/2026-12-02/us-ism-1.md; outcome not read for this dossier.
- Chicago PMI November 57.4 vs 55 consensus (prev 55.3) — Sigmanomics calendar strip, https://sigmanomics.com/us/initial-jobless-claims (read 2026-12-01T17:52:50Z) "US Chicago PMI 57.4 55.3 55".

## Base rate
- No interval-coverage class in pipeline/reference-classes.json. Nearest: series.json pooled record — realised surprises averaged 1.356 × our scales (n = 78). Related class `stats-release-beats-threshold`: own record 18 yes / 12 no (n = 30), for threshold claims near consensus; this is an interval claim, so only indicative.
- ISM services vs consensus in 2026: 3 above, 5 below (n = 8, hint); misses below were small (−0.2 to −0.9), beats larger (+0.75 to +2.6).

## Case record
## Case record: us-ism-services
No earlier claim of this case in our editions.

New case: no earlier claims.

## Schedule slip
`stats-release                 0.01    0/85        0.002  [estimate]` (`node scripts/refdata/slip.mjs stats-release`, 2026-12-01T17:54Z). No sign of a move.

## Consensus and surprise size
- Consensus **54.6** (financecalendar, citing FXMare/ForexFactory); previous **54.5**; S&P flash services 54.7.
- No ISM services series in series.json. Published surprises (actual − consensus) from the financecalendar table, n = 8: −0.3, −0.2, +1.1, −0.3, −0.2, +0.75, −0.9, +2.6 → mean +0.32, sd 1.12, RMS **1.10**, mean abs 0.79 (Python, 2026-12-01T17:54Z). scale_basis: published (financecalendar table). For comparison the ISM manufacturing scale used on 1 Dec was 1.4 (published, n = 12); `series.mjs scale ism-manufacturing-pmi-october-2026-headline` → n = 1, "published or pooled" (factor 1.356, which would give 1.1 × 1.356 = 1.5 if pooled).
- Reference: `node scripts/refdata/models.mjs quantiles 54.6 1.1 1.356` → q10 52.69, q50 54.6, q90 56.51.

## Risks
- S&P flash services fell 1.4 points; if ISM follows, a print in the 53s.
- Post-midterm confidence and Chicago PMI beat point up; ISM services' 2026 beats were large (+2.6 in Feb, +1.1 in Aug).
- Single consensus source; Bloomberg/Reuters medians may differ by a few tenths.
- Seasonal-factor updates (ISM revises seasonal factors in January, not now).

## Sources
- https://www.financecalendar.com/event/us-ism-services-pmi-december-2026/
- https://www.financecalendar.com/events/2026-12-03/
- https://www.newsquawk.com/headlines/week-in-focus-nov-30th-dec-4th-2026-highlights-include-us-nfp-ism-pmis-nvda-hearings-and-the-spanish-election
- https://www.newsquawk.com/headlines/newsquawk-weekly-economic-calendar---29th-november-4th-december-2026
- https://sigmanomics.com/us/initial-jobless-claims (calendar strip)
- data/dossiers/2026-12-02/us-ism-1.md (local)

## Unreachable
- None refused.
