# cn-pmi-1
- **Claim:** The official manufacturing PMI of the National Bureau of Statistics of China (NBS) for November 2026, released on Monday 30 November 2026 at 09:30 Beijing time, is … per cent.
- **Criterion:** The value is the headline manufacturing purchasing managers' index (PMI) of China for November 2026, in per cent to one decimal, as printed in the NBS/CFLP press release "Purchasing Managers' Index for November 2026" published on 30 Nov 2026 (Asia/Shanghai). Sub-indices, the non-manufacturing and composite indices, the private RatingDog (S&P Global) PMI and later revisions do not decide. If the release does not take place on 30 Nov 2026 (Beijing time), the claim fails (no value). Pending if published but not yet readable.
- **Derived yes/no claim:** `cn-pmi-50-1` (the PMI stays below 50.0, i.e. 49.9 or lower; derived from this interval, event "<", x = 49.95).
- **Event window:** 2026-11-30T00:00:00+08:00 to 2026-11-30T23:59:59+08:00 (Asia/Shanghai; release 09:30 CST = 02:30 CET = 01:30 GMT; Nasdaq lists it as 20:30 ET Sunday 29 Nov)
- **Deadline for evidence:** 2026-11-30T09:30:00+08:00; resolves by 2026-12-01T05:00:00+01:00
- **Written at:** 2026-11-28T18:30:00Z

## Schedule
- dpa-AFX week-ahead calendar (via ariva.de): "02:30 CHN: PMI Verarbeitendes Gewerbe und Dienste 11/26" on Monday 30 Nov — https://www.ariva.de/news/wochenvorschau-termine-bis-9-dezember-2026-12220528 (published 2026-11-25 17:39, read 2026-11-28T18:03:06Z).
- Nasdaq economic calendar, date=2026-11-30: "20:30 China Manufacturing PMI", consensus 49.5, previous 49.3 (times in ET, so 09:30 Beijing on Monday) — https://api.nasdaq.com/api/calendar/economicevents?date=2026-11-30 (asOf Sat 28 Nov, read 2026-11-28T18:01Z).
- Newsquawk week ahead: "MON : Chinese NBS PMIs (Nov)" — https://www.newsquawk.com/headlines/week-in-focus-nov-30th-dec-4th-2026-highlights-include-us-nfp-ism-pmis-nvda-hearings-and-the-spanish-election (published 2026-11-27 18:35Z, read 2026-11-28T18:01:36Z).
- NBS 2026 regular release calendar: lists the "Monthly Report on Purchasing Managers' Index (PMI)"; the only exception noted is February ("will be released on March 4"). The date table itself did not parse with our reader — https://www.stats.gov.cn/english/PressRelease/ReleaseCalendar/202512/t20251226_1962154.html (published 2025-12-26, read 2026-11-28T18:05:05Z). The PMI normally comes out on the last day of the month (October: 31 Oct, a Saturday).
- The Econoday weekly calendar also lists "CN:PMI Manufacturing" on Monday 30 Nov at 8:45 PM ET. That slot is the RatingDog/S&P private PMI of 1 Dec Beijing time, not the NBS figure (dpa-AFX: "02:45 CHN: RatingDog PMI Verarbeitendes Gewerbe 11/26" the next day; Nasdaq: "20:45 China RatingDog Manufacturing PMI", previous 52.0).

## Facts
- October 2026: manufacturing PMI 49.3%, "a decrease of 0.8 percentage points from the previous month". Large enterprises 50.2, medium 48.4, small 47.5. Production 49.8 (−1.9), new orders 49.4 (−1.1), raw-material inventory 48.4, employment 48.4, supplier delivery time 50.2. Non-manufacturing 49.7 (−0.5), with construction 48.0 and services 50.0 — NBS https://www.stats.gov.cn/english/PressRelease/202611/t20261103_1965735.html (English page dated 2026/11/01 09:30; the Chinese release was out 31 Oct 09:30 CST; read 2026-11-28T18:05:00Z) "In October, the purchasing managers' index (PMI) of China's manufacturing industry was 49.3%".
- The last 13 readings (NBS Table 1, first releases; NBS does not normally revise the headline): Oct 2025 49.0; Nov 49.2; Dec 50.1; Jan 2026 49.3; Feb 49.0; Mar 50.4; Apr 50.3; May 50.0; Jun 50.3; Jul 49.2; Aug 49.8; Sep 50.1; Oct 49.3. Sources: our dossier data/dossiers/2026-11-01/cn-pmi-oct.md (NBS September release table) and the NBS October release above.
- Over the last 12 readings (Nov 2025–Oct 2026), the PMI was at or above 50.0 in 6 of 12 (Dec, Mar, Apr, May, Jun, Sep). Mean 49.75, range 49.0–50.4. Own arithmetic.
- November vs October in past years: 2025 went from 49.0 to 49.2 (+0.2), per the table above. Earlier years were not re-verified tonight.
- Consensus for November: Newsquawk "expected to edge up to 49.4 from 49.3, marking a second consecutive month of contraction". Newsquawk also says October's manufacturing PMI came in "against a forecast of 50.0" (the Trading Economics consensus we used in October was 50.1) and "new orders falling to 49.4". The RatingDog manufacturing PMI "held at 52.0". "Export orders will be in focus after the US this week proposed tariffs targeting excess capacity on 14 trading partners, with China facing the highest rate at 20%" — Newsquawk URL above.
- Nasdaq calendar consensus: 49.5 (URL above).
- ING (27 Nov): "We're looking for the manufacturing PMI to rebound to 49.5 in November, up from 49.3, but remain in contraction territory … The non-manufacturing PMI is expected to fare slightly better, coming in at 49.7" — https://think.ing.com/articles/asia-week-ahead-271126a/ (published 2026-11-27, read 2026-11-28T18:01:46Z).
- This is a first release. Seasonal adjustment is applied by NBS.

## Base rate
- Not a yes/no event; see the surprise size below.
- For the derived claim `cn-pmi-50-1` (below 50.0): over the last 12 readings the PMI was below 50.0 in 6 of 12 (n = 12, NBS table above). That is the unconditional share; it does not take the consensus into account. Wider class: `stats-release-beats-threshold` (pipeline/reference-classes.json), own record 14 yes / 12 no (n = 26). The fit is loose: that class counts prints above a threshold near consensus, while here the threshold (50.0) sits about one scale above the consensus.

## Case record
`node scripts/case-ledger.mjs cn-pmi --before 2026-12-01 --series cn-pmi-1`:

## Case record: cn-pmi
Earlier claims of this running story in our editions, oldest first (2; 0 still pending). Outcomes are from data/resolutions.
- edition 2026-11-01 (events of 2026-10-31), cn-pmi-50: China manufacturing PMI at or above 50 in October — did not happen
- edition 2026-11-01 (events of 2026-10-31), cn-pmi-oct: China official manufacturing PMI, October 2026 — measured 49.3

Note: the earlier yes/no claim `cn-pmi-50` asked whether the PMI would be at or above 50.0 (> 49.95), from the same NBS release. The new derived claim `cn-pmi-50-1` asks the complement (below 50.0, < 49.95) of the same threshold and source.

## Schedule slip
- `stats-release`: 0.002 [estimate] (own 0/80, prior 0.01; `node scripts/refdata/slip.mjs stats-release`, run 2026-11-28T18:00Z). The release is on the month-end slot listed by three calendars. No sign of a move.

## For a number forecast
- **Consensus:** 49.5. Nasdaq calendar 49.5; ING forecast 49.5; Newsquawk 49.4. No Reuters poll figure was found tonight; Reuters usually publishes its poll the day before.
- **Surprise size:** actual minus consensus over 11 releases. The first 10 rows are from the table in data/dossiers/2026-11-01/cn-pmi-oct.md, with each source there; the October 2026 row is new.

  | Release | Actual | Consensus | Surprise |
  |---|---|---|---|
  | Oct 2025 | 49.0 | 49.6 | −0.6 |
  | Jan 2026 | 49.3 | 50.0 | −0.7 |
  | Feb | 49.0 | 49.1 | −0.1 |
  | Mar | 50.4 | 50.1 | +0.3 |
  | Apr | 50.3 | 50.1 | +0.2 |
  | May | 50.0 | 50.0 | 0.0 |
  | Jun | 50.3 | 50.1 | +0.2 |
  | Jul | 49.2 | 50.0 | −0.8 |
  | Aug | 49.8 | 49.7 | +0.1 |
  | Sep | 50.1 | 50.1 | 0.0 |
  | Oct 2026 | 49.3 | 50.1 | −0.8 (−0.7 against Newsquawk's 50.0) |

  The Nov and Dec 2025 consensus figures were not found. That leaves 11 of the last 13 months. Over n = 11: mean −0.20; RMS 0.46; sd 0.41. Misses of 0.6 or more came in 4 of 11, all to the downside. We computed these figures ourselves; they are not quoted from a source. The consensus sources are mixed (the TE consensus, a Reuters poll and investingLive), and they usually agree to within ±0.1.
- **Proposed scale: 0.46** (basis "published": RMS of the 11 surprises above). `node scripts/refdata/series.mjs scale china-nbs-official-manufacturing-pmi-october-2026-headline-i` gives n = 1, so there is no series basis. The pooled alternative from the sweep is 0.57 (0.41 × 1.385).
- `node scripts/refdata/models.mjs quantiles 49.5 0.46 1.6` → q10 48.56, q50 49.50, q90 50.44.
- For the derived claim: the threshold of 49.95 is 0.45 above the consensus of 49.5, which is 0.98 scale.
- The index is printed to one decimal. Exactly 50.0 counts as "not below 50" for `cn-pmi-50-1`.

## Risks
- Downside: four big misses (−0.6 to −0.8) in the last 11 releases, all downward, including October. New orders fell to 49.4 and small firms to 47.5. The proposed US overcapacity tariff (20% on China) may weigh on export orders.
- Upside: the private RatingDog PMI held at 52.0 in October, so export-led firms are doing better than the official survey suggests. Consensus (49.4–49.5) is for a small rebound, and November rose against October in 2025 (+0.2).
- A print of exactly 50.0 decides the derived claim as NO (not below 50).

## Sources
- https://www.stats.gov.cn/english/PressRelease/ (links)
- https://www.stats.gov.cn/english/PressRelease/202611/t20261103_1965735.html
- https://www.stats.gov.cn/english/PressRelease/ReleaseCalendar/202512/t20251226_1962154.html
- https://api.nasdaq.com/api/calendar/economicevents?date=2026-11-30
- https://api.nasdaq.com/api/calendar/economicevents?date=2026-12-01
- https://www.newsquawk.com/headlines/week-in-focus-nov-30th-dec-4th-2026-highlights-include-us-nfp-ism-pmis-nvda-hearings-and-the-spanish-election
- https://think.ing.com/articles/asia-week-ahead-271126a/
- https://www.ariva.de/news/wochenvorschau-termine-bis-9-dezember-2026-12220528
- https://us.econoday.com/byweek?day=30&month=11&year=2026&cust=global&lid=0
- https://tradingeconomics.com/china/business-confidence (no content)
- data/dossiers/2026-11-01/cn-pmi-oct.md (earlier surprise table and its sources)
