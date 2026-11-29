# cn-caixin-1
- **Claim:** China's private RatingDog general manufacturing PMI (S&P Global, successor to the Caixin PMI) for November 2026 comes in below October's 52.0.
- **Criterion:** YES if the headline RatingDog China General Manufacturing PMI for November 2026, as published by S&P Global on 1 Dec 2026 (to one decimal), is 51.9 or lower. NO if it is 52.0 or higher. The official NBS PMI, the services/composite PMIs and later revisions do not decide. NO if the release does not appear on 1 Dec 2026 (Beijing time); pending if published but not yet readable.
- **Event window:** 2026-12-01T00:00:00+08:00 to 2026-12-01T23:59:59+08:00 (Asia/Shanghai); release 09:45 CST = 01:45 UTC = 02:45 CET
- **Deadline for evidence:** 2026-12-01T09:45:00+08:00; resolves by 2026-12-01T12:00:00+01:00
- **Written at:** 2026-11-29T17:58:00Z

## Schedule
- S&P Global PMI calendar: "December 01 … 01:45 UTC RatingDog China General Manufacturing PMI" (manufacturing PMIs: "first working day") — https://www.pmi.spglobal.com/Public/Release/ReleaseDates?language=en (read 2026-11-29T17:53:03Z). This confirms the current name.
- Nasdaq calendar (date=2026-12-01, asOf Sun 29 Nov): "20:45 China | RatingDog Manufacturing PMI | consensus 51.5 | previous 52.0" (ET of 30 Nov = 09:45 Beijing 1 Dec) — https://api.nasdaq.com/api/calendar/economicevents?date=2026-12-01 (read 2026-11-29T17:52:02Z).
- Newsquawk: "TUE : Global Final Manufacturing PMIs (Nov)" — https://www.newsquawk.com/headlines/week-in-focus-nov-30th-dec-4th-2026-highlights-include-us-nfp-ism-pmis-nvda-hearings-and-the-spanish-election (published 2026-11-27T18:35Z, read 2026-11-29T17:53:35Z).
- **Timing note for the morning run:** the official NBS manufacturing PMI for November comes out Mon 30 Nov 09:30 Beijing = 02:30 CET, before the ~05:40 CET forecast freeze, so the forecaster will know it (consensus 49.4–49.5, previous 49.3; see data/dossiers/2026-12-01/cn-pmi-1.md).

## Facts
- The private series is "the successor to the long-running Caixin series … the private gauge tilts toward smaller, export-oriented firms in the coastal belt, while the official survey is skewed toward larger state-owned enterprises" — Newsquawk https://www.newsquawk.com/headlines/chinese-ratingdog-manufacturing-pmi-oct-520-vs-exp-516-prev-521 (published 2026-11-02T02:05Z, read 2026-11-29T17:53:14Z).
- **October 2026:** 52.0 vs expected 51.6, previous 52.1 — same Newsquawk headline "Chinese RatingDog Manufacturing PMI (Oct) 52.0 vs. Exp. 51.6 (Prev. 52.1)"; "Other forecasters were anticipating this at 52.0." investingLive: "China's RatingDog manufacturing PMI was 52.0 in October, little changed from 52.1 and above the 51.6 forecast, as output grew at the fastest pace since April … Confidence at a nine-month low" — https://investinglive.com/news/china-private-factory-pmi-at-52-0-beats-forecasts-output-growth-fastest-since-april/ (published 2026-11-02T01:51Z, read 2026-11-29T17:53:15Z). Output and export charges falling.
- **September 2026:** 52.1 vs exp 51.6 (prev 51.5) — https://www.newsquawk.com/headlines/chinese-ratingdog-manufacturing-pmi-sep-521-vs-exp-516-prev-515 (published 2026-09-30T02:05Z, read 2026-11-29T17:53:27Z).
- **August 2026:** 51.5 vs exp 51.0 (prev 50.9, i.e. July 50.9); "some expected it at 51.0 and others expected it at 51.5" — https://www.newsquawk.com/headlines/chinese-ratingdog-manufacturing-pmi-aug-515-vs-exp-51-prev-509 (published 2026-09-01T02:05Z, read 2026-11-29T17:53:28Z).
- **May 2026:** 51.8 vs exp 51.4 (prev 52.2, i.e. April 52.2) — https://www.newsquawk.com/headlines/chinese-ratingdog-manufacturing-pmi-may-518-vs-exp-514-prev-522 (published 2026-06-01T02:05Z, read 2026-11-29T17:53:27Z).
- Known readings 2026: Apr 52.2, May 51.8, Jul 50.9, Aug 51.5, Sep 52.1, Oct 52.0 (June not collected). All above 50.
- **Consensus for November:** 51.5 (Nasdaq calendar, above). No second source found; ING and Newsquawk previews give only the NBS forecast.
- Context: the NBS official manufacturing PMI fell to 49.3 in October; "By contrast, the RatingDog manufacturing PMI held at 52.0, highlighting reliance on exports amid subdued domestic demand. Export orders will be in focus after the US this week proposed tariffs targeting excess capacity on 14 trading partners, with China facing the highest rate at 20%." — Newsquawk week ahead (URL above).

## Base rate
- Hint (n = 4): the private PMI beat consensus in all four months with known consensus (May +0.4, Aug +0.5, Sep +0.5, Oct +0.4). A repeat beat of 0.4–0.5 on 51.5 would give 51.9–52.0, right at the threshold.
- Hint (n = 4 month-on-month changes among known consecutive readings: Apr→May −0.4, Jul→Aug +0.6, Aug→Sep +0.6, Sep→Oct −0.1): falls in 2 of 4.
- Wider class: `stats-release-beats-threshold` (pipeline/reference-classes.json), own record 15 yes / 12 no (n = 27). Here the claim is the reverse (a print below a threshold 1 scale above consensus), so the class fits only loosely.

## Case record
`node scripts/case-ledger.mjs cn-pmi --before 2026-12-02 --series cn-caixin-1`:

## Case record: cn-pmi
Earlier claims of this running story in our editions, oldest first (4; 2 still pending). Outcomes are from data/resolutions.
- edition 2026-11-01 (events of 2026-10-31), cn-pmi-50: China manufacturing PMI at or above 50 in October — did not happen
- edition 2026-11-01 (events of 2026-10-31), cn-pmi-oct: China official manufacturing PMI, October 2026 — measured 49.3
- edition 2026-12-01 (events of 2026-11-30), cn-pmi-1: China official manufacturing PMI, November 2026 — pending
- edition 2026-12-01 (events of 2026-11-30), cn-pmi-50-1: China's factory PMI stays below 50 in November — pending

Note: all earlier claims concern the official NBS index; this is the first claim on the private RatingDog index.

## Schedule slip
- `stats-release`: 0.002 [estimate] (own 0/80, prior 0.01; run 2026-11-29T17:51Z). First-working-day slot confirmed on the S&P Global calendar.

## Number forecast
- Consensus 51.5 (Nasdaq); previous 52.0.
- Scale 0.45 (basis "published": RMS of the four surprises above, own arithmetic; the mean surprise is also +0.45, i.e. a consistent upside bias). For comparison, the NBS series scale used on 1 Dec was 0.46.
- Threshold 51.95 is 0.45 above consensus = 1.0 scale (YES side = consensus side).
- `node scripts/refdata/models.mjs quantiles 51.5 0.45 1.6` → q10 50.58, q50 51.50, q90 52.42.

## Risks
- Systematic upside surprises (four of four) could put the print at 52.0 or above even though consensus is 51.5.
- The NBS print of 30 Nov will be known before the freeze; the two indices often diverge (October: NBS 49.3, RatingDog 52.0), so it is weak evidence.
- Proposed US 20% overcapacity tariff on China may weigh on export orders, which matter more for the private survey.
- Exactly 52.0 resolves NO.

## Sources
- https://www.pmi.spglobal.com/Public/Release/ReleaseDates?language=en
- https://www.pmi.spglobal.com/Public/Release/PressReleases?language=en
- https://www.pmi.spglobal.com/Public/Home/PressRelease/6a14cb4b54924c87bdd319c0c99a1f04 (PDF, not parsed)
- https://api.nasdaq.com/api/calendar/economicevents?date=2026-12-01
- https://api.nasdaq.com/api/calendar/economicevents?date=2026-11-30
- https://www.newsquawk.com/headlines/chinese-ratingdog-manufacturing-pmi-oct-520-vs-exp-516-prev-521
- https://www.newsquawk.com/headlines/chinese-ratingdog-manufacturing-pmi-sep-521-vs-exp-516-prev-515
- https://www.newsquawk.com/headlines/chinese-ratingdog-manufacturing-pmi-aug-515-vs-exp-51-prev-509
- https://www.newsquawk.com/headlines/chinese-ratingdog-manufacturing-pmi-may-518-vs-exp-514-prev-522
- https://www.newsquawk.com/headlines/week-in-focus-nov-30th-dec-4th-2026-highlights-include-us-nfp-ism-pmis-nvda-hearings-and-the-spanish-election
- https://investinglive.com/news/china-private-factory-pmi-at-52-0-beats-forecasts-output-growth-fastest-since-april/
- https://tradingeconomics.com/china/manufacturing-pmi and /news/597072, /news/579752 (no content)
- https://think.ing.com/articles/asia-week-ahead-271126a/
- data/dossiers/2026-12-01/cn-pmi-1.md
