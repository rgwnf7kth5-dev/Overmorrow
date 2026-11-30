# au-gdp-1
- **Claim:** The ABS reports seasonally adjusted real GDP growth for the September quarter 2026 (quarter on quarter) of … per cent.
- **Criterion:** The value is the quarter-on-quarter change in seasonally adjusted chain-volume GDP, in per cent, as first published by the Australian Bureau of Statistics in "Australian National Accounts: National Income, Expenditure and Product, September 2026" (headline "The Australian economy rose … %"), released 2 Dec 2026 at 11:30 AEDT.
- **Event window:** 2026-12-02T00:00:00+11:00 to 2026-12-02T23:59:00+11:00 (Australia/Sydney)
- **Deadline for evidence:** 2026-12-02T14:00:00+11:00; resolves by 2026-12-03T05:00:00+01:00
- **Written at:** 2026-11-30T18:05Z

## Schedule
- ABS release page (published 2026-09-02T01:30Z, read 2026-11-30T17:49Z, https://www.abs.gov.au/statistics/economy/national-accounts/australian-national-accounts-national-income-expenditure-and-product/latest-release): "Next Release 2/12/2026 Australian National Accounts: National Income, Expenditure and Product, September 2026"; next after that 3/03/2027. The time of day is not on that page; the usual 11:30 AEDT (= 00:30 UTC = 01:30 CET) matches forexfundamentals (2026-11-28): "the Q3 2026 figure is due at 00:30 UTC".

## Facts
- Previous quarter (June 2026): "The Australian economy rose 0.4% in seasonally adjusted chain volume measures. In nominal terms, GDP rose 0.8%. The terms of trade fell 1.6%." — ABS page above, released 2/09/2026.
- Consensus: forexfundamentals calendar, modified 2026-11-28T01:00Z, read 2026-11-30T17:51Z, https://forexfundamentals.com/economic-calendar/au-gdp/2026-12-02: "forecast of 0.5%. The last release came in at 0.4% for Q2 2026 against a forecast of 0.3%. Of the last 12 releases, 4 came in above the forecast and 8 below it." Source of the 0.5% is not named (calendar aggregator).
- NAB "What to Watch, week of 30 November 2026" (PDF created 2026-11-27 05:41 CET, read 2026-11-30T17:52Z, https://www.nab.com.au/content/dam/nab-email-composer/nabmarketsresearch/economics/pdf/2026-11-27%20-%20What%20to%20Watch%20-%20Week%20of%2030%20November%202026.pdf): "We expect Q3 GDP of 0.4% qoq (2.0% yoy), a little below early consensus (0.5% qoq) and broadly in line with the RBA's November SoMP forecast." Components: household consumption 0.4, underlying business investment +10.9 (data-centre equipment), net exports contribution -1.2 ppt, stocks +0.1, public final demand 0.4. "Q3 GDP partials continue to trickle in": balance of payments (net exports) on Tue 1 Dec, household spending (Q4 first read) Mon 30 Nov.
- Partial indicators of 1 Dec (net exports, inventories, public demand) are not yet published at the time of writing; to be read on the morning of 2 Dec.
- RBA Statement on Monetary Policy, November 2026 (read 2026-11-30T17:51Z, https://www.rba.gov.au/publications/smp/2026/nov/economic-conditions.html): "In Australia, GDP growth has slowed this year to a little below its potential growth rate ... activity growth this year has been a bit stronger than anticipated in the August forecasts, supported by very strong investment in data centres."
- Background (ING, 2026-11-25, read 2026-11-30T17:51Z, https://think.ing.com/snaps/australia-cpi-surprise-keeps-rba-on-alert-but-weak-growth-signals-argue-for-patience/): October CPI 4.9% y/y; employment -44k in October; unemployment 4.9%; ING expects GDP growth of 1.4% y/y in 2027. No Q3 GDP number there.
- Usual surprise size: `node scripts/refdata/series.mjs scale <key>` has no Australian GDP series (no earlier claim). Closest recorded indicators are q/q GDP releases in series.json (euro area, Germany, UK; scale used 0.15 each, n = 1 each, so under 4 recorded surprises). Pooled scale: 0.15 × pooled factor 1.368 = 0.205 (series.mjs run 2026-11-30: pooled size 1.368 scales). No published ABS-versus-consensus sd with a URL was found (searches returned 2025 pages only). Basis: pooled.

## Base rate
- Interval claim: no yes/no reference class. Past surprise record: forexfundamentals reports the last 12 first prints came in 4 above and 8 below the forecast; June quarter 0.4 against 0.3 (above). Hint only (n = 12, one source, size of misses not given).

## Case record
## Case record: au-gdp
No earlier claim of this case in our editions.

## Schedule slip
- `node scripts/refdata/slip.mjs stats-release` (2026-11-30): prior 0.01, own 0/80, rate 0.002 [estimate]. ABS calendar lists 2/12/2026; no sign of a move.

## Risks
- The consensus 0.5 is from an aggregator without a named poll; NAB at 0.4 is below it. Revisions to the June quarter can shift the quarterly rate. Data-centre equipment imports make the net-export drag large and uncertain.
- The ABS rounds to one decimal.

## Sources
- https://www.abs.gov.au/statistics/economy/national-accounts/australian-national-accounts-national-income-expenditure-and-product/latest-release
- https://forexfundamentals.com/economic-calendar/au-gdp/2026-12-02
- NAB What to Watch PDF (URL above); https://www.rba.gov.au/publications/smp/2026/nov/economic-conditions.html
- https://think.ing.com/snaps/australia-cpi-surprise-keeps-rba-on-alert-but-weak-growth-signals-argue-for-patience/ ; https://think.ing.com/articles/asia-week-ahead-271126a/ (no GDP figure)
- https://tradingeconomics.com/australia/gdp-growth (page empty)
- pipeline/reference-data/series.json
