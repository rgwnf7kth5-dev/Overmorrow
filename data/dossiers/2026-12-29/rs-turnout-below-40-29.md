# rs-turnout-below-40-29 (derived from rs-turnout-rik-29)

- **Claim (yes/no, derived):** Turnout in Serbia's presidential election of 27 December 2026 is below 40%, according to the Republic Electoral Commission's preliminary results.
- **Criterion:** YES if the value that settles rs-turnout-rik-29 is below 40.00%: that is, if the turnout that the Republic Electoral Commission (RIK) states in its preliminary results of the presidential election held on 27 December 2026 is below 40.00%. Turnout is the number of voters who turned out divided by the number of registered voters at the polling stations processed, as RIK prints it; if RIK gives only the two counts, their ratio rounded to two decimals. The deciding publication is the latest preliminary results of the Republic Electoral Commission (RIK) published on rik.parlament.gov.rs or announced at a RIK session or press conference by 23:59 Belgrade time on Monday 28 December 2026, provided they cover at least 90% of the polling stations (8,307 in all); if the results published by then cover fewer than 90%, the first RIK results published afterwards that cover at least 90%; if there are none by 05:00 CET on 30 December 2026, the latest RIK results published by then. Turnout readings given during voting day (by RIK, CRTA or anyone else) and observers' estimates do not count. Where reports of the same release differ, the order is: RIK's own site or session report first, then srbija.gov.rs, then N1, RTS, Beta, Tanjug, B92, Novosti in that order. NO if the stated turnout is 40.00% or more, or if the election is not held on 27 December 2026. If the vote is held but RIK has published no results by 05:00 CET on 30 December 2026, the claim stays pending.
- **Derivation:** from rs-turnout-rik-29, event "<", x = 40.
- **Event window:** the vote, 2026-12-27T07:00+01:00 to 2026-12-27T20:00+01:00 (Europe/Belgrade). Deciding publication by 2026-12-28 23:59 Europe/Belgrade.
- **Deadline (resolves by):** 2026-12-30T05:00:00+01:00
- **Written:** 2026-12-26T19:15:00+01:00. Case key: rs-presidential-election-2026. Slip class: election-held.
- Frozen at about 05:30 CET on Sunday 27 December, before the polls open.

## Threshold
- 40% is the round number next to the only poll (40.1%) and the line a reader asks about: whether fewer than two in five registered voters chose the president. It lies 0.1 point, 0.02 of a scale (5.0), below the reference value of the main claim, so the claim is close to an even question by construction; it is derived from the main claim's distribution and not forecast separately.
- 40% of the 6,448,150 registered voters is 2,579,260 voters (arithmetic).

## Schedule
- As for the main claim (data/dossiers/2026-12-29/rs-turnout-rik-29.md): polls 07:00–20:00 on Sunday 27 December — https://www.021.rs/info/srbija/465812/srbija-od-ponoci-u-izbornoj-tisini-tri-kandidata-na-listicu-glasanje-u-nedelju-od-7-do-20-sati (published 2026-12-24T22:45+01:00, read 2026-12-26T18:03:38Z) "glasanje u nedelju od 7 do 20 sati"; RIK set the final register at its 101st session on 25 December — https://www.rik.parlament.gov.rs/vest/924953/101-sednica-republicke-izborne-komisije.php (read 2026-12-26T18:02:53Z) "је 6.448.150"; RIK's counts with a turnout figure are expected through Sunday night and Monday morning and the session establishing preliminary results on Monday evening (in October with data as of 20:00; hour not announced).

## Facts
All facts are in data/dossiers/2026-12-29/rs-turnout-rik-29.md. The essentials for this line:
- The only poll (Latenta, fieldwork 8–16 December, n = 2,315) projects 40.1%, about 2.59 million voters, stated margin ±2.8 points (37.3–42.9%) — https://www.b92.net/english/politics/295848/latenta-saicic-wins-election-in-the-first-round/vest (published 2026-12-22T17:17+01:00, read 2026-12-24T17:59:53Z); the turnout of Vučić-list voters in it "was not measured directly but estimated" — https://n1info.rs/vesti/istrazivanje-saicicu-76-odsto-glasova-na-predsednickim-izborima-ali-znatan-pad-izlaznosti/ (published 2026-12-22T11:44+01:00, read 2026-12-24T17:59:54Z) "nije neposredno meren, već je procenjen"
- Vukadinović, 24 December: 2.5 to 2.9 million voters, 38.8–45.0%; the lower end is under the line, the centre (41.9%) above it — https://n1info.rs/vesti/vukadinovic-raste-procenat-podrske-saicicu-opada-izlazak/ (published 2026-12-24T12:59+01:00, read 2026-12-24T18:00:02Z) "između 2,5 i 2,8 ili 2,9 miliona"
- Arithmetic (ours) from RIK's October figures: October's voters other than the Vučić list's 1.73 million number about 2.71 million, 42.1% of the register. Below 40% needs fewer than about 2.15 million of them (79%) to return if a quarter of the Vučić-list voters vote, or fewer than 2.58 million (95%) if none does.
- In October the expectation of about 65% was beaten by 3.8 points (68.84% in RIK's preliminary results).
- Vučić called the lowest possible turnout the party's "first victory" — https://n1info.rs/english/news/vucic-low-turnout-for-presidential-election-will-be-our-first-victory (published 2026-12-11T21:11+01:00, read 2026-12-24T18:04:22Z)
- Sunday's forecast: cloudy, light rain in places, fog warning (RTS, 24 December; cited in the main dossier).

## Base rate
- hint (n = 8): of the eight Serbian national votes whose turnout we could read, two were below 40% (presidential November 2003: 39%; referendum January 2022: 30%); among the seven elections, one. No class of ten or more could be read (see the main dossier). How this case differs: a boycott by the party that took 39% two months earlier, and a vote in the last week of December.

## Our record for this kind of question
### Our record for this kind of question (dossier)
Class election-held: 60 resolved claims in our editions before 2026-12-29; 75% came true.

## Case record: rs-presidential-election-2026
Earlier claims of this running story in our editions, oldest first (4; 3 still pending). Outcomes are from data/resolutions.
- edition 2026-12-07 (events of 2026-12-06), rs-candidates-7: At least four Serbian presidential candidacies filed — happened
- edition 2026-12-27 (events of 2026-12-26), rs-dacic-second-27: Dačić second in Serbia — pending
- edition 2026-12-27 (events of 2026-12-26), rs-saicic-share-27: Saičić's share of the vote in Serbia — pending
- edition 2026-12-27 (events of 2026-12-26), rs-turnout-below-45-27: Serbian turnout below 45% — pending

## Schedule slip
- Class election-held; current rate 0.002 (`node scripts/refdata/slip.mjs election-held`: prior 0.01, own record 0 slipped of 68, estimate). No sign that the vote will move; a late publication leaves the claim pending.

## Reference value and usual surprise
- Reference 40.1% (one poll); scale 5.0 points (our one recorded turnout surprise, 3.84 points on 25 October, times the pooled factor 1.297). The line is 0.1 point under the reference.

## Risks
- A figure within a few tenths of 40.00%: RIK's turnout moved by 0.03–0.11 point between releases in October; the release read is fixed by the criterion (latest preliminary results by Monday 23:59 Belgrade time covering at least 90% of stations).
- "Turned out" against "voted": RIK's turnout uses voters who turned out; ballots cast give a figure about 0.04 point lower.
- Stations processed late (abroad, Kosovo voters, prisons) differ in turnout from the rest; at 97% of stations the effect in October was under 0.1 point.

## Sources
- data/dossiers/2026-12-29/rs-turnout-rik-29.md and every page listed there; the pages cited above.
