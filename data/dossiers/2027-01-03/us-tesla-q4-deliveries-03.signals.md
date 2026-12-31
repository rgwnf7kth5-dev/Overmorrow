# us-tesla-q4-deliveries-03 — signals

## Market searches (`node scripts/markets.mjs search …`), 2026-12-31T17:57Z-17:59Z
- tesla deliveries
- tesla delivery Q4
- tesla vehicles delivered 2026
- KXTESLA
- tesla record deliveries
- BYD tesla
- tesla annual deliveries record 2026
- tesla 1.8 million
- BYD deliveries

## Prices (read 2026-12-31T17:58:13.389Z)
- kalshi: "How much will Tesla deliveries grow before 2027?" (Above 500000 in a single quarter): yes 0.82, bid 0.82 / ask 0.88; volume 125608; closes 2027-04-01T15:00:00Z; https://kalshi.com/markets/kxtesladeliveryby
- polymarket: "Will Tesla deliver between 500000 and 525000 vehicles in Q4 2026": yes 0.91; volume 106585, liquidity 17629; closes 2027-03-01T04:59:00Z; https://polymarket.com/event/how-many-tesla-deliveries-in-q4-2026
- polymarket: "Will Tesla deliver between 475000 and 500000 vehicles in Q4 2026": yes 0.0575; volume 79313, liquidity 23922; closes 2027-03-01T04:59:00Z; https://polymarket.com/event/how-many-tesla-deliveries-in-q4-2026
- polymarket: "Will Tesla deliver between 450000 and 475000 vehicles in Q4 2026": yes 0.0235; volume 28489, liquidity 16695; closes 2027-03-01T04:59:00Z; https://polymarket.com/event/how-many-tesla-deliveries-in-q4-2026
- polymarket: "Will Tesla deliver between 425000 and 450000 vehicles in Q4 2026": yes 0.006; volume 22723, liquidity 18214; closes 2027-03-01T04:59:00Z; https://polymarket.com/event/how-many-tesla-deliveries-in-q4-2026
- polymarket: "Will Tesla deliver between 525000 and 550000 vehicles in Q4 2026": yes 0.0045; volume 21737, liquidity 20513; closes 2027-03-01T04:59:00Z; https://polymarket.com/event/how-many-tesla-deliveries-in-q4-2026
- kalshi: "Will Tesla Inc. report Above 1.75 million total deliveries in 2026?" (Above 1.75 million): yes 0.98, bid 0.97 / ask 0.99; volume 18666; closes 2028-03-31T05:00:00Z; https://kalshi.com/markets/kxtslaa
- polymarket: "Will Tesla deliver between 400000 and 425000 vehicles in Q4 2026": yes 0.0005; volume 16243, liquidity 10433; closes 2027-03-01T04:59:00Z; https://polymarket.com/event/how-many-tesla-deliveries-in-q4-2026
- kalshi: "Will Tesla Inc. report Above 1.8 million total deliveries in 2026?" (Above 1.8 million): yes 0.96, bid 0.96 / ask 0.98; volume 11507; closes 2028-03-31T05:00:00Z; https://kalshi.com/markets/kxtslaa
- polymarket: "Will Tesla deliver less than 400000 vehicles in Q4 2026": yes 0.0005; volume 11450, liquidity 10871; closes 2027-03-01T04:59:00Z; https://polymarket.com/event/how-many-tesla-deliveries-in-q4-2026
- kalshi: "Will Tesla Inc. report Above 1.9 million total deliveries in 2026?" (Above 1.9 million): yes 0.04, bid 0 / ask 0.03; volume 10139; closes 2028-03-31T05:00:00Z; https://kalshi.com/markets/kxtslaa
- polymarket: "Will Tesla deliver between 550000 and 575000 vehicles in Q4 2026": yes 0.0005; volume 9234, liquidity 10862; closes 2027-03-01T04:59:00Z; https://polymarket.com/event/how-many-tesla-deliveries-in-q4-2026
- kalshi: "Will Tesla Inc. report Above 1.85 million total deliveries in 2026?" (Above 1.85 million): yes 0.01, bid 0.01 / ask 0.08; volume 7835; closes 2028-03-31T05:00:00Z; https://kalshi.com/markets/kxtslaa
- polymarket: "Will Tesla deliver 575000 or more vehicles in Q4 2026": yes 0.0005; volume 5408, liquidity 11733; closes 2027-03-01T04:59:00Z; https://polymarket.com/event/how-many-tesla-deliveries-in-q4-2026
- manifold: "Will Tesla report more vehicle deliveries for Q4 2026 than for Q3 2026 (486,532)?": yes 0.6429438043761527; volume 190, liquidity 100; closes 2027-01-02T04:59:00.000Z; https://manifold.markets/WolfofMonaco/will-tesla-report-more-vehicle-deli

### Do they match?
- Polymarket: same QUANTITY (Q4 2026 deliveries as announced by Tesla), but bands of 25,000 and a DEADLINE of 28 February 2027, not 3 January; without a release it settles in the lowest band. Good for the size of the figure, silent on the timing.
- Polymarket, bands from 500,000 up: 0.9155 together, about 0.91 after dividing by the sum of all bands (1.004). That is a floor for "at least 483,901" if Tesla publishes, because part of the 475,000-500,000 band (0.0575) also lies above the line.
- Kalshi "above 500,000 in a single quarter" before 2027: Q1 to Q3 were all below, so by our reading only Q4 can meet it; the rules were not opened. Closes 1 April 2027. Consistent with Polymarket.
- Kalshi, annual total above 1.8 million (Q4 above 475,319) and above 1.85 million (Q4 above 525,319): the record line of 1,808,581 lies between. Settlement up to March 2028, no weekend deadline.
- No contract asks our exact question with our deadline: matches = false, nothing is to be blended automatically.

### CONFLICT WITH THE ANALYSTS, unexplained
- The prices put about nine tenths on 500,000-525,000, that is 18,000 to 43,000 above the company-compiled consensus (481,871) and above every published bank figure except Goldman Sachs (about 510,000). Polymarket had 0.855 on that band when our desk read it on 30 December (file fr-car-dec-growth-02.signals.md); trading in the last 24 hours was about 60,500 of 301,000.
- We looked for a cause (a leak, a statement by Elon Musk, an early release) and found none. Polymarket's own text names only production data, demand and year-end offers and speaks of "a modest beat of the 482k analyst consensus". Search for a cause again before the freeze.
- Earlier quarters, from Electrek: before Q3 2026 such prices pointed to the low to mid 470,000s and the result was 486,532; before Q1 2026 Polymarket had 63.5% on under 350,000 and the result was 358,023. Both times they were wrong on the size, though in Q3 on the right side of the consensus. (https://electrek.co/2026/10/02/tesla-q3-2026-deliveries-486532/ ; https://electrek.co/2026/04/02/tesla-tsla-q1-2026-delivery-results-misses-expectations/)

## Bookmakers and published models
- None found.

### Our earlier figures for this kind of question (signals file)
We stated 65% on average for "yes" and 81% came true (Brier 0.1745). Our calls of 60% or more either way: 35, stated 76%, right 77%.

## Our earlier figures in this case: us-tesla-deliveries
None: first claim of this case.

## Added by the research step (evening of 31 December)
- The shift is dated: it came between 16 and 23 December, when Deutsche Bank and JPMorgan raised their estimates; the trading venue then went beyond both banks. This is a coincidence in time, not a shown cause — https://longbridge.com/news/309595899 (Benzinga, published 2026-12-23T12:59Z, read 2026-12-31T18:14Z) "On Dec. 16, Polymarket traders gave Tesla a 70% chance of delivering between 475,000 and 500,000 vehicles. Since then, Deutsche Bank has raised its forecast from 480,000 to 495,000, while JPMorgan has lifted its estimate from 466,000 to 496,000. Polymarket traders have gone further than either bank. They now give Tesla an 80% chance of delivering between 500,000 and 525,000 vehicles, with the previously favored range down to 6%."
- Polymarket's own context text names no new fact and still cites the 480,000-485,000 consensus — https://polymarket.com/event/how-many-tesla-deliveries-in-q4-2026 (modified 2026-12-31T18:00Z, read 2026-12-31T18:14Z) "Traders view these factors as creating enough upside momentum to clear the 500k threshold."
- Conflict stays unexplained: no leak, guidance or December count found that supports 500,000 or more; details in the dossier under the same heading.
