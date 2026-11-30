# us-adp-1
- **Claim:** The ADP National Employment Report for November 2026 shows a change in private-sector employment of … thousand.
- **Criterion:** The value is the first-published change in U.S. private-sector employment for November 2026, in thousands, as stated in the headline of the ADP National Employment Report (ADP Research / Stanford Digital Economy Lab) released on 2 Dec 2026 at about 08:15 ET. Later revisions do not count.
- **Event window:** 2026-12-02T00:00:00-05:00 to 2026-12-02T23:59:00-05:00 (America/New_York)
- **Deadline for evidence:** 2026-12-02T10:00:00-05:00; resolves by 2026-12-03T05:00:00+01:00
- **Written at:** 2026-11-30T18:10Z

## Schedule
- Release on Wednesday 2 Dec: NAB "What to Watch" (PDF 2026-11-27, read 2026-11-30T17:52Z): "JOLTS (Tuesday) and ADP (Wednesday) will give preceding reads on the labour market" ahead of Friday's payrolls and the 8-9 December FOMC. The 08:15 ET hour is the usual one (October report: finviz/PR Newswire "November 04, 2026, 8:15 AM"); the ADP calendar page itself was not opened.

## Facts
- Previous month: "Private-sector employment increased by 86,000 jobs in October ... Base pay for private-sector workers rose 3.2% and gross pay was up 4.7% year over year ... The September total number of jobs added was revised from 90,000 to 86,000." — ADP via PR Newswire, 2026-11-04 08:15 ET, read 2026-11-30T17:52Z, https://finviz.com/news/415377/adp-national-employment-report-private-sector-employment-increased-by-86000-jobs-in-october. Fox Business (2026-11-04T10:20-05:00, https://www.foxbusiness.com/economy/private-sector-added-86000-jobs-october-above-expectations-adp-says): "above expectations" (the forecast figure was not read).
- Weekly NER Pulse (ADP, preliminary): four weeks ending 24 Oct: 19,750 jobs a week, published 10 Nov (https://www.webull.com/news/15899660217271296); four weeks ending 31 Oct: 23,750 a week, published 17 Nov (https://www.webull.com/news/15939296381431808), both read 2026-11-30T17:52Z. The later Pulse releases (weeks ending 7 and 14 Nov) were not found.
- Consensus for the November figure: not found. Searches for 2026 previews returned only 2025 pages, and calendar pages (tradingeconomics, forexfundamentals) did not render a forecast. No analyst source with a number can be cited for ADP.
- Context: NAB expects the November payrolls to hold unemployment at 4.1% with "strong GDP growth and broader labour demand indicators looking up"; the Fed is in a tightening phase (NAB: "further Fed hikes"). Same PDF.
- Usual surprise size: `node scripts/refdata/series.mjs scale employment-month-on-month-change-seasonally-adjusted-first-r` (Canada LFS) gives n = 1, no series scale. Recorded US instrument: `us-nonfarm-payrolls-october-2026-first-print` (consensus 55k, first print 165k, scale used 76k, surprise 110k, n = 1). Pooled scale: 76 × 1.368 = 104 thousand (nearest instrument, US payrolls); using Canada LFS (33.2 × 1.368) gives 45 thousand. No published ADP-versus-consensus sd with a URL was found. Basis: pooled; the 104 figure is wide and rests on one observation.

## Base rate
- Interval claim, no yes/no class. Previous-month persistence: 86k.

## Case record
## Case record: us-adp-employment
No earlier claim of this case in our editions.

## Schedule slip
- `node scripts/refdata/slip.mjs stats-release` (2026-11-30): prior 0.01, own 0/80, rate 0.002 [estimate].

## Risks
- No named analyst consensus; the central figure has to come from persistence or from the next-day previews. ADP revises the prior month, but only the first print of November counts.
- Seasonal and methodology changes at ADP can produce large gaps against payrolls.

## Sources
- https://finviz.com/news/415377/adp-national-employment-report-private-sector-employment-increased-by-86000-jobs-in-october
- https://www.foxbusiness.com/economy/private-sector-added-86000-jobs-october-above-expectations-adp-says
- https://www.webull.com/news/15899660217271296 ; https://www.webull.com/news/15939296381431808
- NAB What to Watch PDF (URL in au-gdp-1); https://tradingeconomics.com/united-states/adp-employment-change (empty); https://forexfundamentals.com/economic-calendar/us-adp-employment-change/2026-12-02 (not a web page)
- pipeline/reference-data/series.json
