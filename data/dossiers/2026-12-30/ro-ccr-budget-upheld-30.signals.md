# ro-ccr-budget-upheld-30 — signals

Written 2026-12-27 21:28 CET.

## Market searches
1. `node scripts/markets.mjs search romania budget` — read 2026-12-27T20:23:08Z — first hit: Polymarket "Will France pass a national budget by December 31?" (Yes 0.982, volume about 55,577, liquidity about 4,315). Another country and question: does not match.
2. `node scripts/markets.mjs search romania constitutional court` — read 2026-12-27T20:23:09Z — first hit: Polymarket on a NATO Article 4 invocation. Does not match.
3. `node scripts/markets.mjs search romania` — read 2026-12-27T20:23:11Z — first hit: Manifold on Andrew Tate. Does not match.
4. `node scripts/markets.mjs search AUR Simion` — read 2026-12-27T20:23:13Z — first hit: a sports question. Does not match.

The searches were repeated at about 20:27Z and all question titles returned (up to 40 per search) were read. None matches the claim. Nearest Romanian political questions:
- polymarket: "Nicușor Dan out as President of Romania in 2026?" Yes 0.0015, volume 33285, liquidity 27608, closes 2027-01-01T04:59:00Z, read 2026-12-27T20:27:47.322Z, https://polymarket.com/event/nicusor-dan-out-as-president-of-romania-in-2026-20260622232316805 . Different question, deadline and settlement: does not match.
- polymarket: "Romanian parliament dissolved by December 31?" Yes 0.006, volume 15661, liquidity 12671, closes 2027-01-01T04:59:00Z, read 2026-12-27T20:27:47.322Z, https://polymarket.com/event/romanian-parliament-dissolved-by-july-31 . Different question, deadline and settlement: does not match.
- manifold: "Will Romania’s budget deficit fall below 6% of GDP in 2027?" Yes 0.574091291827962, volume 161, liquidity 1000, closes 2028-02-29T23:59:00.000Z, read 2026-12-27T20:27:47.322Z, https://manifold.markets/sortwie/will-romanias-budget-deficit-fall-b . Different question, deadline and settlement: does not match.

## Expectations stated by others (no figures)
- Augustin Zegrean, former president of the Court, 25 December: "Dacă legea bugetului va fi atacată la Curte, până la 31 decembrie vom avea buget"; he sees no constitutional problem in the procedure — https://www.gandul.ro/social/soarta-pensiilor-marite-este-incerta-dupa-ce-aur-va-ataca-la-ccr-legea-bugetului-fostul-presedinte-al-curtii-augustin-zegrean-explica-cel-mai-probabil-scenariu-21099343/amp. His limit is 31 December, not 29 December.
- Tudorel Toader, former judge, 23 December: "Nu cred că se va bloca bugetul la Curtea Constituțională"; past objections "nu au fost admise" — https://www.romaniatv.net/aur-vrea-sa-blocheze-bugetul-pe-2027-la-ccr-ce-spune-tudorel-toader-despre-acest-demers-nu-cred-ca-se-va-bloca-bugetul-la-curtea-constitutionala_9992488.html
- Against: Adrian Toni Neacșu, 22 December, holds the procedure unconstitutional for a budget; he gives no forecast of the ruling — https://adevarul.ro/adevarul-juridic/este-constitutionala-asumarea-raspunderii-2580689.html

## Our earlier figures for this kind of question
### Our earlier figures for this kind of question (signals file)
We stated 70% on average for "yes" and 75% came true (Brier 0.225). Our calls of 60% or more either way: 11, stated 83%, right 73%.

## Our earlier figures in this case
No earlier claim of this case (ro-budget-2027) in our editions.
