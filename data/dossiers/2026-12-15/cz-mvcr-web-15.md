# cz-mvcr-web-15

- **Claim:** The Interior Ministry's own website (mv.gov.cz, formerly mvcr.cz) is available again to the public by 23:59 on Monday 14 December 2026.
- **Criterion:** YES if at any time between 19:00 on Saturday 12 December 2026 and 23:59 CET on Monday 14 December 2026 the Interior Ministry's website mv.gov.cz (or www.mvcr.cz) loads its normal content for the public, as shown by a recorded reading with its time, by a report of ČTK, ČT24, Novinky or Seznam Zprávy, or by a statement of the Interior Ministry or DIA that the website works again. A static emergency notice page (such as "Web je dočasně mimo provoz") or an HTTP 503 answer is not "available". NO if no such reading, report or statement exists for any moment up to 23:59 CET on 14 December 2026. If no source can yet be read, the claim stays pending, not NO.
- **Deadline:** event window 2026-12-12T19:00+01:00 – 2026-12-14T23:59+01:00 (Europe/Prague); evidence by Tuesday 15 Dec morning.
- **Written:** 2026-12-12T19:05+01:00. Read times as stated (UTC).

## Schedule
- Not a scheduled event: restoration after the ministry's precautionary shutdown of its whole network on Thu 10 Dec shortly before 18:00.
- No restoration time for the ministry's, police or fire-service websites has been given in any page read. The only official horizon for the ministry as a whole is Minister Lubomír Metnar's (ANO) target of 11 Dec that "the vast majority of agendas" be restored by Monday — Deník https://www.denik.cz/cesko/utok-hackeru-ministerstvo-vnitra-kdy-pujdou-weby-obcanka-ridicak/ (published 2026-12-11 12:50, read 2026-12-11T17:55Z, reopened 2026-12-12T17:54Z) "Pracujeme nepřetržitě už od včerejšího dne, před námi je dnešek, sobota i neděle, já pevně věřím, že ... drtivou většinu těchto systémů a agend zprovozníme." The target speaks of systems and agendas, not of the website.
- First deputy minister Lukáš Klučka, 11 Dec: "Bylo by v této chvíli velmi nezodpovědné slibovat nějaký termín." — ČTK 2913857 (11 Dec version, read 2026-12-11T17:52Z, per dossier cz-mvcr-outage-14). Lupa.cz, 11 Dec: "Na obnovení dalších systémů ministerstvo pracuje, ale nedokáže říct přesný termín, kdy budou plně v provozu." — https://www.lupa.cz/aktuality/dulezite-online-sluzby-staty-opet-nefunguji-byly-odstaveny-kvuli-utoku/ (read 2026-12-11T17:54Z).

## Facts
### State of the website now
- Own reading 2026-12-12T18:02:27Z–18:02:44Z (19:02 CET): https://mv.gov.cz/ answers HTTP 503 with header `retry-after: 3600` and a static notice page titled "Web je dočasně mimo provoz — Ministerstvo vnitra České republiky": "Z důvodu probíhajícího kybernetického útoku byla přijata mimořádná bezpečnostní opatření, která si vyžádala dočasné odpojení systémů a omezení dostupnosti služeb Ministerstva vnitra. Na odstranění hrozby a bezpečném obnovení provozu intenzivně pracujeme. Aktuální informace sledujte na našem účtu na síti X: @vnitro".
- Same reading: www.mvcr.cz and mvcr.cz empty reply; policie.gov.cz HTTP 503; www.policie.cz empty reply; hzscr.gov.cz HTTP 503; www.hzscr.cz empty reply. Earlier reading 2026-12-12T17:53–17:55Z: same (mv.gov.cz 503, mvcr.cz empty reply, policie.gov.cz 503, hzscr.cz empty reply). On 11 Dec 17:52–17:56Z: mv.gov.cz 503, mvcr.cz empty reply, policie.gov.cz 503 (dossier cz-mvcr-outage-14). On 10 Dec evening mvcr.cz and policie.gov.cz gave connection resets.
- The ministry communicates via X (@vnitro); Deník N, 11 Dec 19:20: the ministry's main website is down and it communicates only via social media — https://denikn.cz/2287574/utocnici-statni-spravu-ochromili-zrejme-pomoci-predem-zname-chyby-v-systemech-microsoft/ (read 2026-12-11T20:13Z, per dossier cz-mvcr-outage-14).

### Dated statements on WHEN the ministry's, police and fire-service websites return
- None found. No page read (ČTK 2913857 of 12 Dec, Novinky 40613523 and 40613557, Deník N minute feed, front pages of ČT24, Lupa.cz, ISVS.CZ, Seznam Zprávy, ČTK, Novinky) mentions a time for the websites; the 12 Dec statements list restored agenda systems and the portals only.
- Metnar, Sat 12 Dec morning: "Na obnově dalších systémů a služeb intenzivně pracujeme." — Novinky https://www.novinky.cz/clanek/domaci-metnar-systemy-vnitra-vcetne-obcanek-pasu-a-ridicaku-jsou-plne-obnoveny-40613523 (published 2026-12-12 10:41 CET, modified 11:25, read 2026-12-12T17:54Z).
- Klučka, Sat 12 Dec: the ministry works intensively over the weekend on Portál občana, PVS and eDoklady (same Novinky article) — the websites are not named.
- State secretary David Sláma, Sat 12 Dec: document desks in all ORP municipalities and Prague districts fully working on Monday, registry offices and population register too — Novinky 40613523; ČTK https://www.ceskenoviny.cz/zpravy/vnitro-obnovilo-po-kyberutoku-cast-systemu-podezreni-na-utok-mel-i-sukl/2913857 (published 2026-12-12 07:58, updated 17:05, read 2026-12-12T17:54Z).
- Pavla Novotná (asylum and migration section), Sat 12 Dec: crisis desk for foreigners in Prague on Monday; foreigners' desks remain closed — ČTK 2913857 (12 Dec).
- NÚKIB (11 Dec): no comment on ongoing incidents. NAKIT: no statement found. A Sunday-evening crisis-staff meeting (desk sweep notes) was not found on any page read; Novinky (12 Dec) says the crisis staff had met five times, last on Saturday morning.

### Restoration timeline (dated)
| When | What | Source |
|---|---|---|
| Thu 10 Dec, shortly before 18:00 | Ministry announces attack, switches off its whole network; ministry, police and fire-service websites, Portál občana, PVS, eDoklady go down | ČTK 2913857 (10–11 Dec versions), dossier cz-mvcr-outage-14 |
| Night to Fri 11 Dec | Basic registers back | ČTK 2913857 (11 Dec) |
| Fri 11 Dec morning | NIA (state e-identity) back | ČTK 2913857 (11 Dec) |
| Fri 11 Dec (ministry X, 11:16) | Intake of ID-card and passport applications | ISVS.CZ https://www.isvs.cz/kyberutok-na-vnitro-registry-a-nia-bezi-doklady-a-evidence-obyvatel-jsou-stale-omezene/ |
| Sat 12 Dec morning (after 5th crisis-staff meeting) | Population register, ID cards, passports, driving licences, criminal record, whole judiciary, offence register, Jenda, Czech POINT, registr zastupování; use by banks verified | Novinky 40613523 "Aktuálně mám potvrzeno, že jsme bezpečně obnovili systémy evidence obyvatel, občanské průkazy, cestovní doklady, řidičské průkazy..." |
| Sat 12 Dec 17:05 (ČTK update) | Still restricted: portals of citizens, public administration, eDoklady; foreigners' desks closed | ČTK 2913857 (12 Dec) "Omezení ale trvá na portálech občana, veřejné správy a eDokladů. Mimo provoz zůstávají i pracoviště cizinecké agendy." |
| Sat 12 Dec after 18:00 | DIA: Portál občana, PVS and eDoklady gradually accessible again | Novinky https://www.novinky.cz/clanek/domaci-uzivatelum-se-po-kybernetickem-utoku-postupne-zpristupnuji-portaly-obcana-a-verejne-spravy-40613557 (published 18:52 CET, read 2026-12-12T17:54Z) "Digitální a informační agentura v sobotu po 18. hodině uvedla, že se po kybernetickém útoku postupně zpřístupňují portály občana a veřejné správy a systém eDokladů."; ČTK in Deník N minute https://denikn.cz/minuta/ (18:50) |
| Sat 12 Dec 19:02 CET (own reading) | Still down: mv.gov.cz (503, static notice), mvcr.cz, policie.gov.cz/policie.cz, hzscr.gov.cz/hzscr.cz | own reading above |
- Elapsed: shutdown Thu ~17:50 → own reading Sat 19:02 ≈ 49 h. Mon 23:59 ≈ 102 h.
- From this environment obcan.portal.gov.cz, portal.gov.cz and edoklady.gov.cz load again (2026-12-12T17:53Z); DIA's 11 Dec outage notice returns HTTP 404.

### Context
- Vector and attacker undisclosed; Klučka (12 Dec) denied that the vector is confirmed or that it was the vulnerability Microsoft disclosed two days earlier — ČTK 2913857 (12 Dec); Novinky 40613523. Investigated by NCTEKK, NÚKIB and intelligence services.
- Hlídač státu's Michal Bláha (Deník N, 11 Dec, unconfirmed): the outage of internal agenda systems suggests the attacker got from a web server into the internal network (dossier cz-mvcr-outage-14). If so, the web servers are the suspected entry point.
- SÚKL shut eRecept overnight 11–12 Dec over a suspected attack; mostly back by about noon Saturday (ČTK 2913857, 12 Dec). Prague TSK paid parking off since Friday; no restoration announced at ČTK 17:05 Sat.

## Base rate
Outages of Czech state web services after attacks or failures, 2022–2026, with a known restoration time (own count; rows 1–9 sourced in data/dossiers/2026-12-13/cz-mvcr-outage-13.md; no class in pipeline/reference-data/):

| # | Case | Type | Duration |
|---|---|---|---|
| 1 | Portál občana, PVS, eDoklady, 29 Nov–1 Dec 2026 | intrusion, precautionary shutdown | ~48 h |
| 2 | mvcr.cz, policie.cz, hzscr.cz, 24 Oct 2023 | DDoS | ~2 h |
| 3 | mvcr.cz, police, fire service, 27 Apr 2022 | DDoS | ~6 h |
| 4 | policie.cz, 28 Feb 2022 | DDoS | <1 h |
| 5 | Datové schránky, Jan 2023 | DDoS | hours |
| 6 | NIA, Oct 2025 | failure | ~12 h |
| 7 | NIA, 1 Apr 2026 | failure | ~2 h |
| 8 | eDoklady, Oct 2025 election | overload | hours |
| 9 | Finanční správa websites, 10 Dec 2026 | attack, access restricted | hours |
| 10 | SÚKL eRecept etc., night 11–12 Dec 2026 | suspected attack, precautionary shutdown | ~12 h (ISZP longer) — ČTK 2913857 (12 Dec) |
| 11 | Portál občana, PVS, eDoklady, 10–12 Dec 2026 (same incident) | precautionary shutdown of ministry network | ~48 h to DIA's "postupně zpřístupňují" — Novinky 40613557 |
- Wide class: n = 11, restored within about 102 h of the start (the length of this claim's window measured from the shutdown) in 11 of 11; longest ~48 h (rows 1 and 11). Source: own count, table above.
- Narrow class — hint (n = 2): earlier outages of the ministry's website (rows 2–3, both DDoS): restored within hours, 2 of 2.
- How this case differs: the website has already been off ~49 h, longer than any case in the table; it is part of a precautionary shutdown after a probable intrusion, not a DDoS; the ministry restored agenda systems and DIA portals first and has named no time for the website; the web servers may be the entry point. No Czech case found of a ministry website off for more than ~2 days, so the class says nothing about the remaining hours.

## Case record: cz-portal-obcana-cyberattack
Earlier claims of this running story in our editions, oldest first (4; 2 still pending). Outcomes are from data/resolutions.
- edition 2026-12-02 (events of 2026-12-01), cz-portal-1: Portál občana back online by Tuesday night — happened
- edition 2026-12-03 (events of 2026-12-02), cz-edoklady-1: eDoklady back by Wednesday night — happened
- edition 2026-12-13 (events of 2026-12-12), cz-mvcr-outage-13: Portál občana is back in operation by Saturday night — pending
- edition 2026-12-14 (events of 2026-12-13), cz-mvcr-outage-14: Portál občana back by Sunday night — pending

## Schedule slip
- Slip class `none`: `node scripts/refdata/slip.mjs none` returns "unknown class none" (run 2026-12-12T17:52Z); unscheduled restoration.
- Signs: no time named for the website; the ministry's priority has been agendas needed at counters on Monday and the DIA portals; the notice page sets `retry-after: 3600`, a standard header, not a stated schedule.

## Risks
- **Quiet return:** the site may come back without a statement; the criterion then needs a recorded reading with its time or a news report.
- **Partial return:** a reduced site (news only, no forms/sub-sites) or a static information page rather than the normal site; the criterion counts the normal content only, which may be disputed for a slimmed version.
- **Different hostnames:** mv.gov.cz may return while www.mvcr.cz stays dead (or the reverse); the criterion accepts either.
- **Own readings are not proof of public availability:** these hosts may answer this environment differently from the public; the readings so far match news reports that the site is down.
- **Return just after the window:** a Tuesday-morning restart misses by hours.
- **Renewed shutdown** after a return, if the investigation finds more.

## Sources
- https://mv.gov.cz/ ; https://www.mvcr.cz/ ; https://mvcr.cz/ ; https://policie.gov.cz/ ; https://www.policie.cz/ ; https://hzscr.gov.cz/ ; https://www.hzscr.cz/ (own readings, 2026-12-12T17:53Z and 18:02Z)
- https://www.novinky.cz/clanek/domaci-uzivatelum-se-po-kybernetickem-utoku-postupne-zpristupnuji-portaly-obcana-a-verejne-spravy-40613557
- https://denikn.cz/minuta/
- https://www.novinky.cz/clanek/domaci-metnar-systemy-vnitra-vcetne-obcanek-pasu-a-ridicaku-jsou-plne-obnoveny-40613523
- https://www.ceskenoviny.cz/zpravy/vnitro-obnovilo-po-kyberutoku-cast-systemu-podezreni-na-utok-mel-i-sukl/2913857
- https://www.denik.cz/cesko/utok-hackeru-ministerstvo-vnitra-kdy-pujdou-weby-obcanka-ridicak/
- https://denikn.cz/2286898/vyjimecne-razantni-kyberutok-portal-obcana-ani-web-policie-dal-nefunguji/ (11 Dec, title only)
- https://www.dia.gov.cz/cs ; https://www.dia.gov.cz/cs/aktuality ; https://www.dia.gov.cz/cs/aktuality/docasna-nedostupnost-czechpoint-portalu-obcana-pvs-a-edokladu (404)
- https://obcan.portal.gov.cz/ ; https://portal.gov.cz/ ; https://edoklady.gov.cz/ (reachability)
- Front pages scanned 2026-12-12T17:54Z: lupa.cz, isvs.cz, ct24.ceskatelevize.cz, novinky.cz, seznamzpravy.cz, ceskenoviny.cz, denikn.cz/minuta
- Earlier dossiers: data/dossiers/2026-12-14/cz-mvcr-outage-14.md, data/dossiers/2026-12-13/cz-mvcr-outage-13.md
- Unreachable: irozhlas.cz (refuses scripted reading); the ministry's and DIA's X accounts (not read).
- Web searches used: 0.
