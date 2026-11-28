# ca-gdp-1
- **Claim:** Statistics Canada's first estimate of real GDP growth in the third quarter of 2026, published at 08:30 ET on Monday 30 November 2026, is at least 0.5% at an annualised rate.
- **Criterion:** YES if Statistics Canada publishes on 30 Nov 2026 (Eastern time) its first estimate of real gross domestic product (income and expenditure accounts) for the third quarter of 2026 and the annualised quarter-on-quarter growth rate it states is 0.5% or more, as published to one decimal place in The Daily. NO if the stated annualised rate is 0.4% or less, or if Statistics Canada publishes no Q3 2026 GDP estimate on 30 Nov 2026.
- **Event window:** 2026-11-30T00:00:00-05:00 to 2026-11-30T23:59:00-05:00 (America/Toronto); release 08:30 ET (14:30 CET).
- **Evidence expected:** The Daily, "Gross domestic product, income and expenditure, third quarter 2026" (www150.statcan.gc.ca/n1/daily-quotidien/261130/), and same-day reports.
- **Deadline (resolves by):** 2026-12-01T05:00:00+01:00
- **Written at:** 2026-11-28T18:10:00Z

## Schedule
- Statistics Canada (primary), The Daily of 30 Oct 2026: "The official estimate for the third quarter will be available on November 30, 2026, when the official estimate of real GDP by income and expenditure is released." — https://www150.statcan.gc.ca/n1/daily-quotidien/261030/dq261030a-eng.htm (published 2026-10-30, read 2026-11-28T18:02:16Z).
- RBC (27 Nov): "Canada's Q3 gross domestic product data on Monday" — https://www.rbc.com/en/economics/forward-guidance/canadas-gdp-jobs-data-to-test-case-for-december-rate-hike/ (published 2026-11-27T14:34Z, read 18:02:07Z).
- Nasdaq calendar lists "Canada GDP Annualized" (previous 3.3%) at 08:30 ET Monday 30 Nov — https://api.nasdaq.com/api/calendar/economicevents?date=2026-12-01 (read 2026-11-28T18:02Z).

## Facts
- Q2 2026: +3.3% annualised (0.8% q/q) — Nasdaq calendar previous values (above); CMP: "deceleration from the 3.3% annualized growth recorded in Canada's second quarter of 2026" — https://www.mpamag.com/ca/mortgage-industry/industry-trends/what-canadas-latest-gdp-reading-could-mean-for-interest-rates/595696 (published 2026-10-30T14:04Z, read 18:02:45Z).
- Monthly GDP by industry: June +0.4%, July and August essentially unchanged; StatCan "This was the second consecutive month where real GDP was essentially unchanged." (The Daily 30 Oct, above); June +0.4% — Continuum (below) "Q2 having finished strongly with an increase of 0.4% in June".
- September advance estimate −0.1% m/m; StatCan: "information on real GDP by industry suggests that the economy expanded 0.3% in the third quarter of 2026" (The Daily 30 Oct, above). 0.3% q/q ≈ 1.2% annualised (own arithmetic, (1.003^4 − 1)).
- CMP (30 Oct): "Q3 GDP is now tracking at approximately 1.3% annualized, well below the Bank of Canada's 2.0% projection in its October 2026 Monetary Policy Report" (above).
- CIBC's Andrew Grantham: "all of the growth in Q3 came from the strong handoff at the end of the second quarter" (CMP, above).
- RBC forecast 1.5% annualised; September roughly flat — RBC 27 Nov (above) "We expect real GDP to have increased 1.5% (annualized) in Q3, a notable slowdown from 3.3% in Q2 and below the BoC's 2% estimate in October."
- Continuum Economics forecast 1.3% annualised; inventory drawdown −2.4 pp, net exports positive, domestic demand +2.3% — https://continuumeconomics.com/a/6afc562e/preview-due-november-30-canada-q3september-gdp-slower-but-with-still-healthy-domestic-demand (published 2026-11-13T19:54Z, modified 2026-11-25T12:43Z, read 18:02:31Z) "We expect Q3 Canadian GDP to increase by 1.3% annualized".
- Bank of Canada: October MPR Q3 estimate 2.0%; raised rate 25 bp to 2.50% on 28 Oct; next decision 9 Dec — CMP and RBC (above).
- No survey consensus (Reuters/Bloomberg) for the annualised rate was found; Nasdaq shows no consensus for the annualised line (consensus −0.1% for September m/m).
- First release for Q3: yes.
- Expenditure-based and industry-based estimates can diverge: StatCan note "GDP by industry and GDP by expenditure percent change estimates can diverge slightly" (The Daily 30 Oct). A year ago Q3 2025 came in at 2.6% annualised against the BoC's 0.5% estimate, led by an import drop — https://www.mnimarkets.com/articles/mni-canada-q3-gdp-gains-26percent-vs-expected-05percent-on-import-drop-1764336606920 (published 2025-11-28T13:30Z, read 18:02:46Z) "grew at a 2.6% annualized pace to beat the central bank's 0.5% estimate".

## Consensus and surprise scale
- Consensus used: 1.4% annualised = mean of the two published bank previews (RBC 1.5%, Continuum 1.3%), equal to StatCan-implied tracking of ~1.2–1.3%. No survey found.
- Scale: 1.11 pp, pooled = US GDP advance SAAR scale_used 0.8 (series us-real-gdp-growth-q3-2026-advance-estimate..., claim us-gdp-q3) × pooled factor 1.385 — `node scripts/refdata/series.mjs scale ca-gdp` returned n = 0, pooled factor 1.385 (pipeline/reference-data/series.json, 72 surprises).
- Threshold 0.5% is 0.9 pp (0.81 scale) below the consensus.

## Base rate
- Class `stats-release-beats-threshold` (own record): 14 yes / 12 no, n = 26 — pipeline/reference-classes.json. This case differs: the threshold sits well below consensus.
- No published class on Canadian first-estimate surprises found.

## Case record
## Case record: ca-gdp
No earlier claim of this case in our editions.

## Schedule slip
- Class `stats-release`: rate 0.002 (prior 0.01, own 0/80) — `node scripts/refdata/slip.mjs`, run 2026-11-28T18:00Z.
- Signs it may move: none; StatCan named the date itself on 30 Oct.

## Risks
- Inventory drawdown (Continuum −2.4 pp) and trade swings can move the expenditure estimate far from the industry tracking, in either direction.
- September monthly data may be revised from −0.1% and July/August revised with the quarterly release.
- The criterion uses the annualised rate; the non-annualised q/q (~0.3%) must not be confused with it.

## Sources
- https://www150.statcan.gc.ca/n1/daily-quotidien/261030/dq261030a-eng.htm
- https://www.rbc.com/en/economics/forward-guidance/canadas-gdp-jobs-data-to-test-case-for-december-rate-hike/
- https://www.rbc.com/en/economics/forward-guidance/industry-data-point-to-tepid-canadian-growth-in-late-q3/
- https://continuumeconomics.com/a/6afc562e/preview-due-november-30-canada-q3september-gdp-slower-but-with-still-healthy-domestic-demand
- https://www.mpamag.com/ca/mortgage-industry/industry-trends/what-canadas-latest-gdp-reading-could-mean-for-interest-rates/595696
- https://www.mnimarkets.com/articles/mni-canada-q3-gdp-gains-26percent-vs-expected-05percent-on-import-drop-1764336606920
- https://thelogic.co/briefing/canadian-economic-growth-surged-in-q3-erasing-recession-fears/ (2025, background)
- https://api.nasdaq.com/api/calendar/economicevents?date=2026-12-01
- https://www150.statcan.gc.ca/n1/daily-quotidien/261029/dq261029a-eng.htm , …/261027/…, …/261028/… (date probing, unrelated)
