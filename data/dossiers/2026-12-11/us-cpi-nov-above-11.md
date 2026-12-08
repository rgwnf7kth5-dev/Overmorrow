# us-cpi-nov-above-11

**Claim:** The 12-month change in US consumer prices (CPI-U, all items, not seasonally adjusted) for November 2026, as first published by the Bureau of Labor Statistics on 10 December 2026, is 3.8% or higher, i.e. above September's 3.7%.
**Criterion:** YES if the BLS Consumer Price Index news release for November 2026, published between 00:00 and 23:59 US Eastern time on Thursday 10 December 2026, gives the 12-month percent change of the CPI-U all items index before seasonal adjustment as 3.8 percent or more (sentence "Over the last 12 months, the all items index increased … percent before seasonal adjustment" and Table A; https://www.bls.gov/news.release/cpi.nr0.htm, later https://www.bls.gov/news.release/archives/cpi_12102026.htm). NO if the published figure is 3.7 percent or less, or if the BLS does not publish the November 2026 12-month rate in that window. Later revisions do not count; if the BLS page is merely late to load or unreadable, the claim stays pending.
**Deadline:** release 2026-12-10T08:30-05:00 (14:30 CET); window 2026-12-10 00:00–23:59 America/New_York
**Written:** 2026-12-08T18:00Z
Derived from the interval claim us-cpi-nov-11: {"from":"us-cpi-nov-11","event":">","x":3.75}. All facts, sources, consensus and scale are in data/dossiers/2026-12-11/us-cpi-nov-11.md; only what bears on the threshold is repeated here.

## Schedule
- BLS — https://www.bls.gov/news.release/cpi.nr0.htm (release of 2026-11-10, read 2026-12-08T17:53Z) "The Consumer Price Index news release for November 2026 is scheduled to be published on Thursday, December 10, 2026, at 8:30 a.m. (ET)."

## Facts
- Last published 12-month rate: September 2026, 3.7% (unrounded 3.738%); none was published for October 2026 because the October 2025 index does not exist — https://www.bls.gov/news.release/archives/cpi_10142026.htm (read 2026-12-08T17:54Z) "The all items index rose 3.7 percent for the 12 months ending September"; https://www.bls.gov/news.release/cpi.nr0.htm (read 2026-12-08T17:53Z) "BLS cannot publish 12-month percent changes for October 2026 for indexes where October 2025 data are unavailable."
- Threshold in index terms (own calculation): base November 2025 = 324.122 (https://www.bls.gov/news.release/archives/cpi_12182025.htm, read 2026-12-08T17:54Z, "to an index level of 324.122"); October 2026 = 337.511 (BLS October release, "increased to an index level of 337.511"). The rate publishes as 3.8% or more if the November 2026 unadjusted index is 336.277 or higher, i.e. if the unadjusted index falls by less than about 0.37% from October.
- Usual November gap between unadjusted and seasonally adjusted monthly change: −0.4 (2024), −0.3 (2023), −0.2 (2022) points (BLS November releases, URLs in the interval dossier).
- Forecasts: consensus 3.7% (WSJ/Dow Jones median of 5 economists, published 2026-12-04T19:15Z — https://www.morningstar.com/news/dow-jones/202612046105/consumer-price-index-seen-down-01-over-month-data-week-ahead, read 2026-12-08T17:54Z, "Consumer Price Index Y/Y Nov +3.7% (5) NA"; Newsquawk "the annual rate remaining at 3.7% Y/Y"; RBC 3.7%). Above the threshold: Continuum Economics 3.9% — https://continuumeconomics.com/a/709c624a/preview-due-december-10-us-november-cpi-gasoline-to-slip-but-core-rate-to-remain-firm (modified 2026-12-08T14:04Z, read 2026-12-08T17:54Z) "We expect yr/yr growth of 3.9% overall". Monthly forecasts: −0.1% (WSJ median of 11, RBC, Barclays) or 0.0% (Newsquawk consensus, Continuum 0.04%).
- Scale 0.16 (published basis, n = 4); the threshold 3.75 lies 0.05 above consensus, about a third of a scale — hence a derived claim, not a release claim of its own.

## Base rate
- Class (n ≥ 10): US headline CPI 12-month rate, first print above the forecast: 2 of the last 12 releases (rate 0.17, n = 12) — https://forexfundamentals.com/economic-calendar/us-cpi/2026-12-10 (read 2026-12-08T17:56Z) "Of the last 12 releases, 2 came in above the forecast and 4 below it." How this case differs: unusual base month (November 2025 collected from 14 November only) and a two-month gap since the last published rate.
- Hint (n = 4): investingLive release reports June–September 2026: above consensus 1 of 4 (September, 3.7 vs 3.6).

## Case record
## Case record: us-inflation
Earlier claims of this running story in our editions, oldest first (4; 0 still pending). Outcomes are from data/resolutions.
- edition 2026-11-11 (events of 2026-11-10), us-core-cpi-03-11: US core prices rise 0.3% or more in October — happened
- edition 2026-11-11 (events of 2026-11-10), us-core-cpi-oct-11: US core consumer prices in October (m/m) — measured 0.3
- edition 2026-11-14 (events of 2026-11-13), us-ppi-oct-14: US producer prices, October, m/m — measured 0.3
- edition 2026-11-26 (events of 2026-11-25), us-pce-26: US core PCE inflation in October — measured 3.3

## Schedule slip
- Class stats-release: current rate 0.002 (prior 0.01, own 0/100; `node scripts/refdata/slip.mjs stats-release`, run 2026-12-08T17:53Z). No sign of a move.

## Risks
- The size of the gasoline fall (RBC "nearly 12%" unadjusted; Continuum 6.6%) decides which side of −0.37% the unadjusted monthly change lands on.
- A firm core (0.3% rather than 0.2%) or food (Continuum expects +0.4%) pushes towards YES; a larger energy fall towards NO.
- Non-publication of the 12-month rate on 10 December makes the claim NO.

## Sources
- https://www.bls.gov/news.release/cpi.nr0.htm
- https://www.bls.gov/news.release/archives/cpi_10142026.htm
- https://www.bls.gov/news.release/archives/cpi_12182025.htm
- https://www.morningstar.com/news/dow-jones/202612046105/consumer-price-index-seen-down-01-over-month-data-week-ahead
- https://www.newsquawk.com/headlines/week-in-focus-december-7-11th-2026---highlights-include-fomc-us-cpi-rba-rbnz-snb-boc-and-uk-gdp
- https://www.rbc.com/en/economics/us-week-ahead/us-week-ahead-fed-hike-wont-solve-the-inflation-problem/
- https://continuumeconomics.com/a/709c624a/preview-due-december-10-us-november-cpi-gasoline-to-slip-but-core-rate-to-remain-firm
- https://forexfundamentals.com/economic-calendar/us-cpi/2026-12-10
- data/dossiers/2026-12-11/us-cpi-nov-11.md


## Desk note (evening of 8 Dec 2026)

The claim was reworded after this dossier was written: the threshold is now "3.7% or higher" (derived from the interval claim us-cpi-nov-11 with x = 3.65), not "3.8% or higher". The facts above apply unchanged; the index arithmetic gives the 3.6/3.7 border at an unadjusted monthly fall of about 0.46%.
