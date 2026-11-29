# marvell-1
- **Claim:** Marvell Technology reports revenue of at least $3.150 billion for its fiscal third quarter of 2027, at or above the midpoint of its own guidance and the analysts' consensus.
- **Criterion:** YES if net revenue for the third quarter of fiscal 2027 (quarter ended around 31 Oct 2026) in Marvell's results press release published on 1 Dec 2026 (scheduled after the US market close, ~16:05 ET) is $3.150 billion or more (GAAP net revenue as stated, e.g. "$3.162 billion"). NO if below $3.150bn. Pending if Marvell does not publish results on 1 Dec (a later release is then used).
- **Event window:** 2026-12-01T16:00:00-05:00 to 2026-12-01T23:59:00-05:00 (America/New_York)
- **Deadline for evidence:** 2026-12-01T16:45:00-05:00; resolves by 2026-12-02T05:00:00+01:00
- **Written at:** 2026-11-29T18:35Z

## Schedule
- Marvell (6 Nov): "will conduct a conference call following the release of its third quarter of fiscal year 2027 financial results on Tuesday, December 1, 2026, at 1:30 p.m. Pacific Time" — https://investor.marvell.com/news-events/press-releases/detail/1041/marvell-technology-inc-announces-conference-call-to-review-third-quarter-of-fiscal-year-2027-financial-results (published 2026-11-06T09:05, read 2026-11-29T17:53:40Z).
- Newsquawk weekly earnings estimates: MRVL "21:05 16:05" on Tuesday — https://www.newsquawk.com/headlines/newsquawk-weekly-us-earnings-estimates-30th-november-4th-december-2026-mrvl-crm-snow-the-highlights (published 2026-11-27T18:35Z, read 2026-11-29T17:53:20Z).

## Facts
- Guidance (27 Aug 2026): "Net revenue is expected to be $3.150 billion +/- 5%" (range ≈ $2.993–3.308bn); non-GAAP EPS "$1.10 +/- $0.05" — https://investor.marvell.com/news-events/press-releases/detail/1031/marvell-technology-inc-reports-second-quarter-of-fiscal-year-2027-financial-results (published 2026-08-27T16:05, read 2026-11-29T17:53:30Z).
- Consensus: revenue $3.15bn, EPS $1.10; next quarter $3.74bn; FY $12.06bn — Newsquawk earnings estimates (above) "MRVL Marvell Technology Inc. 114.81bln 21:05 16:05 1.10 3.15bln 1.36 3.74bln 4.21 12.06bln". Consensus equals the guidance midpoint.
- Zacks (28 Aug): Q3 guide "implying about 15% sequential growth at the midpoint"; FY2027 revenue outlook raised to ~$12bn from ~$11.5bn; FY2028 to ~$18bn — https://www.zacks.com/stock/news/2981826/mrvl-q2-earnings-beat-on-data-center-strength-outlook-raised (read 2026-11-29T17:53:30Z).
- CEO Murphy (27 Aug): "AI-related bookings remain exceptionally robust, and we expect our revenue growth to accelerate further through the remainder of fiscal 2027" — Q2 release (above). Investor Day was held 6 Oct 2026 (announced in the same release); its content was not read.
- Revenue vs guidance midpoint, last five quarters (all from Marvell press releases on investor.marvell.com, read 2026-11-29T17:53–17:55Z):
  - Q2 FY27 (27 Aug 2026): $2.739bn, "$39.0 million above the mid-point" — detail/1031.
  - Q1 FY27 (27 May 2026): $2.418bn, "$18.0 million above the mid-point" — detail/1023.
  - Q4 FY26 (5 Mar 2026): $2.219bn, "$19.0 million above the mid-point" — detail/1011.
  - Q3 FY26 (2 Dec 2025): $2.075bn, "$15.0 million above the mid-point" — detail/999.
  - Q2 FY26 (28 Aug 2025): $2.006bn, "$6.0 million above the mid-point" — detail/989.
  - Earlier quarters (Q3 FY25–Q1 FY26) not verified in this run.
- Beats relative to midpoint: +0.3% to +1.4% (calculation); Q2 FY27 also topped the Zacks consensus by 1% — Zacks (above).

## Base rate
- Hint (n = 5): Marvell revenue ≥ guidance midpoint, 5 of 5 verified quarters (above).
- Wider class: `company-results-beat-threshold` (pipeline/reference-classes.json), own record 11 yes / 2 no (n = 13), base_rate null. Differs: here the threshold is the company's own midpoint, which Marvell has cleared by small margins ($6–39m) each time.

## Case record
## Case record: marvell-results
No earlier claim of this case in our editions.

## Schedule slip
`company-event                 0.02    0/40        0.004  [estimate]` (`node scripts/refdata/slip.mjs company-event`, 2026-11-29T17:58Z). Date confirmed by the company on 6 Nov; no sign of a move.

## Risks
- Small beats: the smallest recent beat was $6m (0.3%); a miss of a few million is possible.
- Custom-silicon ramp timing (guided as a significant acceleration in H2 FY27) and China/export restrictions on AI chips (Nvidia/Megaspeed scandal, US moves to block remote access) could shift shipments.
- Reporting: some outlets round to "$3.15 billion"; use the press release's three-decimal figure.

## Sources
- https://investor.marvell.com/news-events/press-releases/detail/1041/marvell-technology-inc-announces-conference-call-to-review-third-quarter-of-fiscal-year-2027-financial-results
- https://investor.marvell.com/news-events/press-releases/detail/1031/marvell-technology-inc-reports-second-quarter-of-fiscal-year-2027-financial-results
- https://investor.marvell.com/news-events/press-releases/detail/1023/x (Q1 FY27), /detail/1011/x (Q4 FY26), /detail/999/x (Q3 FY26), /detail/989/x (Q2 FY26)
- https://www.telecomtv.com/content/digital-platforms-services/marvell-technology-inc-reports-second-quarter-of-fiscal-year-2027-financial-results-56145/
- https://www.zacks.com/stock/news/2981826/mrvl-q2-earnings-beat-on-data-center-strength-outlook-raised
- https://www.newsquawk.com/headlines/newsquawk-weekly-us-earnings-estimates-30th-november-4th-december-2026-mrvl-crm-snow-the-highlights
