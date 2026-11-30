# cz-budget-votes-1
- **Claim:** In the third reading on Wednesday 2 December 2026, the Chamber of Deputies approves the 2027 state budget bill (print 324) with at least 105 votes in favour.
- **Criterion:** YES if, between 00:00 and 23:59 on Wed 2 Dec 2026 (Europe/Prague), the Chamber of Deputies approves the government's 2027 state budget bill (sněmovní tisk 324) as a whole in the final third-reading vote with at least 105 deputies voting "ano", as shown by the psp.cz vote record, or as reported by ČTK, ČT24 or another major Czech outlet giving the number of votes in favour. NO if fewer than 105 vote "ano", if the bill is not approved, or if no final vote on the bill as a whole takes place between 00:00 and 23:59 on 2 Dec 2026 (for example it comes on 3 Dec or later). Votes on amendments and procedural votes do not count. A vote declared void and repeated the same day counts in its repeated form. Depends on cz-budget-1.
- **Event window:** 2026-12-02T00:00:00+01:00 to 2026-12-02T23:59:00+01:00 (Europe/Prague)
- **Deadline for evidence:** 2026-12-02T23:59:00+01:00; resolves by 2026-12-04T05:00:00+01:00
- **Written at:** 2026-11-30T18:10Z

## Why this secondary
- The alternative (the 75% fare-discount amendment) has no amendment letter or number readable here (psp.cz unreachable, print 324 documents not readable), and ČTK reports that the finance minister supports it and the coalition passed every amendment Babiš backed in March 2026. The vote threshold is checkable directly from the final-vote record.

## Schedule
- Same as cz-budget-1: item 126, third reading of print 324, "dle harmonogramu SR od St 2. 12. 2026", 23 registered speakers; Wed 2 Dec day order "případně body z bloku 3. čtení", "body dle schváleného pořadu schůze" — data/psp/meetings/10-37.json (snapshot of https://www.psp.cz/schuze/10/37, as_of 2026-11-30T17:08+01:00). ČTK 29 Nov: "jde ve středu do třetího čtení" — https://www.ceskenoviny.cz/zpravy/schillerova-pravdepodobne-nepodpori-opozicni-navrhy-k-rozpoctu/2908273 (published 2026-11-29 12:46, read 2026-11-30T17:49Z).

## Facts
- Coalition: ANO 80, SPD 15, Motoristé 13 = 108 seats — ČTK https://www.ceskenoviny.cz/zpravy/volebni-mistnosti-se-znovu-otevrely-mohou-byt-potize-s-edokladem/2729466 (published 2025-10-04 22:04, read 2026-11-30T17:52Z) "ANO bude mít … 80 mandátů, SPD 15 a Motoristé 13, dohromady … 108 hlasů."
- 105 means at most three of the 108 coalition deputies not voting yes (assuming no opposition yes votes, as in every budget vote below).
- Announced no-vote: Ševčík (SPD club) "tvrdí, že pro rozpočet hlasovat nebude" — ČT24 https://ct24.ceskatelevize.cz/clanek/domaci/sevcikovi-v-rozpoctu-vadi-schodek-i-vice-penez-na-obranu-munzar-kritizuje-bobtnajici-vydaje-380046 (published 2026-11-29T14:27+01:00; text via topic page https://ct24.ceskatelevize.cz/tema/miroslav-sevcik-3402, read 2026-11-30T17:51Z). With him out, the ceiling is 107.
- First reading of this budget, 22 Oct 2026: 93 yes; "Zdrželi se pouze dva poslanci z koaličního klubu SPD Zuzana Majerová (Trikolora) a ekonom Miroslav Ševčík. Opoziční poslanci hlasovali proti." — Seznam Zprávy https://www.seznamzpravy.cz/clanek/domaci-politika-snemovna-schvalila-zakladni-udaje-rozpoctu-na-pristi-rok-318563 (published 2026-10-22T21:36Z, read 2026-11-30T17:52Z). So 13 coalition deputies were absent or did not vote besides the two abstainers.
- 2026 budget final vote, 11 Mar 2026: "Pro rozpočet hlasovalo 103 poslanců vládní koalice. Proti hlasovalo 88 poslanců opozice." — ČTK https://www.ceskenoviny.cz/zpravy/poslanci-budou-schvalovat-rozpocet-se-schodkem-310-miliard-korun/2793554 (published 2026-03-11 11:50, updated 19:30, read 2026-11-30T17:52Z); Ekonomický deník: "zvedlo ruku 103 poslanců vládní koalice. Jejich jednotu narušila pouze odcházející poslankyně Markéta Šichtařová (za SPD), která se mandátu vzdala." — https://ekonomickydenik.cz/par-uprav-snemovna-schvalila-rozpocet-2026/ (published 2026-03-11T19:04Z, read 2026-11-30T17:50Z)
- Confidence vote 15 Jan 2026: all 108 coalition deputies voted yes — ČTK https://www.ceskenoviny.cz/zpravy/koalicni-vlada-andreje-babise-bude-vladnout-s-duverou-snemovny/2772343 (published 2026-01-15 20:58, read 2026-11-30T17:52Z) "Hlasovalo pro ni všech 108 koaličních poslanců."
- Our own earlier claim cz-budget-105 (first reading, "at least 105 deputies vote yes", edition 2026-10-24) did not happen (93) — case record below.
- Latest contested final passage: refinery tax (print 311), 27 Nov 2026, 14:05: 89 yes, 41 no — data/psp/latest.json (cz-refinery-pass-28, from https://www.psp.cz/sqw/hlasy.sqw?G=89237, verified by the desk).
- Final vote timing matters: a late-evening vote may draw lower attendance; the 2026 budget vote came before about 18:35 (Seznam Zprávy report published 2026-03-11T17:37Z, https://www.seznamzpravy.cz/clanek/ekonomika-finance-vlada-prosadila-ve-snemovne-rozpocet-se-schodkem-310-miliard-301334, read 2026-11-30T17:52Z).

## Base rate
- hint (n = 2, budget final or first-reading votes of this coalition): 103 (Mar 2026 final) and 93 (Oct 2026 first reading); 0 of 2 reached 105.
- Wider class: contested votes this term with at least 180 of 200 deputies logged in (a proxy for flagship votes), n = 25: coalition yes votes median 106, q25 99, q75 107, q90 107, max 108; coalition shortfall median 2, q75 9 — pipeline/reference-data/cz-chamber.json (2025- term, babis-3, contested_full_house_votes; generated 2026-11-30T16:07Z). The median of 106 means at least half of these votes reached 105; the q25 of 99 means fewer than three quarters did. This case differs: one coalition deputy has said he will not vote yes, and the class conditions on full attendance, which a late-evening final vote may not have.
- Broader class: all contested votes this term (n = 477): coalition yes median 89, q90 99 (same file) — mostly ordinary votes with lower attendance.
- Own class cz-chamber-final-passage-yes-threshold (pipeline/reference-classes.json): yes 0 / no 1; "12 contested final-passage votes this term (median 90 ano)".

## Case record
## Case record: cz-budget-2027
Earlier claims of this running story in our editions, oldest first (6; 0 still pending). Outcomes are from data/resolutions.
- edition 2026-10-23 (events of 2026-10-22), cz-budget-first-reading: Approved by Thursday night — happened
- edition 2026-10-24 (events of 2026-10-23), cz-budget-105: At least 105 deputies vote yes — did not happen
- edition 2026-10-24 (events of 2026-10-23), cz-budget-first-reading: Budget passes first reading by Friday — happened
- edition 2026-10-26 (events of 2026-10-25), cz-spd-budget-abstainers-sanction: SPD punishes budget abstainers — did not happen
- edition 2026-11-05 (events of 2026-11-04), cz-budget-1: Coalition decides to cut Prague's tax share — did not happen
- edition 2026-11-26 (events of 2026-11-25), cz-budget-26: Budget 2027 clears second reading on Wed — did not happen

Note: no "same question" line was printed for this series. The closest earlier claim is cz-budget-105 (same 105 threshold, but on the first-reading vote, not the final vote).

## Schedule slip
- `node scripts/refdata/slip.mjs cz-chamber-budget` (run 2026-11-30T17:49Z): prior 0.10, own 0/1, rate 0.089 [data+estimate]. Any slip of the final vote past 23:59 on 2 Dec makes this claim NO as well. See cz-budget-1 for signs of a move (both earlier readings of this bill ran over; ~150 amendments; Wednesday final-vote time limits).

## Risks
- Ševčík votes no or abstains (ceiling 107); Majerová abstained in October; any two more coalition absences or abstentions → 104 or fewer.
- Ministers who are MPs and absent on government business count as not yes.
- A late-night final vote (if allowed) may see lower attendance.
- Opposition yes votes are not expected (none in any budget vote cited above).

## Sources
- data/psp/meetings/10-37.json; data/psp/latest.json
- https://www.ceskenoviny.cz/zpravy/schillerova-pravdepodobne-nepodpori-opozicni-navrhy-k-rozpoctu/2908273
- https://www.ceskenoviny.cz/zpravy/poslanci-prednesli-temer-150-navrhu-k-rozpoctu-presunout-chteji-pres-380-mld/2904989
- https://ct24.ceskatelevize.cz/tema/miroslav-sevcik-3402
- https://www.seznamzpravy.cz/clanek/domaci-politika-snemovna-schvalila-zakladni-udaje-rozpoctu-na-pristi-rok-318563
- https://www.ceskenoviny.cz/zpravy/volebni-mistnosti-se-znovu-otevrely-mohou-byt-potize-s-edokladem/2729466
- https://www.ceskenoviny.cz/zpravy/koalicni-vlada-andreje-babise-bude-vladnout-s-duverou-snemovny/2772343
- https://www.ceskenoviny.cz/zpravy/poslanci-budou-schvalovat-rozpocet-se-schodkem-310-miliard-korun/2793554
- https://ekonomickydenik.cz/par-uprav-snemovna-schvalila-rozpocet-2026/
- https://www.seznamzpravy.cz/clanek/ekonomika-finance-vlada-prosadila-ve-snemovne-rozpocet-se-schodkem-310-miliard-301334
- https://cnn.iprima.cz/mala-v-spd-zadna-rebelie-kvuli-rozpoctu-nebude-motoristum-staci-prislib-skrtu-523474
- pipeline/reference-data/cz-chamber.json; pipeline/reference-classes.json
- Unreachable: psp.cz
## Added after the research step (evening of 2026-11-30)
- Act 157/2026 Sb. rewrites § 95a of the Rules of Procedure, with no exception for the state budget bill: third readings run on Wednesdays 09:00–19:00 (Fridays 09:00–14:00); the Chamber may vote to extend to 21:00, but not if at least two clubs object; never after 21:00 — https://www.epravo.cz/_dataPublic/sbirky/2026/Sb_2026_157_PZZ.pdf (made available 2026-08-31, read 2026-11-30T18:15Z) "třetí čtení návrhů zákonů se však nemohou projednávat po 21. hodině. O návrhu, aby se třetí čtení návrhů zákonů projednávala v čase od 19 hodin do 21 hodin, nelze hlasovat, vznesou-li proti takovému návrhu námitku nejméně dva poslanecké kluby."
- Background on the change — https://advokatnidenik.cz/2026/08/28/prezident-podepsal-zmeny-snemovnich-pravidel-k-omezeni-moznych-obstrukci/ (published 2026-08-28T06:54Z, read 2026-11-30T18:14Z).
- 2024 budget: final vote on Wed 29 Nov 2023 in the evening — ČTK https://www.ceskenoviny.cz/zpravy/2445378 (published 2023-11-29 21:11, read 2026-11-30T18:15:57Z) "Pro rozpočet hlasovalo 98 poslanců vládní koalice"; MF release https://mf.gov.cz/cs/ministerstvo/media/tiskove-zpravy/2023/poslanecka-snemovna-schvalila-statni-rozpocet-pro-53897 dated 29.11.2023 21:30.
- 2025 budget: final vote on Tue 3 Dec 2024 at 21:36 after a third reading of more than five hours — ČTK https://www.ceskenoviny.cz/zpravy/2603600 (published 2024-12-03 21:48, read 2026-11-30T18:15:17Z) "Dnešní třetí čtení trvalo přes pět hodin"; psp.cz vote record title "119. schůze, 258. hlasování, 3. prosince 2024, 21:36" (search result only; psp.cz unreachable).
- 13 May 2026: a third reading (public-budgets amendment) not finished on Wednesday was moved to Friday — ČTK https://www.ceskenoviny.cz/zpravy/snemovna-bude-moci-jednat-i-v-noci-prodlouzeni-prosadila-koalice/2824577 (published 2026-05-13 09:54, updated 17:00, read 2026-11-30T18:15:05Z) "K jejímu schvalování se vrátí v pátek".
- No report found tonight of announced opposition obstruction or a motion to return the budget to second reading (ČTK and Novinky front pages read 2026-11-30T18:14Z). If unfinished on Wednesday, the next third-reading slot in the sitting's day order is Fri 4 Dec (data/psp/meetings/10-37.json).

## Added by the disagreement research (evening check, 30 Nov)
- **Correction to the dossier above.** The statement above that the Wednesday third-reading hours of § 95a (09:00–19:00, to 21:00 unless two clubs object, never after 21:00) apply "with no exception for the state budget bill" is wrong: § 106(1) of the Rules of Procedure, in force from 15 Sep 2026, excludes § 95a for the third reading of the state budget bill. Under the general § 53(1) the sitting day ends at 21:00 and votes on bills must start by 19:00, but the Chamber may decide otherwise by majority on a motion of one fifth of deputies or two clubs. — https://www.podnikatel.cz/zakony/zakon-o-jednacim-radu-poslanecke-snemovny/f1609409/ (consolidated text "Znění od 15. 9. 2026", no publication timestamp; read 2026-11-30T20:30:39Z): "Ustanovení § 54 odst. 4 věty pátá, šestá a sedmá a § 95a se pro třetí čtení návrhu zákona o státním rozpočtu nepoužijí." Found for cz-budget-1; this claim's forecasters have not been asked again (it was not on the evening check's list), so its figure still rests on the earlier reading of the rule: for the morning run.
- On 30 Nov 2026 Speaker Okamura said the coalition plans to take the pension valorisation bill on Wednesday before the budget. — https://www.ceskenoviny.cz/zpravy/2908616 (published 2026-11-30T12:24 Prague time, read 2026-11-30T20:13:26Z): "Už tuto středu, ještě před schvalováním návrhu státního rozpočtu na příští rok, plánuje koalice podle předsedy Sněmovny"
