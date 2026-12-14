# cn-retail-nov-16

- **Claim (draft):** China's National Bureau of Statistics reports, in its first release on Tuesday 15 December 2026, that total retail sales of consumer goods in November 2026 grew by X% year on year (interval claim: 80% range −0.85% to 3.25%, centre 1.2%).
- **Criterion (draft):** The value is the November 2026 year-on-year growth rate of total retail sales of consumer goods as first published by the NBS (stats.gov.cn, Chinese or English release, or the NBS press conference overview) on 15 December 2026 Beijing time. If the NBS does not publish the November figure by 23:59 on 15 December 2026 (Beijing time), the claim fails as "no release". If the release happened but no source can yet be read, pending, not NO. Later revisions are ignored.
- **Deadline:** event window 2026-12-15T00:00+08:00 to 2026-12-15T23:59+08:00 (scheduled 10:00 Beijing = 03:00 CET); evidence immediately on release; resolves by 2026-12-17T05:00+01:00.
- **Written:** 2026-12-14T05:15+01:00. Read times UTC as stated.

## Schedule
- Econoday global week calendar lists for Mon 14 Dec (ET) "CN:Fixed Asset Investment 9:00 PM ET, CN:Industrial Production 9:00 PM ET, CN:Retail Sales 9:00 PM ET" = Tue 15 Dec 10:00 Beijing — https://us.econoday.com/byweek?day=14&month=12&year=2026&cust=global&lid=0 (read 2026-12-14T04:06Z).
- Newsquawk week ahead, "TUE: ... Chinese Activity Data (Nov)" — https://www.newsquawk.com/daily/5903-week-in-focus-14-18th-dec-2026-highlights-include-ecb-boe-boj-us-ppi-us-retail-sales-china-activity-data-and-japanese-inflation (published 2026-12-11 13:44 UTC, read 2026-12-14T04:06Z).
- Lundgreen's: "15 December: China to report November total retail sales (TRS) of consumer goods" — https://www.lundgreensinvestorinsights.com/next-week-in-china-14-18-december-2026/ (published 2026-12-11 04:00 UTC, read 2026-12-14T04:07Z).

## Facts
- October 2026: "In October, the total retail sales of consumer goods reached 4,646.3 billion yuan, up by 0.4% year on year ... excluding automobiles ... up by 2.5%"; Jan–Oct +1.0% — NBS https://www.stats.gov.cn/english/PressRelease/202611/t20261117_1965878.html (published 2026-11-17 10:00, read 2026-12-14T04:07Z). Catering income +0.7% in October; urban +0.2%, rural +1.5%.
- October missed: "retail sales rising 0.4% Y/Y (exp. 0.8%, prev. 1.1%), industrial production increasing 4.8% (exp. 5.3%, prev. 5.5%) and fixed asset investment falling 8.1% YTD (exp. -7.0%...). Unemployment eased to 5.1%" — Newsquawk (link above).
- November indicators: "NBS manufacturing PMI rising to 49.4 (prev. 49.3) ... exports grew 30.2% Y/Y ... CPI inflation easing to 0.6%. The Central Economic Work Conference called for a combination of RRR and interest rate cuts next year and pledged to boost consumption" — Newsquawk (link above).
- ING forecast: "Retail sales are expected to come in at around 1.2% YoY, though the recovery may be more base-effect driven. Industrial production is expected to come in at 5.1% YoY ... Fixed-asset investment ... dropping to -8.6% YoY ytd" — ING Asia week ahead https://think.ing.com/articles/asia-week-ahead-111226/ (published 2026-12-11, read 2026-12-14T04:07Z).
- Lundgreen's forecast: "we expect consumption growth to pick up from 0.4 per cent in October to 1 per cent year-on-year in November, supported by a moderate rebound in e-commerce during the 'Double 11' shopping festival and lower oil prices"; 11.11 online GMV +4.8% y/y; car retail volume and home-appliance sales rebounding — Lundgreen's (link above).
- Standard Chartered (Carol Liao): "We expect retail sales growth to have risen to 1.8% y/y in November from 0.4% in October, mainly due to a favourable base effect." — via Mitrade https://www.mitrade.com/insights/news/live-news/article-6-2291474-20261203 (published 2026-12-02 19:48 UTC, read 2026-12-14T04:07Z).
- Consensus used: 1.2% = median of the three published forecasts found (Lundgreen's 1.0, ING 1.2, StanChart 1.8). No Reuters or Bloomberg poll median was found in readable sources.
- Background: Trump hosts Xi at Doral on Tuesday night after the Miami G20; the Busan trade truce expires 10 Jan (agenda; Newsquawk).

## Base rate
- Release timing: class `stats-release`, slip rate 0.001 (own 0/116) — `node scripts/refdata/slip.mjs stats-release`.
- Surprise size: series `china-retail-sales-yoy-nbs-first-release` has n = 1 (October: actual 0.4 vs consensus 0.8, −0.4), below the 4 needed, so the series script says take a published or pooled figure. Our 17 Nov analysis found the six 2026 first releases with a consensus missed or beat it by RMS 0.98 points (mean −0.15; April −1.8, June +1.1). Scale used 1.0 (that RMS, rounded; the October miss of −0.4 is inside it). Quantiles: `node scripts/refdata/models.mjs quantiles 1.2 1.0 1.6` → q10 −0.85, q50 1.2, q90 3.25.

## Case record
## Case record: cn-activity
- 2026-11-17 edition, story cn-activity (event cn-activity-oct-2026-11-16): claims cn-retail-17 (October retail sales, measured 0.4, inside our range) and cn-ip-17 (industrial output ≥6.0%, outcome no). Resolution file data/resolutions/2026-11-17.json.

## Schedule slip
- Slip class `stats-release`, 0.001. NBS releases have not moved in our record; no sign of a change.

## Risks
- Base effect: November 2025 retail growth was weak (search-result headline only, not opened: Hürriyet Daily News "China's retail sales growth hit three-year low in November", https://www.hurriyetdailynews.com/amp/chinas-retail-sales-growth-hit-three-year-low-in-november-216817), which ING and Standard Chartered cite as a base effect; a bigger base lift than expected could push above 2%.
- Downside: 11.11 sales were pulled into October in earlier years; car sales trade-in subsidy fatigue; another miss like October's.
- The NBS headline is published in Chinese first; English detail can follow a day later (in November the English page was dated 17 Nov while the figure came out 16 Nov). The overview release counts.
