# uk-gdp-oct-12

**Claim:** The ONS's first estimate puts UK GDP in October 2026 at … % month on month.
**Criterion:** The month-on-month change in UK real gross domestic product for October 2026, in percent to one decimal, as first published by the Office for National Statistics in its bulletin "GDP monthly estimate, UK: October 2026" on Friday 11 December 2026 (main points: "Monthly GDP is estimated to have grown/fallen by … % in October 2026" or "showed no growth"; https://www.ons.gov.uk/economy/grossdomesticproductgdp/bulletins/gdpmonthlyestimateuk/october2026, also reached via /bulletins/gdpmonthlyestimateuk/latest). Later revisions do not count. Void if the ONS does not publish the October 2026 monthly GDP estimate between 00:00 and 23:59 UK time on 11 December 2026; if the ONS page is merely late to load or unreadable, the claim stays pending.
**Deadline:** release 2026-12-11T07:00+00:00 (08:00 CET); window 2026-12-11 00:00–23:59 Europe/London
**Written:** 2026-12-09T19:15Z

## Schedule
- ONS September bulletin names the next release — https://www.ons.gov.uk/economy/grossdomesticproductgdp/bulletins/gdpmonthlyestimateuk/latest (published 2026-11-12, read 2026-12-09T19:07Z) "Release date: 12 November 2026 … Next release: 11 December 2026"
- ONS release page exists and is not yet published — https://www.ons.gov.uk/releases/gdpmonthlyestimateukoctober2026 (read 2026-12-09T19:07Z) "GDP monthly estimate, UK: October 2026 … This release is not yet published". The page as read by our reader shows no date or time cell; the ONS calendar page rendered without entries.
- Econoday event page (via CME Group) dated 11 Dec 2026, 02:00 US Eastern = 07:00 UK — https://www.cmegroup.com/education/events/econoday/674583 (published 2026-12-11T02:00:00-05:00 as event time, read 2026-12-09T19:08Z) "GB: Monthly GDP … GDP expected up a muted 0.1 percent on the month in October after 0.2 percent in September."
- Newsquawk week calendar lists it on Friday — https://www.newsquawk.com/headlines/week-in-focus-december-7-11th-2026---highlights-include-fomc-us-cpi-rba-rbnz-snb-boc-and-uk-gdp (published 2026-12-04T21:50Z, read 2026-12-09T19:07Z) "FRI : US Government Funding Deadline, IEA OMR (Dec), UK GDP (Oct)"

## Facts
- Previous month (first estimate published 12 Nov): September +0.2% m/m, August revised to 0.0%, July +0.4% — ONS bulletin (published 2026-11-12, read 2026-12-09T19:07Z) "Monthly GDP grew by 0.2% in September 2026, after showing no growth in August 2026 (revised down from a 0.1% growth in our previous publication), and an unrevised growth of 0.4% in July 2026."
- September composition — same bulletin "driven by a 0.2% growth in services, with production growing by 0.3%, and construction rising by 0.8% in September 2026."
- Three months to September +0.7% (ninth consecutive three-month rise) — same bulletin "This is the ninth consecutive three-month on three-month growth".
- Consensus +0.1% m/m (Econoday) — https://www.cmegroup.com/education/events/econoday/674583 (read 2026-12-09T19:08Z) "GDP expected up a muted 0.1 percent on the month in October after 0.2 percent in September."
- Consensus +0.1% m/m (Newsquawk) — Newsquawk Week in Focus (published 2026-12-04T21:50Z, read 2026-12-09T19:07Z) "desks expect the period to get off to a softer start, with a 0.1% M/M figure the consensus … For Q4, the BoE looks for a 0.3% Q/Q print"; also "October may have been hit by some consumer caution into the budget and the ongoing price pressures."
- RSM UK forecast +0.1%, industrial production −0.2% — https://www.rsmuk.com/insights/economic-voice/more-cheer-than-expected-the-uk-growth-surprise (publication time not shown on page, read 2026-12-09T19:07Z) "The UK economy probably eked out a little more growth in October, growing by 0.1%." and "we expect industrial production to fall 0.2% … the strength of recent industry surveys suggests the risks to our manufacturing forecast are tilted to the upside. Falling utilities output should tip industrial production into a small contraction … warmer-than-usual weather, combined with another increase in the Ofgem energy price cap, is likely to have weighed on domestic energy consumption." (The planners' sweep also cites RSM for construction −0.5% and services +0.1%; those two figures were not visible in my reading of the page.)
- Investec has moved to expect a December BoE hike on the strength of recent GDP — Dow Jones via Morningstar (published 2026-12-07T07:14Z, read 2026-12-09T19:10Z) "The U.K. monthly GDP estimate for October is due on Friday. The most recent data released in November showed the U.K. economy grew by 0.2% month-on-month in September … 'The U.K. has had an impressive run of GDP prints of late, with the recent strength of the U.K. economy a factor behind us now expecting a 25 basis points hike from the Bank of England this month'". (Investec's own +0.1% October figure is cited in the planners' sweep; not re-read.)
- Consensus range: no published range (high/low of a survey) was found; all forecasts read give +0.1%.
- Context: the Bank of England decides on 17 December 2026 (agenda; Newsquawk "a December hike remains the likely outcome").

## Usual surprise (scale)
No UK monthly GDP series in pipeline/reference-data/series.json (`node scripts/refdata/series.mjs scale uk-gdp-q3-2026-first-estimate-q-q` → n = 1, "published or pooled"). Scale taken on a **published** basis: first print minus Econoday consensus for the nine 2026 releases whose Econoday page states a consensus (pages https://www.cmegroup.com/education/events/econoday/674572 to 674582, read 2026-12-09T19:08–19:09Z):

| Release | Month | Consensus | First print | Surprise |
|---|---|---|---|---|
| 15 Jan 2026 (674572) | Nov 2025 | 0.0 "No growth seen" | +0.3 "Monthly GDP expanded by 0.3 percent" | +0.3 |
| 12 Feb 2026 (674573) | Dec 2025 | +0.1 "The consensus sees growth at 0.1 percent" | +0.1 "Monthly GDP edged up 0.1 percent" | 0.0 |
| 13 Mar 2026 (674574) | Jan 2026 | not stated | 0.0 "GDP showed no growth in January 2026" | – |
| 16 Apr 2026 (674575) | Feb 2026 | +0.15 "very modest growth at 0.15 percent" | +0.5 "accelerated to 0.5 percent … 0.35 percent above the consensus" | +0.35 |
| 14 May 2026 (674576) | Mar 2026 | −0.1 "forecasters see a 0.1 percent contraction" | +0.3 "expanding by 0.3 percent" | +0.4 |
| 12 Jun 2026 (674577) | Apr 2026 | −0.1 "Forecasters see GDP down 0.1 percent" | −0.1 "contracting by 0.1 percent" | 0.0 |
| 16 Jul 2026 (674578) | May 2026 | +0.1 "A very modest 0.1 percent increase is the call" | +0.1 "expanding by 0.1 percent" | 0.0 |
| 13 Aug 2026 (674579) | Jun 2026 | not stated | +0.3 "expanding by 0.3 percent" | – |
| 11 Sep 2026 (674580) | Jul 2026 | 0.0 "GDP seen flat in July" | +0.4 "0.4 percent above the consensus" | +0.4 |
| 15 Oct 2026 (674581) | Aug 2026 | −0.1 "expected to contract by 0.1 percent" | +0.1 "slowed sharply to 0.1 percent" | +0.2 |
| 12 Nov 2026 (674582) | Sep 2026 | 0.0 "expected flat on the month" | +0.2 "expanding by 0.2 percent" | +0.2 |

- RMS of surprise (n = 9): **0.26 pp**; mean surprise +0.21 pp; no release in 2026 came in below its Econoday consensus (6 above, 3 equal). The bias is a fact of the record; the range below is centred on consensus as the method requires.
- Quantiles at the method's widening: `node scripts/refdata/models.mjs quantiles 0.1 0.26 1.6` → q10 −0.4331, q50 0.1, q90 0.6331 (width 1.066 = 4.1 scales).

## Base rate
- Class (n = 12): UK monthly GDP first estimate positive (above 0.0%), releases Dec 2025–Nov 2026 (Oct 2025 −0.1 per 674572 "a decline of 0.1 percent in October"; then +0.3, +0.1, 0.0, +0.5, +0.3, −0.1, +0.1, +0.3, +0.4, +0.1, +0.2): 9 of 12 positive, 1 flat, 2 negative (rate 0.75, n = 12; own count from the Econoday pages above). How this case differs: consensus is a small positive (+0.1) with production expected to fall.
- Hint (n = 9): first print at or above Econoday consensus 9 of 9; strictly above 6 of 9.

## Case record
## Case record: uk-gdp
Earlier claims of this running story in our editions, oldest first (1; 0 still pending). Outcomes are from data/resolutions.
- edition 2026-11-13 (events of 2026-11-12), uk-gdp-q3-13: UK GDP Q3, q/q — measured 0.7

## Schedule slip
- Class stats-release: `node scripts/refdata/slip.mjs stats-release` → prior 0.01, own 0/103, rate 0.002 [estimate]. No sign of a move: release page exists, Econoday and Newsquawk list Friday.

## Risks
- Rounding: the figure is published to one decimal; "no growth" means 0.0.
- ONS wording sometimes leads with the three-month figure; the claim uses the single-month figure.
- Unusual monthly effects named by forecasters: pre-budget consumer caution (Newsquawk), weather and energy-price-cap effects on utilities (RSM).
- Revisions to September do not affect the claim.

## Sources
- https://www.ons.gov.uk/releases/gdpmonthlyestimateukoctober2026
- https://www.ons.gov.uk/releasecalendar (rendered without entries)
- https://www.ons.gov.uk/economy/grossdomesticproductgdp/bulletins/gdpmonthlyestimateuk/latest
- https://www.cmegroup.com/education/events/econoday/674572 … 674583 (Econoday event pages; 674570/674571 are UK trade)
- https://www.newsquawk.com/headlines/week-in-focus-december-7-11th-2026---highlights-include-fomc-us-cpi-rba-rbnz-snb-boc-and-uk-gdp
- https://www.rsmuk.com/insights/economic-voice/more-cheer-than-expected-the-uk-growth-surprise
- https://www.morningstar.com/news/dow-jones/20261207514/week-ahead-for-fx-bonds-fed-to-lead-busy-week-of-central-bank-decisions
- Unreachable: https://www.forexfactory.com/calendar/804-uk-gdp-mm (HTTP 403); forexfundamentals.com UK GDP pages (empty)
