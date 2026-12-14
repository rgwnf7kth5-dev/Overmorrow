# fr-censure-170-17

- **Claim:** On Wednesday 16 December 2026 at least one motion of censure against Sébastien Lecornu's government receives 170 or more votes in the French National Assembly.
- **Criterion:** YES if, among the motions of censure put to the vote in the Assemblée nationale on Wednesday 16 December 2026 (Europe/Paris, 00:00–23:59), at least one receives 170 or more votes in favour, according to the Assemblée nationale's published vote results (or LCP / AFP reporting them). NO if every motion voted that day receives 169 votes or fewer, or if no motion of censure is put to the vote on that day. If the results have not yet been published, the claim stays pending, not NO.
- **Event window:** 2026-12-16T00:00+01:00 to 2026-12-16T23:59+01:00 (Europe/Paris); motions expected in the 09:00 sitting.
- **Evidence time:** scrutin pages on assemblee-nationale.fr and LCP report the same day, expected by about 14:00 Paris (on Mon 14 Dec LCP published the first two counts at 11:54).
- **Resolves by:** 2026-12-18T05:00+01:00.
- **Written:** 2026-12-14T18:05Z. Read times in UTC.

## Schedule
- LCP, "Budget 2027: entre 49.3 et motions de censure, quel calendrier…" — https://lcp.fr/actualites/budget-2027-entre-493-et-motions-de-censure-quel-calendrier-pour-la-fin-de-la-sequence (published 2026-12-14 10:39 +01:00, read 2026-12-14T17:57Z): "Parce que le vote d'une motion de censure ne peut pas avoir lieu moins de 48 heures après le dépôt de celle-ci, la séquence budgetaire reprendra mercredi matin. Il s'agira de débattre des nouvelles motions de censure (on ne sait pas encore exactement combien il y en aura) sur le budget de la Sécurité sociale et sur celui de l'Etat. Cette fois, si les motions sont rejetées, les deux textes seront considérés comme adoptés en nouvelle lecture". Senate then takes both texts "mercredi, à partir de 16h30"; final 49.3s and last motions on Friday 18 Dec.
- Toute l'Europe — https://www.touteleurope.eu/vie-politique-des-etats-membres/budget-2027-sebastien-lecornu-surmonte-quatre-nouvelles-motions-de-censure-et-declenche-deux-nouveaux-49-3/ (published 2026-12-14T17:04Z, read 2026-12-14T17:58Z): after the 49.3s on PLFSS ("partie dépenses et l'ensemble") and, "en début d'après-midi", on the PLF, "Les groupes de gauche n'ont pas tardé à répliquer en déposant, comme la semaine dernière, quatre nouvelles motions de censure. Celles-ci devraient être examinées mercredi 16 décembre."
- Assembly daily agenda for Wed 16 Dec (ICS, DTSTAMP 2026-12-14T16:57:30Z) — https://www2.assemblee-nationale.fr/agendas/ics/2026-12-16/journalier (read 2026-12-14T17:57Z; read.mjs refuses calendar files, so the ICS was downloaded read-only with curl): "Première séance publique (e)" 08:00Z = **09:00 Paris**: "Suite de la discussion, en nouvelle lecture, du projet de loi de financement de la sécurité sociale (PLFSS) pour 2027 / Suite de la nouvelle lecture du projet de loi de finances pour 2027". The motions themselves are NOT yet itemised in the agenda (on 12 Dec the Monday agenda listed each motion by mover); 15:00 Paris sitting: Questions au Gouvernement, then other bills; 21:30 sitting: other bills. Committees (defence, foreign affairs, culture, law, sustainable development) also meet at 09:00.
- So: the slot (Wednesday morning, 09:00 sitting) is reported by LCP and Toute l'Europe and matches the agenda's 09:00 budget sitting; the number of motions (four per Toute l'Europe; "on ne sait pas encore" per LCP at 10:39) and their movers are not yet on an official page. The Assembly's motions list (https://www.assemblee-nationale.fr/dyn/engagements_responsabilite-motions_censures/motions-de-censure, read 2026-12-14T17:58Z) has not been updated for this legislature's 2026 49.3 motions, so no filing record was read.

## Facts
- Monday 14 Dec, official counts — Assembly scrutins list https://www.assemblee-nationale.fr/dyn/17/scrutins?typeDeVote=MOC (read 2026-12-14T17:57Z): n°10421 motion "Mme Cyrielle Chatelain, Mme Mathilde Panot, M. Stéphane Peu et 115 députés" "Pour l'adoption : 130"; n°10422 "M. Boris Vallaud et 60 députés" "Pour l'adoption : 172"; n°10423 "Mme Mathilde Panot, Mme Cyrielle Chatelain, M. Stéphane Peu et 113 députés" "125"; n°10424 "M. Boris Vallaud et 60 députés" "166"; all "L'Assemblée nationale n'a pas adopté". All four in the "Première séance du lundi 14 décembre 2026".
- Group breakdowns (scrutin pages https://www.assemblee-nationale.fr/dyn/17/scrutins/10421 … /10424, read 2026-12-14T17:57–17:58Z), "Pour" only; no vote for from RN, EPR, DR, Dem, HOR, UDR:
  - 10421 (Eco–LFI–GDR, PLFSS recettes) 130 = LFI 70, SOC 6, ECOS 38, LIOT 1, GDR 14, NI 1.
  - 10422 (PS, PLFSS recettes) **172** = LFI 69, SOC 50, ECOS 37, LIOT 1, GDR 14, NI 1.
  - 10423 (LFI–Eco–GDR, PLF recettes) 125 = LFI 70, SOC 7, ECOS 36, LIOT 1, GDR 11.
  - 10424 (PS, PLF recettes) **166** = LFI 70, SOC 48, ECOS 34, LIOT 1, GDR 12, NI 1.
- Group sizes on the same pages: RN 120, EPR 89, LFI-NFP 70, Socialistes 67, DR 47, ECOS 39, Dem 37, HOR 35, LIOT 24, GDR 17, UDR 17, NI 12 (= 574; LCP 9 Dec: 574 seats filled, majority 288). Four left groups = 193.
- So the PS does vote censure — it votes its own (Vallaud) motions: 53 of 67 on Fri 11 Dec (scrutin 10420), 50 and 48 on Mon 14 Dec; and only 5–7 PS vote the LFI–Eco–GDR motions. LFI voted the PS motions fully on Monday (69 and 70 of 70), unlike Friday (66). Eco and GDR fell on the PLF pair (ECOS 37→34, GDR 14→12).
- LCP, "les quatre motions de censure de gauche repoussées…" — https://lcp.fr/actualites/budget-2027-les-quatre-motions-de-censure-de-gauche-repoussees-deux-nouveaux-493 (published 2026-12-14 11:54, updated 14:53 +01:00, read 2026-12-14T17:57Z): "deux à l'initiative des députés insoumis, écologistes et communistes ; deux autres déposées par le groupe Socialistes"; RN's Joëlle Mélin: "Comme vous avez fini par céder sur nos lignes rouges en matière de Sécurité sociale, nous ne voterons pas la censure de cette deuxième partie du budget"; Tanguy (RN) on the PLF: "un mauvais budget que pas de budget du tout"; Lecornu attacked the "bal des faux-culs" and the LFI–Ecologist electoral deal "validé ce week-end par les adhérents du parti de Marine Tondelier". New 49.3 on PLFSS part three (dépenses), then on PLF part two (dépenses).
- Who files Wednesday's motions: Toute l'Europe (above) says "comme la semaine dernière, quatre nouvelles motions", i.e. by implication the same pattern (two Eco/LFI/GDR, two PS); LCP 14 Dec 10:39 had predicted "la gauche devrait alors déposer de nouvelles motions". No page read names the movers of the new motions.
- RN line for Wednesday: Tanguy 11 Dec (LCP https://lcp.fr/actualites/budget-de-l-etat-pas-de-raison-de-censurer-annonce-le-depute-jean-philippe-tanguy-rn, read for the 15 Dec dossier): "nous ne censurerons pas Sébastien Lecornu"; Mélin 14 Dec as above. No sign of a change found.
- PS line: no page found announcing a PS abstention or a change after concessions (2 web searches 14 Dec, LCP news list read 2026-12-14T17:57Z). The six PS/Place publique deputies who neither signed nor voted on 11 Dec (Guedj, Hollande, Houlié, Pantel, Potier, Rousseau — nosparlementaires.fr 12 Dec, in the 15 Dec dossier) cap PS at about 61 (each PS motion is "Vallaud et 60 députés").
- Earlier this sequence: Fri 11 Dec (PLFSS part 1) LFI–Eco–GDR 125, PS 172 (scrutins 10419/10420; LFI 66, SOC 53, ECOS 38, GDR 14, NI 1 on the PS motion).

## Vote arithmetic (facts only)
- Left maximum without RN: 193 (+ LIOT 1 + NI 1 who voted on Monday) = about 195; realistic PS ceiling about 61 → about 189.
- Monday's 172 = 70 LFI-ish full turnout + 50 PS; 166 = 48 PS and lower Eco/GDR turnout. 170 needs, e.g., LFI 70 + ECOS 37 + GDR 14 + LIOT/NI 2 = 123, plus 47 PS; or with Monday-PLF Eco/GDR turnout (34+12), 50 PS.
- Adoption needs 288; without RN's 120, no left motion can reach it.
- Tallies of the PS motions this sequence: 172 (11 Dec, PLFSS), 172 (14 Dec, PLFSS), 166 (14 Dec, PLF). Wednesday is expected to carry one PS motion on each text again (Toute l'Europe: "comme la semaine dernière"; not confirmed on an official page).

## Base rate
Vote days in this budget sequence (Lecornu II, Dec 2026), best motion of the day:
| Date | Motions | Best | ≥170 |
|---|---|---|---|
| Fri 11 Dec | 125 / 172 | 172 (PS) | yes |
| Mon 14 Dec | 130 / 172 / 125 / 166 | 172 (PS) | yes |
- hint (n = 2): 2 of 2 vote days with best motion ≥170 (both exactly 172); per PS motion 2 of 3 ≥170 (172, 172, 166).
- hint (n = 4): PS-tabled motion days with RN not voting (19 Feb 2025: 181; 1 Jul 2025: 189; 11 Dec 2026: 172; 14 Dec 2026: 172) — 4 of 4 ≥170 (earlier two from Wikipedia tables via dossier fr-censure-main-12).
- Wider class (n = 11): highest left-motion tally on a day RN did not vote the left motion, Bayrou + Lecornu II (131, 128, 115, 121, 181, 116, 189, 108, 132, 172, 172; from data/dossiers/2026-12-15/fr-censure-votes-15.md plus 14 Dec): ≥170 in 4 of 11. Difference: all 7 below 170 were days without a PS-tabled motion; Wednesday is expected to have PS motions, so the hint class is closer.
- Drift note: in serial 49.3 motions on PLF 2026 the left-led tally fell 269 → 267 → 260 (Jan–Feb 2026, dossier fr-censure-votes-15); this sequence's PS tallies 172 → 172/166.
- pipeline/reference-classes.json has no tally class for censure motions (as recorded in the 15 Dec forecast record).

## Case record
## Case record: fr-budget-2027
Earlier claims of this running story in our editions, oldest first (11; 1 still pending). Outcomes are from data/resolutions.
- edition 2026-11-19 (events of 2026-11-18), fr-plfss-19: Senate adopts PLFSS with 185+ votes — happened
- edition 2026-11-25 (events of 2026-11-24), eu-dbp-25: Brussels clears France's 2027 budget plan — happened
- edition 2026-11-27 (events of 2026-11-26), fr-plfss-27: French joint committee on PLFSS fails — happened
- edition 2026-12-09 (events of 2026-12-08), fr-plfss-493-9: Lecornu uses 49.3 on the social-security budget on Tuesday — happened
- edition 2026-12-09 (events of 2026-12-08), fr-plfss-censure-motion-9: Censure motion tabled the same day — happened
- edition 2026-12-10 (events of 2026-12-09), fr-senate-plf-against-10: At least 109 senators vote against — happened
- edition 2026-12-10 (events of 2026-12-09), fr-senate-plf-votes-10: Senate passes 2027 budget with 187+ votes — happened
- edition 2026-12-12 (events of 2026-12-11), fr-493-plf-12: Government invokes 49.3 on the 2027 state budget on Friday — happened
- edition 2026-12-12 (events of 2026-12-11), fr-censure-lfi-12: LFI-Green-Communist censure motion gets at least 150 votes — did not happen
- edition 2026-12-12 (events of 2026-12-11), fr-censure-main-12: Lecornu survives both censure votes; PS motion gets 175+ votes — did not happen
- edition 2026-12-15 (events of 2026-12-14), fr-censure-votes-15: Best-supported censure motion on Monday gets 170+ votes — pending

(Key used: fr-budget-2027. Facts read today settle the pending one: Monday's best motion got 172, scrutin 10422.)

## Schedule slip
- Class other-scheduled: `node scripts/refdata/slip.mjs other-scheduled` (run 2026-12-14T17:58Z) → prior 0.07, own 15/201, rate 0.074 [estimate].
- The 48-hour rule after Monday's filings (PLFSS 49.3 late morning, PLF 49.3 early afternoon) makes Wednesday morning the earliest slot; the government needs Wednesday so the Senate can sit from 16:30 the same day and final adoption can be on Friday 18 Dec. Motions not yet itemised in the official agenda (ICS stamped 14 Dec 16:57Z). A motion can be withdrawn by its signatories (none announced). Votes after 09:00 leave the rest of the day as margin.

## Risks
- PS turnout: 53 → 50 → 48 over three PS motions; a further dip of 2–3 PS on a Wednesday morning (committees meet at the same hour; last week before the Christmas break) takes the best tally under 170.
- Eco/GDR turnout fell on the PLF pair (ECOS 34, GDR 12); if both Wednesday pairs look like Monday's PLF pair, the best tally sits around 166.
- If the left files a single joint motion per text, or the PS does not file, the tally structure changes (a joint motion could draw the whole left, as in Dec 2024; a PS non-filing would leave only LFI–Eco–GDR motions at 125–130 → NO).
- RN reversal (not signalled) would push a tally far above 170 (YES).
- Agenda slip to Thursday or later → NO under the criterion.

## Sources
- https://lcp.fr/actualites/budget-2027-entre-493-et-motions-de-censure-quel-calendrier-pour-la-fin-de-la-sequence
- https://lcp.fr/actualites/budget-2027-les-quatre-motions-de-censure-de-gauche-repoussees-deux-nouveaux-493
- https://lcp.fr/actualites (news list)
- https://www.touteleurope.eu/vie-politique-des-etats-membres/budget-2027-sebastien-lecornu-surmonte-quatre-nouvelles-motions-de-censure-et-declenche-deux-nouveaux-49-3/
- https://www.touteleurope.eu (front page links)
- https://www2.assemblee-nationale.fr/agendas/ics/2026-12-16/journalier
- https://www.assemblee-nationale.fr/dyn/17/scrutins?typeDeVote=MOC
- https://www.assemblee-nationale.fr/dyn/17/scrutins/10421, /10422, /10423, /10424
- https://www.assemblee-nationale.fr/dyn/engagements_responsabilite-motions_censures/motions-de-censure
- data/dossiers/2026-12-15/fr-censure-votes-15.md (earlier tallies, group sizes, PS non-voters)
- 2 WebSearches (14 Dec): results were older LCP/Public Sénat items on the 11 Dec votes; nothing on Wednesday's movers.
