# us-ism-1
- **Claim:** The ISM Manufacturing PMI for November 2026, published on 1 December, is 54.5 or higher.
- **Criterion:** YES if the headline Manufacturing PMI for November 2026 in the Institute for Supply Management's Manufacturing ISM Report On Business released on 1 Dec 2026 (scheduled 10:00 ET) is 54.5 or higher, as published by ISM or reported by a major outlet (Reuters, Bloomberg, CNBC, MarketWatch, investingLive, Newsquawk). NO if it is 54.4 or lower. Pending if the report is not released on 1 Dec. Later revisions do not count.
- **Event window:** 2026-12-01T10:00:00-05:00 to 2026-12-01T23:59:00-05:00 (America/New_York)
- **Deadline for evidence:** 2026-12-01T10:30:00-05:00; resolves by 2026-12-02T05:00:00+01:00
- **Written at:** 2026-11-29T18:25Z

## Schedule
- financecalendar.com coming dates for the series: "1 Dec 2026 Tuesday, 15:00 UTC Covers November 2026" — https://www.financecalendar.com/event/us-ism-manufacturing-pmi-november-2026/ (modified 2026-11-02, read 2026-11-29T17:52:57Z).
- Newsquawk week in focus: "TUE : … US ISM Manufacturing (Nov), US JOLTS (Oct)" — https://www.newsquawk.com/headlines/week-in-focus-nov-30th-dec-4th-2026-highlights-include-us-nfp-ism-pmis-nvda-hearings-and-the-spanish-election (published 2026-11-27T18:35Z, read 2026-11-29T17:51:38Z).
- ISM publishes on the first business day of the month at 10:00 ET; ISM is a private body (no shutdown risk; funding deadline is 11 Dec anyway — Daily Montanan, below).

## Facts
**Consensus for November 2026**
- 55.2, previous 55.5 — Newsquawk week in focus (above): "The headline ISM Manufacturing PMI is currently expected to slip to 55.2 from 55.5." No range found. Econoday/investing.com/FXStreet (403 in sweep) not reached; only one current consensus source.
**Leading indicators (November 2026)**
- S&P Global flash US manufacturing PMI 54.5 (from 54.9), weakest since August; supplier delivery times lengthened most since Aug 2022 (supports the PMI); first fall in purchase inventories since February — Newsquawk week in focus (above) "the S&P Global Flash Manufacturing PMI eased marginally to 54.5 from 54.9 … Supplier delivery times lengthened to a degree not seen since August 2022, supporting the headline PMI".
- Empire State general business conditions 7.8, down 18 points (from 25.5); new orders and shipments up; delivery times lengthening; employment fastest in four years — New York Fed PDF https://www.newyorkfed.org/medialibrary/media/survey/empire/empire2026/2026_11_empire-state-manufacturing-survey.pdf (fieldwork 2–9 Nov, read 2026-11-29T17:56Z) "The headline general business conditions index remained positive but fell eighteen points to 7.8."
- Philadelphia Fed 6.3 vs 20 expected (prev 20.9) — https://www.newsquawk.com/headlines/us-philadelphia-fed-manufacturing-index-nov-63-vs-exp-20-prev-209 (published 2026-11-19T13:50Z, read 2026-11-29T17:55:27Z); new orders −0.4 (prev 4.3) — https://www.newsquawk.com/headlines/us-philly-fed-new-orders-nov--04-prev-43 (published 2026-11-19T13:50Z, read 17:56Z).
- Kansas City Fed manufacturing index 23 (prev 16) — https://www.newsquawk.com/headlines/us-kansas-fed-manufacturing-index-nov-23-prev-16 (published 2026-11-19T16:20Z, read 17:55:28Z).
- Richmond and Dallas Fed November: not found.
**Last outcomes**
- October 2026: 55.5 vs 54.6 expected (prev 54.5) — https://www.newsquawk.com/headlines/us-ism-manufacturing-pmi-oct-555-vs-exp-546-prev-545 (published 2026-11-02T15:20Z, read 17:52:57Z). investingLive gives 54.5 as the estimate: "Manufacturing PMI: 55.5 vs 54.5 expected" — https://investinglive.com/news/us-ism-manufacturing-pmi-for-october-55-5-versus-54-5-estimate/ (published 2026-11-02T15:00Z, read 17:52:58Z). October components: new orders 55.5, production 59.0, employment 52.4, supplier deliveries 59.1, inventories 51.4 (from 48.6); 66% of respondent comments negative — same investingLive URL.
- Earlier history (from our 2 Nov dossier data/dossiers/2026-11-03/us-ism-oct.md, sources there): Jul 55.6, Aug 54.6, Sep 54.5; last 12 months range 47.9–55.6.
- Our October claims: interval 52.98–56.11 (outcome 55.5 inside); "ISM at 55 or higher" happened (case record below).
**JOLTS (same 10:00 ET slot, context only)**
- BLS: September 2026 job openings little changed at 7.5 million (rate 4.5%); hires 5.4m, separations 5.3m, quits 3.4m — https://www.bls.gov/news.release/archives/jolts_11032026.htm (released 2026-11-03 10:00 ET, read 2026-11-29T17:55:49Z) "The number of job openings was little changed at 7.5 million in September". October JOLTS due 1 Dec per Newsquawk calendar (above). No consensus for October JOLTS found.

## Base rate
- Class `stats-release-beats-threshold` (pipeline/reference-classes.json): base_rate null, own record 15 yes / 12 no (n = 27). Our thresholds there were near consensus; this one is half a scale below consensus.
- ISM history: the index has been ≥54.5 in each of Jul–Oct 2026 (55.6, 54.6, 54.5, 55.5) — hint (n = 4).

## Case record
## Case record: us-ism-manufacturing
Earlier claims of this running story in our editions, oldest first (2; 0 still pending). Outcomes are from data/resolutions.
- edition 2026-11-03 (events of 2026-11-02), us-ism-55-1: ISM at 55 or higher — happened
- edition 2026-11-03 (events of 2026-11-02), us-ism-oct: US ISM manufacturing index, October — measured 55.5

## Schedule slip
`stats-release                 0.01    0/80        0.002  [estimate]` (`node scripts/refdata/slip.mjs stats-release`, 2026-11-29T17:58Z). No sign of a move.

## Number forecast
- Consensus 55.2 (Newsquawk, 27 Nov); previous 55.5. No range found.
- Surprise scale: `node scripts/refdata/series.mjs scale ism-manufacturing-pmi-october-2026-headline` → n = 1, "published or pooled". Basis used: **published** — actual minus consensus for the 12 months Nov 2025–Oct 2026 from sourced history (11 values in data/dossiers/2026-11-03/us-ism-oct.md + Oct 2026 +0.9 vs Newsquawk 54.6): −0.8, −0.4, +4.1, +0.7, +0.4, −0.4, +0.7, −0.5, +1.7, −0.6, −0.5, +0.9 → n = 12, mean +0.44, sd 1.39, RMS 1.40, mean abs 0.97 (Python, 2026-11-29T17:58Z). Without the Jan 2026 outlier (+4.1, seasonal-factor month): sd 0.81. **Scale = 1.4.**
- Threshold 54.5 = consensus − 0.7 = half a scale (0.5 × 1.4) below consensus, toward the likelier side.
- `node scripts/refdata/models.mjs quantiles 55.2 1.4 1.6` → q10 52.33, q50 55.2, q90 58.07 (for reference).

## Risks
- Downside: regional surveys softened sharply (Empire −18 pts, Philly 6.3 with new orders negative); S&P flash eased to 54.5; investingLive noted October's gain partly came from inventories and slower deliveries, which can reverse.
- Upside: supplier deliveries lengthening (raises the PMI), KC Fed up; ISM beat consensus by ~1 point in October.
- Only one consensus source; other surveys may sit at 54.8–55.5.

## Sources
- https://www.newsquawk.com/headlines/week-in-focus-nov-30th-dec-4th-2026-highlights-include-us-nfp-ism-pmis-nvda-hearings-and-the-spanish-election
- https://www.newsquawk.com/headlines/newsquawk-weekly-economic-calendar---29th-november-4th-december-2026
- https://www.financecalendar.com/event/us-ism-manufacturing-pmi-november-2026/
- https://www.newsquawk.com/headlines/us-ism-manufacturing-pmi-oct-555-vs-exp-546-prev-545
- https://investinglive.com/news/us-ism-manufacturing-pmi-for-october-55-5-versus-54-5-estimate/
- https://www.newyorkfed.org/medialibrary/media/survey/empire/empire2026/2026_11_empire-state-manufacturing-survey.pdf
- https://www.newsquawk.com/headlines/us-philadelphia-fed-manufacturing-index-nov-63-vs-exp-20-prev-209
- https://www.newsquawk.com/headlines/us-philly-fed-new-orders-nov--04-prev-43
- https://www.newsquawk.com/headlines/us-kansas-fed-manufacturing-index-nov-23-prev-16
- https://www.bls.gov/news.release/archives/jolts_11032026.htm
- https://www.bls.gov/schedule/news_release/jolts.htm (no usable text)
- https://continuumeconomics.com/a/2f81326b/preview-due-december-1-us-november-ism-manufacturing-firmer-but-still-short-of-neutral (turned out to be the 2025 preview; not used)
- https://dailymontanan.com/2026/11/06/repub/gop-congress-faces-funding-deadline-farm-bill-lengthy-to-do-list-in-year-end-session/
- Unreachable/empty: tradingeconomics.com indicator pages (no body text); finimize.com (405).
