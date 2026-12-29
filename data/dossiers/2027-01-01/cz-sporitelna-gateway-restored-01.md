# cz-sporitelna-gateway-restored-01

**Claim:** By 23:59 (Prague time) on Thursday 31 December 2026 Česká spořitelna again makes payments from accounts through online payment gateways available to its clients, at least in part, according to the bank or Czech media.

**Criterion:** YES if Česká spořitelna (on its website, in the notice on its payment gateway outage, on its social networks, in a message to clients or in a statement quoted by the media) or a Czech news outlet (ČTK, ČT24, Novinky, Seznam Zprávy or another) states that at some time between 05:30 on Wednesday 30 December and 23:59 on Thursday 31 December 2026 (Europe/Prague) payments from the accounts of its clients through online payment gateways were again available, at least in part. The service meant is the one the bank's notice of 28 December calls "platby z účtu prostřednictvím online platebních bran": a payment made straight from the client's account when a client pays an online shop or another company through a payment gateway, without a card, which stopped when the bank disconnected its interface (API) for third parties. At least in part means: a restoration for some gateways, some merchants or some clients is enough. The removal of the outage notice from the front page www.csas.cz, read within the window, counts as the bank's announcement, unless the bank or the media say that the payments still did not work. If the service is restored and later stops again, the answer is still YES. The time of the restoration decides, not the time of the report; if the bank gives no time, the first reading that finds the notice removed counts as the time. NO if the payments were not available again even in part by 23:59 on 31 December: for instance if the notice is still there after that time, or if the bank or the media say that the service was still down or came back only on 1 January 2027 or later. These do not count: card payments, the PLATBA 24 service, transfers entered in George, all of which kept working; a return of only the reading of account data by other applications, without payments; the announcement of a future date; a restoration only at Erste Group's banks in other countries; the experience of individual clients or a third-party status page such as Tink's, without a statement by the bank or a news outlet. If no source allows a decision by the time of evaluation, the claim stays pending.

**Deadline (event window):** 2026-12-30T05:30+01:00 to 2026-12-31T23:59+01:00 (Europe/Prague). Resolves by 2027-01-02T05:00+01:00.
**Written:** 2026-12-29T19:07:00+01:00 (Europe/Prague). Read times are UTC. Case key: cz-jt-banka-outage. Slip class: none (no scheduled event).
**Status at time of writing:** the service is DOWN. The notice stood on www.csas.cz at 2026-12-29T18:05Z. If it is gone before 05:30 on 30 December, the claim is dropped or rewritten.

## Schedule
- NO DATE of return was found, from the bank or from Erste Group.
- What the return depends on, spokesman Filip Hrubý — https://www.novinky.cz/clanek/internet-a-pc-bezpecnost-ceska-sporitelna-stale-resi-problemy-s-platbami-termin-napravy-nezverejnila-40615994 (published 2026-12-29T16:35Z, read 2026-12-29T17:58Z) "Zprovoznění služeb je závislé na ukončení preventivních bezpečnostních opatření na straně Erste Group"
- Novinky's own summary of the timing — same page "zda půjde o hodiny, dny či dokonce týdny"
- The bank's notice — https://www.csas.cz/cs/zpravy-z-banky/2026/12/28/omezeni-dostupnosti-platebnich-bran (dated 2026-12-28 in its address, read 2026-12-29T18:03Z) "Děláme vše pro to, abychom dotčené služby co nejrychleji obnovili."
- Calendar: Wednesday 30 and Thursday 31 December are ordinary working days; Friday 1 January is a public holiday, followed by a weekend.

## Facts
### What is down
- Notice on the bank's front page — https://www.csas.cz/ (read 2026-12-29T17:58Z and 18:05Z) "Platby z účtu prostřednictvím online platebních bran jsou momentálně nedostupné. Online platby kartou nadále fungují bez omezení."
- Working all along: online card payments, PLATBA 24, transfers in George — https://www.csas.cz/cs/zpravy-z-banky/2026/12/28/omezeni-dostupnosti-platebnich-bran "Online platby kartou a online platby prostřednictvím služby PLATBA 24 nadále fungují bez omezení."; Novinky of 29 December (above) "Online platby kartou i platby v rámci digitálního bankovnictví George fungují bez omezení."
- Size: 4.6 million clients at the end of June, the most of any Czech bank — ČTK, https://www.ceskenoviny.cz/zpravy/platby-z-uctu-na-ucet-v-ramci-platebnich-bran-u-ceske-sporitelny-jsou-nedostupne/2920547 (published 2026-12-29 10:30, updated 15:32, read 2026-12-29T17:58Z) "ke konci června jich měla 4,6 milionu". How many use gateway payments was not found.

### Why
- A deliberate precaution of the parent — Novinky of 29 December (above) "je důsledkem preventivního bezpečnostního opatření na straně naší mateřské společnosti Erste Group, která dočasně omezila dostupnost několika služeb, včetně API rozhraní pro poskytovatele služeb třetích stran"
- The bank denies an attack — ČTK (above) "Spořitelna nebyla terčem kyberútoku"; its post on X, quoted by Novinky, https://www.novinky.cz/clanek/internet-a-pc-sporitelna-ma-problemy-40615817 (published 2026-12-28T21:32Z, read 2026-12-29T18:03Z) "Z technických důvodů jsme pouze dočasně odpojili API pro třetí strany, což ovlivňuje platby z účtu na účet přes platební brány"
- The two wordings differ: "technical reasons" on Monday, "preventive security measure" of Erste on Tuesday.

### When it began: sources disagree
- Monday evening, 28 December: date of the bank's notice; ČT24, https://ct24.ceskatelevize.cz/clanek/domaci/rada-firem-v-cesku-celila-v-poslednich-dnech-kybernetickym-utokum-380808 (updated 2026-12-29 18:54, read 2026-12-29T17:58Z) "V pondělí večer ale na webu uvedla"
- "Wednesday evening": ČTK of 29 December (above) "Spořitelna ve středu večer na webu uvedla". That would be 23 December; it stands alone, the notice's address carries 28 December, and it may be a slip.
- 25 December for payments, 27 December 04:00 for account data: the open-banking firm Tink — https://tinkczechia.statuspage.io/api/v2/incidents.json (incident opened 2026-12-27 20:52 CET, still open when read 2026-12-29T17:59Z; component again "major_outage" 18:05Z) "Start Time: AIS: 27/12/2026 04:00 CET & PIS: 25/12/2026", affected users "100%". The payment error it lists ("Bank rejected the Callback-Uri") is not the same as the 503 error on account data, so the two may have different causes.

### Erste Group elsewhere
- Its portal for third-party developers is down — https://www.erstegroup.com/en/erste-open-banking/maintenance (read 2026-12-29T17:58Z and 18:03Z) "Unfortunately, our Developer Portal is currently unavailable. Our teams are working to restore service as quickly as possible."
- Austria: Tink has an open incident at Erste Bank since 27 December 09:02 CET, sign-in errors for 55% of users — https://tinkaustria.statuspage.io/api/v2/incidents.json (read 2026-12-29T17:59Z). No link with the Czech measure is stated.
- No statement of Erste Group itself was found: its news page https://www.erstegroup.com/en/news-media lists no item on it; https://www.sparkasse.at/ (Austria) and https://www.slsp.sk/ (Slovakia) carried no outage notice on their front pages (all read 2026-12-29T17:58Z). The Czech spokesman is the only source for the group's measure; E15 repeats it — https://www.e15.cz/byznys/finance-a-bankovnictvi/sporitelna-vypnula-oblibeny-zpusob-placeni-dalsi-banky-jsou-kvuli-kyberutokum-uplne-odstavene-1438433 (published 2026-12-28 23:20, read 2026-12-29T17:59Z).

### Other banks
- J&T Banka and Penta Bank still have no internet or mobile banking (ČTK, above; https://ib.jtbank.cz/web read 2026-12-29T18:05Z).
- Tink also lists open incidents at UniCredit Bank (since 23 December) and Fio banka (reported 29 December); it closed one at Air Bank on 28 December 13:14 after more than five days — https://tinkczechia.statuspage.io (read 2026-12-29T17:59Z). Whether they are linked with Erste's measure is not known — Novinky of 29 December (above) "není v tuto chvíli jasné"
- Authorities: no statement on Česká spořitelna on the front page of the Czech National Bank (https://www.cnb.cz/cs/) or in NÚKIB's news list, whose latest item is of 21 December (https://nukib.gov.cz/cs/infoservis/aktuality/), both read 2026-12-29T18:05Z.

## Base rate
Own count from the public incident logs of Tink for Czechia and Austria (https://tinkczechia.statuspage.io/api/v2/incidents.json, https://tinkaustria.statuspage.io/api/v2/incidents.json, read 2026-12-29T17:59Z): failures of banks' interfaces for third parties, the same interface that is down now. The logs run from April 2022 (Austria) and December 2024 (Czechia); 61 closed incidents with a positive length, without one Erste maintenance of 2022. Length = from Tink's opening to its closing.
- All 61: closed within 48 hours in 43 (70%), within 124 hours in 50 (82%).
- **Class used (n = 19)**: incidents still open 57 hours after Tink opened them (Česká spořitelna's position at 05:30 on 30 December, counted from 27 December 20:52), closed by hour 99 (23:59 on 31 December): 5 of 19 (26%). Eighteen are closed incidents; the nineteenth is UniCredit in Czechia, open since 23 December 18:00, already past hour 99. The five: Raiffeisen Bank International 70 h (March 2025), Bawag 72 h (May 2025), Raiffeisen 74 h (September 2025), UniCredit Czechia and UniCredit Bank Austria 87 h each (May 2026, one event in two countries).
- The same count from other starting points: from the bank's notice on Monday evening (about hour 31 to 74) 7 of 24; from the start Tink gives for account data (hour 73 to 116) 4 of 17; from 25 December (hour 125 to 168) 3 of 10.
- **hint (n = 4)**, only Erste Bank and Česká spořitelna, still open after 57 hours: closed by hour 99 in 0 of 4. Their lengths: 104 h (21 to 25 September 2025), 137 h (21 to 27 February 2025), 251 h (Česká spořitelna, 30 August to 10 September 2026, payments, 100% of users), 557 h (23 January to 15 February 2025, degraded only). Of all 13 closed Erste and Česká spořitelna incidents 9 ended within 48 hours.
- How this case differs: most logged incidents are faults, this one is a switch-off by decision, which can end in one step or wait for a security review; it is in the news at a bank with 4.6 million clients; and Tink closes incidents with a delay and sometimes for a part of the service only.
- Precautionary shutdowns of login services at other banks are counted in data/dossiers/2027-01-01/cz-jt-banking-restored-01.md (12 of 16 back by the end of day 6).

### Our record for this kind of question (dossier)
Class none: 250 resolved claims in our editions before 2027-01-01; 35% came true.

## Case record
## Case record: cz-jt-banka-outage
No earlier claim of this case in our editions.

## Schedule slip
- slip_class none: no scheduled event, so no slip rate applies.

## Risks
- For a return: the bank says it was not attacked and its own systems work; the interface was disconnected on purpose; two working days fall in the window; a partial return is enough; the outage is widely reported.
- Against: no date; the decision lies with Erste Group in Vienna, not with the Czech bank; the wave of attacks goes on; a long public holiday weekend follows, a time in which another firm, Edenred, has announced a preventive shutdown (31 December 20:00 to 4 January 0:00) — https://cnn.iprima.cz/pozor-na-zamestnanecke-benefity-velka-spolecnost-se-stravenkami-ohlasila-odstavku-systemu-530592 (published 2026-12-24 13:21, read 2026-12-29T18:03Z).
- A quiet return: the notice may vanish from www.csas.cz without a statement; read the page on Wednesday and Thursday evening and note the time.

## Missing
- Any date; a statement by Erste Group; the hour of the disconnection; which gateways are hit; the number of payments affected; the state of the same interface at Slovenská sporiteľňa.

## Sources
- https://www.csas.cz/cs/zpravy-z-banky/2026/12/28/omezeni-dostupnosti-platebnich-bran
- https://www.csas.cz/
- https://www.novinky.cz/clanek/internet-a-pc-bezpecnost-ceska-sporitelna-stale-resi-problemy-s-platbami-termin-napravy-nezverejnila-40615994
- https://www.novinky.cz/clanek/internet-a-pc-sporitelna-ma-problemy-40615817
- https://www.ceskenoviny.cz/zpravy/platby-z-uctu-na-ucet-v-ramci-platebnich-bran-u-ceske-sporitelny-jsou-nedostupne/2920547
- https://ct24.ceskatelevize.cz/clanek/domaci/rada-firem-v-cesku-celila-v-poslednich-dnech-kybernetickym-utokum-380808
- https://www.e15.cz/byznys/finance-a-bankovnictvi/sporitelna-vypnula-oblibeny-zpusob-placeni-dalsi-banky-jsou-kvuli-kyberutokum-uplne-odstavene-1438433
- https://tinkczechia.statuspage.io ; https://tinkaustria.statuspage.io
- https://www.erstegroup.com/en/erste-open-banking/maintenance
- https://www.erstegroup.com/en/news-media ; https://www.sparkasse.at/ ; https://www.slsp.sk/
- https://www.cnb.cz/cs/ ; https://nukib.gov.cz/cs/infoservis/aktuality/
- https://cnn.iprima.cz/pozor-na-zamestnanecke-benefity-velka-spolecnost-se-stravenkami-ohlasila-odstavku-systemu-530592
- Not readable: irozhlas.cz (403), status pages of GoPay and ThePay (not reachable), hn.cz (paywall, opening only).


## Added after the vendors' search (evening of 2026-12-29)

Confirmed on the pages below by our own agent (claude-opus-5-5, finished 2026-12-29T20:45:29Z). Leads came from other vendors' models; none of their figures is used. Nothing here is decisive (no cancellation, move out of the window or settled outcome).

- Seznam Zprávy, citing a J&T Banka press release, reported that from Wednesday 30 December J&T Banka clients can make outgoing payments only through their banker or the client line and that the bank expects internet and mobile banking back in the following few days (context: the wider wave of bank outages). — https://www.seznamzpravy.cz/clanek/ekonomika-j-t-banka-od-stredy-obnovi-cast-sluzeb-po-kyberutoku-323944 (published 2026-12-29T18:47:36Z, read 2026-12-29T21:42:29+01:00) "Spuštění internetového a mobilního bankovnictví banka očekává v následujících několika dnech."
- Penta Bank shut down its electronic banking without warning on Tuesday 22 December for preventive reasons, and it was still unavailable on 27 December, the sixth day. — https://cnn.iprima.cz/banky-celi-kybernetickym-utokum-klienti-penty-uz-sesty-den-nemohou-na-sve-ucty-530718 (published 2026-12-27T20:03:53+01:00, read 2026-12-29T21:43:00+01:00) "Klienti Penta Bank se už šestý den nedostanou do elektronického bankovnictví. Penta ho neplánovaně odstavila v úterý 22. prosince."
- Reference case: TrueLayer's status page records that payment initiation with Barclays was disrupted on 17 October 2025 from 07:00 to 14:30 UTC (7.5 hours) and then resolved. — https://status.truelayer.com/incidents/01K7S8A1NYBFKFWSPGQWW1HPNG (published 2025-10-17T10:13:48-04:00, read 2026-12-29T21:42:06+01:00) "Impact start time : 17/10/2025, 07:00 UTC Impact end time : 17/10/2025, 14:30 UTC"
