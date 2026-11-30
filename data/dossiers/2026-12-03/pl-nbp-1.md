# pl-nbp-1
- **Claim:** The NBP Monetary Policy Council keeps the reference rate at 3.75% at its meeting ending 2 December 2026.
- **Criterion:** The NBP's official communiqué on the decision of the Monetary Policy Council meeting of 1-2 December 2026 (nbp.pl, or as reported by PAP/Reuters) gives the reference rate as 3.75% after the meeting, i.e. unchanged from before. A cut or a hike resolves NO. If the decision is announced on 2 Dec it counts whatever the hour.
- **Event window:** 2026-12-02T00:00:00+01:00 to 2026-12-02T23:59:00+01:00 (Europe/Warsaw)
- **Deadline for evidence:** 2026-12-02T22:00:00+01:00; resolves by 2026-12-03T05:00:00+01:00
- **Written at:** 2026-11-30T18:00Z

## Schedule
- The MPC meets 1-2 December 2026; the decision meeting is the second day. Rankomat (updated 17.11.2026, read 2026-11-30T17:51Z, https://rankomat.pl/finanse/poradniki/harmonogram-posiedzen-rpp/): "Najbliższe decyzyjne posiedzenie Rady Polityki Pieniężnej będzie miało miejsce w dniach 1-2 grudnia 2026r. Ostatnie posiedzenie Rady miało miejsce w dniach 3-4 listopada 2026 r."
- ING (2026-11-27, read 2026-11-30T17:49Z, https://think.ing.com/articles/cee-cca-week-ahead-poland-and-kazakhstan-rate-decisions-alongside-gdp-and-inflation-data/): "We're expecting the National Bank of Poland to keep rates on hold on 2 December".
- Hour of the communiqué: not read. nbp.pl returns an anti-bot page ("Pardon Our Interruption", read 2026-11-30T17:50Z), so the official schedule page could not be opened; the date rests on the two secondary pages above.

## Facts
- Current rate 3.75%: after the 4 Nov 2026 meeting "główna stopa referencyjna Narodowego Banku Polskiego wciąż wynosi 3,75 proc., stopa lombardowa 4,25 proc., a depozytowa 3,25 proc." — superbiz.se.pl, published 2026-11-04T16:46+01:00, read 2026-11-30T17:50Z, https://superbiz.se.pl/wiadomosci/inflacja-w-polsce-jednak-wyzsza-jest-nowa-prognoza-nbp-na-2027-r-aa-yxu4-nojr-UfDv.html. The same page: the 4 Nov hold was "zgodnie z oczekiwaniami analityków".
- ING consensus-type view (published 2026-11-27, read 2026-11-30T17:49Z, week-ahead URL above): "On Wednesday, the National Bank of Poland should keep interest rates on hold, with the main policy rate remaining at 3.75%. Polish monetary authorities usually refrain from changing interest rates in December unless there is an urgent need for a policy adjustment. Core inflation was 0.0% MoM in each of the last two months ..." No other analyst survey (PAP Biznes, Bankier.pl, Parkiet) for this meeting could be found: searches returned only December 2025 pieces.
- Latest CPI: GUS flash for November, 30 Nov 2026: 3.1% y/y from 3.5% in October, below the 3.3% that ING and the consensus expected; fuel -7.6% m/m — ING, published 2026-11-30 (14:30), read 2026-11-30T17:50Z, https://think.ing.com/articles/poland-investment-props-up-growth-as-cheaper-fuel-drags-inflation-lower/ "Cheaper fuel pulled November CPI down to 3.1% YoY, keeping the MPC on hold for now, though we see a 25bp hike in March". Same page: Q3 GDP 3.5% y/y, 0.8% q/q. The GUS page itself was not opened (flash page URL for 2026 not found).
- Direction of risk is towards a hike, not a cut. ING, 2026-11-23 (read 2026-11-30T17:49Z, https://think.ing.com/snaps/poland-imported-inflation-meets-a-cooling-domestic-economy/): "the central bank is ready to hike rates if needed ... We still expect monetary tightening in 1Q27, but the central bank could postpone the move until March"; "the National Bank of Poland has softened its tone recently"; the money curve then priced about 75bp of tightening. I found no source expecting a cut in December.
- Glapiński, press conference 5 Nov 2026 (money.pl, published 2026-11-05T14:05Z, read 2026-11-30T17:50Z, https://www.money.pl/gospodarka/adam-glapinski-przed-kamerami-w-centrum-uwagi-dalsze-decyzje-rpp-7347759314512320a.html): "Nie oznacza to niestety jednak, że okres podwyższonej inflacji mamy już za sobą"; the rise in inflation is "efektem zewnętrznych szoków podażowych"; fuel costs are not yet passing into other prices. Superbiz (published 2026-11-06T08:12+01:00, read 2026-11-30T17:50Z, https://superbiz.se.pl/wiadomosci/glapinski-ostrzega-polakow-w-styczniu-moze-byc-nerwowo-co-ze-stopami-procentowymi-aa-LU27-AaWb-QsZc.html): the Council "nie wyklucza zdecydowanych działań" if inflation accelerates again, January flagged as uncertain. NBP November projection: 2027 inflation range 3.1-5.3% (superbiz 4 Nov page above). No statement by Glapiński or other MPC members dated after 5 Nov was found.
- Previous holds in 2026 on the same rate: May (xyz.pl listing "Stopy procentowe w maju 2026 r. bez zmian"), September (parkiet 2026-09-09 "Stopy w Polsce bez zmian"), November (above). Not opened in full.

## Base rate
- Reference files: `pipeline/reference-data/central-banks.json` (run `node scripts/refdata/central-banks.mjs` 2026-11-30) holds only ČNB, ECB and Fed rate changes since 2022 (16, 20, 18); no NBP, and its `consensus_summary.n_verified` is 0 for all three, so it gives no verified rate of decisions matching consensus.
- Own record: class `central-bank-holds-as-expected` (pipeline/reference-classes.json): 6 yes, 1 no, n = 7: hint (n = 7). No wider class of at least ten decisions with a verified consensus exists in the repository.
- How this case differs: a hold is both the consensus and the status quo, yet the Council has said it could act if inflation re-accelerates, and ING's view is that hikes are the live alternative from 1Q27.

## Case record
## Case record: pl-nbp-rates
No earlier claim of this case in our editions.

## Schedule slip
- `node scripts/refdata/slip.mjs central-bank-decision` (2026-11-30): prior 0.01, own 0/19, rate 0.005 [estimate]. No sign of a move: the 1-2 Dec meeting is in two independent calendars.

## Risks
- Hike surprise: Middle East energy shock, CPI projection high for 2027 (3.1-5.3%); but November flash CPI undershot and core is flat. Cut surprise: no source.
- The decision hour is unconfirmed; the claim window covers the whole day.
- Only one analyst source (ING) found for the consensus; the NBP site could not be read.

## Sources
- https://think.ing.com/articles/cee-cca-week-ahead-poland-and-kazakhstan-rate-decisions-alongside-gdp-and-inflation-data/
- https://think.ing.com/articles/poland-investment-props-up-growth-as-cheaper-fuel-drags-inflation-lower/
- https://think.ing.com/snaps/poland-imported-inflation-meets-a-cooling-domestic-economy/
- https://rankomat.pl/finanse/poradniki/harmonogram-posiedzen-rpp/
- https://superbiz.se.pl/wiadomosci/inflacja-w-polsce-jednak-wyzsza-jest-nowa-prognoza-nbp-na-2027-r-aa-yxu4-nojr-UfDv.html
- https://superbiz.se.pl/wiadomosci/glapinski-ostrzega-polakow-w-styczniu-moze-byc-nerwowo-co-ze-stopami-procentowymi-aa-LU27-AaWb-QsZc.html
- https://www.money.pl/gospodarka/adam-glapinski-przed-kamerami-w-centrum-uwagi-dalsze-decyzje-rpp-7347759314512320a.html
- https://nbp.pl/en/monetary-policy/monetary-policy-council/ (blocked), https://bank.pl/ pages (unreachable)
- pipeline/reference-data/central-banks.json, pipeline/reference-classes.json
