# ca-lfs-4
- **Claim:** Statistics Canada's Labour Force Survey for November 2026, published on Friday 4 December, shows employment rising from October (a month-on-month change above zero).
- **Criterion:** YES if the seasonally adjusted month-on-month change in total employment for November 2026, as first published in Statistics Canada's The Daily "Labour Force Survey, November 2026" on 4 Dec 2026 (08:30 ET), is above zero (+100 or more as published). NO if it is zero or negative (e.g. "little changed (−4,700)" counts as NO). Later revisions do not count. If the release does not appear on 4 Dec 2026 the claim stays pending until it appears (void if moved beyond the edition's resolution window); it is never NO merely because the release is late.
- **Event window:** 2026-12-04T08:30-05:00 to 2026-12-04T23:59-05:00 (America/Toronto; 14:30 CET)
- **Deadline for evidence:** 2026-12-04T23:59-05:00 (The Daily posts at 08:30 ET)
- **Written at:** 2026-12-02T17:58Z

## Schedule
- Statistics Canada release calendar: "December 4 (lockup) Labour Force Survey, November 2026 (Andrew Fields …)" — https://www150.statcan.gc.ca/n1/dai-quo/cal2-eng.htm (read 2026-12-02T17:52:57Z). The Daily releases at 08:30 ET.
- October Daily: "The next release of the LFS will be on December 4, 2026. November 2026 data will reflect labour market conditions during the week of November 8 to 14." — https://www150.statcan.gc.ca/n1/daily-quotidien/261106/dq261106a-eng.htm (published 2026-11-06 08:30 ET, read 2026-12-02T17:52:56Z).
- FinanceCalendar: Friday 4 Dec 2026, 08:30 EST (13:30 UTC), page modified 2026-12-02T10:33Z — https://www.financecalendar.com/event/canada-labour-force-survey-december-2026/ (read 2026-12-02T17:53:14Z).

## Facts
- October first print: employment −4,700 (0.0%), unemployment rate +0.2 pt to 6.7%, employment rate 60.5% — https://www150.statcan.gc.ca/n1/daily-quotidien/261106/dq261106a-eng.htm (published 2026-11-06, read 2026-12-02T17:52:56Z) "Employment was little changed in October (-4,700; 0.0%) … The unemployment rate rose 0.2 percentage points to 6.7%."
- Three straight declines: "This follows declines in September (-68,000; -0.3%) and August (-42,000; -0.2%)" — same URL. Twelve months to October: +17,000 (+0.1%).
- October composition: private-sector employees −53,000 (first decline since February); public sector +50,000 after four monthly declines totalling 148,000; wholesale and retail −29,000; construction +16,000; educational services +15,000; Alberta −24,000 — same URL "The number of private sector employees fell by 53,000 (-0.4%) in October, the first decline since February."
- Labour force rose 33,000 searchers in October (unemployed +2.2%) — same URL "as more people searched for work (+33,000; +2.2%)".
- Consensus (dated): Scotiabank Global Week Ahead, 27 Nov 2026, calendar table "Consensus" column: employment +18.0k (latest −4.7), unemployment rate 6.7% (latest 6.7); Scotiabank own (column "BNS") +20k and 6.5% — https://www.scotiabank.com/content/dam/scotiabank/sub-brands/scotiabank-economics/english/documents/the-global-week-ahead/globalweekahead20261127.pdf (dated 2026-11-27, read 2026-12-02T17:53:35Z) "CA 12-04 08:30 Employment (000s m/m) Nov 20 18.0 -4.7". Text: "three-month slide that saw 115,000 jobs lost but with ginormous caveats … I've loosely estimated a gain of 20k jobs with an unemployment rate of 6.5%, down from 6.7%"; "a massive 95% confidence band of +/-57k around the sample mean for the change in employment".
- ForexFundamentals calendar: forecast +20.3k; last release −4.7k against forecast 13.6k; of the last 12 releases 5 above forecast, 7 below — https://forexfundamentals.com/economic-calendar/ca-employment/2026-12-04 (modified 2026-11-28T01:00Z, read 2026-12-02T17:52:45Z) "with a forecast of 20.3K". Its unemployment-rate forecast 6.6% (October forecast was 6.5%; 3 of last 12 above, 7 below) — https://forexfundamentals.com/economic-calendar/ca-unemployment/2026-12-04 (read 2026-12-02T17:53:14Z).
- Continuum Economics: +15k, unemployment 6.6%; expects goods −10k, public sector −5k, private services rebound — https://continuumeconomics.com/a/0ab8de1e/preview-due-december-4-canada-november-employment-avoiding-a-fourth-straight-decline (published 2026-11-12T18:49Z, modified 2026-11-28T18:51Z, read 2026-12-02T17:53:13Z) "We expect Canadian employment to increase by 15k in a correction from three straight declines."
- The "+18k to +20k" sweep range is confirmed: +15k (Continuum) to +20.3k (ForexFundamentals); consensus +18.0k. The rate consensus is split: 6.7% (Scotiabank consensus column) vs 6.6% (ForexFundamentals, Continuum, FinanceCalendar preview).
- Last prints vs forecast (calendar forecasts): Oct −4.7 vs 13.6 (our dossier ca-lfs-employment-1 and ForexFundamentals); Sep −68.3 vs +7 (ForexFundamentals page of 6 Nov, quoted in data/dossiers/2026-11-07/ca-lfs-employment-1.md); Aug −42 (forecast not found).

## Base rate
- Hint (n = 1): our series employment-month-on-month-change-seasonally-adjusted-first-r (Canadian LFS, ca-lfs-employment-1): surprise −18.3k against scale 33.2.
- Wider class: `pipeline/reference-classes.json` "stats-release-beats-threshold" (release above a threshold near consensus): own record 20 yes / 12 no → 0.625 (n = 32). Differs: here the threshold (0) sits about half a scale below consensus, not at it, so the class understates the YES side; also LFS has missed forecast 7 of the last 12 months (ForexFundamentals).
- LFS surprise record from the calendar: 5 of last 12 above forecast, 7 below (n = 12).

## Case record
## Case record: canada-labour-force-survey
Earlier claims of this running story in our editions, oldest first (1; 0 still pending). Outcomes are from data/resolutions.
- edition 2026-11-07 (events of 2026-11-06), ca-lfs-employment-1: Canada jobs, October — measured -4.7

(`node scripts/case-ledger.mjs canada-labour-force-survey --before 2026-12-05 --series ca-lfs-4`, run 2026-12-02T17:52Z. The case key given in the task, "ca-lfs", has no claims; the earlier story in data/planning/2026-11-07.json uses canada-labour-force-survey — use that.) ca-lfs-employment-1 asked a different question (employment +35k or more); ca-lfs-rate-2 (same edition, not listed by the ledger under this key) asked about the unemployment rate.

## Schedule slip
```
stats-release                 0.01    0/89        0.002  [estimate]
```
(`node scripts/refdata/slip.mjs`, run 2026-12-02T17:52Z.) No sign of a move: StatCan calendar and the October Daily both name 4 Dec.

## Consensus and surprise size
- forecast.release fields: **consensus 18.0** (thousand) · **threshold 0** · **scale 33.2** · **source** Scotiabank Global Week Ahead 27 Nov 2026, consensus column (https://www.scotiabank.com/content/dam/scotiabank/sub-brands/scotiabank-economics/english/documents/the-global-week-ahead/globalweekahead20261127.pdf); scale = Statistics Canada's published average standard error of the month-to-month change in employment, 33.2 thousand (https://www150.statcan.gc.ca/n1/daily-quotidien/261009/t001a-eng.htm, read 2026-11-04T17:56Z for ca-lfs-employment-1; the October table page returned no text on 2 Dec).
- `node scripts/refdata/series.mjs scale employment-month-on-month-change-seasonally-adjusted-first-r` → {"basis":"published or pooled","n":1,"pooled_factor":1.335}. pipeline/reference-data/series.json confirms the key is the Canadian LFS series (claim ca-lfs-employment-1, consensus 13.6, first −4.7). n = 1, so the published figure is used. Cross-check: Scotiabank's 95% band ±57k → SE ≈ 29k.
- Half-scale test: |18.0 − 0| / 33.2 = **0.54 ≥ 0.5 — passes, narrowly**. With ForexFundamentals' 20.3: 0.61; with Continuum's 15: 0.45 (fails); with the pooled scale 33.2 × 1.335 = 44.3: 0.41 (fails).
- `node scripts/refdata/models.mjs quantiles 18 33.2 1.6` → {"q10":-50.076,"q50":18,"q90":86.076}; pooled `quantiles 18 44.3 1.6` → q10 −72.8, q90 108.8.
- Fallback if the desk judges the margin too thin: interval claim "Statistics Canada's unemployment rate for November 2026, published on Friday 4 December, is … %" — consensus 6.6–6.7% (split, above), Scotiabank 6.5%, October 6.7%; published SE of the monthly rate change 0.1 pt (same StatCan table).

## Risks
- Three straight declines and a falling private-sector count (−53k in October); October's total was propped up by +50k public-sector jobs that Continuum expects to reverse.
- Sampling noise: SE 33.2k against an 18k consensus; a zero or negative print is well within one SE.
- US tariffs on manufacturing; Alberta weakness.
- YES paths: rebound after a 115k three-month slide; seasonal and weather effects in the 8–14 Nov reference week (Scotiabank cites NSA November patterns).
- Rounding: StatCan publishes to the hundred; a print of exactly 0 is NO.

## Sources
- https://www150.statcan.gc.ca/n1/dai-quo/cal2-eng.htm (read 2026-12-02T17:52:57Z)
- https://www150.statcan.gc.ca/n1/daily-quotidien/261106/dq261106a-eng.htm (read 2026-12-02T17:52:56Z)
- https://www150.statcan.gc.ca/n1/daily-quotidien/261106/t001a-eng.htm (read 2026-12-02T17:53:01Z, table body empty)
- https://www150.statcan.gc.ca/n1/daily-quotidien/261009/t001a-eng.htm (re-read 2026-12-02T17:53:05Z, body empty; figure from 2026-11-04T17:56Z read)
- https://forexfundamentals.com/economic-calendar/ca-employment/2026-12-04 (read 2026-12-02T17:52:45Z)
- https://forexfundamentals.com/economic-calendar/ca-unemployment/2026-12-04 (read 2026-12-02T17:53:14Z)
- https://continuumeconomics.com/a/0ab8de1e/preview-due-december-4-canada-november-employment-avoiding-a-fourth-straight-decline (read 2026-12-02T17:53:13Z)
- https://www.financecalendar.com/event/canada-labour-force-survey-december-2026/ (read 2026-12-02T17:53:14Z)
- https://www.scotiabank.com/content/dam/scotiabank/sub-brands/scotiabank-economics/english/documents/the-global-week-ahead/globalweekahead20261127.pdf (read 2026-12-02T17:53:35Z)
- https://tradingeconomics.com/canada/employment-change (read 2026-12-02T17:53:22Z, no text)

## Unreachable
- tradingeconomics.com — page body empty for the reader.
- StatCan table pages t001a (October, September) — body empty on 2 Dec.

## Added after the vendors' search (evening of 2026-12-02)
Leads named by other vendors' models in their own search; each fact below was confirmed by our own agent on the page cited (read 2026-12-02T20:12:50Z to 2026-12-02T20:13:24Z). Leads that could not be confirmed on a page, forecasts, prices and opinions were dropped. Where a fact below contradicts the dossier above, the fact below is the later reading.
- Reuters (carried by WTBX, 1 Dec 2026) reported that the S&P Global Canada Manufacturing PMI rose to 50.1 in November from 49.6, with the employment index up to 50.7 from 49.2 while output fell to 47.3. — https://wtbx.com/2026/12/01/canadian-factory-pmi-shows-sector-moving-out-of-contraction-in-november/ (published 2026-12-01T14:34:00+00:00, read 2026-12-02T20:13:24Z): "the employment index rose to 50.7 from ​49.2 ‌in October" **Note against the dossier above:** Not in dossier. investing.com (cited) refused scripted reading; same Reuters text read on a syndicating outlet. It is a survey that covers manufacturing only.
- Statistics Canada's The Daily of 26 Nov 2026 reported 528,100 job vacancies in September, up 17,300 (+3.4%) from August, the first increase since December 2025, and payroll employment (SEPH) little changed at +9,700. — https://www150.statcan.gc.ca/n1/daily-quotidien/261126/dq261126a-eng.htm (published 2026-11-26, read 2026-12-02T20:12:50Z): "There were 528,100 vacant positions in Canada in September, up by 17,300 (+3.4%) from August. This was the first increase in job vacancies since December 2025." **Note against the dossier above:** Not in dossier. SEPH payroll +9,700 in September contrasts with the LFS −68,000 for the same month.
- Indeed Hiring Lab (6 Nov 2026) reported that Indeed's Canadian Job Postings Index rose 3.2% at the end of October from a month earlier, to 104.7. — https://hiringlab.indeed.com/en-ca/2026/11/06/october-2026-labour-force-survey/ (published 2026-11-06T18:12:07+00:00, read 2026-12-02T20:12:55Z): "The JPI rose 3.2% at the end of October from a month earlier, to a reading of 104.7" **Note against the dossier above:** Not in dossier. The same page says October employment was expected to be about +15,000, against the dossier's 13.6k calendar forecast.
- Statistics Canada's The Daily of 30 Nov 2026 reported that real GDP rose 0.5% in Q3 2026, that September GDP by industry fell 0.3% (largest contraction since December 2022), and that advance information shows +0.2% in October. — https://www150.statcan.gc.ca/n1/daily-quotidien/261130/dq261130b-eng.htm (published 2026-11-30, read 2026-12-02T20:13:02Z): "Advance information indicates that real GDP increased 0.2% in October. Increases in mining, quarrying, and oil and gas extraction and manufacturing were partially offset by decreases in wholesale trade and retail trade." **Note against the dossier above:** Not in dossier. The Q3 +0.5% is confirmed on https://www150.statcan.gc.ca/n1/daily-quotidien/261130/dq261130a-eng.htm ('Real gross domestic product ( GDP ) rose 0.5% in the third quarter'). The 2.2% annualized figure was not found on the StatCan page read.
- Statistics Canada's October LFS Daily (6 Nov 2026) reported that 18.9% of people unemployed in September had found work in October, below the 2017–2019 average of 24.6%, with the layoff rate at 0.7%. — https://www150.statcan.gc.ca/n1/daily-quotidien/261106/dq261106a-eng.htm (published 2026-11-06, read 2026-12-02T20:13:18Z): "Just under one in five (18.9%) unemployed people in September had found work in October." **Note against the dossier above:** Not in dossier. Also cited by HCAMag on 23 Nov 2026 (https://www.hcamag.com/ca/specialization/leadership/canadas-economy-stalls-into-year-end-as-hiring-freezes-take-hold-report/598412).
- The Bank of Canada announced on 28 Oct 2026 that it raised its target for the overnight rate by 25 basis points to 2.5%. — https://www.bankofcanada.ca/2026/10/fad-press-release-2026-10-28/ (published 2026-10-28, read 2026-12-02T20:13:14Z): "The Bank of Canada today increased its target for the overnight rate by 25 basis points to 2.5%" **Note against the dossier above:** Not in dossier. The date comes from the press-release URL and title.
