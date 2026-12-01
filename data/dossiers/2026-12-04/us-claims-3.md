# us-claims-3
- **Claim (interval):** The US Labor Department's release of Thu 3 Dec 2026 puts seasonally adjusted initial jobless claims for the week ending 28 November 2026 (Thanksgiving week) at … thousand.
- **Criterion:** Value = seasonally adjusted initial claims (advance figure) for the week ending 28 Nov 2026, in thousands, as first published by the US Department of Labor (ETA "Unemployment Insurance Weekly Claims" news release) on 3 Dec 2026 at 08:30 ET. Later revisions (10 Dec release) do not count. Void if the release does not take place on 3 Dec 2026 (ET); pending if published but not yet readable.
- **Event window:** 2026-12-03T00:00-05:00 – 2026-12-03T23:59-05:00 (America/New_York); release 08:30 ET = 14:30 CET
- **Deadline for evidence:** 2026-12-03T08:45-05:00 (evidence_at 14:45 CET); resolves by 2026-12-04T05:00+01:00
- **Written at:** 2026-12-01T18:00Z

## Schedule
- financecalendar.com: "Next US Initial Jobless Claims: Thursday, December 3, 2026 at 8:30 am ET (1:30 pm London)" … "covering the week ending November 28" — https://www.financecalendar.com/event/us-initial-jobless-claims-december-3-2026/ (modified 2026-12-01 12:37Z, read 2026-12-01T17:50:38Z). Also on the day list https://www.financecalendar.com/events/2026-12-03/ (read 2026-12-01T17:50:33Z).
- Newsquawk weekly calendar, Thursday: "US Initial Jobless Claims (Nov/28)" — https://www.newsquawk.com/headlines/newsquawk-weekly-economic-calendar---29th-november-4th-december-2026 (published 2026-11-27 11:20Z, read 2026-12-01T17:52:40Z).
- DOL schedule page itself not opened (DOL data PDF returned binary only). Normal Thursday slot (Thanksgiving moved only the previous release, to Wed 25 Nov).

## Facts
- Consensus 195k, prior 189k — https://www.financecalendar.com/events/2026-12-03/ (published 2026-12-03 listing, read 2026-12-01T17:50:33Z) "Consensus195,000 claims (est.)Prior189,000 claims (week ending November 21, 2026)". Event page attributes the figure to FXStreet: "stands at approximately 195,000 claims, slightly above the prior week's 189,000 claims. … Sources: www.fxstreet.com" (URL above, read 17:50:38Z). Only one consensus source; no Bloomberg/Reuters/Dow Jones median readable yet (same page: weekly survey medians "typically publish … only a day or two before release").
- Previous week (ending 21 Nov, advance, released Wed 25 Nov): 189k vs 200k consensus (−11k) — financecalendar past-results table (above) "25 Nov 2026 2026-11-21 189000 claims 200000 claims −11000 below"; Sigmanomics "US Initial Jobless Claims was 189K, released 25 Nov 2026" — https://sigmanomics.com/us/initial-jobless-claims (modified 2026-11-25 13:30Z, read 2026-12-01T17:52:50Z). Its revision comes with the 3 Dec release (not yet known).
- Week ending 14 Nov: advance 203k vs 197k Dow Jones (prior revised 200k→202k); NSA claims fell ~12k, less than seasonal factors expected — https://stockanalysis.com/news/jobless-claims-rise-third-week-november-2026/ (published 2026-11-19 14:20Z, read 2026-12-01T17:52:31Z) "Initial jobless claims rose by 1,000 to 203,000 … Economists polled by Dow Jones had expected 197,000". Later revised to 202k (financecalendar table shows 202000 for that week). Continuing claims 1.76m (week ending 7 Nov), highest since end-August, driven by Michigan (same URL).
- Last eight advance prints (release date → figure), Sigmanomics history (URL above): 8 Oct 197k; 15 Oct 199k; 22 Oct 194k; 29 Oct 194k; 5 Nov 189k; 12 Nov 200k; 19 Nov 203k; 25 Nov 189k. Range since mid-July 187–209k; never above 230k in 2026 (AP via AJC, 5 Nov: "never topping 230,000 in a single week") — https://www.ajc.com/news/2026/11/unemployment-claims-drop-to-189000-the-fewest-since-mid-july/ (published 2026-11-05 13:43Z, read 2026-12-01T17:52:26Z).
- Thanksgiving-week precedent (2025, week ending 29 Nov 2025): advance 191k vs 225k Econoday consensus (−34k); "Seasonal factors had expected a decrease in unadjusted claims of 21,172 (-8.6 percent) … but instead there was a decline of 49,419 (-20.0 percent)"; California −19,551 NSA — https://www.cmegroup.com/education/events/econoday/627472 (published 2025-12-04 08:30 ET, read 2026-12-01T17:52:32Z). Week before (22 Nov 2025): 216k vs 225k — https://www.cmegroup.com/education/events/econoday/627471 (published 2025-11-26, read 17:52:33Z).
- financecalendar background: early-December "seasonal adjustment factors can be less reliable than usual" (event page above).
- Labour backdrop: November payrolls consensus 90k (prev 165k), unemployment 4.1%; Barclays cites "subdued initial jobless claims" — https://www.newsquawk.com/headlines/week-in-focus-nov-30th-dec-4th-2026-highlights-include-us-nfp-ism-pmis-nvda-hearings-and-the-spanish-election (published 2026-11-27 18:35Z, read 2026-12-01T17:50:24Z).

## Base rate
- No reference class for interval coverage in pipeline/reference-classes.json. Nearest: series.json pooled record — actual surprises were 1.356 times our assumed scales on average (rms_in_scales 1.356, n = 78 surprises, pipeline/reference-data/series.json `pooled`). Our one earlier claims interval (us-claims-20, week ending 14 Nov): consensus 198.5, first print 203, scale 7.1 — inside (series key us-initial-jobless-claims-seasonally-adjusted-week-ending-14, n = 1).
- Thanksgiving-week direction: hint (n = 1 sourced, 2025: −34k vs consensus). Wider class (all weekly prints 2026 with sourced consensus): 3 above, 5 below consensus, n = 8 (see scale section) — under 10; no wider sourced class found.

## Case record
## Case record: us-jobless-claims
No earlier claim of this case in our editions.

(New case: no earlier claims under this case_key; the earlier us-claims-20 was filed before case keys covered it.)

## Schedule slip
`stats-release                 0.01    0/85        0.002  [estimate]` (`node scripts/refdata/slip.mjs stats-release`, 2026-12-01T17:54Z). No sign of a move; no federal funding lapse before 11 Dec.

## Consensus and surprise size
- Consensus **195k** (FXStreet via financecalendar, single source, labelled "est."). Previous 189k (advance; revision due 3 Dec).
- `node scripts/refdata/series.mjs scale us-initial-jobless-claims-seasonally-adjusted-week-ending-14` → n = 1, basis "published or pooled", pooled factor 1.356.
- Sourced surprises (advance − consensus), 2026: Aug 8 +7; Oct 3 −3; Oct 10 −1; Oct 17 −6; Oct 24 −5; Nov 7 +5 (sources in data/dossiers/2026-11-20/us-claims-20.md); Nov 14 +5.5 (203 vs 197.5 financecalendar midpoint); Nov 21 −11 (189 vs 200). n = 8: mean −1.1k, sd 6.4k, RMS 6.1k, mean abs 5.4k (Python, 2026-12-01T17:54Z).
- Pooled: 6.1 × 1.356 = **8.3k**. Holiday-week evidence (2025 Thanksgiving −34k; with it, n = 9 RMS 12.7k) argues for a wider scale; suggested **10k** for this week. scale_basis: pooled (holiday-widened).
- Reference: `node scripts/refdata/models.mjs quantiles 195 10` → q10 182.2, q50 195, q90 207.8.

## Risks
- Thanksgiving seasonal factors expect a big NSA drop; in 2025 the NSA drop was far bigger than expected (print 34k below consensus). A similar miss would put the print in the 160s–180s.
- The prior week's 189k already undershot consensus by 11k; consensus (195k) may be stale (financecalendar says surveys arrive a day or two before release).
- Michigan-driven rise in continuing claims (auto layoffs) could lift initial claims.
- State estimates for holiday-closed offices can shift the advance figure.

## Sources
- https://www.financecalendar.com/events/2026-12-03/
- https://www.financecalendar.com/event/us-initial-jobless-claims-december-3-2026/
- https://www.newsquawk.com/headlines/newsquawk-weekly-economic-calendar---29th-november-4th-december-2026
- https://www.newsquawk.com/headlines/week-in-focus-nov-30th-dec-4th-2026-highlights-include-us-nfp-ism-pmis-nvda-hearings-and-the-spanish-election
- https://sigmanomics.com/us/initial-jobless-claims
- https://stockanalysis.com/news/jobless-claims-rise-third-week-november-2026/
- https://www.ajc.com/news/2026/11/unemployment-claims-drop-to-189000-the-fewest-since-mid-july/
- https://www.cmegroup.com/education/events/econoday/627472
- https://www.cmegroup.com/education/events/econoday/627471
- https://www.dol.gov/ui/data.pdf?stream=top (PDF, no text extracted)
- Guessed URLs returning 404 (stockanalysis, newsquawk headline slugs for the 25 Nov release)

## Unreachable
- None refused; DOL PDF unreadable by the script (binary).
