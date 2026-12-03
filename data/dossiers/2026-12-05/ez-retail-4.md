# ez-retail-4
- **Claim:** Eurostat's first estimate shows euro-area retail trade volume rising in October 2026 from September (a month-on-month change above zero, seasonally adjusted).
- **Criterion:** YES if the Eurostat euro-indicators release on retail trade published on 4 Dec 2026 reports a calendar and seasonally adjusted month-on-month change in the euro-area volume of retail trade for October 2026 compared with September 2026 of +0.1% or more (as published, one decimal). NO if it reports 0.0% or a decline, or if the release does not appear on 4 Dec 2026. Revisions after 4 Dec are ignored; the comparison is against September as published in the same release.
- **Event window:** 2026-12-04T11:00+01:00 to 2026-12-04T23:59+01:00 (Europe/Luxembourg; release 11:00 CET = 10:00Z)
- **Deadline for evidence:** 2026-12-04T12:00+01:00
- **Written at:** 2026-12-02T18:02Z

## Schedule
- Eurostat's September release states "Next release: 4 December 2026" — https://ec.europa.eu/eurostat/web/products-euro-indicators/w/4-06112026-ap (published 2026-11-06T10:00Z = 11:00 CET, read 2026-12-02T17:56:02Z) "Euro indicators 6 November 2026 Next release: 4 December 2026".
- Agenda feed: "Eurostat releases October 2026 retail trade volume … for the euro area and EU", 11:00 (data/external/agenda/2026-12-04.json). Release calendar page (https://ec.europa.eu/eurostat/news/release-calendar) renders without entries for the reader; time 11:00 CET is inferred from the 6 Nov release stamp (10:00Z).

## Facts
- September 2026 first estimate: euro-area retail volume −0.7% m/m (EU −0.6%); August +0.4%; y/y +0.4% — Eurostat 6 Nov (URL above) "the seasonally adjusted retail trade volume decreased by 0.7% in the euro area and by 0.6% in the EU … In August 2026, retail trade volume grew by 0.4%".
- September breakdown: food −0.3%, non-food (ex fuel) −1.2%, automotive fuel +1.0%; Germany −2.0% m/m was the largest national fall — same URL "the largest monthly decreases … were recorded in Germany (-2.0%)".
- France, October 2026: household consumption of goods 0.0% m/m in volume after −0.9% in September (revised); engineered goods +1.3%, energy −2.9%, food −0.1% — https://www.insee.fr/en/statistiques/9166718 (published 2026-11-27, read 2026-12-02T17:58:14Z) "household consumption of goods was stable over one month (0.0% in volume* after -0.9% in September – revised data)". (INSEE goods consumption is not the same concept as retail trade, but feeds it.)
- Germany, October retail (Destatis): not found — destatis.de press pages did not render for the reader.
- Spain, October retail (INE): not found — ine.es unreachable (TLS error).
- Background: ING, 2 Dec: "Wage growth has fallen below inflation, which means that purchasing power is under pressure. We therefore expect household consumption to remain muted" — https://think.ing.com/snaps/eurozone-unemployment-is-on-the-rise/ (published 2026-12-02, read 2026-12-02T17:57:18Z). Euro-area HICP 4.0% in October, down to 3.7% in November (Eurostat euro-indicators list, https://ec.europa.eu/eurostat/web/euro-indicators, read 2026-12-02T17:55Z; ING Think Ahead 27 Nov).
- Mean reversion: after a −0.7% month driven by a −2.0% German print, a rebound is common, but no dated forecast for October was found.

## Consensus and surprise size
- **Consensus: not verified.** The desk sweep's +0.3/+0.4% m/m has no dated source. Pages tried: ING Think Ahead (27 Nov; no retail line), Newsquawk headlines (no week-ahead for 30 Nov–4 Dec found), Forex Fundamentals calendar (no euro-area retail page), Trading Economics (empty for reader), Investing.com and FXStreet (HTTP 403). Working figure: +0.3% (unsourced, desk sweep).
- `node scripts/refdata/series.mjs scale us-advance-retail-and-food-services-sales-october-2026-month` → {"basis":"published or pooled","n":1,"pooled_factor":1.335,…}; no euro-area retail series exists in series.json. Similar indicator used: **US advance retail sales m/m** (scale_used 0.42 in our 18 Nov record) × pooled factor 1.335 = **0.56 pp** (`pooled`). Alternative similar indicator: Great Britain retail volumes m/m (scale_used 1.11) × 1.335 = 1.48 pp (UK series is far more volatile than the euro-area aggregate; not preferred).
- `node scripts/refdata/models.mjs quantiles 0.3 0.56 1.6` → {"q10":-0.8483,"q50":0.3,"q90":1.4483}
- Alternative: `quantiles 0.3 1.48 1.6` → q10 −2.73, q90 3.33.
- Threshold check: |0.3 − 0| / 0.56 = 0.54 ≥ 0.5 (passes narrowly); with +0.4 consensus 0.71; with the UK-based scale 0.20 (fails). The binary claim at 0 is therefore only marginally informative and rests on an unverified consensus.
- forecast.release fields: consensus 0.3 (unverified desk sweep; verify before publication), threshold 0, scale 0.56, scale_source "pooled: US advance retail m/m scale_used 0.42 × pooled factor 1.335 (series.json); no euro-area retail series", source "none dated; desk sweep".
- Possible interval alternative if the editor prefers: "between −0.5% and +1.0% m/m" (roughly the q10–q90 band shrunk; not recommended over the binary unless a consensus is found).

## Base rate
- pipeline/reference-classes.json "stats-release-beats-threshold" (scheduled release above a threshold near consensus): own record 20 yes / 12 no → 0.63, n = 32. Differs: here the threshold (0) sits below the presumed consensus (+0.3), so the rate should be higher than for a threshold placed at consensus.
- Hint: euro-area retail m/m first prints in the two months seen: Aug +0.4%, Sep −0.7% (n = 2; longer history not gathered).

## Case record
## Case record: ez-retail
No earlier claim of this case in our editions.

(The script found no earlier claims for case ez-retail / series ez-retail-4.)

## Schedule slip
- `stats-release`: prior 0.01, own 0/89, rate 0.002 [estimate] (`node scripts/refdata/slip.mjs stats-release`, run 2026-12-02T17:52Z). Row: "stats-release                 0.01    0/89        0.002  [estimate]". Release date confirmed in the previous release; no sign of a move.

## Risks
- Germany: September's −2.0% might be revised, and Germany could fall again; German October data not seen.
- France flat (0.0%) for goods consumption in October; energy/fuel volumes fell (−2.9% in France) and fuel is in the retail aggregate.
- Revision of September: if September is revised up (e.g. to −0.3%), October's m/m against a higher base is harder.
- Rounding: a 0.0% print is NO.
- Consensus unknown: the sweep figure may be wrong; if the true consensus is ~0.0–0.1, the claim is a coin toss.

## Sources
- https://ec.europa.eu/eurostat/web/products-euro-indicators/w/4-06112026-ap (read 2026-12-02T17:56:02Z)
- https://ec.europa.eu/eurostat/web/euro-indicators (links, read 2026-12-02T17:55Z)
- https://ec.europa.eu/eurostat/news/release-calendar (no entries rendered, read 2026-12-02T17:55Z)
- https://www.insee.fr/en/accueil (links) and https://www.insee.fr/en/statistiques/9166718 (read 2026-12-02T17:58:14Z)
- https://think.ing.com/snaps/eurozone-unemployment-is-on-the-rise/ (read 2026-12-02T17:57:18Z)
- https://think.ing.com/opinions/think-ahead-the-ecbs-new-boss-has-timing-on-his-side/ (read 2026-12-02T17:57:19Z; no retail line)
- https://think.ing.com/articles/fx-daily-jobs-data-to-keep-dollar-supported-this-week/ (read 2026-12-02T17:57:18Z; no retail line)
- https://www.newsquawk.com/headlines (links, read 2026-12-02T17:55–17:57Z)
- https://forexfundamentals.com/economic-calendar/ (read 2026-12-02T17:57:29Z; no euro-area retail page) and https://forexfundamentals.com/economic-calendar/eurozone-retail-sales/2026-12-04 (empty)
- https://tradingeconomics.com/euro-area/retail-sales , /germany/retail-sales , /france/consumer-spending , /spain/retail-sales-annual (titles only, read 2026-12-02T17:56:20Z)
- https://www.tagesschau.de/wirtschaft (links, no October retail item), https://www.rttnews.com/list/european-economic-news.aspx (no retail item)
- https://www.destatis.de/EN/Press/_node.html (no release list rendered)

## Unreachable
- ine.es (curl TLS error 60, read 2026-12-02T17:58Z)
- investing.com, fxstreet.com (HTTP 403, scripted reading refused)
- destatis.de press-release lists (empty / 404 for the reader)
- financecalendar.com euro-area retail event page (404)

## Added overnight (morning of 2026-12-03)

- Destatis press release No. 415 of 30 November 2026 (https://www.destatis.de/DE/Presse/Pressemitteilungen/2026/11/PD26_415_45212.html): German retail sales rose 0.5% in real (price-adjusted, calendar and seasonally adjusted) terms in October 2026 from September; September revised from −2.0% to −1.8%. Petrol-station sales rose 1.3% in real terms, with a fuel-tax cut in force from 1 October. (Germany was marked "not found" in this dossier at the evening freeze.) Checked by the morning overnight check at 05:03 CET on 3 Dec.
