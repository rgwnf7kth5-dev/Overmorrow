# How The Overmorrow Works

The Overmorrow is a newspaper written two days ahead. The edition dated day D+2 is published at 06:00 on day D and reports what we expect to happen on day D+1. Every report rests on an event that is scheduled or firmly expected, and every report carries at least one forecast: a binary claim with a stated probability, a deadline and a rule for checking it.

After the events, each claim is checked against a primary source and scored. Editions are never edited after publication. The full record, including every miss, is public in the archive and on the accuracy page, and the git history of this repository shows exactly when each forecast was made.

This document is the full protocol. The step-by-step operating manuals for the people and agents who run it are in [`pipeline/EDITOR.md`](pipeline/EDITOR.md) (writing an edition) and [`pipeline/RESOLVER.md`](pipeline/RESOLVER.md) (scoring an edition).

## 1. Timing

An evening desk the day before does the slow work: it keeps a 14-day agenda, selects the candidates, writes a research dossier for every proposed claim, runs the first round of forecasts and updates the forecast board (section 10). The morning run then scores whatever has fallen due, checks what changed overnight, re-forecasts what moved, and writes and publishes the new edition. A shorter run after midday updates that edition with what has become known since the morning (section 4.8).

| Step | When (Europe/Paris) |
|---|---|
| Evening desk: agenda, dossiers, first forecasts, forecast board | About 18:40 on day D−1 |
| Morning run starts | About 05:00 on day D |
| Claims due are resolved and stamped onto archived editions | First part of the run |
| Information cut-off and freeze | Early morning of day D, recorded as `frozen_at` |
| Edition dated D+2 published | By 06:00 on day D |
| Afternoon update of the same edition | Run starts 12:20, published by 13:30 on day D |
| Previous edition moves to the archive | At the same moment, when the new edition replaces it |
| Events forecast | Day D+1 |
| That edition's claims resolved | In the 06:00 run of day D+2, once the day's results are known |

From the edition dated 27 December 2026 the Sunday-dated edition is a weekend edition for Saturday and Sunday, published on Friday, and no edition is dated Monday (section 24).

So an edition is on the front page for one day, goes to the archive the next morning, and receives its results the morning after that, on the date it bears.

Nothing learned after `frozen_at` may be used in the edition. If a decisive fact emerges between freezing and publication, the edition is re-frozen and the new time recorded.

## 2. Finding the events

### 2.1 The calendar sweep

Every edition starts with a sweep of official calendars for day D+1. The registry of sources lives in [`pipeline/sources.json`](pipeline/sources.json) and is checked in full every time. It covers:

- **Czech Republic:** Chamber of Deputies schedule and order of business, Senate schedule, government expected events (vlada.cz), Constitutional Court announcements, Czech National Bank calendar, Czech Statistical Office release calendar, presidential office programme.
- **World:** election calendars (IFES ElectionGuide), UN Security Council programme of work and UN agencies, NATO, G7 and G20, African Union, ASEAN, summits and state visits, parliaments and governments of the United States, the United Kingdom, Germany, France, Poland and other large countries, major central banks, national statistics offices.
- **European Union:** Parliament plenary agenda, the Council's forward look and the rotating Presidency's calendar, the Commission's College agenda, the Court of Justice judicial calendar, ECB monetary policy calendar, Eurostat release calendar.
- **Courts:** scheduled verdicts and rulings of international and high national courts.
- **Science, health and culture:** launch schedules (ESA, NASA, others), WHO, major prizes and announcements, large festivals and premieres.

### 2.2 The running-story sweep

Many important events have no calendar entry: negotiations, wars, crises, campaigns. For each running story we read the reporting of the previous 48 hours from at least two independent outlets and identify the next step that is expected on day D+1.

From edition No. 6 the selection starts from **the stories of the day**: the stories that lead, or are in the top five of, at least two reference front pages (Reuters World and Business, AP, BBC, the Financial Times, ČT24, Seznam Zprávy, iROZHLAS). These are what readers will hear about on D+1, and each of them gets a report with a forecast of its next development by the end of that day, even when no institution has scheduled anything. From edition No. 15 a report leads with something that happens that day and reports its outcome; a report that something did not happen is news only when it was widely expected, and an edition carried at most three of them. From edition No. 28 an edition carries at most one, and only when the event had been announced or scheduled for that day; a report that someone repeated, or did not repeat, a known position is not written at all, and a running story with nothing reportable that day is listed in the diary instead. At least six of the eight to ten biggest must be in the paper; the others are listed with the reason.

### 2.3 Recording candidates

Every candidate is recorded with:

- date and time, place, institution;
- section (Czech Republic, Europe, World, Economy, Science and Health, Culture);
- source URL;
- **schedule status**: `official` (in an institution's own calendar), `reported` (announced in at least two credible outlets), or `speculative`. Speculative items never lead the paper and may appear only in briefs;
- **slip class**: the kind of scheduled event, from [`pipeline/reference-data/schedule-slip.json`](pipeline/reference-data/schedule-slip.json) (a Chamber item with a fixed slot, a Council adoption, a court judgment, a space launch…), or `none`. Each class carries the rate at which such events do not take place on the scheduled day (section 4.1).

The candidate pool for one edition should contain at least 40 events before selection.

### 2.4 Selecting what goes in

Each candidate gets three scores from 1 to 5:

- **Impact**: how many people and how much policy, money or security it affects.
- **Reach**: how many readers it matters to. The paper is a general newspaper with a Czech home base and a world view, not an EU bulletin: Czech events and major world events weigh most; EU institutions score high only when a decision has real consequences beyond Brussels (money, law that changes daily life, foreign policy).
- **Uncertainty value**: how much a forecast tells the reader. An outcome that is close to certain, or a pure coin toss with no information, scores low; a contested outcome on which evidence exists scores high.

The editorial score is Impact × Reach × Uncertainty value. From edition No. 6 the stories are chosen by news value, Impact × Reach; Uncertainty value decides which claim a story carries, never whether a big story runs. Every edition has an economy desk of at least three reports: data releases, central banks, budgets and taxes, company results and decisions, energy and regulated prices, trade and tariffs, labour and strikes. Only market prices (stock indices, exchange rates, commodity and crypto prices) are excluded. Every edition also carries three to six illustrative photographs of places and objects from Wikimedia Commons under free licences, credited and marked as illustrations; never pictures of people at events that have not yet happened. Candidates are ranked and then fitted to section quotas, so that each edition covers the Czech Republic, world affairs, Europe, the economy and at least one item from science, health or culture when one qualifies. Until edition No. 45 the World section was the largest and EU institutional stories were capped at three; from edition No. 46 Europe comes first (section 22). Sport and financial market prices are excluded by policy.

The number of Czech stories (`cz_stories_min`) is a target, not a quota to be filled at any price. If the day does not offer enough Czech events of real weight, the edition runs shorter and records why (`meta.cz_shortfall`). A claim that something will *not* happen (no sanction, no deal, no announcement) is legitimate when the action is genuinely in play; it is not a way of filling a page.

Every candidate that is considered and not selected is kept in the planning file with the reason, and the resolver later checks which significant events of the day we covered, dropped or missed (section 7).

## 3. Writing a forecastable claim

Every report carries one or more claims. A claim must be:

1. **Binary**: it comes true or it does not. No "partly".
2. **Inside the day it reports**: the event must happen in the forecast period, and four times are kept apart:
   - the information cut-off (`frozen_at`);
   - the **event window** (`event_window`, with the time zone of the place, `tz`): the period in which the event must happen. It may open on day D after the freeze and must close by 23:59 local time on day D+1 where the event takes place (a Brazilian election is judged on Brazilian Sunday). An event on day D+2 belongs to the next edition, however early on D+2 it falls; "by Monday noon" is not a Sunday forecast;
   - the expected publication of the deciding evidence (`evidence_at`), which may be later: a Sunday election counted overnight is still a Sunday event;
   - the evaluation deadline (`resolves_by`), by which the resolver reads the evidence.
3. **Checkable**: it names the primary source that will decide it (`resolution_source`) and the exact test (`criterion`).
4. **Unconditional**: if the event does not happen in its window, the claim resolves "No". The risk of postponement is therefore part of the probability. Missing evidence is not a "No": if the source is late, the claim waits (section 6). A claim is void only if its resolution source no longer exists or the criterion turns out to be impossible to apply.
5. **Informative**: it targets the uncertain part of the event. "The Sakharov Prize is announced" is uninformative; "the Sakharov Prize goes to Tundu Lissu" is informative.
6. **Resolvable on time**: the claim states in `publishes` when and where the deciding source will publish the result ("ČSÚ press release at 09:00 on 30 October"). If nobody can say that, the claim is rewritten. The claim text and the criterion must say the same thing; a claim whose text and criterion diverge is rewritten before freezing.

Published probabilities run from 1% to 99%. A 98% figure is still a forecast, not a fact; the editor may leave a near-certain outcome out as uninformative, but the number itself is never pushed towards the middle or the edges to fit a rule.

Where several claims are mutually exclusive and together cover every outcome (for example, which of three finalists wins), they are published together and must sum to 100%. If the set leaves an outcome out (for example "not yet decided by midnight"), it is marked as not exhaustive and may sum to less.

### 3.1 Number forecasts

Where the outcome is a number published by an official source (an inflation flash estimate, GDP, unemployment, a vote count, turnout), a yes/no threshold throws information away. Such a report may instead carry an **interval claim** (`kind: "interval"`): a central figure and an 80% range, given as the 10th, 50th and 90th percentiles, with the unit and the usual size of a surprise for that indicator (`scale`, with its source). Each forecaster gives the three percentiles; they are averaged. The analysts' consensus, where one exists, is recorded as a benchmark. At most three interval claims per edition until edition No. 59, five from No. 60 (section 23); they are scored separately (section 7). When a binary claim is about the same quantity (who wins, whether the margin is under four points), it is derived from the same distribution (section 4.6), and an afternoon update that moves one moves the other.

## 4. Estimating the probability

Each claim goes through the same protocol. All steps are recorded in the edition file under `rationale`, so that misses can be examined later.

### 4.1 Outside view first

Find the reference class: the set of comparable past cases. Examples: "trilogue agreements put to a final plenary vote in the 10th term", "budget first readings with a coalition majority in the Czech Chamber", "runoff polls within two points four days before a vote". Record the base rate and the size of the class. Base rates come from data wherever possible: [`pipeline/reference-data/`](pipeline/reference-data/README.md) holds rates computed from the Czech Chamber's open voting records, the record of final polls against election results, and central-bank decisions, with the scripts that rebuild them. The library of reference classes in [`pipeline/reference-classes.json`](pipeline/reference-classes.json) grows with every edition.

**Will it happen that day at all?** For a newspaper two days ahead the most common way to be wrong is not a wrong outcome but an event that does not take place on the day. Every claim's slip class gives a starting rate: data-based for the Czech Chamber (for example, 381 of 565 agenda items with a fixed slot in the 9th term, about two thirds, were dealt with at the meeting where they were listed; the unit is the meeting, not the day, so the chance for one specific day is lower still), estimates for other institutions.

For every claim on a scheduled event the forecast is recorded in two parts: the chance that the event happens in the window (`p_held`) and the chance of the outcome if it does (`p_if_held`); the published figure is their product. The resolver records whether the event happened (`held`), so the two parts are scored separately and we learn whether our misses come from the calendar or from the result. Each rate is updated with our own record (`node scripts/refdata/slip.mjs`), so that within weeks our observations replace the estimates. The base-rate and adversarial forecasters start the postponement risk from this rate.

### 4.2 Inside view

List the specific factors that move this case away from the base rate: vote arithmetic and group or party positions, public statements, procedural rules, the record of the actors, schedule risk. Each factor is written down with its direction and a rough size in log-odds, so that the final number can be reconstructed.

### 4.3 External signals

Where they exist, use independent aggregates: prediction markets (Polymarket, Kalshi, Betfair; weighted by liquidity), bookmakers' odds (Tipsport and Fortuna list Czech and international politics), forecasting platforms (Metaculus, Good Judgment Open, Manifold), polling averages rather than single polls, analyst consensus for data releases. Bookmakers' odds are converted to probabilities with the bookmaker's margin removed (`node scripts/refdata/models.mjs odds …`), and the odds themselves are stored so the conversion can be checked. Each signal is recorded with its kind (exchange, bookmaker or platform), and each kind is benchmarked separately. The price read at the time of forecasting is stored with the claim and used as a benchmark in scoring. A forecast that departs from a liquid market by more than 15 percentage points needs a written reason.

### 4.4 Independent ensemble

Each claim starts from two files. The research **dossier** holds the confirmed schedule, dated facts with their sources, the base rate and the risks. Each fact carries its source, the time it was published, the time we read it and a short supporting excerpt; agency copy republished by several outlets counts once; polls are taken from the pollster's own tables and say whether they report valid votes, all votes, decided respondents or likely voters; economic figures say whether they are a first release or a revision. The separate **signals** file holds everything that is itself a probability in another form: market prices, bookmakers' odds, forecasting platforms and other people's models, each with its read time and, where known, its liquidity. A market price is a probability anchor, so it stays out of the dossier.

Five forecasters (three from edition No. 60, section 24) then work without seeing each other's numbers, in two steps. First, a **blind estimate** (`p_blind`) without the signals file; then the signals are shown and each gives its final estimate (`p`). Both are stored, so we can measure whether markets improve or merely anchor us.

- **Base rate first**: starts from the reference class and adjusts conservatively;
- **Evidence first**: does its own research before reading the shared dossier, so that at least one forecaster is not bound to the dossier's choice of facts;
- **Adversarial**: builds the strongest case against the obvious outcome (postponement, procedural traps, late shifts), then gives its honest best estimate, which may well agree with the others;
- **Anchor**: starts from a quantitative anchor, a liquid market or a statistical model (poll error, vote arithmetic, consensus and the usual size of surprises), and moves away from it only for stated reasons;
- **Outsider**: a different model with the dossier only, as a check on blind spots the others share.

The forecasters do not all run on the same model ([`config.ensemble_models`](pipeline/config.json)): forecasters built on one model tend to make the same mistakes, which makes their average look more certain than it should be.

The five probabilities are combined by the geometric mean of odds. If they differ by more than 25 percentage points, the cause is established first: a different reading of the question (the claim is rewritten), different information (all five receive the union of the facts, without numbers, and forecast again), or genuine disagreement on the same facts (the spread is kept and the basis line says the evidence is mixed). Agreement is never forced just to shrink the spread.

Every step is recorded with the claim: for each forecaster the exact model and version, the time, the inputs it had (dossier, signals, own research, reference data), the blind and final estimates, any earlier round with the reason for the change; then the combination rule and calibration parameters used, and the result with its evidence. A step that was not done is recorded as missing, with the reason; a record is never reconstructed afterwards to look as if a step had been done before the freeze.

Claims are chosen for their information value, which is part of the editorial score (section 2.4): we prefer questions whose outcome is genuinely open. There is no quota of probabilities in any band. The figure follows the evidence; variety comes from the choice of topics.

### 4.5 Red team

A separate reviewer reads the finished forecasts with one question: what is most likely to make us wrong tomorrow? Any new, decisive fact sends the claim back to step 4.4.

### 4.6 Consistency and calibration

- Mutually exclusive and exhaustive sets must sum to 100%; linked claims must not contradict each other.
- **Related numbers come from one model.** When a story carries a number forecast and binary claims about the same quantity (Lula's share of the vote; who wins; whether the margin is under four points), the binary figures are derived from the same distribution (`derived`), and the validator checks that they agree within 3 points. Edition No. 4 published Flávio Bolsonaro's chance of winning (69%) separately from a vote-share range that implied about 74%; that note now stands under the story.
- When a claim and a question on the forecast board concern the same outcome, the figures must agree within 5 points at the freeze, or the difference (another deadline, other wording) is explained.
- The combination rule is improved from our own record by [`scripts/calibrate.mjs`](scripts/calibrate.mjs), which the resolver runs every morning and which writes [`pipeline/calibration.json`](pipeline/calibration.json):
  - **Correction of our own bias** (from 50 resolved claims): logit(p) = a + b·x, where x is the forecasters' mean log-odds. A slope b above 1 means the raw ensemble has been too timid and its figures are pushed away from 50% (forecasters who share information tend to under-react together); a non-zero a corrects a lean towards yes or no. The fit is pulled towards "no correction", so small samples change little, and its out-of-sample effect is reported.
  - **Forecaster weights** (from 120 resolved claims): forecasters with a better Brier score get more weight in the mean, shrunk towards equal weights.
- While a correction is active, every new claim records the parameters used (`forecast.combination`), the validator recomputes the published figure from them, and the accuracy page shows the current status.
- *(v5)* A correction is switched on only when it also helps out of sample: refitted with each resolved claim left out in turn, it must score better on that claim than the plain ensemble. On 1 November, with 91 claims, the fitted correction (slope 1.30) looked better in sample but was worse left-out (0.1528 against 0.1507), so it was switched off.

### 4.7 Freeze

The final probability, the claim text, the criterion and the rationale are written into the edition file, which is committed with its timestamp. From then on nothing in it changes.

### 4.8 Afternoon update

After midday the same edition is updated, following [`pipeline/UPDATE.md`](pipeline/UPDATE.md). Every figure that is actually recomputed is stored, whatever its size. Readers see a revision when the new figure moves by at least 5 percentage points or by at least 0.5 in log-odds (96% → 99% is small in points but cuts the risk of failure by three quarters); the revision states the new fact and its source. Number forecasts may be revised too, together with the binary claims derived from them. Up to three stories may be added for events newly announced for the next day. The morning file is never changed: revisions and additions are stored separately with their own freeze time, readers see "morning 55% → afternoon 70%", and both versions are scored. The accuracy page compares morning and afternoon figures on the same claims, which shows whether the updates help. From 12 November 2026 four guards apply (UPDATE.md 2a): the mere absence of news is not a reason to revise until at least half of the remaining window has passed, a market move alone is not a reason to revise, the red team argues both for the morning figure and for a larger revision, and every revision says whether the new fact changes when the event happens or how it comes out.

## 5. Writing the reports

- Reports are written in the past tense, as if the day had happened, and read as news reports: the most likely outcome is told as what happened, with the real background around it. From edition No. 7 the report itself contains no talk about forecasting: polls, markets, our reasoning and the risks go into the analysis and basis shown under "Basis and sources", and the likelihood bars carry the numbers.
- Known facts (schedules, numbers from documents, positions already stated) are kept apart from the forecast content. The forecast is the claim; the analysis explains it.
- No invented quotations. No invented figures: every number is either from a cited source or is the forecast itself.
- Each report ends with a **basis** line naming what it rests on and the main risk to the forecast.
- We do not forecast deaths, accidents, disasters, crimes, or the health of named people, and we do not write about private individuals.
- Every page carries a clear statement that its content is forecast.
- The paper appears in English (default) and Czech. The Czech text is a faithful translation written in the same run; the forecasts, probabilities and deadlines are identical. A translation may be corrected later; a forecast never. In Czech, foreign women's surnames are left in their original form, never feminised (Roberta Metsola, not Metsolaová).
- Facts around the forecast are checked against the cited sources before publication by a reviewer who did not write the story. Each story rests on at least two independent sources, at least one primary or from a major outlet; aggregators and content farms are not used.
- If a fact in a published report turns out to be wrong, a correction is published under the story (from `data/corrections/`). The edition file and its forecasts are not changed.

## 6. Checking the claims

Resolution is done by a reviewer who did not write the edition, following [`pipeline/RESOLVER.md`](pipeline/RESOLVER.md):

1. Wait until the claim's deadline has passed.
2. Apply the published criterion to the named primary source. Secondary reporting is used only if the primary source is silent, and then from two independent outlets.
3. Record `yes`, `no` or `void` (for an interval claim: `measured` with the published `value`, or `void`), with an evidence link and a one-line note. Record also whether the scheduled event took place that day (`held`), and mark `ambiguous` if the criterion had to be interpreted.
4. Write the result to a separate resolution file. The edition file itself is never touched.

If the criterion is ambiguous, the resolver applies the reading a neutral observer would take from the claim text alone and notes the ambiguity. Ambiguous claims are counted, and the writing rules are tightened when they recur.

Unavailable evidence is not a "No". If the deciding source has not yet published, the claim is pending; the resolver tries again in later runs and, 72 hours after the deadline, resolves from the best available evidence (two independent outlets), saying so in the note.

## 7. Scoring

- **Brier score** for each claim: (probability − outcome)², where the outcome is 1 for "yes" and 0 for "no". Lower is better. Always forecasting 50% scores 0.25.
- **Log score** is kept alongside, because it punishes confident misses more heavily.
- **Calibration**: claims grouped by probability band (for example 60–70%) and compared with how often they came true.
- **Breakdowns** by section and by schedule status.
- **Benchmarks and skill**: the 50% baseline, the base rate of the reference class, and the market, bookmaker or platform price at freeze time where one existed; our informative claims (15–85%) are also scored on their own. Each comparison is also given as a skill score, 1 − our Brier ÷ the benchmark's Brier: zero means we add nothing over the benchmark.
- **Calibration and discrimination**: the Brier score is split into calibration error (are our 70% calls right 70% of the time?), discrimination (do our figures separate what happens from what does not?) and the difficulty of the questions. High accuracy with no discrimination would mean we only picked easy questions.
- **Number forecasts**: the share of results inside our 80% ranges (it should be about 80%), the interval score (width of the range plus a penalty for misses, in units of the usual surprise), and the error of our central figure against the analysts' consensus.
- **Schedule slips** by kind of event, and **checkability**: shares of void, ambiguous and late-resolved claims.
- **Forecasters**: the Brier score of each of the five ensemble roles.
- **Scope**: Czech, European and world claims separately.
- **Method versions**: results are shown separately for each version of the method (section 12). The pilot and early editions, made before the forecasters' work was recorded, are never presented as evidence for the present method.
- **Honest sample size**: next to the number of claims we show the number of running stories behind them, and a 90% interval of the Brier score from a bootstrap that resamples whole stories. Several claims on one election, or a week of claims on one negotiation, are not several independent tests. Calibration and weighting switch on after 50 and 120 resolved claims as a cautious procedure, not as proof that the sample is large; their effect is judged on later editions only. Backtests by models that might know the outcome are never used as evidence of accuracy.
- **Combination rules compared**: on the same claims, frozen at the same time, we score the published geometric mean of odds, the plain mean, the median, the blind ensemble (before the signals file), the market and the base rate. A market is used as a benchmark only if its question, deadline and settlement rules match the claim (a market on the eventual winner is not a market on whether the winner is confirmed by midnight); its read time and liquidity are stored.
- **Morning and afternoon**: compared on the same claims, each against the benchmark available at its own freeze.
- **Timing or outcome**: for scheduled events, the chance that the event happened in the window and the outcome given that it did, scored separately.
- **What we missed**: each morning the resolver lists the significant events of the forecast day by a fixed procedure (RESOLVER step 7) and records whether the paper covered them, considered and dropped them, or missed them. Accuracy on the questions we chose is only half of the picture.

Void claims are listed but not scored.

On the archived edition, each scored story and stamp is coloured on a scale from red to green by its **closeness**: the probability we gave to what actually happened. A 90% forecast that came true is 0.90 (green); a 55% forecast that came true is 0.55 (amber); a 90% forecast that failed is 0.10 (red). The figure printed beside each result is the probability we gave that line in advance ("Came true · we gave it 53%"); it is not a success rate.

## 8. Learning loop

- Every week the misses with the largest Brier scores are reviewed. Each gets a one-paragraph post-mortem: wrong base rate, missed fact, bad claim design, or bad luck.
- Reference classes are updated with every resolved claim.
- Source registry gaps found in post-mortems are fixed in `pipeline/sources.json`.
- Every morning the schedule-slip rates and the calibration parameters are refitted from the record (`scripts/refdata/slip.mjs`, `scripts/calibrate.mjs`).
- Ambiguous or void claims lead to a tighter writing rule; a recurring cause is added to EDITOR.md.

## 9. Publication and approval

During the launch period each morning's run is prepared as a pull request and goes live when the publisher approves it; Netlify builds a preview of each pull request for review. The approval period is set in [`pipeline/config.json`](pipeline/config.json). After it ends, the run publishes by itself by 06:00.

Edition No. 1 was produced before this protocol was complete and is marked as a pilot. It is scored like every other edition, but shown apart from the later versions of the method.

## 10. The forecast board

Besides the daily edition, the paper keeps a board of 25 to 40 standing questions about the months ahead: elections and government formation, budgets, central-bank decisions, wars and negotiations, at least a third of them Czech. Each has an exact criterion, a deadline and a primary source, like any claim. The evening desk checks them every day and re-forecasts them with the full ensemble whenever something material happens, and at least weekly; a new figure is recorded only if it moves by 5 points or more. Earlier figures are never changed, so the history shows how each forecast developed. Resolved questions are scored by the time-averaged Brier score: every hour the question was open counts, so being right early is worth more than being right at the end. When a daily story moves a board question, the story says so.

## 11. The publisher's own forecasts

The publisher may add his own probability to some claims before the events begin. These figures are never used in the paper. They are stored in `data/publisher/` with the time they were given and whether he had seen the paper's figure, and scored separately on the accuracy page against the paper and against the average of both. If human judgement adds information, the average will beat the paper; if not, the record will show that too.

## 12. Versions of the method

Each edition records the version of the method it was made under (`method_version`; for older editions it follows from the edition number in [`config.method_versions`](pipeline/config.json)). Rules are never applied retroactively, and published forecasts are never rescored under new rules; mistakes found later are added as transparent notes under the story.

| Version | From edition | Adopted | What changed |
|---|---|---|---|
| 1 | No. 1 | 21 October 2026 | Pilot and early editions: forecasts without a structured record of the forecasters. |
| 2 | No. 4 | 23 October 2026 | Five recorded forecasters with their models, schedule-slip classes, number forecasts, quotas on probability bands. |
| 3 | No. 5 | 24 October 2026 | After an outside review: event window and evidence time kept apart, events after day D+1 excluded; full record of every forecasting step with blind and after-market estimates; dossier split from market signals; timing and outcome scored separately; related numbers derived from one distribution; quotas on probabilities removed; every recomputed afternoon figure stored; results by method version with event counts and uncertainty; coverage of missed events. |
| 4 | No. 6 | 25 October 2026 | Stories chosen by news value; the biggest running stories of the day covered with a forecast of their next step; an economy desk of at least three reports; illustrative photographs in every edition. |
| 5 | No. 13 | 1 November 2026 | Lessons from the first 132 resolved claims (section 13). |
| 6 | No. 15 | 2 November 2026 | Honest measurement: recorded state of sources, confirmations kept out of the forecast score, event and case keys, a baseline on every claim, an independent audit of results, a history of surprises, joint simulation of linked races (section 14) |
| 7 | No. 60 | 18 December 2026 | Evaluation after 57 editions and the publisher's decisions (sections 23–25; from 20 December also an evening update, our record by kind of question, a blend with matching markets from No. 62 and a shadow trial of the stronger model): three forecasters instead of five, a weekend edition from 27 December, no rerun on other vendors' facts unless decisive, xAI's own-search and Google's dossier forecasts ended, up to five number forecasts with counts led by a range, a recurring question at most twice a week, dated reviews checked by the validator |

## 13. What the first 132 results taught us

After ten scored editions (21 October to 1 November 2026) the record was: Brier score 0.145 (90% interval 0.118–0.171 over 109 stories per edition; section 14 explains why these were not independent), against 0.250 for a coin toss; 108 of 132 calls went our way; calibration error 0.013, with a slight tendency to timidity (claims at 80–90% came true 92% of the time). The weak points were specific, and version 5 answers each of them:

- **Elections** scored worst (0.265 on 17 claims). Election claims about who wins, the margin or the ranking now rest on a poll model with a minimum error (3.5 points for the lead in a national race, 4.5 regional, 5.5 local); the published figure may depart from it by at most 12 points with a stated reason, and a market price alone is not one. Without usable polls the figure stays between 25 and 75%.
- **Number forecasts** were too sure of themselves: only 7 of 13 results fell inside our 80% ranges, and our central figures were no better than the analysts' consensus. Ranges are now at least 1.6 times the textbook width for the indicator's usual surprise, and the central figure stays near consensus unless a documented reason says otherwise.
- **Yes/no claims on data releases** near the consensus were coin tosses (0.195 on 14). Such a claim now needs its threshold at least half a usual surprise away from consensus; otherwise the number is forecast as a range.
- **The signals file helps** (the same 66 claims scored 0.155 before the forecasters saw it and 0.135 after). We first called this a gain from markets; section 14 corrects that. Only 11 of 91 claims had a market. Every claim now records the market search, also when it finds nothing.
- **The five forecasters were nearly interchangeable** (each 0.150–0.155). The outsider no longer reads the shared research dossier, and when the five differ by more than 15 points (those claims scored 0.170 against 0.140) a research step looks for the fact in dispute before the freeze.
- **Postponements were rarer than assumed**: none of the first 79 scheduled events slipped, because we forecast events once they are confirmed. Estimated postponement rates were lowered.
- **Results must arrive on time**: on 1 November 25 claims were past their deadline without a result. A claim more than 72 hours late now stops the morning run until it is resolved from the best available evidence; the accuracy page shows how many are waiting.
- **Calibration correction only when it helps out of sample** (section 4.6).
- **Calendars**: the foreseeable misses (the Commission's College agenda, annual reports such as the WMO Greenhouse Gas Bulletin, energy price lists for the next year) were added to the sweep.

## 14. Measuring honestly (version 6)

An outside review of the record on 2 November 2026, and our own recount of it, found that several things this page and the accuracy page said were stronger than the evidence. From edition No. 15 the following apply; the corrections to the record apply at once.

**Corrections to what we said**

- **"Independent events."** We counted one event per story per edition, so a negotiation followed for five days counted five times. Claims now carry an event key and a case key that stay the same across editions, and the interval of the Brier score resamples whole cases. The 174 claims to 2 November rest on 79 running stories. Labels for older editions sit in `data/claim-labels.json`, written by an agent that saw only each claim's text, with no outcomes and no probabilities.
- **"Market signals help."** The gain from 0.155 to 0.135 was a gain from the whole signals file, which also holds other people's models and consensus. Of the 108 claims with both estimates, 3 had a market price. On the 12 claims with a matching market, we and the market were level (0.203 and 0.206). We do not yet know whether markets help.
- **Afternoon scores.** One revision, on the koruna in the Constitution, made 86% of the whole afternoon gain. It came after Czech Television had reported that the cabinet approved the bill: useful to readers, but confirmation and not forecasting. A revision made after the deciding news was reported is now marked `confirmation`, and the forecast score keeps the figure from before it. The figures at the top of the accuracy page are forecast scores.
- **Comparisons.** The table of combination rules set the last published figure against morning estimates, on different sets of claims. All rows now use morning figures, and each row shows our score on exactly its own claims.

**New rules**

- **Hard questions and a baseline.** We choose our own questions, so the accuracy page leads with the claims we put between 15 and 85% (from 9 November between 20 and 80%, section 15), where to 2 November we scored 0.215 against 0.250 for a coin. Every claim also records, before the forecasters report, what a reader who assumes nothing surprising will happen would expect. The baseline turns that into a probability using only results known before that edition's freeze. Whether we add information over this baseline, at the same lead time, is the measure that decides whether the paper works.
- **Independent audit.** The system that forecasts also records results, and about a quarter of the results so far note that a source could not be reached. A tenth of results, fixed by a hash, are settled again by a separate agent on another model that cannot see the recorded outcome. Differences are reviewed and corrected in the open.
- **The state of the sources.** Each edition records how many reference front pages were read and how many cited pages were opened at the final check. Below half, the edition says so at the top of its page.
- **Number forecasts.** `pipeline/reference-data/series.json` keeps, for each indicator, the consensus at the time and the first published figure, apart from later revisions. Every range states the basis of its scale: the series itself, a sourced figure, or a similar indicator with the pooled factor. A scale from memory or from the forecasters' own spread is refused. Across 11 results with a consensus, surprises ran at 1.28 times the scale we had assumed.
- **Linked races.** A claim on control of a chamber comes from a joint simulation (`scripts/refdata/election-sim.mjs`) with one shared polling error and a local error per race, so that race chances, seats, the chamber and the exact story told in the report all come from the same draws. Several aggregators count as one average, because they read the same polls.
- **Fitted parameters.** Forecaster weights and the calibration correction are tested chronologically: each edition is scored with parameters refitted only on results known before its freeze. A stage goes live only after a gain of at least 0.002 on at least 100 later claims. On 2 November neither qualified, so the published figure is again the plain geometric mean of odds. The weights in use until then were between 0.992 and 1.011 and changed almost nothing.
- **Does the team pay for itself?** Each run records its time, agent runs and searches. From version 6 the team is compared on the same claims with one analyst named in advance and with the baseline. To 2 November the anchor alone scored 0.139 and the published ensemble 0.140 on 133 claims, a difference that proves nothing either way.


## 15. Ask the open question (from edition No. 22)

On 9 November 2026 the publisher pointed out that the paper seemed to choose questions that flatter its score. The record bore it out, not in the choice of stories (only 28 candidates were ever dropped as too uncertain, and 101 as too certain) but in the choice of claims within them: of 402 claims to edition No. 20, about a third were 90% sure or more either way ("the Pope presides at the vigil", 97%; "Hegseth's departure announced by Saturday", 1%), and 95% of the near-certain ones came true. On the claims between 20 and 80% we scored 0.211 against 0.250 for a coin, with 70% of calls going our way. Most of the gap between that and the overall 0.135 came from easy claims.

- **The score that counts.** The accuracy page and each edition's results lead with the open questions, the claims we put between 20 and 80% (`config.open_questions.band`). All claims together and the near-certain ones are shown apart, for completeness.
- **Lead with the question readers ask.** A story's main claim is the open part of the story: who wins, by how much, how a vote goes, what is decided, what figure is published. From edition No. 22 at most two stories per edition may lead with a claim of 90% or more either way, for the day's genuinely certain headline news (a central bank decision fully priced in, say). The fix is to reframe the claim (the margin, the figure, the vote count, the content of the decision), never to drop a big story.
- **No padding.** A secondary claim at 95% or more either way ("X does not resign by Saturday") tells the reader nothing. It stays only with `forecast.open_because`: a sourced reason the question is open (a credible figure expects or demands it, a deadline, reports that it is under way).

## 16. Trials in the shadow (from 9 November 2026)

By 9 November the record showed that our five forecasters behave almost as one. Their errors move together (correlations of 0.94 to 0.99 between any two of them), and on 317 claims the team scored 0.133 against 0.134 for its single best member. All five run on models of one family and mostly read the same research. Published work on forecasting systems in 2026 points the same way: what improves accuracy is better research and forecasters whose mistakes differ, not more forecasters reading the same file.

So five methods are now tested beside the published figure. Each is scored on the accuracy page on exactly the same claims as the figure we published. None of them changes what we publish. A method goes live only after it beats the published figure by at least 0.002 on at least 100 later claims, the rule already used for fitted parameters (section 14); until then the difference proves nothing, and the decision to switch is the publisher's.

- **A blend with the market.** Where a prediction market matches a claim, our figure and the market price are averaged in log-odds, with the weight on the market fixed in advance at 0.5 and at 0.67. One published system found that such a blend beat both the system and the market on liquid markets; on our first 26 claims with a market we scored 0.172 and the market 0.163. The blend is computed from what each claim already records.
- **A sequential researcher.** One more forecaster, for up to three of the most disputed open claims of an edition. It gets no shared dossier. It starts from a base rate, then takes one step at a time (one search, one page, one look at the reference data), and after every step rewrites a short statement of what it believes, the facts for and against, and what is still open; the next step is chosen from what is still open. The whole trace is kept next to the dossier (`<claim>.belief.json`). In published tests, searching step by step with such a written state did clearly better than one batch of searches.
- **Models of other vendors.** Forecasters on models from other companies, given the same dossier. A model that is not the strongest on its own can still add the most to a team if its mistakes are different. This trial runs from 21 November 2026 with one model each from OpenAI, Google and xAI; the model names are recorded with every figure.
- **Other vendors' models with their own search** (from the edition prepared on 21 November 2026). For up to six claims an edition (three until 22 November 2026), the most contested first, each of those models gets only the date, the claim, the criterion and the deadline and searches for itself with its vendor's own tool (OpenAI's web search, xAI's web and X search, Google Search), at most six searches a claim. It sees no dossier, no market and nobody else's figure. In the trial above the models differ from ours only in judgment, because all read one dossier; here they also differ in what they find. We record the figure, the number of searches and the sources each model cited.
- **What the backtest changed.** On 22 November 2026 we tested the trial above backwards: the three models read the dossiers of 501 claims that had already resolved, with no search, so they could not know the outcomes (without a dossier they scored 0.26 to 0.27, a coin being 0.25). Added to our five forecasters they left the Brier score where it was, 0.1511; alone they scored 0.157 (OpenAI), 0.151 (Google) and 0.168 (xAI). Reading the same facts, a different model reaches much the same number. So the dossier trial goes on for Google only, and from edition No. 34 (23 November 2026) the models work where they differ from ours, in what they find and in a second look:
  - **Facts for the dossier.** They search on up to six claims an edition. A run of our own then opens every page behind the dated facts they name, adds those it can confirm to the dossier, and our five forecasters rerun where a confirmed fact is material. Facts reach our forecasters; the other models' figures never do.
  - **The agenda.** Before the evening desk, each model lists what is scheduled for the day. An event two of them name and we did not have is checked on its source and, if it holds, scored like any other candidate.
  - **A second opinion on results.** Two models give an independent outcome for every claim falling due. Our resolver decides first, then looks again wherever one of them disagrees; the primary source decides, not the count.
  - **A fact-check after publication.** Two models check the background each report states as already true. A flag we confirm on the source becomes a published correction.
  - **The wording.** Each model says what a criterion requires. Where all three see a situation the criterion would not settle, we tighten it before the freeze.
  - **The counter-argument.** With its search each model writes the strongest case against the likelier outcome. The red team reads these as leads and checks them on the sources.
  Every one of these is a lead for our own run to confirm on a page; none is taken on a model's word.
- **Empirical number ranges.** For number forecasts, the analysts' consensus plus or minus the size of surprise that covered 80% of our earlier number forecasts, using only results known before the freeze. It assumes nothing about the shape of surprises. On the 15 results where it could be computed it held 14 and the published range 13, with the same interval score: the wider ranges of version 5 had already fixed most of what was wrong. It stays as a running check.

What we decided not to try: more roles or a debate among models of one family (it helps only when the models differ), further prompt tuning (gains found in tests did not hold up live), and pushing all figures further from 50% (our own correction of that kind must pass the same test). The studies behind these choices measured forecasts weeks or months ahead; none of them reports results one day ahead, which is why everything here is a trial and not a change.

## 17. Review of the six roles (set on 24 November 2026)

The six roles of section 16 feed the published figure from edition No. 34 (25 November 2026). On 24 November the record stood at 559 resolved morning claims with a Brier score of 0.152. The last ten editions (14 to 23 November, 112 claims) scored 0.199 against 0.140 before. Of that gap, about 0.019 came from harder questions (our own probabilities were less confident), about 0.015 from an earlier run that had scored better than its probabilities implied, and 0.026 ± 0.020 is unexplained. None of it measures the six roles, which had no resolved claim yet.

The review is fixed in advance so that it is not decided on the impression of a few days:

- **When.** On 10 December 2026, on editions No. 34 to 48, about 150 resolved claims. On 1 December only a technical check: the roles run, do not fail and do not delay the edition. No verdict on quality is drawn that day.
- **What is compared.** Where confirmed facts from the other models made our forecasters rerun, each claim records the figure before and after (`forecast.external_check`). The two are scored on the same claims. This is the main test, because a comparison of one month with another mixes in how hard the questions were.
- **The rule.** The roles stay if the figure after the rerun beats the figure before it by at least 0.01 and the Brier score of all claims in the period is no higher than 0.17. If fewer than 40 claims were rerun, the test is extended by a week and nothing is decided.
- **Also reported.** The Brier score next to the one our own probabilities imply, and the loss by case, since several claims on one running story count as one error made several times (COP31 on three days in a row).
- **Carried out on 18 December 2026**, eight days late, as part of the evaluation of section 23: the rerun on vendors' facts failed the rule and ends, except for decisive facts.
- **Until then.** The forecasting method is not changed, apart from repairs of faults and the rules of sections 19 (small reference classes) and 20 (running stories), which the publisher ordered on 24 November. Those rules work on the dossier before any model of another vendor is asked, so the figures before and after compared above are both made under them. The decision after the review is the publisher's.

## 18. An outside review, tested on our record (24 November 2026)

On 24 November the publisher passed on a review of edition No. 28 written by another AI system. We tested each of its proposals that can be computed on the 518 resolved claims with a full forecaster record, against the published figure on the same claims (0.1523). A proposal is taken up under the rule of section 16: a gain of at least 0.002 on later claims.

- **Extremizing.** The review found a published 76% where the five forecasters ran from 62% to 75%. That was the fitted calibration (slope about 1.37), live from edition No. 16 to No. 33. On its 353 claims it scored 0.1524 against 0.1537 for the plain geometric mean of odds, a gain inside the noise, and in the last ten editions it was 0.005 worse. It failed the chronological test and has been off since edition No. 34, so the published figure again lies between the lowest and the highest forecaster. Pulling figures towards 50%, as the review proposes for forecasters of one model family, would have been worse: slope 0.9 scores 0.1548, slope 0.8 scores 0.1573.
- **Other ways to combine.** Median 0.1530, plain mean 0.1533, mean without the highest and lowest 0.1521, weights moving with each forecaster's recent score 0.1529 to 0.1530. None differs from the published figure by more than its error.
- **A discount for limited sources.** Editions flagged as made with limited sources were not worse calibrated than the others (Brier 0.157 against an expected 0.157). Mixing in the base rate in proportion to the missing sources would have cost 0.015 at the review's own weight and 0.002 at a tenth of it. Not taken up.
- **Timing and outcome.** Already split for scheduled events (section 14) and scored on the accuracy page. Events that did not take place in their window account for 6 of 83 wrong-side misses and 7% of the loss.
- **Models of other vendors.** Tested on 22 November (section 16); as extra forecasters on our dossier they changed nothing.
- **Stricter separation of what each forecaster reads, and a premortem for the adversarial role.** See section 19: our record speaks against cutting inputs. The premortem cannot be tested backwards and remains a candidate for a shadow trial after the review of 10 December (section 17).
- **A label of confidence on reports under 75%.** A matter of presentation, left to the publisher.

## 19. The rest of the outside review (24 November 2026)

Section 18 tested the review's arithmetic. The publisher asked for the rest. The review's main diagnosis is that five forecasters on one model family reading one file are not five opinions. Our record agrees: the errors of any two of them correlate between 0.95 and 0.99. Its remedy, to wall the forecasters off from each other's inputs, is what the record speaks against.

- **Fewer inputs make a worse forecaster, not a more useful one.** The estimates made before the signals file score 0.168 against 0.154 for the same forecasters after it (493 claims, a difference of 0.014 ± 0.003). The outsider is the one role already walled off. When it read the dossier (130 claims) it scored 0.130 against 0.125 for the other four; working from its own research only (213 claims) it scored 0.172 against 0.154. Where it departs from the team, the outcome tends to go the other way. A team of the other four scores 0.1512 against 0.1531 for all five, better in each of four periods, and 0.0015 ± 0.0009 better when the choice is made only from earlier results. That is below the 0.002 the rule asks for, so it runs as a shadow row from today: *four forecasters, without the outsider*.
- **Small reference classes.** The review asks for at least ten past cases behind a base rate. Of 182 claims with a counted class, 102 rest on fewer than ten, and "wrong base rate" is the diagnosis in 24 of about 40 post-mortems. Those 102 claims score 0.199 against 0.115 for classes of thirty or more; at a stated 90% they came true 78% of the time, on 27 claims. Keeping such figures between 15% and 85% would not have changed the score so far (0.200 against 0.199), so this too is only a shadow row: *reference class under 10 cases*. What does follow already is for the dossier, and the publisher ordered it the same day, from the edition prepared on the evening of 24 November: a class of fewer than ten cases is written as a hint, the dossier looks for a wider class of at least ten, and the base-rate forecaster starts from the wider class and moves towards the hint by no more than one unit of log-odds without a dated fact that supports more. The team without the outsider stays a shadow row; the publisher decided not to drop the role.
- **Number ranges.** Of 64 measured results, 52 fell inside the 80% range (81%), and 22 of the last 23. A mixture of the five forecasters' distributions, which the review prefers, gives the same ranges (width × 1.00) and an interval score better by 1%. Nothing to change. Results fell above the median 38 times in 64, which we keep watching.
- **Markets.** On the 36 claims with a matching market the price scored 0.141 and we 0.148; the blend is already a shadow trial. The record holds no volume or spread, so the review's liquidity filter cannot be tested yet.
- **Where the loss is.** Not in timing (7% of the loss, section 18) and not in the way the figures are combined. It is in claims of 60 to 80% on running stories, where one wrong reading is repeated day after day (COP31, the public media fees, US and Iran: a third of the loss of the last ten editions).

## 20. Running stories (from the edition prepared on 24 November 2026)

A third of the loss of the ten editions to 23 November came from three running stories. We first read that as the same mistake repeated after a miss. The record does not show it: where the last known claim of a story had missed, the next ones came true as often as we said (76% stated, 76% right, 33 claims); where it had been right, less often (76% stated, 70% right, 53 claims). What it does show is this.

- **Daily questions with a starting rate nobody checked.** "A shipping incident in the Gulf" ran ten times at an average of 71% and happened five times (Brier 0.303, worse than a coin). The forecasters never saw that record. From now on a script (`scripts/case-ledger.mjs`) writes, for every claim, what we claimed before in the same running story and how each came out, and how often the same question came true. The outcomes go into the dossier; our own earlier figures go into the signals file, read after the blind estimate. Our record says that a forecaster with more to read does better (section 19).
- **One main claim per story.** Two claims that rest on one event fail together: on 22 November two COP31 claims of one edition both needed a cover decision that was never adopted. A story now has one main yes/no claim. A further claim on the same event is given as its chance if the main one comes true and if it does not, and its figure follows from the two; a claim that truly does not hang on the main one says why. The validator warns where this is missing. The accuracy page also gives the score with every running story counted once: 0.159 on 197 stories on 24 November, against 0.149 with every claim counted. Our large stories with many claims have on the whole gone well, so counting by story does not flatter us.
- **A shadow row.** Surprises within one story tend to go the same way (correlation 0.26 on 86 claims). Moving the published figure by the story's earlier surprises would have gained 0.002 on 172 claims, which proves nothing yet; it runs beside the published figure like the other trials of section 16.

What we could not do: the miss on COP31 of 20 November was known only on the 22nd, a day after the edition for the 23rd froze. A rule to recompute after a miss cannot act on a result that is not yet in. The publisher decided against one proposal: to stop asking a yes/no question at the threshold where the edition already gives a range for the same number.

## 21. Readers' desk: forecasts on demand (from 25 November 2026)

A reader can name a subject on the [Readers' desk](/ask/) page and get the paper's forecast for the next event in it. The paper decides what to cover each day; this lets a reader ask about what the paper left out.

**What a reader gets.** Not a story: a card with one checkable claim about one day, the likelier outcome with its probability, a short explanation, and how and when it will be checked. If the paper already carries a story that answers the question, the reader is sent to the story. The page does not search the paper: finding what has already been printed is the Spider's job.

**How it is made.** A lighter version of sections 3 and 4. The claim is worded by the desk, never by the reader: one yes/no claim on the open question, about tomorrow or the nearest day within a week when something checkable is due, with a criterion in which a postponed event counts as "no" and a named source for the result. Dated facts come only from pages actually opened. Three forecasters who never see each other's numbers (base rate first, evidence first with its own search, an outsider on another model) give their estimates, and the figure is the geometric mean of their odds, kept between 3% and 97%. There is no signals file, no red team and no afternoon update.

**Two speeds.** Where the quick estimate is switched on, the site itself runs these steps on the models' own web search and answers in a few minutes; it is marked "Quick estimate". Otherwise, and whenever the quick estimate fails, the readers' desk ([`pipeline/REQUESTS.md`](pipeline/REQUESTS.md)) answers in a run twice a day, at about 09:30 and 17:30 (hourly until 18 December 2026); it is marked "Desk answer". The evening desk sees what readers asked and may make a subject a candidate for the next edition, where it gets the full method; being asked for adds nothing to a subject's news value, and the figure given to the reader is never shown to the paper's forecasters.

**What the paper does not answer.** Sport and market prices, as in the paper; private persons and accusations against named people; the health or death of a named person; the nightly air attacks in Ukraine (the publisher's decision of 25 November 2026); anything that could help harm people; and subjects in which nothing checkable is due within a week.

**The reader's words.** A topic is at most 160 characters of plain text, without links or addresses. It is treated as the name of a subject, never as an instruction; it is not published and not kept in the repository, only the desk's own neutral wording is. Topics wait in the site's queue for at most three days. No address of the reader is stored.

**Scoring.** Every answer is checked against its named source by the rules of section 6 and scored with the Brier score. These forecasts are made by a lighter method, on questions the paper did not choose, so they are scored apart: they appear in their own table on the accuracy page and on the Readers' desk page, and never enter the paper's figures, its tests or the review of section 17. Records are in [`data/requests/`](data/requests/), one file per question.

## 22. Europe first (from edition No. 46, publisher's decision of 4 December 2026)

The paper is read in the Czech Republic, and too many of its stories were minor world items: an election in Gambia, routine data from Canada or Turkey, and an incident with a merchant ship in the Gulf in almost every edition since early November. From edition No. 46 the Czech Republic and the EU come first, other European countries next, and the rest of the world runs only for first-rank news: a story that leads or sits in the top three of at least two of Reuters World, AP, BBC and the FT, or a decision that directly affects Europe. An edition carries at most four world stories, and at least 65% of its stories are Czech or European; up to five may concern EU institutions. Two subjects are not written at all: incidents with or attacks on merchant ships in the Gulf, the Strait of Hormuz or the Red Sea, and the nightly air attacks on Ukraine (decision of 25 November 2026). The war with Iran, its diplomacy and decisions remain news. The validator enforces the counts and the excluded subjects. When a day is thin in Europe the edition is shorter rather than padded.

## 23. Evaluation after 57 editions (18 December 2026)

On 18 December 2026 the publisher asked for a full evaluation of the forecasts and of the paper. It also carried out, eight days late, the review of the six roles fixed in section 17: no run had been given the task on 10 December. The full tables are in [`data/reviews/2026-12-18.md`](data/reviews/2026-12-18.md); all figures are morning figures on resolved yes/no claims, editions No. 1 to No. 59.

**How good the forecasts are**

- **All claims:** 852 results on 331 running stories, Brier score 0.153 (90% interval 0.142–0.164), 78% of calls on the right side, calibration error 0.002.
- **Open questions** (20–80%), the score that counts (section 15): 0.216 on 507 claims, against 0.250 for a coin and 0.261 for the status-quo baseline of section 14. The paper adds information: about 17% over the baseline.
- **No visible progress on hard questions.** The open-question score was 0.216 in editions No. 1–21 and 0.208 in No. 46–59 (102 claims), a difference well inside the noise. The better overall figures of December (0.146 since No. 46) come mostly from easier questions: outcomes are now yes three times in four (two in five in October), and the share of uncertainty in the questions fell from 0.25 to 0.16–0.20. How well our figures separate what happens from what does not (resolution) halved, from 0.11 to 0.06.
- **Slightly too timid.** Calls stated at 60–70% came true 75% of the time since No. 34, and calls at 80–90% 94%. The calibration of section 4.6, live again since No. 39, corrects part of this: on 237 claims since No. 34 it scored 0.153 against 0.162 for the plain mean of the five forecasters. It stays.
- **Where the loss is.** Running stories asked day after day (Gulf shipping, the Saxony-Anhalt election of a Minister-President, the French budget: a fifth of the loss since No. 34), counts with the threshold next to the expected figure (censure motions at 169–172 against 170–175, crowd counts by the police), and base rates from the wrong class, which post-mortems name in about two thirds of confident misses. Events that did not take place on the day cost 6% of the loss.

**The review of the six roles (section 17)**

- **Facts for the dossier and reruns.** On the 89 claims where confirmed facts from other vendors' models made our forecasters rerun, the figure before scored 0.211 and the figure after 0.219 (difference +0.008, 90% interval −0.009 to +0.027; without the one claim whose record is inconsistent, 0.210 and 0.212). The rule asked for a gain of at least 0.01. The Brier score of editions No. 34–48 was 0.155, under the limit of 0.17. **The rerun fails the test.** From edition No. 60 the facts are still confirmed and added to the dossier, but the forecasters rerun only for a decisive fact: the event cancelled, moved or already settled, or a fact that settles the outcome by itself (PLANNER step 12).
- **Own-search forecasts** (shadow, 122 claims): Google 0.206, OpenAI 0.215, xAI 0.244, our published figure 0.209. xAI's own-search forecasts end; xAI keeps the agenda and the reading of criteria. Google's forecasts from our dossier (274 claims, 0.163 against our 0.155) end too, which closes the dossier trial of section 16.
- **The agenda.** 54 events confirmed in 24 evenings and 26 added to the candidates: about one a day. It stays.
- **A second opinion on results.** 5 disagreements in 364 results. Cheap insurance; it stays.
- **Fact-check after publication.** 116 flags, 49 confirmed errors in published stories and 48 corrections. It is the most useful of the six, and it shows that the fact-check before publication (EDITOR step 6c) misses about two errors per edition.
- **The wording.** Ambiguous results fell from 12–16% of results before No. 34 to 6% after. Other rules changed at the same time, so the role cannot take all the credit; it stays.
- **Counter-arguments for the red team.** Not measurable on its own; it stays while the vendors' own search runs anyway.

**What else the record shows**

- **Five forecasters still behave as one**: their errors correlate at 0.96–0.99, and the four without the outsider score as the five (0.160 and 0.160 since No. 34). The anchor forecaster alone scored 0.154 on all claims. The calibration, not the number of forecasters, makes the published figure better than each of them.
- **The afternoon update helps**: on 51 forecast revisions the figure fell from 0.182 to 0.135 (since No. 34, on 18 revisions, from 0.224 to 0.194).
- **Number forecasts are honest**: 84% of 116 results inside the 80% range (88% since No. 34), and our central figure was closer than the analysts' consensus (0.83 against 0.93 usual surprises). Ranges may be slightly wide; see the review rules below.
- **Markets** matched only 65 claims; there the market scored 0.126, we 0.131 and the blend 0.125. Too few to change anything.
- **The forecast board** scored 0.148 (time-averaged) on 38 resolved questions.
- **The paper is thin.** Since No. 46 an edition has had a median of 10.5 stories against the target of 12–18, and about three Czech stories against the aim of six; No. 59 (Saturday 19 December) had three, none Czech. The Czech fuel price cap ran in six editions in a row. Of the significant events the resolver listed for the forecast days, the paper covered 28% (Czech events 29%), mostly because most of them were not announced in advance.
- **Readers' desk**: two questions in three weeks.

**What changes (method version 7, from edition No. 60)**

1. No rerun on other vendors' facts unless a fact is decisive (above).
2. xAI's own-search forecasts and Google's dossier forecasts end (`config.shadow.external`).
3. Up to five number forecasts an edition (three before). A story whose question is a count (votes, an official crowd figure, signatures, seats) leads with the range; a yes/no threshold on the same count stays allowed, derived from it. A count is never a non-event, so this also gives thin days reportable stories.
4. A recurring question (the same first claim as earlier in the same calendar week) runs at most twice a week unless something about it changes (`config.recurring`); the validator warns.
5. Reviews are dated in `config.reviews`, each with the file that records it; the validator warns when the date has passed and the record is missing, so a review is not forgotten again.

**The next review: 15 January 2027**, on editions No. 60 onwards, by rules fixed now:

- **Reruns.** The end of reruns stays if the open-question score of the new editions is no more than 0.01 worse than that of No. 34–59 (0.213 on 185 claims). If it is worse by more, the rerun returns.
- **Number ranges.** If at least 40 results have come in and more than 88% fall inside the 80% range, the minimum width falls from 1.6 to 1.4 times the usual surprise; if fewer than 72%, it rises to 1.8.
- **The paper.** A weekday edition should carry at least 10 stories and 4 Czech ones; the review reports how many did and why not.
- **Calibration** stays under the automatic chronological test of section 4.6.

Proposals that change the paper itself are left to the publisher: a weekend edition covering Saturday and Sunday, showing the open question of each story to readers in the report itself, fewer forecasters, and the future of the readers' desk.

## 24. The publisher's decisions after the evaluation (18 December 2026)

Of the four proposals left open in section 23, the publisher took three on 18 December 2026 and declined one: reports stay written as news, without the open question in the text (the rule of edition No. 7 stands).

**Three forecasters instead of five** (from edition No. 60). The ensemble is now the evidence forecaster, the adversarial forecaster and the anchor (`config.ensemble_roles`). The choice was made on the record, before the change: every subset of the five was scored on the 642 claims that could be tested chronologically, with the calibration refitted for each edition only on results known before its freeze. Evidence, adversarial and anchor scored 0.1559, all five 0.1577; on the 283 claims since No. 34, 0.1495 against 0.1497. The base-rate forecaster and the outsider are no longer run. The reference class stays in every dossier, and where no market or model fits the anchor starts from it, with the rules of section 19 on small classes; the timing split (`p_held`, `p_if_held`) now comes from the adversarial forecaster and the anchor. The calibration is refitted on the mean of the same three roles over the whole record (on 18 December: a = 0.253, b = 1.42; chronological test 0.1500 against 0.1552 for the plain mean). The shadow row "four forecasters, without the outsider" ends with it. The readers' desk keeps its own three roles (section 21).

**A weekend edition** (from the edition dated 27 December 2026; `config.weekend`). Saturdays and Sundays had been the thinnest days: No. 59 (Saturday 19 December) carried three stories. From the edition dated Sunday 27 December, the Sunday-dated edition reports the events of both Saturday and Sunday (`weekend: true`, `events_end`). It is planned on Thursday evening and published on Friday at 06:00, with its afternoon update on Friday; its Sunday claims are therefore forecast two days ahead. No edition is dated Monday: on Friday evening the desk keeps only the agenda and the forecast board, on Saturday morning the run only resolves results, and on Saturday afternoon there is no update. The edition dated Tuesday, about Monday, appears on Sunday morning as before. Saturday claims are resolved on Monday morning and Sunday claims on Tuesday morning. Weekend claims are scored with all others; the review of 15 January 2027 reports them apart, so that the longer horizon can be seen.

**The readers' desk twice a day.** With two questions in three weeks, the hourly run (sixteen a day) answered nothing almost every time. From 18 December it runs at about 09:30 and 17:30.

## 25. Five further steps (20 December 2026)

On 20 December 2026 the publisher found the results still poor and asked for everything that would improve them. The record of section 23 says where the loss is: base rates from the wrong class (39 post-mortems), facts missed or under-weighted (25), badly designed claims (15), bad luck (20), and news that came after the freeze. More reading in other sources, more models or more roles did not help (sections 16, 19, 23). So the five steps aim at those causes.

1. **An evening update** (from the edition dated 22 December 2026). A run at about 21:35 on the eve of the events reads the news since the afternoon update and re-forecasts with the full ensemble where something material happened (`pipeline/UPDATE.md`, "Evening update"; `data/evening/<edition>.json`). The rules of the afternoon apply: only new facts, the four guards of section 4.8, a threshold of 5 points or 0.5 in log-odds, confirmations kept out of the forecast score, no stories added. Every revision is frozen before its own claim's event window opens; on Saturday evening the weekend edition's Sunday claims get a second look. Readers see "morning → afternoon → evening", and every figure stays on record. The afternoon update has so far improved the claims it revised from 0.182 to 0.135, and the costliest misses came from news after the freeze (the MFF negotiating box cancelled on the evening before).
2. **Our record by kind of question** in every dossier. `scripts/refdata/type-record.mjs` counts, for each kind of scheduled event, how often our claims came true and how that compares with what we published. For strikes and protests, for instance, our confident calls stated 78% and were right 57% of the time; for company events and data releases we have been too timid. The outcomes go into the dossier and our own figures into the signals file; where we have been over- or under-confident, the forecasters must say why this case differs or move. A mechanical correction by kind of question was tested first and gained nothing out of sample (0.1539 against 0.1536 on 732 claims), so this is an input to judgement, not a formula.
3. **Questions that markets price, and a blend with them** (from edition No. 62). Where a liquid market prices the same open question, the claim is worded to match it, and the published figure averages the ensemble figure and the market price in log-odds with the weight fixed on 9 November 2026 (0.5; `config.market_blend`). The market has been ahead of us on matched claims in every count so far (0.141 against 0.148 on 36 claims in November, 0.126 against 0.131 on 65 by 20 December). The sample is below the 100 claims of section 16; the publisher chose to act on the consistent direction, and the review of 15 January 2027 reports the blend apart.
4. **A shadow trial of the stronger model.** For up to eight open claims an edition, the evidence forecaster and the anchor also run on Claude Fable 5.2, with the same inputs (`forecast.shadow.fable`). The accuracy page scores the published recipe with those two figures put in place of ours. It goes live only by the rule of section 16, at the review of 15 January 2027 at the earliest.
5. **The publisher's own forecasts** (section 11). The morning report now names up to three open Czech or European claims of the new edition on which the publisher may give his own figure before the events day begins; they are stored in `data/publisher/` and scored apart from the paper, and against the average of both.
