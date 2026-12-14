# de-zew-dec-16

- **Claim (draft):** The ZEW Indicator of Economic Sentiment for Germany for December 2026, published by ZEW Mannheim on Tuesday 15 December 2026, is X points (interval claim: 80% range 18.6 to 52.6, centre 35.6).
- **Criterion (draft):** The value is the headline ZEW Indicator of Economic Sentiment (Konjunkturerwartungen) for Germany, December 2026, as first published by ZEW (zew.de press release) on 15 December 2026. If ZEW does not publish the December figure by 23:59 CET on 15 December 2026, the claim fails as no release. If it was published but no source can yet be read, pending, not NO.
- **Deadline:** event window 2026-12-15T00:00+01:00 to 2026-12-15T23:59+01:00 (release 11:00 CET); resolves by 2026-12-17T05:00+01:00.
- **Written:** 2026-12-14T05:20+01:00. Read times UTC.

## Schedule
- Econoday week calendar: Tue 15 Dec "DE:ZEW Survey 5:00 AM ET" (11:00 CET) — https://us.econoday.com/byweek?day=14&month=12&year=2026&cust=global&lid=0 (read 2026-12-14T04:06Z).
- Econoday event page for the December release, dated 2026-12-15T05:00-05:00 — https://www.cmegroup.com/education/events/econoday/674471 (read 2026-12-14T04:07Z).
- Newsquawk: "TUE: ... EZ/German ZEW Survey (Dec)" (link in sources; read 2026-12-14T04:06Z). dpa-AFX list (agenda, ariva.de): "ZEW (11:00)".

## Facts
- November: "Die ZEW-Konjunkturerwartungen stiegen im November im Vergleich zum Vormonat um 7,5 Punkte auf 35,6 Punkte ... Dies ist der höchste Stand des Stimmungsbarometers seit Februar. Volkswirte hatten im Schnitt nur 28,8 Punkte erwartet." Current situation −33.2 (+2.7; expected −35.3). Wambach: "Die deutsche Konjunktur setzt ihren Erholungspfad fort, dieser bleibt jedoch verhalten"; recovery "vor allem von staatlichen Ausgaben getragen ... wächst zugleich die Sorge um die Tragfähigkeit der Staatsschulden." February (pre-Iran war) was +58.3 — fundresearch.de (dpa-AFX) https://www.fundresearch.de/nachrichten/2026/11/deutschland-zew-konjunkturerwartungen-steigen-staerker-als-erwartet-552425.php (published 2026-11-17 11:36 CET, read 2026-12-14T04:07Z).
- Newsquawk headline: "German ZEW Economic Sentiment Index (Nov) 35.6 vs. Exp. 29 (Prev. 28.1)" — https://www.newsquawk.com/headlines/german-zew-economic-sentiment-index-nov-356-vs-exp-29-prev-281 (published 2026-11-17 10:20 UTC, read 04:06Z).
- Econoday November summary: sentiment +7.5 to 35.6, current conditions −33.2, eurozone sentiment 26.5; supported by "improving manufacturing orders, declining oil prices and sustained government expenditure" — https://www.cmegroup.com/education/events/econoday/674470 (read 2026-12-14T04:07Z).
- December consensus: the Econoday page gives only the current-conditions consensus: "The consensus sees current conditions down to minus 36.3 in December from minus 33.2 in November." **No published consensus for the sentiment headline was found** (two searches). Centre therefore = November value 35.6 (no-change benchmark).
- 2026 path (Econoday pages 674460–674469, read 2026-12-14T04:07–04:08Z): Jan 59.6, Feb 58.3, Mar −0.5 (Iran war energy shock), Apr −17.2, May −10.2, Jun 10.5, Jul 26.3, Aug 34.2, Sep 34.7, Oct 28.1, Nov 35.6.
- Context since mid-November: ECB further rate hike "locked in" (Irish Times headline on its business page, 14 Dec read); Fed hiked on 9 Dec; GfK consumer climate December −30.2 with economic expectations falling 3.7 points — https://www.cmegroup.com/education/events/econoday/696671 (published 2026-11-26).

## Base rate
- Release timing: `stats-release` slip 0.001 (0/116).
- Surprise scale: series `ifo/zew` not in series.json with ≥4 records (series.mjs scale → published or pooled). From the Econoday 2026 pages, actual minus Econoday consensus for the sentiment headline: Jan +9.6, Apr −1.7, Jul +8.3 (26.3 vs 18), Sep −5.3 (34.7 vs 40.0), Oct −1.9 (28.1 vs 30), Nov +7.4 (35.6 vs 28.2) → RMS 6.5 (n = 6; March war shock excluded; other months' consensus not legible on the pages). Because the centre is the previous value, not a consensus, the scale is widened by the pooled factor 1.283 → 8.3. Month-on-month changes in 2026 excluding March have RMS about 11.7, so 8.3 assumes forecasters would have shaved some of that. Quantiles `models.mjs quantiles 35.6 8.3 1.6` → q10 18.6, q50 35.6, q90 52.6.

## Case record
## Case record: de-zew
No earlier claim of this case in our editions.

## Schedule slip
- `stats-release`, 0.001; ZEW release dates are fixed a year ahead.

## Risks
- If a consensus appears Monday evening (dpa-AFX Tagesvorschau, Econoday update), the centre should move to it and the scale return to 6.5.
- The current-conditions consensus points down (−36.3), which hints forecasters expect a softer survey; rising rates (ECB, Fed) and fading oil-price relief could pull expectations lower, while stronger industrial orders and fiscal spending push up.
