# cz-brno-budget-16

- **Claim (draft):** On Tuesday 15 December 2026 the Brno city assembly approves the city's 2027 budget with at least 40 votes in favour.
- **Criterion (draft):** YES if, between 00:00 and 23:59 Europe/Prague on 15 Dec 2026, the Zastupitelstvo města Brna adopts the 2027 budget of the city of Brno (rozpočet statutárního města Brna na rok 2027, in the proposed or an amended form) with at least 40 votes in favour, per the assembly's resolution/vote record on brno.cz, the city's press release, or ČTK/Brněnský deník. NO if the budget is not adopted in the window (not voted, rejected, session adjourned) or is adopted with fewer than 40 votes. If adopted but the vote count cannot yet be read, pending, not NO.
- **Deadline:** event window 2026-12-15T00:00+01:00 to 2026-12-15T23:59+01:00; resolves by 2026-12-17T05:00+01:00.
- **Written:** 2026-12-14T05:15+01:00. Read times UTC.

## Schedule
- brno.cz — https://www.brno.cz/zastupitelstvo-mesta-brna (read 2026-12-14T04:10:31Z): "Zastupitelstvo města Brna Nejbližší zasedání 15. 12. 2026 Stáhnout program Zobrazit materiály"; last session "ZMB Z10/01 3. listopadu 2026" (no session in between).
- ČTK — https://www.ceskenoviny.cz/zpravy/2906621 (published 2026-11-25 15:44, read 2026-12-14T04:08:29Z): "Zastupitelé budou rozpočet schvalovat 15. prosince."

## Facts
- Same ČTK article: draft 2027 budget "počítá s příjmy 23,1 miliardy korun a výdaji přes 27 miliard korun"; 2026 budget had revenue 21.3bn and spending 25.7bn; mayor Jakub Hruška (KDU-ČSL): "Ponecháváme 600 milionů korun v rezervě"; city plans a CZK 4.9bn loan for capital spending, capital share "více než 32 procent"; investments: Komín tram depot, Anthropos sports area, Janáček cultural centre, flood protection; 1.8bn for water infrastructure; districts get 267m more; whole statutory city incl. 29 districts: revenue almost 24.6bn, spending over 29bn.
- ČTK — https://www.ceskenoviny.cz/zpravy/v-brne-stred-vznikne-koalice-bez-ano-a-spd-starostou-ma-byt-lidovec-chvatal/2887417 (published 2026-10-23 11:19, read 2026-12-14T04:10:24Z): five-group coalition (Lidovci a STAN; ODS, TOP 09 a nezávislí; Zelené Brno; Piráti a Fakt Brno TU!; Za Lužánky) "V zastupitelstvu o 55 členech budou mít 44 hlasů. V opozici bude hnutí ANO s 11 mandáty."
- ČTK — https://www.ceskenoviny.cz/zpravy/2896465 (published 2026-11-03 10:22, read 2026-12-14T04:10:25Z): Hruška elected mayor with "hlasy 44 z 54 přítomných. Deset přítomných zastupitelů opozičního hnutí ANO hlasovalo proti návrhu."
- This is the new coalition's first budget.

## Base rate
- Slip: `node scripts/refdata/slip.mjs` other-scheduled rate 0.074 [estimate] (run 2026-12-14T04:09Z).
- Class (pipeline/reference-classes.json) parliament-final-vote-on-budget-bill: base rate 0.85, own record 5/0 — nearest available; a 44/55 municipal majority is far safer than the minority/split-coalition parliaments in that class.
- Threshold 40 = coalition 44 minus 4 absences/defections; at the inaugural session the coalition delivered all 44.

## Case record
No earlier claim of this case in our editions (only cz-brno-pisarecke-tunnels, a different story).

## Schedule slip
- Session confirmed on brno.cz; budget sessions of Czech city assemblies are rarely postponed. Long agendas can push the budget late in the day but sessions normally finish the same day.

## Risks
- Absences: if more than 4 coalition members are absent and ANO votes against/abstains, the count falls below 40 even though the budget passes.
- ANO may vote for (raising the count) — no stance found.
- Vote count may not appear in press reports; brno.cz publishes resolutions/vote records with delay.
