# rbi-vote-4
- **Claim:** The Reserve Bank of India raises its repo rate by 25 basis points to 5.75% at the end of its monetary-policy meeting on Friday 4 December 2026, and all six members of the Monetary Policy Committee vote for the increase.
- **Criterion:** (depends on rbi-4) YES if on 4 Dec 2026 (Asia/Kolkata) the RBI sets the policy repo rate at 5.75% (+25 bp) AND the Monetary Policy Statement / MPC resolution or the Governor's statement that day says the MPC voted unanimously (6–0) for that 25 bp increase. A member voting for any other action — a hold, a different size of increase (e.g. 50 bp), or any other rate — means NO, even though that member favoured some increase. Votes on the stance do not count; only the repo-rate vote. NO if rbi-4 is NO. If the repo-rate decision is +25 bp but the vote is not stated on 4 Dec, the claim is pending until the MPC minutes (due about 18 Dec 2026), not NO.
- **Event window:** 2026-12-04T00:00+05:30 to 2026-12-04T23:59+05:30 (Asia/Kolkata); decision announced 10:00 IST = 2026-12-04T04:30Z = 05:30 CET.
- **Deadline for evidence:** 2026-12-04T13:00+05:30 (statement 10:00 IST); fallback minutes ~2026-12-18 (14 days after the meeting).
- **Written at:** 2026-12-02T18:01Z

## Schedule
- Same meeting as rbi-4: MPC 2–4 Dec, decision Friday 4 Dec — https://www.thehindubusinessline.com/money-and-banking/rbi-mpc-begins-three-day-review-amid-divided-calls-for-25-50-bps-rate-hike/article71767874.ece (published 2026-12-02T10:24+05:30, read 2026-12-02T17:54:58Z) "The MPC's decision will be announced on Friday, December 4".
- How the vote is published on the day: on 7 Oct 2026 the Governor's statement at 10:00 IST gave the vote — "the MPC voted unanimously to increase the policy repo rate under the LAF by 25 basis points to 5.5 per cent" — https://www.deccanherald.com/business/rbi-mpc-meeting-2026-repo-rate-hiked-by-25-basis-points-to-55-gdp-growth-forecast-raised-to-71-for-fy27-lending-rate-home-loan-auto-loan-newsalert-4173194 (published 2026-10-07T10:15+05:30, read 2026-12-02T17:54:40Z). The detailed per-member votes and statements followed in the minutes on 21 Oct (14 days later) — https://theprint.in/economy/higher-inflation-price-pressure-spillover-led-to-rbi-hiking-rate-mpc-minutes/3078049/ (published 2026-10-21T14:16Z, read 2026-12-02T17:55:41Z). The RBI resolution itself (rbi.org.in) could not be read; that a split vote is named in the day-one resolution is standard RBI practice but was not re-verified on the primary source this evening.

## Facts
- MPC membership: Governor Sanjay Malhotra, Deputy Governor Poonam Gupta, Executive Director Indranil Bhattacharyya (RBI); external members Nagesh Kumar (ISID), Saugata Bhattacharya (economist), Ram Singh (Delhi School of Economics) — ThePrint/PTI (above) "The external members are: Nagesh Kumar … Saugata Bhattacharya … and Ram Singh".
- October 2026 rate vote 6–0 for +25 bp to 5.50%: "Along with the governor, the other five MPC members voted for raising the repo rate … The three external members also voted for a 25 bps hike" — ThePrint/PTI (above).
- October 2026 stance vote 4–2: "two members, Kumar and Singh, were of the view that the stance be retained at neutral" — ThePrint/PTI (above); "Nagesh Kumar and Singh opposed the stance change" — https://swarajyamag.com/news-brief/rbi-signals-further-rate-hikes-as-inflation-nears-6-per-cent-ceiling (published 2026-10-22, read 2026-12-02T17:55:42Z).
- Ram Singh (October minutes): "a calibrated increase in the repo rate is needed from a real repo rate perspective. The duration and magnitude of the rate hike required … would depend on the emerging growth-inflation outlook" (ThePrint); "favoured smaller increases rather than a prolonged period of high rates, warning that expectations of aggressive tightening could dampen demand" (Swarajya).
- Nagesh Kumar (October minutes): "While inflation is driven largely by supply-side factors and does not show any signs of overheating of the economy nor of generalisation, it is important to manage inflationary expectations" (ThePrint).
- Saugata Bhattacharya (October minutes): "The totality of information indicates a strong economic case at this time for tightening monetary policy … At the same time, too rapid a policy rate adjustment risks constricting growth" (Swarajya); concerned that real rates "might not be high enough to secure price stability" — https://www.outlookmoney.com/banking/the-central-bank-is-open-to-further-rate-hike-if-inflation-spreads-rbi-mpc-minutes (published 2026-10-22T10:50+05:30, read 2026-12-02T17:55:41Z).
- Poonam Gupta (October minutes): "It is conceivable that a further increase in the policy rate might be needed" (Swarajya). Indranil Bhattacharyya: "better to set aside the 'cautiousness bias' and act in a pre-emptive manner" (ThePrint).
- Meeting before October (August 2026): repo held at 5.25% ("held at 5.25% for four straight meetings") — https://investinglive.com/central-banks/rbi-decision-today-most-economists-expect-a-hike-to-5-50-mufg-sees-a-hold/ (published 2026-10-07T02:28Z, read 2026-12-02T17:56:53Z). **The August 2026 vote split was not found** (search budget; RBI site unreadable).
- No public statement by any MPC member since the October minutes was found (pre-meeting quiet period). No external member's speech in November found.
- Forecasters are split 25 vs 50 bp (Mint 6/10 for 25; FE 8/11; BusinessLine 9/11 late November, drifting to 50 after the 7.9% GDP print) — see rbi-4.md. A split committee on size is the most plausible source of dissent on 4 Dec: a hawk voting 50 if the majority picks 25, or a dove (Kumar/Singh) voting 25 if the majority picks 50 (the latter case makes rbi-4 NO anyway).

## Base rate
- Hint (n = 1): RBI MPC rate votes in the current hiking cycle — October 2026 unanimous (1/1).
- Own record (small): pipeline/reference-classes.json "central-bank-unanimity-stated" 1 yes / 1 no (n = 2, hold consensus); "central-bank-dissent" 2 yes / 1 no (n = 3).
- Wider class of ≥10 cases: none found with sources this evening. The RBI MPC record of unanimous vs split rate votes 2024–2026 would be the natural class (several split votes on size occurred in past cycles), but the RBI site was unreadable and the search budget was spent; not verified, so no rate given.
- Differs: this meeting has unusually wide disagreement on size among outside economists (25 vs 50), which makes a size dissent more plausible than in October, when the choice was hike vs hold and the hike was widely expected.

## Case record
## Case record: in-rbi
No earlier claim of this case in our editions.

(The script found no earlier claims for case in-rbi / series rbi-vote-4.)

## Schedule slip
- `central-bank-decision`: prior 0.01, own 0/19, rate 0.005 [estimate] (`node scripts/refdata/slip.mjs central-bank-decision`, run 2026-12-02T17:52Z). Row: "central-bank-decision         0.01    0/19        0.005  [estimate]". No sign of postponement; the meeting began on 2 Dec. Vote disclosure risk: if the day-one statement omits the vote, resolution waits for the minutes (~18 Dec).

## Risks
- NO via rbi-4: a 50 bp hike or a hold makes this NO.
- NO via size dissent: with +25 bp chosen, one or both hawkish members (Gupta, I. Bhattacharyya; S. Bhattacharya flagged insufficient real rates) could vote 50 bp.
- NO via dovish dissent: Kumar and Singh opposed the tightening stance in October; one could vote to pause given oil/rupee relief — less likely since both voted for the October hike and inflation is now above 6%.
- Ambiguity: the vote on stance may be split while the rate vote is unanimous — criterion counts only the rate vote.

## Sources
- https://www.deccanherald.com/business/rbi-mpc-meeting-2026-repo-rate-hiked-by-25-basis-points-to-55-gdp-growth-forecast-raised-to-71-for-fy27-lending-rate-home-loan-auto-loan-newsalert-4173194 (read 2026-12-02T17:54:40Z)
- https://theprint.in/economy/higher-inflation-price-pressure-spillover-led-to-rbi-hiking-rate-mpc-minutes/3078049/ (read 2026-12-02T17:55:41Z, re-read with grep 17:55:50Z)
- https://www.outlookmoney.com/banking/the-central-bank-is-open-to-further-rate-hike-if-inflation-spreads-rbi-mpc-minutes (read 2026-12-02T17:55:41Z)
- https://swarajyamag.com/news-brief/rbi-signals-further-rate-hikes-as-inflation-nears-6-per-cent-ceiling (read 2026-12-02T17:55:42Z)
- https://investinglive.com/central-banks/rbi-decision-today-most-economists-expect-a-hike-to-5-50-mufg-sees-a-hold/ (read 2026-12-02T17:56:53Z)
- https://www.thehindubusinessline.com/money-and-banking/rbi-mpc-begins-three-day-review-amid-divided-calls-for-25-50-bps-rate-hike/article71767874.ece (read 2026-12-02T17:54:58Z)
- Other preview sources as listed in rbi-4.md.

## Unreachable
- rbi.org.in / website.rbi.org.in (press releases, minutes PDF): reader returns only the page title (JS-rendered), read 2026-12-02T17:54–17:55Z.
- reuters.com (refuses scripted reading, per brief).
