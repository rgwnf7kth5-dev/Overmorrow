# cz-mvcr-outage-14

- **Claim:** By 23:59 on Sunday 13 December 2026 Portál občana is available to the public again after the attack on the Interior Ministry's systems of 10 December.
- **Criterion:** YES if at any time between 19:00 on Friday 11 December 2026 and 23:59 CET on Sunday 13 December 2026 the Digital and Information Agency (DIA), the Interior Ministry or the Interior Minister states (on their websites, on X or as quoted by ČTK, ČT24, Novinky, Seznam Zprávy or Lupa.cz) that Portál občana is again available to the public, and no new shutdown of the portal lasting until 23:59 on 13 December is announced afterwards. NO if no such statement has been made by 23:59 on 13 December 2026, or if the portal is shut down again and is still off at that time. If no source can yet be read, the claim stays pending, not NO.
- **Deadline:** event window 2026-12-11T19:00+01:00 – 2026-12-13T23:59+01:00 (Europe/Prague); evidence by the morning of Tuesday 15 Dec.
- **Written:** 2026-12-11T19:00+01:00. Read times as stated (UTC).

## Schedule
- Not a scheduled event: restoration after an unplanned, preventive shutdown that began on Thu 10 Dec shortly before 18:00. No restoration time for Portál občana has been announced by DIA or the ministry.
- The only official time horizon: Interior Minister Lubomír Metnar (ANO) at the press conference of Fri 11 Dec (morning) — ČTK https://www.ceskenoviny.cz/zpravy/-kvuli-kyberutoku-na-ministerstvo-vnitra-urady-omezily-vydavani-osobnich-dokladu-/2913857 (published 2026-12-11 10:24, updated 15:15, read 2026-12-11T17:52Z) "Drtivá většina agend by se měla obnovit do pondělí, řekl ministr vnitra Lubomír Metnar (ANO) na dopolední tiskové konferenci." ... "Podle Metnara na zprovoznění ministerstvo pracuje velmi intenzivně a bude i o víkendu. Věří, že drtivou většinu agend obnoví do pondělí."
- Metnar's fuller wording — Deník https://www.denik.cz/cesko/utok-hackeru-ministerstvo-vnitra-kdy-pujdou-weby-obcanka-ridicak/ (published 2026-12-11 12:50, read 2026-12-11T17:55Z) "Pracujeme nepřetržitě už od včerejšího dne, před námi je dnešek, sobota i neděle, já pevně věřím, že se nám v tomto podaří významně posunout a že drtivou většinu těchto systémů a agend zprovozníme."
- Deputy minister and government commissioner for digitalisation Lukáš Klučka refuses a date — ČTK (link above) "Bylo by v této chvíli velmi nezodpovědné slibovat nějaký termín."
- Neither statement names Portál občana. DIA's notice gives no time (see Facts).

## Facts
### State on Friday evening, 11 Dec
- Still down: Portál občana, Portál veřejné správy, eDoklady — ČTK (link above, updated 15:15, read 2026-12-11T17:52Z) "Mimo provoz zůstávají od čtvrtka Portál občana, Portál veřejné správy a eDoklady."
- DIA notice dated 11 Dec, no restoration time — https://www.dia.gov.cz/cs/aktuality/docasna-nedostupnost-czechpoint-portalu-obcana-pvs-a-edokladu (published 2026-12-11, read 2026-12-11T17:54Z) "Portál občana, PVS a eDoklady jsou dočasně nedostupné z důvodu nedostupnosti podkladových služeb Ministerstva vnitra. Na obnovení provozu intenzivně pracujeme." It is still the top news item on https://www.dia.gov.cz/cs (read 2026-12-11T17:53Z); no later item.
- Own reachability test from this environment (an environment fault cannot be excluded; the same hosts failed on 10 Dec): 2026-12-11T17:52–17:53Z and again 17:55–17:56Z — obcan.portal.gov.cz: connection reset; portal.gov.cz: connection reset; edoklady.gov.cz: connection reset; mv.gov.cz: HTTP 503; www.mvcr.cz: empty reply; policie.gov.cz: HTTP 503; www.policie.cz: empty reply; www.hzscr.cz: empty reply. dia.gov.cz, nukib.gov.cz loaded. (On 10 Dec evening mvcr.cz and policie.gov.cz gave connection resets; the 503 answers are the only change.)
- No report of any restoration of Portál občana, PVS, eDoklady or the ministry/police/fire-service websites was found in ČTK, ČT24, Novinky, Seznam Zprávy, Lupa.cz, Deník, Aktuálně.cz, Echo24 or E15 front pages as of 2026-12-11T17:55Z. ČT24's evening summary (published 2026-12-11 18:29, read 17:54Z) https://ct24.ceskatelevize.cz/clanek/media/souhrn-zasadni-udalosti-patku-11-prosince-380401 carries only "Ministerstvo systémy postupně spouští, v noci na pátek zprovoznilo základní registry, pak Národní identitní autoritu (NIA)."

### What is back
- Basic registers restored in the night to Friday, NIA (state electronic identity) on Friday morning — ČTK (link above) "Ministerstvo systémy postupně spouští - v noci zprovoznilo základní registry, poté Národní identitní autoritu."
- Ministry's X summary of 11 Dec 11:16 as relayed by ISVS.CZ: also the intake of applications for new ID cards and passports — https://www.isvs.cz/kyberutok-na-vnitro-registry-a-nia-bezi-doklady-a-evidence-obyvatel-jsou-stale-omezene/ (published 2026-12-11 12:17, read 2026-12-11T17:54Z) "Podle ministerstva se podařilo obnovit: základní registry, elektronickou identitu NIA, příjem žádostí o nové občanské průkazy a cestovní doklady." ... "Kdy budou všechny systémy znovu v provozu, ministerstvo zatím neuvedlo." ... "O jejich obnovení DIA do uzávěrky článku neinformovala."
- Metnar: the ministry is working on "plánu, jak zajistit zpřístupnění zbývajících agendových informačních systémů správních evidencí" and on alternative solutions — Deník (link above).

### What is not working; ID-document counters
- Offices across the country limited or stopped ID cards, driving licences and passports on Friday — ČTK (link above) "úřady po celé zemi musely omezit nebo úplně zastavit vyřizování občanských a řidičských průkazů i cestovních pasů"; "Kvůli odstávce nefungují evidence obyvatel, občanských či řidičských průkazů. Uzavřena jsou také oddělení cizinecké agendy." Info line 974 849 788.
- No statement was found on whether the counters work on Monday 14 Dec other than Metnar's "vast majority of agendas by Monday". The ministry's own notice covered only Friday: "nebude v pátek 11. 12. 2026 možné zajistit služby pro občany" (DIA page above).
- Also limited: Portál dopravy, MOJE daně (login), per Prague city hall — ČTK (link above). Prague's TSK shut its paid-parking system on Friday morning after access attempts on its client zone (ČTK, same). The Czech National Bank restricted access to its web and systems to Czechia and Slovakia "do odvolání" — Lupa.cz https://www.lupa.cz/aktuality/ceska-narodni-banka-omezuje-pristup-ke-svym-systemum-reaguje-na-hackersky-utok-vedeny-na-stat/ (published 2026-12-11 17:00, read 2026-12-11T17:54Z).

### Why the portal depends on the ministry
- Klučka — Lupa.cz https://www.lupa.cz/aktuality/dulezite-online-sluzby-staty-opet-nefunguji-byly-odstaveny-kvuli-utoku/ (published 2026-12-11 08:52, modified 11:41, read 2026-12-11T17:54Z) "Historicky jsou v síti ministerstva vnitra i věci, které jsou již legislativně přesunuty na Digitální a informační agenturu. Proto je dopad na občany takto rozsáhlý. V minulosti nedošlo k segmentaci sítě". The ministry switched off its whole network as a precaution. "Na obnovení dalších systémů ministerstvo pracuje, ale nedokáže říct přesný termín, kdy budou plně v provozu."

### Type of attack
- Official: preventive shutdown after a detected attack; the attack did not target the registers — Klučka (Lupa.cz, link above) "Útok nebyl veden na žádný ze základních registrů ani agendových informačních systémů"; "Intenzita útoku a razance útočníka, to znamená množství operací, které začal provádět, a to ve velmi krátkém čase, byly na poměry české veřejné správy výjimečné." Vector not disclosed; criminal proceedings; NCTEKK, NÚKIB and intelligence services investigate; attacker unknown; "žádná data ale pravděpodobně neunikla" (ČTK, link above). Metnar compared it to "rozsáhlým kybernetickým útokům na Evropskou komisi v Bruselu nebo státní instituce v Polsku či v Řecku" — ČT24 https://ct24.ceskatelevize.cz/clanek/domaci/weby-resortu-vnitra-po-kyberutoku-stale-nefunguji-lide-si-nevyridi-prukazy-380392 (published 2026-12-11 07:36, modified 17:00, read 2026-12-11T17:52Z).
- NÚKIB: no comment on ongoing incidents — ČT24 (link above), spokesman Jakub Neščivera: "Probíhající incidenty ze zákona nekomentujeme. Ministerstvo vnitra poskytlo maximum informací na své tiskové konferenci. Pro aktuální informace doporučujeme veřejnosti sledovat profily ministerstva vnitra na sociálních sítích."
- DIA spokesman Jakub Palata — ČTK https://www.ceskenoviny.cz/zpravy/experti-skody-z-vypadku-sluzeb-statu-za-den-prevysi-investice-do-ochrany-webu/2914314 (published 2026-12-11 16:39, read 2026-12-11T17:54Z) "vzhledem k probíhajícímu vyšetřování a vzhledem k tomu, že se jedná o útok na jiný subjekt, se k případu nemůžeme podrobněji vyjadřovat". Same article: experts split between DDoS and an exploit; Gen's spokesman says the number of institutions hit "může ukazovat spíše na DDoS útok"; Eset says the type cannot be determined without technical details.
- Possible vector, not confirmed: NÚKIB warned on Thu 10 Dec 17:22 of the actively exploited ASP.NET vulnerability "NemesIIS" (CVE-2026-142748, CVSS 9.8, unauthenticated remote code execution) — https://nukib.gov.cz/cs/infoservis/aktuality/2496-upozorneni-na-nemesiis-aktivne-zneuzivanou-zranitelnost-v-asp-net (read 2026-12-11T17:55Z). Novinky https://www.novinky.cz/clanek/internet-a-pc-bezpecnost-reagoval-stat-pozde-microsoft-opravil-kritickou-chybu-dva-dny-pred-utokem-na-cesko-40613479 (published 2026-12-11 16:54 CET, read 2026-12-11T17:54Z): Microsoft patched it on Tue 8 Dec; the ministry took its forms portal offline on Wed 9 Dec; "Využití chyby NemesIIS proti systémům vnitra zatím nepotvrdil." Seznam Zprávy https://www.seznamzpravy.cz/clanek/domaci-zivot-v-cesku-utoky-zrychli-a-pribude-jich-stat-neni-pripraveny-varuje-expert-322717 (published 2026-12-11 13:17 CET, modified 15:21, read 2026-12-11T17:54Z), citing unnamed sources in the state administration: the vulnerability "s největší pravděpodobností při útoku na vnitro klíčovou roli nehrála".
- An outside expert on the pace — Deník (link above), David Strejc (Apertia.ai): "Systémy se zapínají postupně a až po prověření, protože kdo je pustí zpátky příliš brzy, riskuje, že pustí zpátky i útočníka."

### Timeline in hours
- Shutdown announced Thu 10 Dec shortly before 18:00. Fri 19:00 = about 25 h. Sat 23:59 = about 54 h. Sun 23:59 = about 78 h. Metnar's "by Monday" = Monday 08:00 would be about 86 h.

### The comparable: 29 Nov – 1 Dec 2026 (from the dossier of 2026-12-13, pages read 10 Dec)
- Sun 29 Nov morning: DIA took Portál občana, PVS and eDoklady offline after an intrusion into the portal's editorial system (header defaced). Mon 30 Nov morning DIA said the services were technically ready; they returned Tue 1 Dec shortly after 09:00 after overnight security testing, about 48 h after the shutdown and a day after the first expectation ("zřejmě do pondělního rána", ČTK headline https://www.ceskenoviny.cz/zpravy/portal-obcana-zustane-po-kyberutoku-nepristupny-zrejme-do-pondelniho-rana/2908251). Seznam Zprávy https://www.seznamzpravy.cz/clanek/domaci-zivot-v-cesku-portal-obcana-po-nedelnim-kybernetickem-utoku-znovu-funguje-321911 "Portál občana, Portál veřejné správy a eDoklady jsou po nedělním útoku znovu přístupné, informoval mluvčí Digitální a informační agentury Jakub Palata. ... O obnovení provozu informoval krátce po deváté hodině." Lupa.cz (11 Dec, link above): "Trvalo to dva dny."
- Differences now: then the DIA services themselves were attacked and DIA decided on the restart; now they wait for the ministry's network ("podkladové služby"), which is being switched on in stages; the scope (whole ministry network, agenda systems, police and fire-service websites) is wider.

## Base rate
Outages of Czech state web services after attacks or failures, 2022–2026, outage → restoration (own count, taken over from the dossier of 2026-12-13 where each row has its source; no class in pipeline/reference-data/):

| # | Case | Type | Duration | Restored within ~78 h |
|---|---|---|---|---|
| 1 | Portál občana, PVS, eDoklady, 29 Nov–1 Dec 2026 | intrusion, precautionary shutdown | ~48 h | yes |
| 3 | mvcr.cz, policie.cz, hzscr.cz, 24 Oct 2023 | DDoS | ~2 h | yes |
| 4 | mvcr.cz, police, fire service, 27 Apr 2022 | DDoS | ~6 h | yes |
| 6 | policie.cz, 28 Feb 2022 | DDoS | <1 h | yes |
| 7 | Datové schránky, Jan 2023 | DDoS | hours | yes |
| 8 | NIA, Oct 2025 | failure | ~12 h | yes |
| 9 | NIA, 1 Apr 2026 | failure | ~2 h | yes |
| 10 | eDoklady, Oct 2025 election days | overload | hours | yes |
| 11 | Finanční správa websites, 10 Dec 2026 | attack, access restricted | hours | yes |

(Rows 2 and 5 of the earlier table have no known restoration time and are left out.)
- Wide class: n = 9, restored within about 78 h in 9 of 9. Source: own count, table above. How this case differs: it has already lasted 25 h, longer than eight of the nine; the class is mostly DDoS and failures fixed within hours and says little about an outage that has passed one day.
- Narrow class — hint (n = 1): precautionary shutdown after an intrusion that lasted more than 24 h (row 1): restored at about 48 h, i.e. within 78 h in 1 of 1, and a day later than first expected.
- No wider class of at least 10 multi-day preventive shutdowns of Czech state systems could be found.

## Case record: cz-portal-obcana-cyberattack
Earlier claims of this running story in our editions, oldest first (3; 1 still pending). Outcomes are from data/resolutions.
- edition 2026-12-02 (events of 2026-12-01), cz-portal-1: Portál občana back online by Tuesday night — happened
- edition 2026-12-03 (events of 2026-12-02), cz-edoklady-1: eDoklady back by Wednesday night — happened
- edition 2026-12-13 (events of 2026-12-12), cz-mvcr-outage-13: Portál občana is back in operation by Saturday night — pending

## Schedule slip
- Slip class `none`: an unscheduled restoration, not a scheduled event (`node scripts/refdata/slip.mjs` lists no fitting class; run 2026-12-11T17:52Z).
- Signs on timing: the minister's target is "by Monday" with work on Saturday and Sunday; his deputy refuses any date; in the 29 Nov case the return came a day after the first expectation.

## Risks
- **Monday, not Sunday:** the stated target is Monday; a restart timed for Monday morning (before offices open) falls outside the window by hours.
- **Portal last in the queue:** the ministry speaks of "agendas" (ID cards, passports, population register) needed at counters on Monday; the citizen-facing portal and eDoklady may be switched on after them, or DIA may add its own security testing (as on 30 Nov–1 Dec).
- **Restoration without a naming statement:** the ministry may announce "systems restored" without naming Portál občana; the criterion needs a statement by DIA, the ministry or the minister that the portal is available. DIA announced the return itself on 1 Dec (spokesman Palata).
- **Partial return:** portal reachable but login or some services limited; staged return of the three DIA services.
- **Renewed shutdown:** a new attack or finding during the staged restart; the investigation is open and the vector undisclosed.
- **Already restored on Saturday:** then this claim is YES as well (window opens Friday 19:00), unless the portal is switched off again and stays off to Sunday 23:59.
- **Our own reachability test is not evidence either way:** these hosts may refuse this environment even when they work for the public.

## Sources
- https://www.ceskenoviny.cz/zpravy/-kvuli-kyberutoku-na-ministerstvo-vnitra-urady-omezily-vydavani-osobnich-dokladu-/2913857
- https://www.ceskenoviny.cz/zpravy/experti-skody-z-vypadku-sluzeb-statu-za-den-prevysi-investice-do-ochrany-webu/2914314
- https://ct24.ceskatelevize.cz/clanek/domaci/weby-resortu-vnitra-po-kyberutoku-stale-nefunguji-lide-si-nevyridi-prukazy-380392
- https://ct24.ceskatelevize.cz/clanek/media/souhrn-zasadni-udalosti-patku-11-prosince-380401
- https://www.dia.gov.cz/cs ; https://www.dia.gov.cz/cs/aktuality/docasna-nedostupnost-czechpoint-portalu-obcana-pvs-a-edokladu
- https://www.lupa.cz/aktuality/dulezite-online-sluzby-staty-opet-nefunguji-byly-odstaveny-kvuli-utoku/
- https://www.lupa.cz/aktuality/ceska-narodni-banka-omezuje-pristup-ke-svym-systemum-reaguje-na-hackersky-utok-vedeny-na-stat/
- https://www.novinky.cz/clanek/internet-a-pc-bezpecnost-reagoval-stat-pozde-microsoft-opravil-kritickou-chybu-dva-dny-pred-utokem-na-cesko-40613479
- https://www.seznamzpravy.cz/clanek/domaci-zivot-v-cesku-utoky-zrychli-a-pribude-jich-stat-neni-pripraveny-varuje-expert-322717
- https://www.isvs.cz/kyberutok-na-vnitro-registry-a-nia-bezi-doklady-a-evidence-obyvatel-jsou-stale-omezene/
- https://www.denik.cz/cesko/utok-hackeru-ministerstvo-vnitra-kdy-pujdou-weby-obcanka-ridicak/
- https://nukib.gov.cz/cs/ ; https://nukib.gov.cz/cs/infoservis/aktuality/2496-upozorneni-na-nemesiis-aktivne-zneuzivanou-zranitelnost-v-asp-net
- Front pages scanned for newer items (2026-12-11T17:53–17:55Z): ceskenoviny.cz, ct24.ceskatelevize.cz, novinky.cz, seznamzpravy.cz, lupa.cz, isvs.cz, zpravy.aktualne.cz, echo24.cz, e15.cz, denik.cz
- Earlier dossier: data/dossiers/2026-12-13/cz-mvcr-outage-13.md (base-rate table and the 29 Nov–1 Dec sources)
- One web search (2026-12-11T17:55Z) for a weekend restoration statement: no newer page than the above.
- Unreachable from this environment: obcan.portal.gov.cz, portal.gov.cz, edoklady.gov.cz (connection reset); mv.gov.cz, policie.gov.cz (HTTP 503); mvcr.cz, policie.cz, hzscr.cz (empty reply); the ministry's and DIA's X accounts (not readable; relayed by ČTK, ISVS.CZ, Novinky).

## Added after the vendors' search (evening of 2026-12-11)
Leads named by other vendors' models in their own search; each fact below was confirmed by our own agent on the page cited (last read 2026-12-11T20:13:16Z). Leads that could not be confirmed on a page, forecasts by the models, prices, betting quotes, reader polls and opinions were dropped.
- Deník N reported on Friday 11 December 2026 at 19:20 CET (updated 20:19) that Portál občana, Portál veřejné správy and eDoklady were still not working and that the Interior Ministry's main website was down, with the ministry communicating only via social media. — https://denikn.cz/2287574/utocnici-statni-spravu-ochromili-zrejme-pomoci-predem-zname-chyby-v-systemech-microsoft/ (published 2026-12-11T19:20:17+01:00 (modified 2026-12-11T20:19:24+01:00), read 2026-12-11T20:13:16Z): "Řada elektronických systémů státní správy spadajících pod ministerstvo vnitra v tuto chvíli stále ještě nefunguje. Patří k nim Portál občana , Portál veřejné správy a eDoklady ."
- On 11 December 2026, Deník N cited an unnamed source as saying the attack exploited the Microsoft NemesIIS vulnerability, and Hlídač státu's Michal Bláha said the outage of internal agenda systems suggested the attacker had got from a web server into the ministry's internal network. Neither claim is officially confirmed. — https://denikn.cz/2287574/utocnici-statni-spravu-ochromili-zrejme-pomoci-predem-zname-chyby-v-systemech-microsoft/ (published 2026-12-11T19:20:17+01:00, read 2026-12-11T20:13:16Z): "primární příčinou nynějšího výpadku je kybernetický útok využívající jedné konkrétní chyby v softwaru firmy Microsoft. Je známa pod názvem NemesIIS."
- On the evening of 11 December 2026, Deník N relayed an Interior Ministry statement that its crisis staff would meet again the next morning (Saturday 12 December) and that it was working intensively on restoring systems step by step. — https://denikn.cz/minuta/2286678/ (published 2026-12-11 (topic-feed item with no time of its own. It sits above Deník N's 19:20 CET article in a newest-first list, so it is from the evening), read 2026-12-11T20:12:26Z): "Zítra ráno bude opět zasedat krizový štáb ministra vnitra kvůli kybernetickému útoku na jeho weby. „Intenzivně pracujeme na postupné obnově systémů. Včasné vypnutí systémů je důkazem naší úspěšné obrany,“ napsalo ministerstvo. ( MV ČR )"
