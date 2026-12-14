# ie-aer-lingus-ballot-16

- **Claim (draft):** On Tuesday 15 December 2026 the trade union Fórsa announces the result of its ballot of Aer Lingus cabin crew and head-office staff, and a majority of those voting back industrial action (up to and including strike action).
- **Criterion (draft):** YES if, between 00:00 and 23:59 Irish time on 15 December 2026, Fórsa (statement, website, spokesperson) or a report by RTÉ, The Irish Times, Irish Independent or Irish Examiner citing the union states that Aer Lingus members balloted by Fórsa voted in favour of industrial action (strike or other action) in the dispute over compulsory redundancies. NO if the result announced that day is a rejection, or if no result is announced on 15 December (ballot extended, suspended or result delayed to a later day). If a result was announced on the day but no source can yet be read, pending, not NO. If groups are counted separately, YES if at least one balloted group votes in favour. Serving strike notice is not required.
- **Deadline:** event window 2026-12-15T00:00+00:00 to 2026-12-15T23:59+00:00 (Europe/Dublin); ballot closes 12:00; evidence the same afternoon; resolves by 2026-12-17T05:00+01:00.
- **Written:** 2026-12-14T05:25+01:00. Read times UTC.

## Schedule
- "Workers are voting until noon next Tuesday, December 15th, the result will be announced soon afterwards." — The Irish Times Q&A https://www.irishtimes.com/business/2026/12/10/whats-going-on-at-aer-lingus-with-possibility-of-strike/ (published 2026-12-10 14:24 UTC, read 2026-12-14T04:09Z).
- "The vote will close next Tuesday, December 15th. A result that afternoon would allow Fórsa serve notice on Aer Lingus of industrial action beginning seven days later." — The Irish Times https://www.irishtimes.com/business/2026/12/09/aer-lingus-cabin-crew-and-office-workers-vote-on-industrial-action/ (published 2026-12-09 14:31, updated 19:04 UTC, read 2026-12-14T04:09Z).
- "with the result due next Tuesday and industrial action potentially starting a week later" — The Irish Times https://www.irishtimes.com/business/2026/12/11/aer-lingus-pilots-want-taoiseach-to-intervene-as-cork-base-under-threat/ (published 2026-12-11 17:58 UTC, read 04:09Z).
- RTÉ: "The ballot will close on 15 December." — https://www.rte.ie/news/business/2026/1211/1602634-aer-lingus-ialpa/ (published 2026-12-11 17:32 UTC, read 04:09Z).
- fórsa.ie refused scripted reading (403, 2026-12-14T04:09Z).

## Facts
- About 2,000 Fórsa members (cabin crew and office staff) began balloting Wed 9 Dec on action "including strike"; action possible from Tue 22 Dec — Irish Times 9 Dec. Trigger: management's threat of compulsory redundancies at head office, where it wants 290 jobs cut.
- Hazel Nolan, Fórsa national secretary: "Aer Lingus management has cancelled Christmas for the staff it told this week that they would be made compulsorily redundant ... We are calling on Aer Lingus to withdraw the threat of compulsory redundancies immediately" — Irish Times 9 Dec.
- Cuts: 500 jobs — 290 head office, 140 cabin crew, 70 pilots — tied to a 6% capacity cut; IAG margin target 12–15% vs about 11% — RTÉ 11 Dec; Irish Times Q&A 10 Dec. Aer Lingus earned €142m in Q3 (17.4% margin) — Irish Times 9 Dec photo caption.
- Aer Lingus "noted with surprise the intention of the Fórsa trade union to ballot its members ... particularly as the applicable consultation process is ongoing" — RTÉ 11 Dec.
- Fórsa wrote to Taoiseach Micheál Martin on Thursday 10 Dec asking him to intervene; the Enterprise Minister had declined — Irish Times 11 Dec. Pilots' union IALPA (Fórsa branch) also to contact the Taoiseach over the planned cut of Cork from three aircraft to two.
- Siptu (some office staff) to decide its strategy after a group-of-unions meeting at ICTU on Friday 11 Dec — Irish Times https://www.irishtimes.com/business/2026/12/10/siptu-to-decide-on-aer-lingus-move-on-friday/ (published 2026-12-10 17:05 UTC). Outcome of that meeting not found.
- Seven days' notice required; "there will be seven days from the vote's result during which the sides could work out a compromise" — Irish Times Q&A.
- No report since 11 Dec of the ballot being suspended or of Aer Lingus withdrawing the compulsory-redundancy threat was found (Irish Times business and RTÉ business link lists, read 2026-12-14T04:09Z).

## Base rate
- No reference class for "union industrial-action ballot passes" exists in pipeline/reference-classes.json. Nearest slip class `strike-or-protest` (announced strikes/protests that did not take place): 0.059, own 1/26 — `node scripts/refdata/slip.mjs strike-or-protest`; it measures whether announced action happens, not ballot outcomes, and is used only as a proxy for the result being delayed or the process being called off.
- Qualitative: Irish union ballots called in an open dispute over compulsory redundancies are normally carried by large majorities (e.g. the Irish Examiner headline "Aer Lingus pilots in favour of industrial action", search result, earlier dispute). No count of Irish ballot outcomes was assembled.

## Case record
## Case record: ie-aer-lingus-restructuring
No earlier claim of this case in our editions.

## Schedule slip
- Proxy class `strike-or-protest` 0.059. Main timing risk: the result is announced on Wednesday instead (counting of a postal/electronic ballot), or Fórsa suspends the ballot if management withdraws the compulsory-redundancy threat over the weekend or Monday (e.g. after a Taoiseach or WRC intervention).

## Risks
- Result announced late on 16 Dec or later → NO.
- Settlement before noon Tuesday (redundancy threat withdrawn) → ballot result may still be announced, or ballot halted.
- Separate yes/no splits for cabin crew and head-office staff: if one group votes yes and one no, the claim is YES only if a report says members voted in favour of action (at least one balloted group with a mandate); the editor may want to tighten this.
