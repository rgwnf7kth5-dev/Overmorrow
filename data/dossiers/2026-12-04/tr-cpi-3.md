# tr-cpi-3
- **Claim:** TurkStat's annual consumer price inflation for November 2026, published on Thu 3 December, comes in at … % (interval claim)
- **Criterion:** The annual (year-on-year) change in the consumer price index for November 2026 in the Turkish Statistical Institute (TÜİK/TurkStat) bulletin of 3 Dec 2026, in percent (first release).
- **Event window:** 2026-12-03T00:00:00+03:00 to 2026-12-03T23:59:00+03:00 (Europe/Istanbul). Expected at 10:00 TRT (07:00Z, 08:00 CET).
- **Deadline for evidence:** 2026-12-03T23:59+03:00 (first release; later revisions do not count).
- **Written at:** 2026-12-01T17:58Z. All read times below are 2026-12-01, between 17:50Z and 17:52Z unless stated otherwise.

## Schedule
- Takvim: "TÜİK, 2026 yılı kasım dönemine ait enflasyon rakamlarını 3 Aralık 2026 Perşembe günü saat 10.00'da kamuoyuyla paylaşacak." — https://www.takvim.com.tr/ekonomi/2026/12/01/aralik-2026-kira-artis-orani-kasim-enflasyonu-kira-zammi-hesaplama (published 2026-12-01 10:27 TRT, read 2026-12-01T17:51Z).
- Cumhuriyet: "TÜİK, 2026 yılı kasım ayı enflasyon verilerini 3 Aralık 2026 Perşembe günü saat 10.00'da açıklayacak." — https://www.cumhuriyet.com.tr/ekonomi/kasim-ayi-enflasyon-beklentisi-aciklandi-ekonomistlerin-tahmini-ne-yonde-2560632 (published 2026-11-30 11:35 TRT, read 2026-12-01T17:51Z).
- Anadolu Agency (AA Finans poll): "3 Aralık Perşembe günü açıklanacak kasım enflasyon verilerine ilişkin" — https://www.aa.com.tr/tr/ekonomi/aa-finansin-kasim-ayi-enflasyon-beklenti-anketi-sonuclandi/4140463 (published 2026-11-27 16:13 TRT, read 2026-12-01T17:51Z).
- TÜİK's own calendar page was not read; three independent secondary sources agree. TÜİK publishes on the 3rd (next working day if a weekend); 3 Dec 2026 is a Thursday.

## Facts
- October 2026 (previous): annual 29.77%, monthly 2.58%; market expectation was 2.4% m/m / 29.50% y/y — https://www.hurriyetdailynews.com/turkiyes-annual-inflation-edges-up-to-29-77-pct-228953 (published 2026-11-03 07:28 TRT, read 2026-12-01T17:50Z) "Türkiye's annual consumer inflation stood at 29.77 percent in October" / "Consumer prices also rose by 2.58 percent last month" / "Markets had expected a monthly increase of 2.4 percent, which would bring the annual rate down to 29.50 percent." 12-month average 31.23%. (Same source; not revised as far as found.)
- September 2026: 29.73% (same HDN article: "increased slightly from 29.73 percent in September").
- Base month, November 2025: monthly 0.87%, annual 31.07%; consensus then was ~31.6% y/y and 1.25% m/m (below-consensus print) — https://www.dailysabah.com/business/economy/turkiyes-inflation-surprises-as-it-cools-to-lowest-in-4-years (published 2025-12-03 10:12 TRT, read 2026-12-01T17:51Z) "Month-over-month, inflation stood at 0.87%" / "Surveys had forecast annual inflation of about 31.6% and a monthly rise of 1.25%."
- Base-effect arithmetic (own): annual Nov 2026 ≈ 1.2977 × (1 + m) / 1.0087 − 1. Any monthly print above ~0.82% raises the annual rate above 29.77%. m = 0.80% → 29.68%; 1.00% → 29.94%; 1.13% → 30.10%; 1.30% → 30.32%; 1.50% → 30.58%; 1.80% → 30.97%.
- Istanbul (İTO) November 2026 retail prices: +1.09% m/m, 32.32% y/y; housing +2.21%, food +2.11%, transport −1.61% — https://www.bloomberght.com/istanbul-da-tuketici-fiyatlari-aylik-yuzde-1-09-artti-3796191 (published 2026-12-01 12:14 TRT, read 2026-12-01T17:51Z) "perakende fiyatlar yüzde 1,09" / "perakende fiyatlarda yüzde 32,32".
- CBRT Survey of Market Participants, November 2026: end-2026 CPI expectation 30.04% (from 29.63%); 12-month-ahead 24.04% — https://www.hurriyetdailynews.com/turkiyes-year-end-inflation-expectations-edge-up-to-30-percent-229353 (published 2026-11-13 08:54 TRT, read 2026-12-01T17:50Z) "rose to 30.04 percent from 29.63 percent". The survey's November monthly figure was not found. MPC meets 10 Dec.

## Consensus and surprise size
- **AA Finans poll, 20 economists (published 27 Nov 2026):** mean monthly 1.13%, range 0.80–1.80%; implied annual 30.10%; year-end mean 29.94% — AA URL above: "kasım ayı aylık enflasyon beklentilerinin ortalaması yüzde 1,13 oldu" / "ekimde yüzde 29,77 olan yıllık enflasyonun kasımda yüzde 30,10'a çıkması bekleniyor." Implied annual range for the monthly range (own arithmetic): 29.68–30.97%.
- ING forecast 29.7% (per the desk's brief; not verified from an ING page in this research). That implies a monthly print of about 0.8%, at the bottom of the AA range.
- No Reuters or Bloomberg HT poll found (Reuters not read).
- Working consensus: **30.1%** annual (AA Finans mean; the only named poll with numbers found), 1.13% m/m.
- Scale: `node scripts/refdata/series.mjs scale turkey-cpi-annual-change-october-2026-tu-i-k` → `{"basis":"published or pooled","n":1,"pooled_factor":1.356,...}` (fewer than 4 recorded surprises). Own series record: one surprise, +0.27 pp (Oct 2026: 29.77 vs 29.5).
- Sourced surprise sd (published/own computed, from earlier dossier data/dossiers/2026-11-04/tr-cpi-oct.md): 12 releases (Jan–Oct 2025 from TipRanks https://www.tipranks.com/calendars/economic/inflation-rate-yoy-5249, Aug and Sep 2026 from Trading Economics): sd 0.61 pp, mean −0.22. Adding Oct 2026 (+0.27) leaves sd about 0.6. Working scale: **0.6 pp** (scale_source: published, computed from 13 sourced releases).
- `node scripts/refdata/models.mjs quantiles 30.1 0.6 1.6` → q10 28.87, q50 30.10, q90 31.33.

## Base rate
- No Turkish CPI class in pipeline/reference-data/. Wider loose class `stats-release-beats-threshold` (pipeline/reference-classes.json): own record only, base_rate null. For an interval claim the relevant record is our own: October interval (28.23–30.71, centre 29.47) held (29.77 inside), n = 1 — hint only.

## Case record
## Case record: tr-cpi
Earlier claims of this running story in our editions, oldest first (2; 0 still pending). Outcomes are from data/resolutions.
- edition 2026-11-04 (events of 2026-11-03), tr-cpi-below-1: Turkish inflation below September's 29.73% — did not happen
- edition 2026-11-04 (events of 2026-11-03), tr-cpi-oct: Turkey annual inflation, October — measured 29.77

## Schedule slip
- `stats-release`: prior 0.01, own 0/85, rate 0.002 [estimate] (`node scripts/refdata/slip.mjs stats-release`, run 2026-12-01T17:49Z). No sign of a move.

## Risks
- Downside: November 2025's base (0.87%) is low, but a soft monthly print (food, transport: İTO transport −1.61% m/m) could hold annual near 29.7–29.8%. TurkStat came in below consensus in most 2025 releases and in Aug/Sep 2026.
- Upside: Istanbul's İTO index (+1.09% m/m) is close to the AA mean; housing and food pressure (İTO +2.21% and +2.11%). October surprised upward (+0.27 pp) and year-end expectations have drifted up (CBRT survey 30.04%). Oil price spike (Brent ~$95 on 1 Dec per Bloomberg HT front page) falls mostly after the November price collection.
- Spread of forecasts: monthly 0.80–1.80% (annual 29.7–31.0%).

## Sources
- https://www.aa.com.tr/tr/ekonomi/aa-finansin-kasim-ayi-enflasyon-beklenti-anketi-sonuclandi/4140463
- https://www.kamudanhaber.net/kasim-ayi-enflasyon-beklentisi-yuzde-113-oldu-yil-sonu-tahmini-yuzde (AA poll relay)
- https://www.takvim.com.tr/ekonomi/2026/12/01/aralik-2026-kira-artis-orani-kasim-enflasyonu-kira-zammi-hesaplama
- https://www.cumhuriyet.com.tr/ekonomi/kasim-ayi-enflasyon-beklentisi-aciklandi-ekonomistlerin-tahmini-ne-yonde-2560632
- https://www.hurriyetdailynews.com/turkiyes-annual-inflation-edges-up-to-29-77-pct-228953
- https://www.hurriyetdailynews.com/turkiyes-year-end-inflation-expectations-edge-up-to-30-percent-229353
- https://www.dailysabah.com/business/economy/turkiyes-inflation-surprises-as-it-cools-to-lowest-in-4-years
- https://www.bloomberght.com/istanbul-da-tuketici-fiyatlari-aylik-yuzde-1-09-artti-3796191
- https://www.bloomberght.com/ and https://www.bloomberght.com/ekonomi (link lists; no survey found)
- https://tradingeconomics.com/turkey/inflation-cpi (page returned no content)
- Old-year pages opened and discarded (2018–2025 polls): haberturk 3842008, ekonomist.com.tr 27057, birgun 580262, capital.com.tr, uzmanpara 88578.
- data/dossiers/2026-11-04/tr-cpi-oct.md; data/resolutions/2026-11-04.json

## Unreachable
- foreks.com news index (404); Reuters not tried (refuses scripted reading). Trading Economics returned an empty page.
