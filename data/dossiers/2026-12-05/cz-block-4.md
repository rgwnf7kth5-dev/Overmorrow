# cz-block-4
(Replacement proposed for cz-nku-4, whose event has moved to the 9 Dec extraordinary sitting; see cz-nku-4.md. Facts shared with cz-ukr-4.md are summarised here with their sources.)
- **Claim:** On Friday 4 December 2026 the Chamber of Deputies passes at least two bills in the third reading.
- **Criterion:** YES if, between 00:00 and 23:59 on Fri 4 Dec 2026 (Europe/Prague), the Chamber of Deputies adopts final votes of approval (závěrečné hlasování, "souhlas s návrhem zákona") on at least two different bills (sněmovní tisky), with the majority each requires, as shown by the psp.cz roll-call record for that day, or ČTK/ČT24 if psp.cz is unreachable. Any bill counts, whether from the Friday block (items 138, 134, 144, 145, 146, 139, 143, 136, 141 of the 37th sitting) or not. NO if fewer than two such final votes are adopted that day. A late psp.cz publication leaves the claim pending, not NO.
- **Event window:** 2026-12-04T00:00:00+01:00 to 2026-12-04T23:59:00+01:00 (Europe/Prague); block starts 09:00.
- **Deadline for evidence:** 2026-12-04T23:59:00+01:00; resolves by 2026-12-05T05:00:00+01:00.
- **Written at:** 2026-12-02T18:35Z

## Schedule
- Friday day order of the 37th sitting "138, 134, 144, 145, 146, 139, 143, 136, 141", all marked "(lze projednávat)" — desk snapshot of https://www.psp.cz/schuze/10/37 (data/psp/meetings/10-37.json, observed 2026-12-02T17:00:15+01:00). Item 1 = print 213 (Ukrainian temporary protection, 2 registered speakers); item 2 = print 46 (international judicial cooperation in criminal matters, government bill, 1 registered speaker); item 3 = print 115 (coalition MPs' Criminal Code / victims amendment, 2); item 4 = print 173 (Criminal Code, animal cruelty, 3); item 5 = print 174 (Animal Protection Act, 3); item 6 = print 222 (internal-market emergencies); item 7 = print 47 (NKÚ constitutional amendment); item 8 = print 143 (capital market); item 9 = print 285 (pension savings).
- Slot votes on 1 Dec (data/psp/votes/2026-12-01.json, votes 231–239): item 1 129–0; item 2 167–0; item 3 107–26; item 4 113–26; item 5 116–23; item 6 150–0; item 7 92–3; item 8 164–0; item 9 138–0 (172 present).
- Items 7 and 9 (prints 47, 285) are also on the agenda of the extraordinary sitting called for Wed 9 Dec — ČTK https://www.ceskenoviny.cz/zpravy/ke-schvalovani-snizeni-podpor-v-nezamestnanosti-se-poslanci-sejdou-pristi-stredu/2909935 (published 2026-12-02 18:45, read 2026-12-02T17:57:24Z).

## Facts
- Last Friday block (27 Nov): agenda motions 10:37–10:46; first item (print 311, ~30 amendments) voted 13:41–14:05 after a 151–0 vote at 13:57 to continue past 14:00; final passage 89–41 at 14:05; nothing else passed that day — data/psp/votes/2026-11-27.json (complete), https://www.psp.cz/sqw/hlasy.sqw?G=89237. Result: 1 bill.
- Friday 6 Nov (34th sitting): no bill passed in third reading; the Ukrainian-refugee and NKÚ bills were postponed — ČT24 https://ct24.ceskatelevize.cz/clanek/domaci/poslanci-by-meli-schvalovat-zprisneni-podminek-docasne-ochrany-ukrajincu-379335 (published 2026-11-06T04:45+01:00, modified 16:01, read 2026-12-02T17:53:46Z); our resolution cz-chamber-any-1 (data/resolutions/2026-11-07.json). Result: 0 bills.
- Wednesday 2 Dec (third-reading day): pension bill passed at 12:18 (96–64) after a 09:04 sitting-hours vote and a 09:13 agenda vote; budget third reading continued into the evening — data/psp/votes/2026-12-02.json; ČT24 https://ct24.ceskatelevize.cz/clanek/ekonomika/snemovna-schvaluje-statni-rozpocet-380140 (modified 2026-12-02T18:30:57+01:00, read 2026-12-02T18:01:05Z) "K hlasování se poslanci zřejmě dostanou až ve večerních hodinách." Budget not yet voted at that read.
- Friday sittings end at 14:00 unless the Chamber votes to continue (Echo24, 3 Nov, via data/dossiers/2026-11-07/cz-chamber-any-1.md, desk; vote 198 of 27 Nov). § 54(4): Wednesday and Friday are the third-reading days (same desk dossier).
- Coalition 108 of 200 (107 club members + Pražák; desk via data/dossiers/2026-12-04/cz-budget-3.md); simple majority of those present passes ordinary bills; contested votes adopted 0.984 this term (cz-chamber.json, n = 497).
- Opposition posture: ODS's Benda (27 Nov) says the Chamber will not work normally until the ČT/ČRo fee bill is withdrawn (ČTK 2907416, desk via data/dossiers/2026-12-04/cz-chamber38-3.md); yet ODS and STAN voted to fix print 213 first (vote 231), and items 2, 6, 8, 9 got unanimous slot votes.
- Print 213 slipped once already (6 Nov) — see cz-ukr-4.md.

## Base rate
- Hint (n = 2): bills passed on this term's Friday third-reading days — 27 Nov: 1; 6 Nov: 0 → at least two on 0 of 2.
- Wider class: this term's third-reading days (Wed/Fri) with snapshot roll calls: 25 Nov (Wed), 27 Nov (Fri), 2 Dec (Wed, budget pending) — counts of final passages not computed for 25 Nov here; no class of ≥10 days found in pipeline/reference-data (cz-chamber.json counts per meeting, not per day). 9th term fixed-slot bill items dealt with at the meeting 262/355 (0.738) — differs: per meeting, not per day.
- Own: cz-chamber-any-1 ("Chamber passes a bill on Friday", 6 Nov) — no.

## Case record
## Case record: cz-chamber-obstruction
Earlier claims of this running story in our editions, oldest first (6; 0 still pending). Outcomes are from data/resolutions.
- edition 2026-11-06 (events of 2026-11-05), cz-chamber-pass-2: Chamber passes state-insured payments — happened
- edition 2026-11-07 (events of 2026-11-06), cz-animal-pass-1: Chamber passes tougher penalties for animal cruelty — did not happen (the event did not take place in the window)
- edition 2026-11-07 (events of 2026-11-06), cz-boards-pass-1: Chamber passes quotas for women on company boards — did not happen (the event did not take place in the window)
- edition 2026-11-07 (events of 2026-11-06), cz-chamber-any-1: Chamber passes a bill on Friday — did not happen (the event did not take place in the window)
- edition 2026-11-07 (events of 2026-11-06), cz-conflict-first-1: Chamber sends conflict-of-interest bill to committee — did not happen (the event did not take place in the window)
- edition 2026-11-07 (events of 2026-11-06), cz-maintenance-pass-2: Chamber passes wider offence of non-payment of child maintenance — did not happen (the event did not take place in the window)

(`node scripts/case-ledger.mjs cz-chamber-obstruction --before 2026-12-05 --series cz-block-4`, run 2026-12-02T18:30Z.) No earlier claim in the cz-block series; cz-chamber-any-1 asked the related question "at least one bill passed on Friday" (6 Nov: no).

## Schedule slip
- `node scripts/refdata/slip.mjs` (run 2026-12-02T17:55:32Z): `cz-chamber-fixed-slot  0.33  0/2  0.314 [data]`; `cz-chamber-gov-bill-reading  0.60  6/9  0.615 [data]`.
- Signs of a move: the coalition already parked items 7 and 9 for 9 Dec; Friday ends at 14:00 by default; a late Wednesday budget night.

## Risks
- Print 213 debate fills the morning (as print 311 did on 27 Nov) and the coalition extends only to finish item 1 → one bill → NO.
- Opening agenda motions and club recesses eat 1–2 hours.
- YES path: print 213 passes by midday and print 46 (uncontroversial, 167–0 slot, 1 speaker) follows; or the Chamber votes to sit past 14:00 for items 2–3.
- Resolution: psp.cz unreachable; ČTK/ČT24 list Friday passages.

## Sources
- data/psp/latest.json; data/psp/meetings/10-37.json; data/psp/votes/2026-11-27.json, 2026-12-01.json, 2026-12-02.json (desk snapshot, observed 2026-12-02T17:00:15+01:00); pipeline/reference-data/cz-chamber.json
- https://www.ceskenoviny.cz/zpravy/ke-schvalovani-snizeni-podpor-v-nezamestnanosti-se-poslanci-sejdou-pristi-stredu/2909935 (read 2026-12-02T17:57:24Z)
- https://ct24.ceskatelevize.cz/clanek/domaci/poslanci-by-meli-schvalovat-zprisneni-podminek-docasne-ochrany-ukrajincu-379335 (read 2026-12-02T17:53:46Z)
- https://ct24.ceskatelevize.cz/clanek/ekonomika/snemovna-schvaluje-statni-rozpocet-380140 (read 2026-12-02T18:01:05Z)
- Desk dossiers cited above.

## Unreachable
- psp.cz (connection reset, exit 3, 2026-12-02T17:52Z)
