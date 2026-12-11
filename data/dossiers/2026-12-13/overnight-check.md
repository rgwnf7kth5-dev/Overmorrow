# Overnight check — edition 2026-12-13 (events of Sat 12 Dec 2026)

Run 2026-12-11, reads between 03:59Z and 04:02Z (04:59–05:02 CET). Evening freeze of the dossiers: ~19:00 CET 10 Dec. Reader: `node scripts/read.mjs`; no WebFetch. METACULUS_TOKEN was not exported; markets search ran without it.

## Task 1 — planned claims

### 1. us-funding-signed-13 / us-funding-friday-13 — material change: NO (schedule now fixed, no time agreement)
- Senate Daily Press https://www.dailypress.senate.gov/ (modified 2026-12-11T01:13Z, read 2026-12-11T03:59Z), wrap-up entry "Thursday, December 10, 2026 7:41 p.m.": "The Senate stands in recess until 10:00 a.m. on Friday, December 11th. … At 11:45 a.m., the Senate will proceed to a roll call vote on motion to invoke cloture on the motion to concur in the House amendment to the Senate amendment to H.R.1520, MilCon/VA, Leg Branch, Continuing Resolution. Additional roll call votes are possible during Friday's session." Header: "There is one vote at 11:45 a.m. with further votes possible."
- Reading: the cloture vote is now timed (11:45 ET = 17:45 CET Fri). No unanimous-consent agreement to yield back post-cloture time or to set a passage vote is posted; passage time remains open (up to 30 h post-cloture unless yielded back). This matches the dossier's expectation ("next vote … would be Friday"), so it is a refinement, not a material change.
- Markets (`node scripts/markets.mjs search "government shutdown"`, read ~2026-12-11T03:59Z): Kalshi KXGOVTSHUTDOWN-26DEC12 "Will the US government be shut down on Dec 12, 2026?" Yes 0.10 (bid 0.09 / ask 0.10), volume ~4.19M (freeze: 0.12). Polymarket "Government shutdown by December 12?" Yes 0.085 / No 0.915 (freeze: 0.095). Moves of 1–2 points: not material.
- NBC politics front (read 04:00Z) carries "Critical Senate vote to avoid federal government shutdown" (Nightly News video) https://www.nbcnews.com/nightly-news/video/critical-senate-vote-to-avoid-federal-government-shutdown-275068997517 — no new fact in title. CBS politics front: no new funding item. The Hill and Politico refused (HTTP 403). Two web searches returned only 2024/2025 stories, nothing from overnight.

### 2. es-puigdemont-return-13 / es-puigdemont-crowd-13 — material change: NO
- No overnight report of any change to Saturday's plan, nor any court or police development. 3Cat front https://www.3cat.cat/3catinfo/ (modified 2026-12-10T23:52+01:00, read 04:00Z): no Puigdemont item; one related judicial item: "El TSJC aplica l'amnistia a Jové i Salvadó i tanca definitivament les causes contra els líders de l'1-O" (closes other 1-O cases; does not affect the return).
- La Vanguardia https://www.lavanguardia.com/politica/20261210/11705231/puigdemont-acusa-govern-rechazar-conferencia-decision-politica.html (published 2026-12-10 18:26, modified 20:23 CET, read 04:00Z): dispute is about a DIFFERENT event, the conference "que el también líder de Junts ha anunciado para el próximo 17 de diciembre en el auditorio del Fòrum"; Govern refuses to pay for it. Not about 12 Dec.
- Catalan News politics list (read 04:00Z): latest item still "Former Catalan presidents among those who will attend Puigdemont's parliament welcome" (10 Dec, already in dossier). Ara front: analysis "L'anàlisi d'Antoni Bassas: Puigdemont davant del seu futur" (no new fact). El País Catalunya list: latest Puigdemont item 9 Dec. El Periódico refused (HTTP 406).
- Web search (Catalan) returned only 1–7 Dec planning articles and 2024 items.

### 3. de-afd-protest-13 — material change: NO (nothing new found)
- No new registration figure or police statement found overnight. Tagesspiegel Berlin front (read 04:00Z): related item "„Sein Platz ist draußen vor der Tür": Demonstration vorm Kanzleramt gegen Siegmund-Empfang bei Merz" https://www.tagesspiegel.de/berlin/dpa-demonstration-gegen-siegmund-empfang-im-kanzleramt-16392219.html (published 2026-12-10T12:32Z — before the freeze; a separate small protest). rbb24 politics front: the demo item is from 9 Dec ("mehr als 1.100 Menschen" in Berlin on 9 Dec evening; Campact "mindestens 50.000" nationally) — https://www.rbb24.de/politik/beitrag/2026/12/demos-berlin-potsdam-nach-wahl-sachsen-anhalt.html (published 2026-12-09 09:43). Registration stays at 5,000 (Tagesspiegel, in dossier). Campact press page returned no list. Web search: only older protests.

### 4. cz-mvcr-outage-13 — material change: NO (outage still unresolved; no restoration statement)
- Direct reads (04:00Z): https://portal.gov.cz → `FAILED … curl: (35) Recv failure: Connection reset by peer` (exit 3); https://obcan.portal.gov.cz → same, `curl: (35) Recv failure: Connection reset by peer` (exit 3); https://mv.gov.cz → `HTTP 503` (exit 2). Note: exit 3 may also be this environment's network, but the 503 on mv.gov.cz indicates the ministry's site is still down.
- No overnight update in ČTK (article published 18:13, "aktualizace 10.12., 18:43"), ČT24 (modified 2026-12-10T19:13+01:00), Novinky (modified 2026-12-10T17:23Z), Seznam Zprávy (modified 2026-12-10T18:16Z). Latest substantive line, ČT24: "Kvůli odpojení systémů ministerstva vnitra jsou nedostupné Portál občana, Portál veřejné správy a eDoklady, uvedla následně Digitální a informační agentura." Novinky adds: "Už dříve odpoledne oznámila útok na všechny své weby Finanční správa."
- DIA aktuality https://www.dia.gov.cz/cs/aktuality (read 04:00Z): new notice dated 2026-12-10 "Momentální nedostupnost Service Desk DIA" — "Portál Service Desk DIA je momentálně z provozních důvodů nedostupný." No restoration notice. NÚKIB front: nothing on the incident ("Probíhající incidenty ze zákona nekomentujeme" — spokesman Neščivera, via ČTK).
- Novinky front still leads with "Česko pod palbou hackerů. Mimo provoz jsou weby státu, policie i hasičů". Outage therefore lasts into Friday morning → planned Czech lead condition is met.

### 5. cz-stardance-* — material change: NO (nothing new found)
- No report of injury/withdrawal found; two searches returned only semifinal recap (Blesk 6 Dec) and the 30 Oct ČTK bookmaker piece. No new bookmaker odds quoted. Blesk section URL and a Novinky section URL tried returned 404 (my URLs); ČT programme URL tried returned the wrong programme (Interview ČT24).

## Task 2 — running stories (fronts read 03:59–04:00Z)

| Story | Source(s) | Reportable step dated Sat 12 Dec? |
|---|---|---|
| Israel: Eisenkot wins Knesset confidence, Netanyahu out | BBC lead "Netanyahu ousted as Israel's PM after Gadi Eisenkot wins confidence vote" (4 h ago); ČT24, DW, ČTK 00:05 | No (done Thu night; nothing dated Sat found) |
| US funding / shutdown | Senate Daily Press, NBC | Yes — expiry 00:00 ET Sat; signature/shutdown status on Sat (existing claims) |
| Modi tour: Prague (Pavel Fri morning), then Ottawa | ČT24 "Prezident Pavel přijme indického premiéra Módího" (Fri); ČTK "Obchod mezi Indií a ČR by mohl vzrůst trojnásobně"; Swarajya https://swarajyamag.com/news-brief/india-and-canada-set-to-conclude-trade-pact-talks-during-modis-first-bilateral-visit-since-2015-eye-70-billion-by-2030 (2026-12-07): "India and Canada are expected to conclude negotiations on their Comprehensive Economic Partnership Agreement (CEPA) when Prime Minister Narendra Modi meets Canadian counterpart Mark Carney in Ottawa on 12 December" | Yes — Ottawa talks / CEPA conclusion Sat 12 Dec (economy candidate; planner dropped it as below world bar) |
| Belgian federal budget (Arizona) | RTBF https://www.rtbf.be/article/crise-gouvernementale-l-arizona-reprendra-ses-negociations-budgetaires-ce-vendredi-a-15-heures-sans-garantie-d-accord-11828513 (published 2026-12-10 21:34 CET): "l'Arizona reprendra ses négociations budgétaires ce vendredi à 15 heures, sans garantie d'accord" | Possible — talks resume Fri 15:00; a deal could fall on Sat (be-budget-deal-13 dossier exists; new fact: the Fri 15:00 start time) |
| Cyberattack on Czech Interior Ministry | Novinky, ČT24, SZ, ČTK | Yes — restoration (claim cz-mvcr-outage-13) |
| AfD government in Saxony-Anhalt | DW "Far-right AfD moves to cancel regional broadcaster contract", "Merkel calls AfD win a 'turning point'"; rbb "Auch Brandenburg will AfD-Verbotsverfahren prüfen lassen" | Yes — Berlin rally Sat (claim de-afd-protest-13); PRÜF demos in state capitals Sat |
| Putin year-end phone-in / Ukraine | BBC (Rosenberg); 3Cat | No (Russian strikes excluded) |
| Czech ČT/ČRo funding law | Novinky "Poslanci tápou, jednání o zákonu k ČT a ČRo odložili"; ČTK "asi bude až po Vánocích" | No |
| Czech health: merging two health insurers, maternity-ward cuts | Novinky, SZ "Ministerstvo chce od roku 2028 sloučit dvě zdravotní pojišťovny" | No |
| Vinci takes over OHLA ŽS | Novinky "Francouzská stavební skupina Vinci přebírá OHLA ŽS" | No date found |
| US stocks fall sharply | Novinky "Akcie v USA prudce padají"; ČTK "dolů je tlačí růst úroků a nejistota kolem AI" | No (markets closed Sat) |
| EU deals: digital euro, military mobility | DW | No |
| Spain: PP–Vox investiture talks; Sánchez forces postponement of next week's European Council | 3Cat | No date on Sat found |
| India–Bangladesh Ganges water treaty expiring "this week" | BBC, DW "walked away" | Possible — expiry date not confirmed (check: treaty signed 12 Dec 1996, 30-year term → expires 12 Dec 2026) |
| Don McLean dies | BBC, ČT24, DW | No |
| Senate chairman Vystrčil in Kyiv | SZ, Novinky | No |

Czech events of weight on Sat 12 Dec: none found beyond StarDance final and (if any) Portál občana restoration. One web search ("sobota 12. prosince sjezd strany demonstrace Praha") returned only past events.

## Counts
- Web searches: 10 (of 15).
- Pages tried with read.mjs: 43 (+1 markets search). Failed: portal.gov.cz and obcan.portal.gov.cz (exit 3, "curl: (35) Recv failure: Connection reset by peer"); mv.gov.cz (HTTP 503); thehill.com/homenews/senate (HTTP 403, refuses scripted reading); politico.com/congress (HTTP 403); elperiodico.com/es/politica (HTTP 406); blesk.cz/celebrity/stardance (HTTP 404); novinky.cz section URL (HTTP 404); one truncated Seznam URL (HTTP 404, my error; full URL then read fine). Wrong page: ceskatelevize.cz/porady/10095426857-stardance/ served "Interview ČT24".
