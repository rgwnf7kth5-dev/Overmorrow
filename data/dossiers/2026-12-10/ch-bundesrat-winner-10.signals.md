# Signals
## Markets
Commands (read 2026-12-07T18:05:23Z–18:06:02Z):
- `node scripts/markets.mjs search Swiss Federal Council`
- `node scripts/markets.mjs search Chiesa Aeschi`
- `node scripts/markets.mjs search Bundesrat Parmelin successor` (nothing relevant)
- `node scripts/markets.mjs search Switzerland Federal Council election`
- `node scripts/markets.mjs price polymarket:will-marco-chiesa-win-the-swiss-federal-council-by-election`

Matches:
- Polymarket, event "Swiss Federal Council By-Election Winner", question "Will Marco Chiesa win the Swiss Federal Council by-election?": Yes 0.7275 / No 0.2725, volume $11,100, liquidity $4,203, closes 2026-12-10T04:59Z, read 2026-12-07T18:05:58Z, https://polymarket.com/event/swiss-federal-council-by-election-winner — PARTIAL: same person and same election, but the settlement rules were not readable through the script; a postponed election would probably leave this question open instead of settling it NO on 9 Dec, whereas our claim is NO on postponement. Thin market.
- Polymarket, same event, "Will Thomas Aeschi win…?": Yes 0.17, volume $38,743, liquidity $6,753, read 18:05:51Z — partial (other candidate).
- Polymarket, same event: Schnegg 0.0155 (volume $25,804), Amaudruz 0.007, Wyssmann 0.0045, Graber 0.002, Gallati 0.0005, Ruppen 0.0005 — partial (other candidates). No line for Klopfenstein Broggini was returned.
- Kalshi, "Swiss Federal Council by-election winner?" (https://kalshi.com/markets/kxswissfedcouncil), read 2026-12-07T18:05:51Z: Chiesa Yes 0.63 (volume 244 — very thin), Aeschi 0.15 (volume 5,249), Amaudruz 0.10 (volume 1,296), Schnegg 0.08 (volume 4,996), others 0.01 — PARTIAL: closes 2027-12-09, so it settles on whoever wins the by-election whenever it is held, not on 9 Dec specifically; prices on thin lines look stale (Schnegg and Amaudruz not updated after 7 Dec).
- Manifold, Metaculus: no matching question returned.

## Bookmakers, published models, market-implied pricing
- Sean Müller (University of Bern) via Keystone-SDA, 30 Nov 2026, on the OLD ticket: Aeschi's election "mit grossem Abstand" the likeliest scenario; ratio of chances Aeschi : Graber "neunzig zu zehn" — https://www.plattformj.ch/artikel/248974/ (read 2026-12-07T18:06Z). Superseded by the ticket change.
- Mark Balsiger, 7 Dec: "Wenn ich heute eine Flasche guten Wein wetten müsste, würde ich auf Marco Chiesa setzen." — https://www.watson.ch/schweiz/interview/566633163-mark-balsiger-zum-bundesratsticket-thomas-aeschi-und-marco-chiesa (read 2026-12-07T18:00Z). No number given.
- Surveys of parliamentarians or published vote counts: none found. Public-opinion surveys only: Sotomo for Blick, 61% would "keinesfalls" want Aeschi as Federal Councillor (SRF, 7 Dec, https://www.srf.ch/news/schweiz/svp-bundesratsticket-waehlbar-oder-nicht-das-zaehlt-bei-der-bundesratswahl); Tamedia poll, last week of November: Aeschi supported by 15%, Graber 6%, 66% preferred someone else (20 Minuten, 2 Dec, as cited on https://en.wikipedia.org/wiki/2026_Swiss_Federal_Council_election, read 2026-12-07T18:03Z).
- Bookmakers: none found.

## Our earlier figures in this case
None.
