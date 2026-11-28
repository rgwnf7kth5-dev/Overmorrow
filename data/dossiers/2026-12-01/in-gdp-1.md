# in-gdp-1
- **Claim:** India's real GDP growth for July–September 2026 (Q2 of fiscal year 2026-27), year on year, as published by MoSPI/NSO on Monday 30 November 2026, is at least 7.4%.
- **Criterion:** YES if the National Statistics Office (MoSPI) publishes on 30 Nov 2026 (India time) its estimates of GDP for Q2 2026-27 and the year-on-year growth of real GDP (GDP at constant prices) it states for July–September 2026 is 7.4% or more, read to one decimal place as published in the MoSPI/PIB press note. NO if the stated growth is 7.3% or less, or if MoSPI publishes no Q2 2026-27 GDP estimate on 30 Nov 2026.
- **Event window:** 2026-11-30T00:00:00+05:30 to 2026-11-30T23:59:00+05:30 (Asia/Kolkata); customary release 16:00 IST (11:30 CET).
- **Evidence expected:** MoSPI/PIB press note "Press Note on Estimates of Gross Domestic Product for the Second Quarter (July–September) 2026-27", same-day agency and Indian press reports.
- **Deadline (resolves by):** 2026-12-01T05:00:00+01:00
- **Written at:** 2026-11-28T18:10:00Z

## Schedule
- MoSPI advance release calendar and press-release pages could not be read by script (pages return only the site title): https://www.mospi.gov.in/advance-release-calendar , https://mospi.gov.in/release-calendar , https://www.mospi.gov.in/press-release (read 2026-11-28T18:01Z). PIB release list also returned no content (https://www.pib.gov.in/allRel.aspx, read 18:00:57Z). Primary-source confirmation therefore not obtained; date confirmed by four independent secondary sources:
- Reuters poll (via Tekedia, 18 Nov): "Forecasts for the GDP figures, due on November 30" — https://www.tekedia.com/indias-economy-set-for-7-6-growth-as-strong-consumption-offsets-inflation-and-global-tensions/ (published 2026-11-18T14:50Z, read 2026-11-28T18:01:16Z).
- ICRA via The Statesman/Asia News Network: "The government is scheduled to release India's GDP growth data for the July-September quarter on November 30." — https://asianews.network/indias-gdp-growth-may-hit-5-quarter-low-of-7-5-in-q2-fy27-rating-agency/ (read 2026-11-28T18:01:17Z).
- Economic Times poll via NewsBytes: "Official GDP data drops on November 30" — https://www.newsbytesapp.com/news/business/economic-times-poll-finds-india-set-to-grow-77-q2fy27/tldr (published 2026-11-16T05:14+05:30, read 2026-11-28T18:00:56Z).
- Nasdaq economic calendar lists "India GDP Quarterly (YoY)" at 05:30 ET on Monday 30 Nov (= 16:00 IST), consensus 7.6%, previous 7.8% — https://api.nasdaq.com/api/calendar/economicevents?date=2026-12-01 (read 2026-11-28T18:02Z; Nasdaq files Monday's events under date=2026-12-01).
- Note: in 2025 the corresponding release was on Friday 28 Nov (Reuters 2025 poll: "The data are due Friday, November 28 at 1030 GMT" — https://wdez.com/2025/11/24/indias-economy-likely-grew-7-3-in-july-september-quarter-reuters-poll/, read 18:01:15Z). This year the end-of-month date is Monday 30 Nov.

## Facts
- Previous quarter: real GDP +7.8% y/y in April–June 2026 (Q1 FY27), above the RBI's 7% estimate — https://www.dynamitenews.com/national/indias-gdp-growth-likely-to-remain-strong-in-q2-but-economic-momentum-may-ease-in-second-half-of-fy27/amp (published 2026-11-16T16:23+05:30, read 2026-11-28T18:01:19Z) "real Gross Domestic Product (GDP) expanded by 7.8 per cent, exceeding the Reserve Bank of India's (RBI) estimate of 7 per cent".
- Year-ago quarter (base): 8.2% in July–September 2025 — ICRA/Statesman (above) "the 8.2% growth registered in the corresponding quarter of the previous financial year".
- Reuters poll of 43 economists, 13–18 Nov: median 7.6% y/y, range 6.6–8.2% — Tekedia (above) "Gross domestic product likely expanded 7.6% year-on-year in the quarter, according to the median forecast from a Reuters poll of 43 economists conducted between November 13 and 18."
- Same report: "forecasts fell short of actual expansion in 10 of the past 12 quarters" (analysis of Reuters poll data).
- Economic Times poll: median 7.7%, range 6.7–8.0% — NewsBytes (above) "Growth forecasts range between 6.7% and 8%, with a median of 7.7%".
- Nasdaq calendar consensus 7.6%, previous 7.8% (above).
- Individual forecasts: RBI 7.2% (October projection); Finance Ministry Monthly Economic Review 7.35%; SBI 7.8%; BofA Securities 7.7%; HSBC and ICICI Securities PD 7.5–8%; IDFC FIRST Bank 8% — Dynamite News (above) "SBI expects growth at 7.8 per cent ... BofA Securities has pegged growth at 7.7 per cent, while IDFC FIRST Bank expects it to touch 8 per cent."
- ICRA: 7.5%, "five-quarter low"; agriculture 0.2% (from 3.6%), industry 7.2%, services 9.1% — Asia News Network (above) "expected to moderate to a five-quarter low of 7.5% in the July-September quarter".
- Headwinds cited: deficient monsoon, higher oil prices linked to the war on Iran, rising inflation; supports: consumption, exports +22.8%, government investment — Tekedia, NewsBytes (above).
- First release for Q2 FY27: yes (Q1 figure may be revised at the same time).
- Threshold arithmetic: 7.4% is 0.2 pp below the Reuters/Nasdaq consensus 7.6% (0.50 scale) and 0.3 pp below the ET median 7.7% (0.75 scale).

## Consensus and surprise scale
- Consensus used: 7.6% (Reuters poll median, 43 economists, 13–18 Nov; Nasdaq calendar). ET poll median 7.7%.
- Scale: 0.4 pp = Reuters poll range (6.6–8.2) / 4, a range-based sd proxy (scale_basis published). `node scripts/refdata/series.mjs scale in-gdp` returned n = 0 (no India key; pooled factor 1.385). The ET range gives 0.33. The published fact that the poll undershot the outcome in 10 of 12 quarters suggests the real surprise size is larger and skewed upward; the scale may be too narrow.

## Base rate
- Class `stats-release-beats-threshold` (own record): 14 yes / 12 no, n = 26 — pipeline/reference-classes.json. This case differs: the threshold sits below consensus, so the class rate (thresholds near consensus, either side) understates YES here.
- Published hint: Reuters poll median below the outcome in 10 of the past 12 quarters (n = 12) — Tekedia report of Reuters analysis (above). Relevant to whether the outcome reaches a threshold under the median.

## Case record
## Case record: in-gdp
No earlier claim of this case in our editions.

## Schedule slip
- Class `stats-release`: rate 0.002 (prior 0.01, own 0/80) — `node scripts/refdata/slip.mjs`, run 2026-11-28T18:00Z.
- Signs it may move: none found; date reported by Reuters, ICRA, ET and the Nasdaq calendar. Primary calendar unreadable.

## Risks
- Base effect: last year's Q2 was 8.2%, the highest in the recent run, so y/y growth faces a high base.
- Weak farm output (ICRA 0.2%) and possible deflator effects (higher inflation lowers real growth relative to nominal).
- Revision of the Q1 7.8% figure does not affect the criterion (only the Q2 growth rate stated counts).
- Methodology/base-year presentation: the criterion reads the headline real GDP y/y growth the press note states.

## Sources
- https://www.newsbytesapp.com/news/business/economic-times-poll-finds-india-set-to-grow-77-q2fy27/tldr
- https://www.tekedia.com/indias-economy-set-for-7-6-growth-as-strong-consumption-offsets-inflation-and-global-tensions/
- https://asianews.network/indias-gdp-growth-may-hit-5-quarter-low-of-7-5-in-q2-fy27-rating-agency/
- https://www.dynamitenews.com/national/indias-gdp-growth-likely-to-remain-strong-in-q2-but-economic-momentum-may-ease-in-second-half-of-fy27/amp
- https://api.nasdaq.com/api/calendar/economicevents?date=2026-12-01
- https://wdez.com/2025/11/24/indias-economy-likely-grew-7-3-in-july-september-quarter-reuters-poll/ (2025, schedule comparison)
- https://www.outlookbusiness.com/news/indias-economy-likely-expanded-73-in-september-quarter-private-capex-remains-subdued (2025, not used)
- https://www.mospi.gov.in/advance-release-calendar , https://mospi.gov.in/release-calendar , https://www.mospi.gov.in/press-release (no content)
- https://www.pib.gov.in/allRel.aspx (no content)
