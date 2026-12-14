# cz-us-poze-16

- **Claim (draft):** On Tuesday 15 December 2026 the Czech Constitutional Court's Third Senate grants, at least in part, Lenzing Biocel Paskov's constitutional complaint (III. ÚS 1959/25) against the Supreme Court and lower-court rulings that made it pay 2013 renewable-energy (POZE) charges to ČEZ Distribuce.
- **Criterion (draft):** YES if the judgment (nález) in III. ÚS 1959/25 announced on 15 Dec 2026 (between 00:00 and 23:59 Europe/Prague) grants the complaint in whole or in part (annuls at least one of the contested decisions or declares a violation of a constitutional right). NO if the Court dismisses (zamítá) or rejects (odmítá) the complaint in full on that day, or if no decision is announced that day (announcement postponed). Sources: the Court's press release / usoud.cz "Aktuálně", NALUS, or ČTK. If announced but not yet readable, pending, not NO.
- **Deadline:** event window 2026-12-15T00:00+01:00 to 2026-12-15T23:59+01:00; public announcement 10:30–11:00; resolves by 2026-12-17T05:00+01:00.
- **Written:** 2026-12-14T05:15+01:00. Read times UTC.

## Schedule
- ÚS weekly overview, week 51 — https://www.usoud.cz/aktualne/prehled-jednani-ustavniho-soudu-pro-51-kalendarni-tyden-roku-2026 (published 11 Dec 2026, read 2026-12-14T04:08:22Z): "III. senát - veřejné vyhlášení nálezu od: 15.12.2026 10:30 do: 15.12.2026 11:00 … Spisová značka: III. ÚS 1959/25 … Soudce zpravodaj: doc. JUDr. Jan Svatoň CSc."; contested acts: "usnesení Nejvyššího soudu ze dne 15. dubna 2025 č. j. 28 Cdo 315/2025-360, rozsudku Krajského soudu v Ústí nad Labem ze dne 6. června 2024 … a rozsudku Okresního soudu v Děčíně ze dne 15. června 2022"; "Označení navrhovatelů: Lenzing Biocel Paskov, a. s."
- usoud.cz homepage (read 2026-12-14T04:10Z): "15. prosince 2026 10:30 - 11:00 … III. senát - veřejné vyhlášení nálezu".

## Facts
- Same overview: dispute over 1 Jan – 1 Oct 2013 "složka POZE" and 2 Oct – 31 Dec 2013 "příspěvek POZE"; ČEZ Distribuce billed POZE "i za elektřinu, kterou stěžovatelka sama vyrobila a sama také spotřebovala", including VAT; for the second period the company argues it should have paid "pouze ve výši 495 Kč/MWh, nikoliv ve výši 583 Kč/MWh, jak jej účtovala vedlejší účastnice podle vlastního (neaktualizovaného) cenového rozhodnutí č. 5/2012".
- Same overview: the complainant says the Supreme Court dealt unconstitutionally with its request to refer preliminary questions to the CJEU, and points to "nález ze dne 22. 4. 2026 sp. zn. III. ÚS 643/24 Liberty Ostrava", under which "postup soudů, které postup Energetického regulačního úřadu podle cenového rozhodnutí rozporného se zákonem aprobovaly, neústavní" — same senate number (III), recent precedent on the second-period issue.
- The form "veřejné vyhlášení nálezu": the senate decides by nález (judgment) rather than by usnesení (resolution) — weak complaints are rejected by resolution without public announcement.
- Earlier ÚS week 50 example of the same form: on 8 Dec a senate nález sent a restitution claim back to the general courts (https://www.usoud.cz/aktualne/obecne-soudy-se-musi-znovu-zabyvat-restitucnim-narokem-rimskokatolicke-farnosti-prelatury-cesky-krumlov-na-lesni-pozemky-v-jiznich-cechach, listed on usoud.cz/aktualne read 2026-12-14T04:10Z).

## Base rate
- Class: Constitutional Court senate judgments (nálezy) granting the complaint at least in part. Rate 0.93, n = 1,047 (2016–2020); 2003–2020: 3,251 of 3,644 = 0.892. Source: ÚS "Podrobné grafy a statistiky do roku 2020" https://www.usoud.cz/fileadmin/user_upload/ustavni_soud_www/Statistika/Podrobne_grafy_a_statistiky_do_roku_2020.pdf, as recorded in data/dossiers/2026-11-25/cz-us-cro-25.md and data/dossiers/2026-12-09/cz-us-krumlov-9.md (not re-read today).
- Own class cz-us-cro-own: yes 2 / no 0 (pipeline/reference-classes.json).
- Adjustment down slightly: several separate arguments (first period own-consumption, VAT, CJEU referral, second-period rate); a partial grant on one suffices; but zamítavé nálezy do occur (~7–11 %).

## Case record
No earlier claim of this case in our editions.

## Schedule slip
- `node scripts/refdata/slip.mjs` cz-court-ruling: prior 0.12, own 0/10, rate 0.045 [estimate] (run 2026-12-14T04:09Z). Announcements of nálezy are rarely postponed.

## Risks
- Zamítavý nález (dismissal on the merits) possible — e.g. if the Court finds the 2013 POZE scheme and VAT treatment constitutionally fine and Liberty Ostrava distinguishable.
- Press release may come only in the afternoon; NALUS later.
- Low news salience; ČTK may not report — usoud.cz press release is the main source.
