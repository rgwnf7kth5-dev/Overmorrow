# cz-retail-oct-9 — signals
Written 2026-12-06T18:10Z.

## Markets
Commands (read 2026-12-06T18:03:28Z–18:03:37Z):
- `node scripts/markets.mjs search Czech retail sales`
- `node scripts/markets.mjs search Czech Republic retail`
- `node scripts/markets.mjs search maloobchod`
Only unrelated results (UEFA EURO 2028 winner on Polymarket; a Metaculus question on a Rohlík IPO, https://www.metaculus.com/questions/42032/). Nothing matches the claim. No market.

## Consensus and quantiles
- No analysts' poll for October found on 6 Dec (see dossier). Working centre 4.0 = own arithmetic. ING (4 Dec) expects "continued robust retail sales", no number.
- Scale 1.00 pp = rms of eight sourced surprises (dossier); 0.63 without December 2025; 0.38 for the five 2026 releases.
- `node scripts/refdata/models.mjs quantiles 4.0 1.0 1.6` → q10 1.95, q50 4.0, q90 6.05. Rerun in the morning with the Monday consensus.
- September: Bloomberg poll mean 4.7, median 4.8; actual 4.1.

## Source addresses moved from the dossier
- Lukáš Kovanda, 2026-11-05 (September v Bloomberg poll 4.7 mean, 4.8 median): https://zpravy.kurzy.cz/880693-cesi-stale-utraceji-ale-maloobchod-zaostal-za-ocekavanim-cnb-ma-dalsi-duvod-zvysit-uroky/ (read 2026-12-06T17:59Z)
- Raiffeisenbank, 2026-11-05 (confidence 104.3, fuel relief from October, internet sales): https://zpravy.kurzy.cz/880691-maloobchodu-se-dari-diky-online-trzbam-mezirocne-rostl-o-4-1/ (read 2026-12-06T17:59Z)
- Raiffeisenbank, 2026-04-07 (February 4.1 v own 3.5, market median 3.8): https://zpravy.kurzy.cz/855573-maloobchod-v-unoru-pokracoval-v-solidnim-mezirocnim-rustu-o-4-1/ (read 2026-12-06T18:00Z)
- ČSOB, 2026-08-05 (June 3.6 v consensus 4.0; May cited as 4.8): https://zpravy.kurzy.cz/870265-utraty-domacnosti-dale-rostou-maloobchod-ale-v-cervnu-zaostal-za-ocekavanim/ (read 2026-12-06T18:01Z)
- ČSOB Rozbřesk, 2025-12-08 (October 2025 2.8 v own forecast 2.1): https://zpravy.kurzy.cz/839990-utraty-domacnosti-ke-konci-roku-ve-slusne-kondici-rozbresk/ (read 2026-12-06T17:59Z)
- Patria/ČSOB Rozbřesk, 2026-10-12 (August "somewhat faster" than expected): https://zpravy.kurzy.cz/877906-mesicni-prumysl-a-maloobchod-potvrzuji-ze-rust-zaostane-za-odhady-cnb-rozbresk/ (read 2026-12-06T17:59Z)
- Česká spořitelna, 2026-10-09 (August given as +4.6% y/y): https://zpravy.kurzy.cz/877737-vcerejsi-ceska-data-maloobchodni-trzby-zvyseni-sazeb-a-inflace-nezamestnanost/ (read 2026-12-06T18:02Z)
- Where Komerční banka's weekly note appeared on 2 Nov (look there on Monday): https://zpravy.kurzy.cz/880175-cnb-tento-tyden-zrejme-zvysi-urokove-sazby-tydenni-zprava-z-financniho-trhu/ (not re-read)

## Our earlier figures in this case
## Our earlier figures in this case: cz-retail-sales
Our own published morning figures; probabilities, so they belong in the signals file.
- 2026-11-06 cz-retail-sep-1: range 3.46–5.76, centre 4.61 — measured 4.1 (inside)
