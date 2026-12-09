# us-funding-version-12

- **Claim:** The funding bill that the US Congress clears by 23:59 Eastern time on Friday 11 December 2026 contains the National Defense Authorization Act for fiscal year 2027 (that is, it is the Senate's broader year-end package, not the House's narrow stopgap).
- **Criterion:** YES if, between 23:00 ET on 9 December 2026 and 23:59 ET on 11 December 2026, both chambers pass the same text of a measure extending federal appropriations beyond 11 December 2026 (as in us-funding-main-12) AND that text includes the FY2027 National Defense Authorization Act (a division or title so designated, or the conferenced NDAA text). NO if no such funding bill has passed both chambers by 23:59 ET on 11 December 2026, or if the bill cleared does not include the NDAA (for example the House-passed stopgap to 19 March 2027 or a short fallback stopgap); an NDAA passed as a separate bill does not count. Deciding source: the bill text and summary on congress.gov / appropriations committees, and the roll-call records of senate.gov and clerk.house.gov, or reports by CBS News, NBC News, AP, Reuters or Roll Call. If no source can yet be read, the claim stays pending, not NO.
- **Deadline:** 2026-12-11 23:59 America/New_York; resolves by 2026-12-13T05:00+01:00.
- **Depends on:** us-funding-main-12 (YES here requires YES there).
- **Written:** 2026-12-09T19:20Z.

## Schedule
- As in us-funding-main-12: funding expires at the end of Friday 11 Dec; House meets Friday 09:00 ET, last votes expected by 15:00 ET (https://www.majorityleader.gov/schedule/weekly-schedule.htm, read 2026-12-09T19:08Z); Senate cloture vote on the motion to proceed to H.R. 2913 (vehicle for the broader package) was on the 9 Dec schedule but not held as of 14:10 ET; "Next vote: TBD" (https://www.dailypress.senate.gov/, read 2026-12-09T19:10Z; https://www.senate.gov/legislative/LIS/roll_call_lists/vote_menu_119_2.htm, read 2026-12-09T19:10Z).

## Facts
- The House-passed bill (344-74, 9 Dec) is a CR to 19 March with full-year Legislative Branch and MilCon-VA bills and an extension of farm programs to end-September; it does not contain the NDAA — https://www.cbsnews.com/news/government-shutdown-house-vote-continuing-resolution-march-19/ (published 2026-12-09 13:39 ET, read 2026-12-09T19:06Z) "Attached to the measure are full-year appropriations measures for the legislative branch, military construction and Veterans Affairs"; https://www.npr.org/2026/12/09/nx-s1-6070659/government-funding-congress-shutdown (read 2026-12-09T19:10Z) "It would also extend federal farm programs through the end of September."
- The Senate package would add "the farm bill, a series of health provisions and the National Defense Authorization Act — with an extension of a key warrantless surveillance program", FAA money, and a defence supplemental; "the Senate has yet to lock in a key provision on the Iran war" — https://www.cbsnews.com/news/government-shutdown-house-senate-bills/ (published 2026-12-09 09:17 ET, read 2026-12-09T19:06Z).
- Thune: "All these issues don't benefit from getting kicked down the road into next year"; on switching to the House bill: "We're not having that conversation right now" — CBS, both articles above.
- Cole (House Appropriations chair): "They can either pass their gigantic bill and send it over here, trying to jam us, or they can pick up a pretty easy bill to pass." Johnson: "If they're able to work all that out magically, then we'll consider that in the House, depending on what it looks like." — CBS 13:39 ET, above. Johnson: "There's a lot of House members who are skeptical that it's going to come together." — NPR, above.
- Senate Democrats refused to advance the shell vehicle without text: Blumenthal "I'm not voting for a shell without knowing what's in it"; Thune said advancing it "would leave a 30-hour window to strike a deal on Iran language and a defense supplemental" — https://piqmarkets.com/story/senate-democrats-defeat-shell-funding-bill-ahead-of-friday-shutdown-deadline (AI-aggregated from The Hill, published 2026-12-09T18:04Z, read 2026-12-09T19:10Z); The Hill headline "Thune delays vote on shutdown motion after Democrats object" (https://thehill.com/homenews/senate/6269300-democrats-block-shutdown-deal, page refused, headline from search results 2026-12-09T19:10Z). Official records show no vote held (see Schedule).
- Iran amendment to be voted separately from the funding bill (Hoeven), so its failure would not sink the package — https://www.hngn.com/articles/274087/20261209/white-house-democrats-near-iran-war-deal-shutdown-looms.htm (published 2026-12-09 08:00 ET, read 2026-12-09T19:07Z).
- Content disputes beyond Iran reported earlier in the week: US–Israel integration section stripped from the Pentagon package (Al Jazeera 9 Dec, per the desk's world sweep; not re-read); NDAA and FISA extension in the package (CBS, above).
- Timing arithmetic: the broader package needs (a) Senate cloture on the motion to proceed (60), (b) cloture and passage of the amended bill (60), with up to 30 hours after each cloture unless shortened by unanimous consent, then (c) House passage before its expected 15:00 ET Friday last votes (or a later session). The narrow bill needs only Senate action.

## Base rate
- No class of at least 10 found tonight for "year-end package with authorizing bills cleared on the expiry day versus a narrow stopgap". Not computed (recorded as missing): earlier December deadlines in which a larger Senate package competed with a narrow House CR were not counted with sources tonight.

## Case record
## Case record: us-gov-funding-dec-2026
Earlier claims of this running story in our editions, oldest first (3; 2 still pending). Outcomes are from data/resolutions.
- edition 2026-12-08 (events of 2026-12-07), us-senate-cr-cloture-8: US Senate invokes cloture to take up the stopgap vehicle — did not happen (the event did not take place in the window)
- edition 2026-12-09 (events of 2026-12-08), us-cr-text-iran-limit-9: Published stopgap text limits Iran war funds — pending
- edition 2026-12-09 (events of 2026-12-08), us-cr-text-published-9: Stopgap funding text is out by Tuesday night — pending

## Schedule slip
- Slip class: none (statutory deadline; see us-funding-main-12). Reference: `other-scheduled 0.07 13/170 0.076 [estimate]` (slip.mjs, 2026-12-09T19:12Z).

## Risks
- Final package text still unpublished at the time of writing; Democrats will not advance the vehicle without it.
- House conservatives and appropriators resist the package ("trying to jam us").
- The NDAA could be dropped from the Senate package late, or moved separately; then the bill cleared would not contain it (NO) even if it is the "Senate package".
- Package cleared after 23:59 ET Friday (NO here even if no shutdown is declared).

## Sources
- https://www.cbsnews.com/news/government-shutdown-house-senate-bills/ ; https://www.cbsnews.com/news/government-shutdown-house-vote-continuing-resolution-march-19/ (read 2026-12-09T19:06Z)
- https://www.npr.org/2026/12/09/nx-s1-6070659/government-funding-congress-shutdown (read 2026-12-09T19:10Z)
- https://www.hngn.com/articles/274087/20261209/white-house-democrats-near-iran-war-deal-shutdown-looms.htm (read 2026-12-09T19:07Z)
- https://piqmarkets.com/story/senate-democrats-defeat-shell-funding-bill-ahead-of-friday-shutdown-deadline (read 2026-12-09T19:10Z)
- https://www.senate.gov/legislative/LIS/roll_call_lists/vote_menu_119_2.htm ; https://www.dailypress.senate.gov/ (read 2026-12-09T19:10Z)
- https://www.majorityleader.gov/schedule/weekly-schedule.htm (read 2026-12-09T19:08Z)
- Unreachable: thehill.com (HTTP 403), apnews.com (HTTP 403).
