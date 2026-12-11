# Red team — edition 2026-12-13 (events of Sat 12 Dec 2026)

Run 2026-12-11, reads 04:03–04:06Z (05:03–05:06 CET). Model: claude-opus-5-5. Web searches: 6 of 6. Pages read with `node scripts/read.mjs` (no WebFetch).
Inputs: data/planning/2026-12-13.json (9 claims), dossiers in this folder, overnight-check.md, counters.txt (counter-arguments by other vendors' models, used as leads only).

Summary: **no new decisive fact on any claim; no claim needs to go back to re-forecasting.** One new rule detail for the three StarDance claims (equal jury marks give equal rank points). It matters but does not settle the outcome. Two text/criterion wording gaps are flagged below. No claim lets an event on Sunday 13 Dec count.

## Fresh checks run this morning
- Senate Daily Press https://www.dailypress.senate.gov/ (modified 2026-12-11T01:13Z, read 04:03Z): no change since the overnight check. Cloture vote on the motion to concur in H.R.1520 is at 11:45 ET Friday. No unanimous-consent time agreement has been posted.
- mv.gov.cz: HTTP 503. obcan.portal.gov.cz: connection reset (exit 3). DIA aktuality (read 04:04Z): no restoration notice; the newest item is still "Momentální nedostupnost Service Desk DIA" (10 Dec). ČT24 front (04:04Z): "Kvůli útoku na weby vnitra jsou nedostupné i stránky policie či Portál občana". The outage is still on.
- Roll Call https://www.rollcall.com/2026/12/10/shutdown-risk-ebbs-as-senate-turns-to-house-passed-funding-bill (from the OpenAI counter): "a final vote could drag into the weekend unless there is unanimous consent". This is already in the dossier.
- skeyes (Belgian ATC) search: no strike day announced for 12 Dec. The results show only the notice (AeroCorner, Travel Tomorrow 25–26 Nov, Pixidia 6 Dec) and an old June 2026 wildcat strike (Brussels Times 2169610, dated 3 Jun 2026). Nothing new.
- Berlin weather: the berlin.de pages the search returned are undated archive items. One is clearly January 2026 ("Freitag, den 9. Januar 2026"), and the other, "Stürmisch und kalt ins Wochenende", has an older ID than that one. The Google counter's "sleet and snow showers on Saturday" could **not** be tied to a current page, so it counts for nothing. The open-meteo API was unreachable (exit 3).
- Puigdemont, StarDance and Portál občana searches turned up only items already in the dossier or older ones (ARA/Diari Més planning pieces; Blesk 4 Dec odds; the 29 Nov–1 Dec restoration).
- ČT voting page https://www.ceskatelevize.cz/vse-o-ct/specialy/stardance-2026/vse-o-hlasovani-stardance/ (read 04:05Z): "V případě rovnosti hodnocení získají příslušné páry stejný počet bodů." **This is new: no dossier line says it.** See the StarDance section.

## Per claim

### us-funding-signed-13 (p 0.94)
- **Most likely reason it is wrong:** no senator has to obstruct anything for this to fail. Without unanimous consent, the 30 post-cloture hours run from about 12:00 ET Friday to about 18:00 ET Saturday. After that come passage, enrolment, signatures from both chambers' presiding officers and delivery to a President who flies to Mar-a-Lago on Saturday. In that case a signature dated Sunday 13 Dec is quite possible. The 4/4 "signed on the expiry Saturday" precedent all involved bills cleared by Friday night or soon after midnight, never late Saturday evening. 0.94 sits above the markets' 0.88–0.915 for "no shutdown" (Kalshi 0.10, Polymarket 0.085 per the overnight check), yet the market question is *easier* to meet than this one. A figure above the market on a stricter question is the weakest point of this claim.
- **New decisive fact:** no. The Senate Daily Press still shows no time agreement (already known overnight).
- Wording: consistent. The window ends 23:59 ET Saturday, and a Sunday signature is explicitly NO. Good.

### us-funding-friday-13 (p 0.38)
- **Most likely reason it is wrong (too high):** the cloture vote only starts at 11:45 ET Friday, and no consent to yield back time has been posted. Even with consent, a final vote around 13:00–15:00 ET still has to be enrolled and signed the same evening, against 0/4 recent close cases. Every agent's upward step rested on the hope of early action (Reuters "could act sooner", Rounds voice vote). That did not happen on Thursday, and the Friday schedule now shows it did not. This argues for the lower end (~0.30).
- **New decisive fact:** no. That the vote is fixed at 11:45 was in the overnight check, not in the agents' dossier, but it confirms rather than changes the picture.
- Wording: consistent. Text says "before funding lapses at midnight", and the criterion says "day of signing is Friday 11 Dec".

### es-puigdemont-return-13 (p 0.96)
- **Most likely reason it is wrong:** a short-notice skeyes stoppage grounding the 09:00 Brussels flight. The notice runs 9 Dec–9 Jan, a strike can be called less than two days ahead, and the 23 Nov strike closed Belgian airspace 07:00–21:00. Any later same-day arrival still counts, but only if the Parliament reception moves too. A further risk is reports that say he was "received by Rull at the entrance" without stating explicitly that he was inside.
- **New decisive fact:** no. No strike day has been announced as of this morning's search.
- Wording: text says "enters"; criterion says "is inside". The same in practice. The window is Saturday only. Good.

### es-puigdemont-crowd-13 (p 0.49)
- **Most likely reason it is wrong (toward NO):** the Guàrdia Urbana's only reference count is 3,500 (Aug 2024), and its counts run far below the organisers'. Reaching 10,000 needs roughly a tripling, from a December, demobilised movement. Many in the crowd may also follow him along a moving route (Estació de França → Ciutadella), which tends to yield a lower static count. The forecast's median of ~10,000 is not anchored by any published estimate.
- **New decisive fact:** no.
- Wording: the text says "gather … around the Parliament", while the criterion also counts the march from Estació de França. That is a slight widening, harmless in direction. The 72-hour void rule allows a figure published on Sunday about Saturday's event. That is not a D+2 *event*, so it is acceptable.

### de-afd-protest-13 (p 0.72)
- **Most likely reason it is wrong:** registration is 5,000. The closest case (same issue, same place, 7 Sep 2026) drew a police count of ~5,000, and Berlin police often give "mehrere Tausend" or an early low figure (7 Sep: 3,500, later raised to 5,000). Either resolves NO. The counters' cold-weather point (Google, xAI) could not be tied to a current forecast page, so it carries no weight.
- **New decisive fact:** no. Registration has not changed and no police statement has been found.
- **Wording flag:** the text names only "the rally called by Campact and FFF". The criterion also counts a combined police figure that includes the separate 14:00 PRÜF rally, and counts "Zehntausende" with no number. The criterion is wider than the text. The editor should either add "(together with the PRÜF rally at Pariser Platz if the police count them together)" to the text or accept the difference knowingly. There is no Sunday problem.

### cz-mvcr-outage-13 (p 0.76)
- **Most likely reason it is wrong:** the closest precedent (29 Nov intrusion, precautionary shutdown) needed about 48 h, and that was for the portal alone. This time the whole ministry is disconnected (mv.gov.cz still returns 503 and the police and fire service sites are down) and the incident is described as "ongoing". Even if the portal is restored technically late on Saturday, the claim needs an explicit statement naming Portál občana by 23:59 on a Saturday. On 29 Nov the first expected restoration date was already missed by a day. 0.76 is well above all but one agent's reasoning (0.52–0.62 for three of them). The pool appears to have been lifted by a single high agent plus an n=2 calibration nudge.
- **New decisive fact:** no. As of 04:04Z the outage continues and there is no DIA or MV restoration notice. This is the expected state, not a new one.
- Wording: consistent. The window starts 18:00 10 Dec and ends 23:59 12 Dec.

### cz-stardance-psenicka-13 (p 0.41), cz-stardance-tomasova-13 (p 0.33), cz-stardance-dyk-13 (p 0.25)
- **Most likely reasons they are wrong:**
  - Pšenička: his viewer lead is only inferred from the rules, never published. He also has the weakest jury record, so he can finish last with the jury while the viewers' second-placed pair tops it.
  - Tomášová: the pre-semifinal market rated her weakest with the public. Her direct qualification may reflect a strong jury evening more than viewer support.
  - Dyk: he is the best-known name, the bookmakers' favourite before the semifinal, and has a strong jury record. A broad final-night audience (1.7 M watched the semifinal) can move the viewer vote away from the semifinal order. "Dyk can't win if third with viewers" is airtight only if he really is third.
- **New fact (not decisive):** the ČT rules page says that pairs with *equal jury marks receive equal rank points*. Every agent reasoned with a strict 3/2/1 jury ranking. Final-night jury marks are often at or near the maximum (2013: both finalists at maximum). In that case the jury split disappears and the **viewer vote alone decides**, which helps the viewer leader (by inference Pšenička) at the expense of a jury-led Tomášová. This tilts the split somewhat toward Pšenička, perhaps by a few points. It does not reverse any ranking, so I do not send the claims back. I recommend telling the forecasters if a cheap re-run is possible.
- Note: the same page's tie rule ("opouští soutěž ten pár, který získal méně hlasů od diváků") covers elimination. The dossier's "ties go to the viewers" for the winner is an inference by symmetry. It is reasonable, but it is not stated on the page.
- Wording: consistent. The decision segment runs 22:14 to about 22:59 Saturday, so the announcement falls inside Saturday. There is no D+2 risk unless the broadcast overruns past midnight (no sign of that).

## Counters checked
- US (all three vendors: senator refuses consent, final vote slips to Saturday): tied to Roll Call (already in the dossier). Valid, and it supports the downside named above.
- AfD (OpenAI: PRÜF combined count could push it over 10,000): this is already built into the criterion. Google/xAI weather point: not tied to any current page, so discarded. The 7 Sep police count of 5,000 and the 5,000 registration: in the dossier.
- StarDance counters (Dyk's fan base, Pšenička's viewer power, Tomášová's jury lead): opinions; no new page facts.
- MV ČR counters (longer validation, renewed shutdown): plausible, nothing new on a page. The NÚKIB/vulnerability point matches the dossier (forms portal pulled on 9 Dec).

## Sources read this run
- https://www.dailypress.senate.gov/
- https://www.rollcall.com/2026/12/10/shutdown-risk-ebbs-as-senate-turns-to-house-passed-funding-bill
- https://www.dia.gov.cz/cs/aktuality ; https://ct24.ceskatelevize.cz/ ; mv.gov.cz (503) ; obcan.portal.gov.cz (unreachable)
- https://www.ceskatelevize.cz/vse-o-ct/specialy/stardance-2026/vse-o-hlasovani-stardance/
- https://brusselstimes.com/news/2169610/belgian-airspace-disruption-forces-hundreds-to-sleep-at-brussels-airport/ (June 2026, old)
- https://traveltomorrow.com/?p=189071 (25 Nov notice, old)
- berlin.de weather pages 10112095 and 10125484 (archive, undated or Jan 2026, not used)
- https://www.seznamzpravy.cz/clanek/321911 (1 Dec, old) ; https://www.blesk.cz/clanek/854210 (4 Dec, in dossier) ; https://ekonomickydenik.cz/kyberutok-portal-obcana-gothic-panda-hackeri/ (29 Nov, old)
