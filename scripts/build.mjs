// Builds the static site into dist/: English at /, Czech at /cs/. Run: node scripts/build.mjs
import fs from 'node:fs';
import path from 'node:path';
import { pendingClaims, overdueClaims } from './lib.mjs';
import { ROOT, loadEditions, correctionsFor, resultsFor, claimsOf, scoredClaims, summarise, brier, loadWatchlist, watchScore, watchProbAt, isInterval, intervalCloseness, intervalHit, intervalScore, scaledError, measuredClaims, allResults, slipTable, murphy, skill, loadCalibration, loadPublisher, loadConfig, methodVersion, brierInterval, eventKey, altCombos, loadCoverage, caseKey, baselineMap, statusQuoOf, auditRows, auditSample, marketBlend, combine, shadowP, withVoices, empiricalRanges, geoMeanOdds, loadRequests } from './lib.mjs';
import { REQ, scoredRequests } from './requests-core.mjs';

const DIST = path.join(ROOT, 'dist');
const REPO = 'https://github.com/rgwnf7kth5-dev/Overmorrow';
const LANGS = ['en', 'cs'];

// ---------- interface text ----------
const T = {
  en: {
    locale: 'en-GB', prefix: '', photo: 'Illustrative photo',
    motto: 'Tomorrow happens. Overmorrow reports it. You read it today.',
    places: 'Prague · Brussels · World',
    nav: ['Today', 'Forecast board', 'Archive', 'Accuracy', 'Method', 'Readers’ desk'],
    other: 'Čeština', otherLang: 'cs',
    forecastEdition: (t) => `Forecast edition · written ${t}`,
    forecastPaper: 'Forecast newspaper',
    pilot: 'Pilot',
    reporting: (d) => `Reporting the events of ${d}`,
    weekend: 'Weekend edition', both: (a, b) => `${a} and ${b}`,
    writtenAhead: 'Forecasts written two days ahead',
    latest: 'Latest',
    notice: (d, resolved) => `<b>Every report in this edition is a forecast.</b> Each describes an event scheduled or expected for ${d} and states the outcome we consider most likely, with its probability. The basis line under each report names what it rests on${resolved ? '. Stamps show how each forecast turned out' : ''}.`,
    results: 'Results',
    spider: 'Search the paper',
    wentOurWay: (h, n) => `${h} of ${n} scored calls went our way`,
    openWay: (h, n, b) => `Open questions (20–80%): ${h} of ${n}, Brier ${b}`,
    noScored: 'No scored claims yet',
    brierNote: (b) => `Brier score ${b} (lower is better; 0.250 = always guessing 50%)`,
    awaiting: (n, v) => `${n} awaiting result${v ? `, ${v} void` : ''}`,
    stamp: { yes: 'Came true', no: 'Did not happen', void: 'Void', pending: 'Awaiting result', corrected: 'corrected', measured: 'Measured' },
    iv: { range: '80% range', actual: 'actual', inside: 'inside our range', outside: 'outside our range' },
    limited: (a, b, c, d) => `<b>Limited sources.</b> This edition was made with restricted access to its sources: ${a} of ${b} reference front pages read, ${c} of ${d} cited pages opened at the final check. The others rely on dated excerpts.`,
    upd: { at: (t) => ` · updated ${t}`, banner: (t, r, a) => `<b>Afternoon update, ${t}.</b> ${r} forecast${r === 1 ? '' : 's'} revised, ${a} stor${a === 1 ? 'y' : 'ies'} added. Morning figures stay on record and are scored separately.`, morning: 'morning', afternoon: 'afternoon', evening: 'evening', eveningBanner: (t, r) => `<b>Evening update, ${t}.</b> ${r} forecast${r === 1 ? '' : 's'} revised on the eve of the events. Earlier figures stay on record and are scored separately.`, why: 'Why it changed', added: 'Added in the afternoon update' },
    print: 'Print edition', printBtn: 'Print or save as PDF', printNote: 'One A4 page. Use your browser’s print dialog; choose “Save as PDF” to keep a copy.', printFoot: 'All reports are forecasts written before the events. Results and sources:',
    gave: (p) => `we gave it ${p}`, scale: ['Missed completely', 'Spot on'], scaleNote: 'The figure beside each result is the probability we gave that line in advance, not a success rate. Colour shows how close the forecast came: green when we gave a high probability to what actually happened, red when we gave it a low one.',
    evidence: 'Evidence',
    howChecked: (many) => `How ${many ? 'these claims are' : 'this claim is'} checked`,
    deadline: 'Deadline', window: 'Event window', evidenceAt: 'Evidence expected', 
    basis: 'Basis', basisShow: 'Basis and sources', rewritten: (d) => `Report rewritten in news form on ${d} at the publisher’s request; the forecasts and their figures are unchanged. The original text is in the edition file.`, sources: 'Sources', correction: 'Correction', edNote: 'Editor’s note',
    comingUp: 'Coming Up', comingDek: 'Fixed dates for the next fortnight',
    feed: { title: 'The Overmorrow — morning edition', desc: 'A newspaper written two days ahead: forecasts of tomorrow’s scheduled events, with probabilities, published at 06:00.', item: (date, n) => `${date} (No. ${n})`, notice: (ev) => `Every report below is a forecast of ${ev}, written before the events. The figure is our probability that the line comes true.`, read: 'Read the full edition', results: (date, k, n, b) => `Results of the edition dated ${date}: ${k} of ${n} forecasts went our way (Brier score ${b}).`, more: 'Also in this edition' },
    signup: { h: 'The morning edition by e-mail', p: 'Every morning at about 06:15: the lead and every forecast of the day, with a link to the full edition. Unsubscribe in one click.', ph: 'your@email', btn: 'Subscribe', rss: 'RSS feed' },
    footer: [
      ['About The Overmorrow', 'A newspaper written two days ahead. Every report describes a scheduled or expected event and states the outcome we consider most likely, with a probability. Nothing is edited after publication.'],
      ['Reading the likelihood bars', 'The figure is our estimated probability that the claim in that line comes true. Over many reports, a 70% call should prove right about seven times in ten. The <a href="{p}/accuracy/">accuracy page</a> shows whether it does.'],
      ['Record', `Every edition, forecast and result is kept in a public repository, with the time each was written. <a href="${REPO}">View the source and history</a>.`],
    ],
    archive: { h: 'Archive', lede: 'Every edition as published, with the result of each forecast once it is known.', cols: ['Edition', 'No.', 'Lead story', 'Claims', 'Result'], awaiting: 'Awaiting results', partly: 'Partly resolved', pending: 'pending', pilot: 'pilot' },
    acc: {
      h: 'Accuracy', lede: 'How well our probabilities match what actually happened. Each claim is checked against the primary source named in advance, in the 06:00 run on the date the edition bears.',
      empty: (d) => `No forecasts have been resolved yet. The first results appear on the morning of ${d}, when the claims of edition No. 1 fall due.`,
      howH: 'How we score',
      how: 'Each claim gets a Brier score: the squared difference between our probability and the outcome (1 if it came true, 0 if not). Lower is better. A forecaster who always says 50% scores 0.250. We also keep a log score, which punishes confident misses more heavily, and a calibration chart, which compares our stated probabilities with how often those claims came true.',
      notYet: 'not yet checked',
      byCase: (b, n, bc, nc) => `<b>Counted by running story.</b> All ${n} claims weigh the same in the score of ${b}. When each of the ${nc} running stories counts once, however many claims it carried, the score is ${bc}.`,
      small: (n, ev, lo, hi) => `<b>Small sample.</b> ${n} resolved claims from ${ev} running stories. Several claims on one election, or a week of claims on one negotiation, are not independent tests, so the 90% interval of the Brier score, which resamples whole stories, is ${lo}–${hi}. Differences of a few hundredths mean nothing yet.`,
      hardH: 'What the headline figure hides', hardNote: 'We choose our own questions, and an easy question flatters any score. The open questions are those we put between 20 and 80%. The baseline is fixed in advance and needs no research: it expects things to continue as announced, at the rate at which they have done so up to that morning. The single analyst is one forecaster on their own, the role named in advance in the settings. Each row compares us on the same claims.', hardCols: ['Test', 'Claims', 'Our Brier', 'Benchmark', 'Skill'], hardRows: { hard: 'Open questions (20–80%) against a coin toss', base: 'All claims with a clear status quo against the baseline', analyst: (r) => `All full records against one analyst (${r})`, v6: 'The same, method version 6 and later only' },
      auditH: 'Independent audit of results', auditNote: 'Our system writes its forecasts and also records their results. So a fixed tenth of the results, picked by a hash and not by anyone’s choice, is settled again by a separate agent that cannot see the recorded outcome. Where the two differ, the result is reviewed and any correction is shown.', auditCols: ['', 'Results'], auditRows: ['In the sample', 'Audited', 'Audit agrees', 'Audit differs', 'Audit could not settle it'], auditEmpty: 'The first audit is still to come.',
      runH: 'What a run costs', runNote: 'Recorded by each morning run from method version 6. The forecasters earn their place only if they beat the single analyst and the baseline above by more than these runs cost.', runCols: ['', 'Average'], runRows: ['Editions recorded', 'Minutes per run', 'Agent runs', 'Web searches'], runEmpty: 'Recorded from method version 6.',
      verH: 'By version of the method', verNote: 'The method changes as we learn; each edition records the version it was made under, and old editions are never rescored under new rules. Only the latest version measures the method as it now stands.', verCols: ['Version', 'Editions', 'Claims', 'Events', 'Brier (90% interval)', 'Full forecaster record'],
      ver: { 1: 'Pilot and early editions (no recorded ensemble)', 2: 'Five recorded forecasters', 3: 'Event window, full record, derived numbers', 4: 'Selection by news value, economy desk', 5: 'Lessons from the first 132 results', 6: 'Honest measurement' },
      shadowH: 'Trials in the shadow', shadowNote: (gain, n, since) => `Methods we are testing. Each is computed or recorded beside the published figure and scored on exactly the same claims; none of them changes what we publish. A method goes live only after it beats the published figure by at least ${gain} on at least ${n} later claims. Until then a difference here proves nothing. The blend and the number ranges can be computed from stored data, so they also cover older claims; only claims frozen after the trial began (${since}) count towards the test.`,
      shadowCols: ['Method', 'Claims', 'Since the trial began', 'Running stories', 'Brier', 'Published, same claims', 'Gain'], shadowRows: { blend: (w) => `Blend with the market (weight ${w})`, seq: 'Sequential researcher alone', seqPlus: 'Our forecasters plus the sequential researcher', ext: 'Other vendors’ models alone', extPlus: 'Our forecasters plus other vendors’ models', res: 'Other vendors’ models with their own search, alone', resPlus: 'Our forecasters plus other vendors’ models with their own search', noOutsider: 'Four forecasters, without the outsider', smallClass: 'Reference class under 10 cases: figure kept between 15% and 85%', caseDrift: 'Figure moved by the running story’s earlier surprises', fable: 'Evidence and anchor forecasters on the stronger model (Fable 5.2)' },
      shadowExplain: 'Blend: where a prediction market matches the claim, our figure and the market price are averaged in log-odds with a weight fixed in advance. Sequential researcher: one more forecaster who works without the shared dossier, searches step by step and rewrites a short statement of belief after every step. Other vendors’ models: forecasters on models from other companies, because models of one family tend to make the same mistakes. With their own search: the same models given only the claim, for at most three contested claims an edition, each searching with its vendor’s own tool, so that they differ in what they find as well as in how they judge.', shadowExtOff: 'Other vendors’ models are not switched on yet.',
      shadowIvH: 'Number ranges', shadowIvNote: 'The empirical range is the analysts’ consensus plus or minus the size of surprise that covered 80% of our earlier number forecasts, using only results known before the freeze.', shadowIvCols: ['Range', 'Results', 'Inside the 80% range', 'Interval score'], shadowIvRows: ['Published range', 'Empirical range'], shadowNone: '–',
      comboH: 'Combination rules compared', comboNote: 'All morning figures, frozen at the same time. Each rule is set against our published morning figure on exactly the same claims, so read across a row, not down the table. The blind ensemble is the estimate made before the signals file, which holds other people’s models and consensus as well as markets, so a gain over it does not show that markets helped.', comboCols: ['Rule', 'Claims', 'Brier', 'Our Brier, same claims', 'Skill vs coin'], comboRows: { pub: 'Published morning figure', geo: 'Geometric mean of odds', mean: 'Plain mean', median: 'Median', blind: 'Blind ensemble (before the signals file)', market: 'Market or bookmaker', base: 'Base rate' }, comboEmpty: 'No resolved claim has a full forecaster record yet.',
      decH: 'Timing or outcome?', decNote: 'For scheduled events each forecast is split into the chance that the event happens in the window and the outcome if it does. Scoring the two parts separately shows whether our misses come from the calendar or from the result.', decCols: ['Part', 'Claims', 'Brier'], decRows: ['Event happens in the window', 'Outcome, given it happened'],
      covH: 'What we missed', covNote: 'Each morning the resolver lists the significant events of the forecast day by a fixed procedure (an event counts when it appears in at least two of the reference lists) and marks whether the paper covered it, considered and dropped it, or missed it.', covCols: ['', 'Czech', 'Europe', 'World'], covRows: { covered: 'Covered', dropped: 'Considered, not selected', missed: 'Missed' }, covEmpty: 'Coverage is recorded from edition No. 5 on.',
      figs: ['claims resolved', 'Brier score (0.250 = coin toss)', 'calls that went our way', 'log score (0.69 = coin toss)'],
      openH: 'Open questions', openNote: (lo, hi) => `The score that counts. We choose our own questions, and a claim we put near 0% or 100% (the Pope attends his own vigil) proves almost nothing. These are the claims we put between ${lo} and ${hi}%, where a forecast can be wrong.`, openFigs: ['open questions resolved', 'Brier score (0.250 = coin toss)', 'calls that went our way', 'skill against a coin toss'],
      allNote: (n, b, h, e, eh) => `All ${n} claims together: Brier ${b}, ${h} went our way. Of them ${e} were near-certain (below 20% or above 80%), and ${eh} of those went our way; they are shown for completeness and say little about skill.`,
      calH: 'Calibration', cal: 'Each dot is a group of claims with similar probabilities. On the dashed line, our 70% calls come true 70% of the time. Dots below the line mean we were overconfident; above it, too cautious.',
      calCols: ['Forecast band', 'Claims', 'Average forecast', 'Came true'], axisX: 'Forecast probability', axisY: 'How often it came true',
      secH: 'By section', secCols: ['Section', 'Claims', 'Went our way', 'Brier'],
      trackH: 'Morning edition and afternoon update', trackNote: 'Both versions are frozen and scored on their own. A revision made after the deciding news was already reported helps readers, but it is confirmation rather than forecasting, so the forecast score and the figures at the top of this page leave it out.', trackCols: ['Forecasts', 'Claims', 'Brier'], tracks: ['Morning edition, all claims', 'Forecasts after updates, without confirmations', 'Everything published, with confirmations', 'Revised claims: morning figure', 'Revised claims: afternoon figure'],
      missH: 'Largest misses', missCols: ['Edition', 'Claim', 'Forecast', 'Outcome'], front: 'Front page',
      benchH: 'Against benchmarks', benchNote: 'Each row compares our Brier score with a benchmark on the same claims. Lower is better. A benchmark only counts where it existed when we froze the forecast.', benchCols: ['Benchmark', 'Claims', 'Ours', 'Benchmark'], bench: { coin: 'Coin toss (50%)', base: 'Base rate of the reference class', market: 'Prediction market at freeze', informative: 'Our informative claims only (15–85%)' },
      skillCol: 'Skill',
      skillNote: 'Skill = 1 − our Brier ÷ the benchmark’s Brier: 0 means no better than the benchmark, positive means better, negative worse.',
      bench2: { bookmaker: 'Bookmakers at freeze (margin removed)', platform: 'Forecasting platforms at freeze', exchange: 'Exchanges at freeze' },
      murphyH: 'Calibration and discrimination', murphyNote: 'The Brier score splits into three parts. Calibration error: how far our stated probabilities are from the observed frequencies (lower is better). Discrimination: how well our forecasts separate what happens from what does not (higher is better; a coin toss or a fixed base rate scores zero). Uncertainty: how hard the questions were, which we do not control.',
      murphyCols: ['Part', 'Value'], murphyRows: ['Calibration error', 'Discrimination', 'Uncertainty of the questions', 'Brier ≈ calibration − discrimination + uncertainty'],
      ivH: 'Number forecasts', ivNote: 'Some reports forecast a number (inflation, GDP, a vote count) as a central figure with an 80% range. An honest 80% range contains the result about eight times in ten. The score adds the width of the range to a penalty for results outside it, in units of the indicator’s usual surprise, so lower is better.',
      ivCols: ['Measure', 'Value'], ivRows: ['Number forecasts resolved', 'Results inside our 80% range (target 80%)', 'Interval score (lower is better)', 'Error of our central figure, in usual surprises', 'Error of the analysts’ consensus, same claims'],
      slipH: 'Did the scheduled events happen?', slipNote: 'Much of the risk in a forecast two days ahead is that the event does not take place that day. For each kind of event we start from a prior rate of postponement and update it with our own record; the forecasters use the current rate.', slipCols: ['Kind of event', 'Our record (slipped / checked)', 'Prior', 'Rate now'], slipEmpty: 'No scheduled events checked yet.',
      qualH: 'How checkable our claims were', qualCols: ['Measure', 'Share'], qualRows: ['Claims resolved (including void)', 'Void: the criterion could not be applied', 'Ambiguous: the resolver had to interpret the criterion', 'Resolved more than 48 hours after the deadline', 'Scheduled event did not take place that day', 'Past the deadline, awaiting a result', 'of which more than 72 hours late'],
      calStH: 'Calibration correction', calSt: (n, w, pl, wOn, pOn, a, b) => `${n} claims with a full forecaster record are resolved. Forecaster weights: ${wOn ? 'in use' : `off until ${w} claims are resolved`}. Correction of our own bias: ${pOn ? `in use (intercept ${a}, slope ${b}; a slope above 1 means our raw ensemble was too timid)` : n < pl ? `off until ${pl} claims are resolved` : 'off: tested on each claim left out in turn, it did not improve the score, so the plain ensemble stands'}.`,
      pubH: 'The publisher’s own forecasts', pubNote: 'The publisher may add his own probability to some claims before the events begin. They are not used in the paper; they are scored separately to see whether human judgement adds anything.', pubCols: ['Forecasts', 'Claims', 'Brier'], pubRows: ['The paper', 'The publisher', 'Average of both (log-odds)', 'Publisher, made without seeing the paper'],
      agentH: 'Forecasters in the ensemble', agentNote: 'Brier score of each independent forecaster on the claims it forecast. The published number combines them.', agentCols: ['Forecaster', 'Claims', 'Brier'],
      roles: { 'base-rate': 'Base rate first', evidence: 'Evidence first', adversarial: 'Adversarial', anchor: 'Model or market anchor', outsider: 'Outsider (other model, dossier only)' },
      scopeH: 'Czech Republic, Europe and the world', scopeCols: ['Scope', 'Claims', 'Went our way', 'Brier'],
      watchH: 'Forecast board', watchNote: (n, b) => `${n} resolved question${n === 1 ? '' : 's'}, mean time-averaged Brier ${b}.`,
    },
    watch: {
      h: 'Forecast board', lede: 'Standing questions about the months ahead, each with a deadline and a rule for checking it. We re-forecast them whenever the evidence moves and keep every earlier figure on record.',
      strip: 'On the forecast board', stripDek: 'Our standing questions, latest figures', all: 'All questions',
      cols: ['Question', 'Now', 'Change', 'Market', 'Deadline'], since: (d) => `since ${d}`, none: '–',
      scopes: { cz: 'Czech Republic', europe: 'Europe', world: 'World' },
      how: 'How it is checked', history: 'History', resolvedH: 'Resolved', resolvedCols: ['Question', 'Final', 'Outcome', 'Time-averaged Brier'],
      note: 'The time-averaged Brier score counts every hour the question was open, so a forecast that was right early scores better than one that came round at the end. Market: the price of the matching Polymarket or Kalshi contract when we last checked, where one exists.',
      updated: (t) => `Updated ${t}`,
    },
    ask: {
      h: 'Readers’ desk', lede: 'Name a subject of the news. The paper says what it expects to happen in it tomorrow, or on the nearest day when something is due, with a probability, and checks the answer afterwards like every other forecast.',
      label: 'Your subject', ph: 'e.g. the budget vote in the Chamber', btn: 'Ask',
      rules: (n) => `A subject of public life, in at most ${n} characters. No sport, no market prices, nobody’s private life. The paper words the question itself; your own words are not published. Please enter no personal data.`,
      mineH: 'Your questions',
      listH: 'Answered questions', listEmpty: 'No reader’s question has been answered yet. Yours can be the first.',
      yes: 'Probably yes', no: 'Probably not', even: 'Even chances',
      quick: 'Quick estimate', desk: 'Desk answer', asked: (t) => `asked ${t}`, day: (d) => `Event of ${d}`,
      how: 'How it is checked', checked: 'Result expected',
      howH: 'How this works',
      howP: (m) => `There are two kinds of answer. The <b>quick estimate</b> comes within minutes: one checkable claim about one day, dated facts from pages actually read, and three independent forecasters whose figures are combined. The <b>desk answer</b> is made the same way by the paper’s own run, twice a day (at about 09:30 and 17:30 CET), and is given whenever the quick estimate is off or fails. Subjects readers ask about also go to the evening desk, which may give them the full method and a story in the next edition. Every answer is checked against its named source and scored, apart from the paper’s own record. To search what the paper has already printed, use the spider in the navigation. <a href="${m}">The method, section 21</a>.`,
      scoreH: 'How the answers turned out', figs: ['answers checked', 'Brier score (0.250 = coin toss)', 'went our way'],
      accH: 'Readers’ desk', accNote: 'Forecasts made on demand for readers, by a lighter method, are scored here and nowhere else on this page. They never enter the paper’s own figures.', accCols: ['Answers', 'Checked', 'Brier', 'Went our way'], accRows: ['All', 'Quick estimate', 'Desk answer'], accEmpty: 'No answer to a reader has been checked yet.',
    },
    notFound: ['Page not found', 'Try <a href="{p}/">today’s edition</a> or the <a href="{p}/archive/">archive</a>.'],
  },
  cs: {
    locale: 'cs-CZ', prefix: '/cs', photo: 'Ilustrační foto',
    motto: 'Zítra se to stane. Pozítří se o tom píše. Vy to čtete dnes.',
    places: 'Praha · Brusel · Svět',
    nav: ['Dnes', 'Sledované otázky', 'Archiv', 'Přesnost', 'Metoda', 'Redakce na přání'],
    other: 'English', otherLang: 'en',
    forecastEdition: (t) => `Vydání predikcí · napsáno ${t}`,
    forecastPaper: 'Noviny z pozítří',
    pilot: 'Pilotní',
    reporting: (d) => `Zprávy o událostech: ${d}`,
    weekend: 'Víkendové vydání', both: (a, b) => `${a} a ${b}`,
    writtenAhead: 'Predikce psané dva dny dopředu',
    latest: 'Nejnovější',
    notice: (d, resolved) => `<b>Všechny zprávy v tomto vydání jsou predikce.</b> Každá popisuje událost naplánovanou nebo očekávanou na ${d} a uvádí výsledek, který považujeme za nejpravděpodobnější, s jeho pravděpodobností. Řádek „Podklad“ pod zprávou říká, z čeho vychází${resolved ? '. Razítka ukazují, jak predikce dopadly' : ''}.`,
    results: 'Výsledky',
    spider: 'Hledat v novinách',
    wentOurWay: (h, n) => `${h} z ${n} hodnocených tipů vyšlo`,
    openWay: (h, n, b) => `Otevřené otázky (20–80 %): ${h} z ${n}, Brier ${b}`,
    noScored: 'Zatím žádné hodnocené predikce',
    brierNote: (b) => `Brierovo skóre ${b} (nižší je lepší; 0,250 = tip vždy 50 %)`,
    awaiting: (n, v) => `${n} čeká na výsledek${v ? `, ${v} neplatné` : ''}`,
    stamp: { yes: 'Vyšlo', no: 'Nevyšlo', void: 'Neplatné', pending: 'Čeká na výsledek', corrected: 'opraveno', measured: 'Změřeno' },
    iv: { range: '80% rozpětí', actual: 'skutečnost', inside: 'v našem rozpětí', outside: 'mimo naše rozpětí' },
    limited: (a, b, c, d) => `<b>Omezené podklady.</b> Toto vydání vzniklo s omezeným přístupem ke zdrojům: přečteno ${a} z ${b} referenčních titulních stran, při závěrečné kontrole otevřeno ${c} z ${d} citovaných stránek. Zbytek stojí na datovaných výňatcích.`,
    upd: { at: (t) => ` · aktualizováno ${t}`, banner: (t, r, a) => `<b>Odpolední aktualizace, ${t}.</b> Změněné predikce: ${r}, přidané zprávy: ${a}. Ranní čísla zůstávají v záznamu a hodnotí se zvlášť.`, morning: 'ráno', afternoon: 'odpoledne', evening: 'večer', eveningBanner: (t, r) => `<b>Večerní aktualizace, ${t}.</b> Změněné predikce v předvečer událostí: ${r}. Dřívější čísla zůstávají v záznamu a hodnotí se zvlášť.`, why: 'Proč se to změnilo', added: 'Přidáno v odpolední aktualizaci' },
    print: 'Tisková verze', printBtn: 'Vytisknout nebo uložit jako PDF', printNote: 'Jedna strana A4. Použijte tisk v prohlížeči; volbou „Uložit jako PDF“ si uložíte kopii.', printFoot: 'Všechny zprávy jsou predikce napsané před událostmi. Výsledky a zdroje:',
    gave: (p) => `dávali jsme tomu ${p}`, scale: ['Vůbec nevyšlo', 'Přesně vyšlo'], scaleNote: 'Číslo u výsledku je pravděpodobnost, kterou jsme tvrzení dali předem, ne úspěšnost. Barva ukazuje, jak blízko byla predikce skutečnosti: zelená, když jsme tomu, co se opravdu stalo, dávali vysokou pravděpodobnost, červená, když nízkou.',
    evidence: 'Doklad',
    howChecked: () => 'Jak se to ověří',
    deadline: 'Termín', window: 'Okno události', evidenceAt: 'Doklad se čeká', 
    basis: 'Podklad', basisShow: 'Podklad a zdroje', rewritten: (d) => `Zpráva přepsána do zpravodajské podoby ${d} na žádost vydavatele; predikce a jejich čísla se nezměnily. Původní text je v souboru vydání.`, sources: 'Zdroje', correction: 'Oprava', edNote: 'Poznámka redakce',
    comingUp: 'Co nás čeká', comingDek: 'Pevné termíny na příští dva týdny',
    feed: { title: 'The Overmorrow — ranní vydání', desc: 'Noviny psané dva dny dopředu: predikce zítřejších naplánovaných událostí s pravděpodobnostmi, vychází v 6:00.', item: (date, n) => `${date} (č. ${n})`, notice: (ev) => `Všechny zprávy níže jsou predikce napsané předem (den událostí: ${ev}). Číslo je naše pravděpodobnost, že se daný řádek splní.`, read: 'Celé vydání na webu', results: (date, k, n, b) => `Výsledky vydání z ${date}: vyšlo ${k} z ${n} predikcí (Brierovo skóre ${b}).`, more: 'Dále ve vydání' },
    signup: { h: 'Ranní vydání e-mailem', p: 'Každé ráno kolem 6:15: hlavní zpráva a všechny predikce dne s odkazem na celé vydání. Odhlášení jedním kliknutím.', ph: 'vas@email.cz', btn: 'Odebírat', rss: 'RSS kanál' },
    footer: [
      ['O novinách The Overmorrow', 'Noviny psané dva dny dopředu. Každá zpráva popisuje naplánovanou nebo očekávanou událost a uvádí výsledek, který považujeme za nejpravděpodobnější, s pravděpodobností. Po vydání se nic neupravuje.'],
      ['Jak číst proužky', 'Číslo je náš odhad pravděpodobnosti, že se tvrzení na daném řádku splní. Z mnoha tipů na 70 % by mělo vyjít zhruba sedm z deseti. Jestli to platí, ukazuje <a href="{p}/accuracy/">stránka přesnosti</a>.'],
      ['Záznam', `Každé vydání, predikce i výsledek jsou ve veřejném repozitáři i s časem, kdy vznikly. <a href="${REPO}">Zdroj a historie</a>.`],
    ],
    archive: { h: 'Archiv', lede: 'Všechna vydání tak, jak vyšla, a u každé predikce výsledek, jakmile je znám.', cols: ['Vydání', 'Č.', 'Hlavní zpráva', 'Tvrzení', 'Výsledek'], awaiting: 'Čeká na výsledky', partly: 'Částečně vyhodnoceno', pending: 'čeká', pilot: 'pilotní' },
    acc: {
      h: 'Přesnost', lede: 'Jak dobře naše pravděpodobnosti odpovídají tomu, co se skutečně stalo. Každé tvrzení se ověřuje podle předem určeného primárního zdroje, a to v šest ráno v den, kterým je vydání datováno.',
      empty: (d) => `Zatím nebyla vyhodnocena žádná predikce. První výsledky přibudou ráno ${d}, kdy vyprší termín tvrzení z vydání č. 1.`,
      howH: 'Jak hodnotíme',
      how: 'Každé tvrzení dostane Brierovo skóre: druhou mocninu rozdílu mezi naší pravděpodobností a výsledkem (1, když se splnilo, 0, když ne). Nižší je lepší. Kdo vždy tipuje 50 %, má 0,250. Sledujeme i logaritmické skóre, které víc trestá sebejisté omyly, a kalibrační graf, který porovnává uvedené pravděpodobnosti s tím, jak často se tvrzení splnila.',
      notYet: 'dosud nevyhodnoceno',
      byCase: (b, n, bc, nc) => `<b>Počítáno po kauzách.</b> Ve skóre ${b} váží všech ${n} tvrzení stejně. Když se každá z ${nc} průběžných kauz počítá jednou, ať nesla tvrzení kolik chtěla, je skóre ${bc}.`,
      small: (n, ev, lo, hi) => `<b>Malý vzorek.</b> ${n} vyhodnocených tvrzení z ${ev} průběžných kauz. Několik tvrzení k jedněm volbám ani týden tvrzení o jednom vyjednávání nejsou nezávislé zkoušky, a 90% interval Brierova skóre, který převzorkovává celé kauzy, je proto ${lo}–${hi}. Rozdíly o pár setin zatím nic neznamenají.`,
      hardH: 'Co souhrnné číslo skrývá', hardNote: 'Otázky si vybíráme sami a snadná otázka zlepší každé skóre. Otevřené otázky jsou ty, kterým dáváme 20 až 80 %. Základní model je stanovený předem a nepotřebuje žádnou rešerši: čeká, že věci půjdou dál podle ohlášení, a to s četností, s jakou se tak do onoho rána dělo. Jeden analytik je jediný prognostik sám za sebe, role určená předem v nastavení. Každý řádek nás srovnává na stejných tvrzeních.', hardCols: ['Test', 'Tvrzení', 'Náš Brier', 'Srovnání', 'Dovednost'], hardRows: { hard: 'Otevřené otázky (20–80 %) proti hodu mincí', base: 'Tvrzení s jasným stavem věcí proti základnímu modelu', analyst: (r) => `Úplné záznamy proti jednomu analytikovi (${r})`, v6: 'Totéž, jen metoda verze 6 a novější' },
      auditH: 'Nezávislý audit výsledků', auditNote: 'Náš systém píše předpovědi a sám zapisuje jejich výsledky. Pevnou desetinu výsledků, vybranou hashem a ne něčím rozhodnutím, proto znovu vyhodnocuje samostatný agent, který zapsaný výsledek nevidí. Když se oba liší, výsledek se přezkoumá a případná oprava se zobrazí.', auditCols: ['', 'Výsledky'], auditRows: ['Ve vzorku', 'Prověřeno', 'Audit souhlasí', 'Audit se liší', 'Audit nerozhodl'], auditEmpty: 'První audit teprve proběhne.',
      runH: 'Co běh stojí', runNote: 'Zapisuje každý ranní běh od metody verze 6. Prognostici se vyplatí, jen když porazí jednoho analytika a základní model výše o víc, než tyto běhy stojí.', runCols: ['', 'Průměr'], runRows: ['Zapsaná vydání', 'Minut na běh', 'Spuštění agentů', 'Webových hledání'], runEmpty: 'Zapisuje se od metody verze 6.',
      verH: 'Podle verze metody', verNote: 'Metoda se mění podle toho, co se učíme; každé vydání nese verzi, podle které vzniklo, a stará vydání se podle nových pravidel nepřehodnocují. Metodu v dnešní podobě měří jen poslední verze.', verCols: ['Verze', 'Vydání', 'Tvrzení', 'Události', 'Brier (90% interval)', 'Úplný záznam prognostiků'],
      ver: { 1: 'Pilot a první vydání (bez zaznamenaného týmu)', 2: 'Pět zaznamenaných prognostiků', 3: 'Okno události, úplný záznam, odvozená čísla', 4: 'Výběr podle zpravodajské hodnoty, ekonomika', 5: 'Poučení z prvních 132 výsledků', 6: 'Poctivé měření' },
      shadowH: 'Zkoušky ve stínu', shadowNote: (gain, n, since) => `Metody, které zkoušíme. Každá se počítá nebo zaznamenává vedle zveřejněného čísla a hodnotí se na přesně stejných tvrzeních; žádná nemění to, co vychází. Metoda se nasadí, až když zveřejněné číslo překoná aspoň o ${gain} na nejméně ${n} pozdějších tvrzeních. Do té doby rozdíl v této tabulce nic nedokazuje. Směs a číselná rozpětí lze spočítat z uložených dat, proto zahrnují i starší tvrzení; do zkoušky se počítají jen tvrzení uzavřená po jejím začátku (${since}).`,
      shadowCols: ['Metoda', 'Tvrzení', 'Od začátku zkoušky', 'Běžící příběhy', 'Brier', 'Zveřejněno, stejná tvrzení', 'Zisk'], shadowRows: { blend: (w) => `Směs s trhem (váha ${w})`, seq: 'Postupný rešeršér sám', seqPlus: 'Naši prognostici a postupný rešeršér', ext: 'Modely jiných výrobců samy', extPlus: 'Naši prognostici a modely jiných výrobců', res: 'Modely jiných výrobců s vlastním hledáním samy', resPlus: 'Naši prognostici a modely jiných výrobců s vlastním hledáním', noOutsider: 'Čtyři prognostici, bez outsidera', smallClass: 'Referenční třída pod 10 případů: číslo držené mezi 15 % a 85 %', caseDrift: 'Číslo posunuté o dřívější překvapení v téže kauze', fable: 'Prognostik od zpráv a kotva na silnějším modelu (Fable 5.2)' },
      shadowExplain: 'Směs: kde tvrzení odpovídá predikční trh, průměrujeme naše číslo a cenu trhu v logaritmu šancí s vahou stanovenou předem. Postupný rešeršér: další prognostik, který pracuje bez společného dossieru, hledá krok za krokem a po každém kroku přepíše krátký zápis svého úsudku. Modely jiných výrobců: prognostici na modelech jiných firem, protože modely jedné rodiny dělají stejné chyby. S vlastním hledáním: tytéž modely dostanou jen tvrzení, nejvýš u tří sporných tvrzení vydání, a každý hledá nástrojem svého výrobce, takže se liší i v tom, co najdou, nejen v úsudku.', shadowExtOff: 'Modely jiných výrobců zatím nejsou zapnuté.',
      shadowIvH: 'Číselná rozpětí', shadowIvNote: 'Empirické rozpětí je konsenzus analytiků plus minus překvapení, které pokrylo 80 % našich dřívějších číselných předpovědí; počítá se jen z výsledků známých před uzávěrkou.', shadowIvCols: ['Rozpětí', 'Výsledky', 'Uvnitř 80% rozpětí', 'Intervalové skóre'], shadowIvRows: ['Zveřejněné rozpětí', 'Empirické rozpětí'], shadowNone: '–',
      comboH: 'Srovnání pravidel spojování', comboNote: 'Všechno jsou ranní čísla zamčená ve stejný čas. Každé pravidlo stojí proti našemu zveřejněnému rannímu číslu na přesně stejných tvrzeních, takže se čte po řádcích, ne po sloupci. Slepý tým je odhad před souborem signálů, v němž jsou kromě trhů i cizí modely a konsenzus; zlepšení oproti němu proto neukazuje, že pomohly trhy.', comboCols: ['Pravidlo', 'Tvrzení', 'Brier', 'Náš Brier, stejná tvrzení', 'Dovednost proti minci'], comboRows: { pub: 'Zveřejněné ranní číslo', geo: 'Geometrický průměr šancí', mean: 'Prostý průměr', median: 'Medián', blind: 'Slepý tým (před souborem signálů)', market: 'Trh nebo sázková kancelář', base: 'Základní četnost' }, comboEmpty: 'Zatím není vyhodnocené žádné tvrzení s úplným záznamem prognostiků.',
      decH: 'Termín, nebo výsledek?', decNote: 'U naplánovaných událostí se každá predikce dělí na pravděpodobnost, že se událost v daném okně uskuteční, a na výsledek, pokud se uskuteční. Samostatné hodnocení obou částí ukáže, zda se mýlíme v kalendáři, nebo ve výsledku.', decCols: ['Část', 'Tvrzení', 'Brier'], decRows: ['Událost se v okně uskuteční', 'Výsledek, pokud se uskutečnila'],
      covH: 'Co jsme přehlédli', covNote: 'Hodnotitel každé ráno pevným postupem sestaví seznam významných událostí předpovídaného dne (událost se počítá, když je aspoň ve dvou referenčních přehledech) a označí, zda ji noviny měly, zvažovaly a nevybraly, nebo přehlédly.', covCols: ['', 'Česko', 'Evropa', 'Svět'], covRows: { covered: 'Ve vydání', dropped: 'Zvažováno, nevybráno', missed: 'Přehlédnuto' }, covEmpty: 'Pokrytí se zaznamenává od vydání č. 5.',
      figs: ['vyhodnocených tvrzení', 'Brierovo skóre (0,250 = hod mincí)', 'tipů, které vyšly', 'log. skóre (0,69 = hod mincí)'],
      openH: 'Otevřené otázky', openNote: (lo, hi) => `Skóre, které se počítá. Otázky si vybíráme sami a tvrzení, kterému dáme skoro 0 nebo 100 % (papež se zúčastní vlastní vigilie), nedokazuje skoro nic. Tady jsou tvrzení, kterým jsme dali ${lo} až ${hi} %, kde se předpověď může mýlit.`, openFigs: ['vyhodnocených otevřených otázek', 'Brierovo skóre (0,250 = hod mincí)', 'tipů, které vyšly', 'dovednost proti hodu mincí'],
      allNote: (n, b, h, e, eh) => `Všech ${n} tvrzení dohromady: Brier ${b}, vyšlo ${h}. Z toho ${e} bylo téměř jistých (pod 20 % nebo nad 80 %) a vyšlo z nich ${eh}; uvádíme je pro úplnost, o dovednosti vypovídají málo.`,
      calH: 'Kalibrace', cal: 'Každý bod je skupina tvrzení s podobnou pravděpodobností. Na přerušované čáře se naše tipy na 70 % splní v 70 % případů. Body pod čarou znamenají přílišnou sebejistotu, nad ní přílišnou opatrnost.',
      calCols: ['Pásmo predikce', 'Tvrzení', 'Průměrná predikce', 'Splnilo se'], axisX: 'Predikovaná pravděpodobnost', axisY: 'Jak často se splnilo',
      secH: 'Podle rubrik', secCols: ['Rubrika', 'Tvrzení', 'Vyšlo', 'Brier'],
      trackH: 'Ranní vydání a odpolední aktualizace', trackNote: 'Obě verze jsou zamčené a hodnotí se samostatně. Změna provedená až poté, co rozhodující zpráva vyšla, čtenáři pomůže, ale je to potvrzení, ne předpověď. Skóre předpovědí a čísla v záhlaví stránky ji proto nezahrnují.', trackCols: ['Predikce', 'Tvrzení', 'Brier'], tracks: ['Ranní vydání, všechna tvrzení', 'Předpovědi po aktualizacích, bez potvrzení', 'Vše zveřejněné, včetně potvrzení', 'Změněná tvrzení: ranní číslo', 'Změněná tvrzení: odpolední číslo'],
      missH: 'Největší omyly', missCols: ['Vydání', 'Tvrzení', 'Predikce', 'Výsledek'], front: 'Titulní strana',
      benchH: 'Proti měřítkům', benchNote: 'Každý řádek porovnává naše Brierovo skóre s měřítkem na stejných tvrzeních. Nižší je lepší. Měřítko se počítá jen tam, kde existovalo v okamžiku uzávěrky.', benchCols: ['Měřítko', 'Tvrzení', 'My', 'Měřítko'], bench: { coin: 'Hod mincí (50 %)', base: 'Základní míra referenční třídy', market: 'Predikční trh při uzávěrce', informative: 'Jen naše informativní tvrzení (15–85 %)' },
      skillCol: 'Dovednost',
      skillNote: 'Dovednost = 1 − naše Brierovo skóre ÷ skóre měřítka: 0 znamená ne lépe než měřítko, kladné číslo lépe, záporné hůř.',
      bench2: { bookmaker: 'Sázkové kanceláře při uzávěrce (bez marže)', platform: 'Predikční platformy při uzávěrce', exchange: 'Burzy predikcí při uzávěrce' },
      murphyH: 'Kalibrace a rozlišení', murphyNote: 'Brierovo skóre se dělí na tři části. Chyba kalibrace: jak daleko jsou naše pravděpodobnosti od skutečných četností (nižší je lepší). Rozlišení: jak dobře naše predikce oddělují to, co se stane, od toho, co ne (vyšší je lepší; hod mincí ani pevná základní míra nerozlišují nic). Nejistota: jak těžké otázky byly, což neovlivníme.',
      murphyCols: ['Část', 'Hodnota'], murphyRows: ['Chyba kalibrace', 'Rozlišení', 'Nejistota otázek', 'Brier ≈ kalibrace − rozlišení + nejistota'],
      ivH: 'Číselné predikce', ivNote: 'Některé zprávy předpovídají číslo (inflaci, HDP, počet hlasů) jako střední hodnotu s 80% rozpětím. Poctivé 80% rozpětí obsahuje výsledek zhruba osmkrát z deseti. Skóre sčítá šířku rozpětí a penalizaci za výsledky mimo ně, v jednotkách obvyklého překvapení daného ukazatele, takže nižší je lepší.',
      ivCols: ['Ukazatel', 'Hodnota'], ivRows: ['Vyhodnocené číselné predikce', 'Výsledky v našem 80% rozpětí (cíl 80 %)', 'Intervalové skóre (nižší je lepší)', 'Chyba naší střední hodnoty, v obvyklých překvapeních', 'Chyba konsenzu analytiků na stejných tvrzeních'],
      slipH: 'Konaly se naplánované události?', slipNote: 'Velká část rizika predikce na dva dny dopředu je, že se událost ten den vůbec nekoná. Pro každý druh události vycházíme z výchozí míry odkladů a upřesňujeme ji vlastním záznamem; prognostici používají aktuální míru.', slipCols: ['Druh události', 'Náš záznam (odloženo / ověřeno)', 'Výchozí', 'Míra teď'], slipEmpty: 'Zatím nebyla ověřena žádná naplánovaná událost.',
      qualH: 'Jak dobře šla tvrzení ověřit', qualCols: ['Ukazatel', 'Podíl'], qualRows: ['Vyhodnocená tvrzení (včetně neplatných)', 'Neplatná: kritérium nešlo použít', 'Nejednoznačná: kritérium bylo nutné vykládat', 'Vyhodnoceno déle než 48 hodin po termínu', 'Naplánovaná událost se ten den nekonala', 'Po termínu, čeká na výsledek', 'z toho déle než 72 hodin'],
      calStH: 'Kalibrační korekce', calSt: (n, w, pl, wOn, pOn, a, b) => `Vyhodnocených tvrzení s úplným záznamem prognostiků: ${n}. Váhy prognostiků: ${wOn ? 'používají se' : `vypnuto, dokud nebude vyhodnoceno ${w} tvrzení`}. Korekce vlastního zkreslení: ${pOn ? `používá se (posun ${a}, sklon ${b}; sklon nad 1 znamená, že surový ensemble byl příliš opatrný)` : n < pl ? `vypnuto, dokud nebude vyhodnoceno ${pl} tvrzení` : 'vypnuto: při zkoušce, kdy se každé tvrzení postupně vynechalo, skóre nezlepšila, takže platí prostý průměr týmu'}.`,
      pubH: 'Vlastní odhady vydavatele', pubNote: 'Vydavatel může k některým tvrzením připsat vlastní pravděpodobnost ještě před začátkem událostí. V novinách se nepoužívají; hodnotí se zvlášť, aby bylo vidět, jestli lidský úsudek něco přidává.', pubCols: ['Predikce', 'Tvrzení', 'Brier'], pubRows: ['Noviny', 'Vydavatel', 'Průměr obou (logaritmus šancí)', 'Vydavatel bez znalosti novin'],
      agentH: 'Prognostici v ensemblu', agentNote: 'Brierovo skóre každého nezávislého prognostika na tvrzeních, která odhadoval. Zveřejněné číslo je kombinuje.', agentCols: ['Prognostik', 'Tvrzení', 'Brier'],
      roles: { 'base-rate': 'Od základní míry', evidence: 'Od nejnovějších zpráv', adversarial: 'Ďáblův advokát', anchor: 'Model nebo trh', outsider: 'Nezávislý (jiný model, jen podklad)' },
      scopeH: 'Česko, Evropa a svět', scopeCols: ['Oblast', 'Tvrzení', 'Vyšlo', 'Brier'],
      watchH: 'Sledované otázky', watchNote: (n, b) => `Vyhodnocené otázky: ${n}, průměrné časově vážené Brierovo skóre ${b}.`,
    },
    watch: {
      h: 'Sledované otázky', lede: 'Stálé otázky o nejbližších měsících, každá s termínem a pravidlem, podle kterého se ověří. Předpověď měníme, kdykoli se pohnou podklady, a všechna dřívější čísla zůstávají v záznamu.',
      strip: 'Sledované otázky', stripDek: 'Naše stálé otázky, poslední čísla', all: 'Všechny otázky',
      cols: ['Otázka', 'Teď', 'Změna', 'Trh', 'Termín'], since: (d) => `od ${d}`, none: '–',
      scopes: { cz: 'Česko', europe: 'Evropa', world: 'Svět' },
      how: 'Jak se to ověří', history: 'Vývoj', resolvedH: 'Vyhodnocené', resolvedCols: ['Otázka', 'Poslední', 'Výsledek', 'Časově vážený Brier'],
      note: 'Časově vážené Brierovo skóre započítává každou hodinu, po kterou byla otázka otevřená, takže předpověď, která byla správně brzy, dopadne lépe než ta, která se k výsledku dopracovala až na konci. Trh: cena odpovídajícího kontraktu na Polymarketu nebo Kalshi při poslední kontrole, pokud existuje.',
      updated: (t) => `Aktualizováno ${t}`,
    },
    ask: {
      h: 'Redakce na přání', lede: 'Napište téma ze zpráv. Noviny řeknou, co v něm čekají zítra nebo v nejbližší den, kdy se má něco rozhodnout, s pravděpodobností, a odpověď potom ověří jako každou jinou predikci.',
      label: 'Vaše téma', ph: 'např. hlasování o rozpočtu ve Sněmovně', btn: 'Zeptat se',
      rules: (n) => `Téma z veřejného života, nejvýš ${n} znaků. Žádný sport, žádné ceny na trzích, ničí soukromí. Otázku noviny formulují samy; vaše slova se nezveřejňují. Neuvádějte prosím osobní údaje.`,
      mineH: 'Vaše otázky',
      listH: 'Zodpovězené otázky', listEmpty: 'Zatím nebyla zodpovězena žádná čtenářská otázka. Vaše může být první.',
      yes: 'Spíše ano', no: 'Spíše ne', even: 'Vyrovnané šance',
      quick: 'Rychlý odhad', desk: 'Odpověď redakce', asked: (t) => `dotaz ${t}`, day: (d) => `Událost: ${d}`,
      how: 'Jak se to ověří', checked: 'Výsledek se čeká',
      howH: 'Jak to funguje',
      howP: (m) => `Odpověď je dvojí. <b>Rychlý odhad</b> přijde během několika minut: jedno ověřitelné tvrzení o jednom dni, datovaná fakta ze skutečně přečtených stránek a tři nezávislí prognostici, jejichž čísla se spojí. <b>Odpověď redakce</b> vzniká stejným postupem ve vlastním běhu novin, dvakrát denně (kolem 9.30 a 17.30), a přijde vždy, když je rychlý odhad vypnutý nebo selže. Témata, na která se čtenáři ptají, dostane i večerní redakce, která jim může dát plnou metodu a článek v příštím vydání. Každá odpověď se ověří podle předem určeného zdroje a hodnotí se odděleně od záznamu novin. Co už noviny napsaly, hledá pavouk v navigaci. <a href="${m}">Metoda, oddíl 21</a>.`,
      scoreH: 'Jak odpovědi dopadly', figs: ['ověřených odpovědí', 'Brierovo skóre (0,250 = hod mincí)', 'vyšlo'],
      accH: 'Redakce na přání', accNote: 'Predikce na přání čtenářů, dělané lehčí metodou, se hodnotí tady a nikde jinde na této stránce. Do čísel novin se nikdy nezapočítávají.', accCols: ['Odpovědi', 'Ověřeno', 'Brier', 'Vyšlo'], accRows: ['Všechny', 'Rychlý odhad', 'Odpověď redakce'], accEmpty: 'Zatím nebyla ověřena žádná odpověď čtenáři.',
    },
    notFound: ['Stránka nenalezena', 'Zkuste <a href="{p}/">dnešní vydání</a> nebo <a href="{p}/archive/">archiv</a>.'],
  },
};

// ---------- helpers ----------
const esc = (s = '') => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const pctNum = (p, L) => (L.locale === 'cs-CZ' ? `${Math.round(p * 100)} %` : `${Math.round(p * 100)}%`);
// Reader-facing precision: one decimal unless the claim asks otherwise (display_decimals) or the usual surprise is tiny.
const decimalsOf = (c) => c.display_decimals ?? Math.min(Math.max(...[c.quantiles.q10, c.quantiles.q50, c.quantiles.q90].map((x) => (String(x).split('.')[1] || '').length)), c.scale && c.scale < 0.3 ? 2 : 1);
/** A value of an interval claim with its unit, in the page's number format ("2.4%", "2,4 %", "CZK 386 bn"). */
function ivNum(x, c, L, exact = false) {
  const d = exact ? Math.max(decimalsOf(c), Math.min(3, (String(x).split('.')[1] || '').length)) : decimalsOf(c);
  const t = x.toLocaleString(L.locale, { minimumFractionDigits: d, maximumFractionDigits: d });
  const u = c.unit || '';
  if (!u) return t;
  if (u === '%' || u === 'pp' || u === 'p. b.') return L.locale === 'cs-CZ' || u !== '%' ? `${t} ${u}` : `${t}%`;
  return `${t} ${u}`;
}
const ivRange = (c, L) => `${L.iv.range} ${ivNum(c.quantiles.q10, c, L)}–${ivNum(c.quantiles.q90, c, L)}`;
/** Position of the range on a small bar: the 80% range in the middle half, the median as a tick. */
function ivBar(c, extraValue) {
  const { q10: l, q50: m, q90: u } = c.quantiles;
  const lo = l - (u - l) / 2, hi = u + (u - l) / 2;
  const pos = (x) => Math.max(0, Math.min(100, ((x - lo) / (hi - lo)) * 100)).toFixed(1);
  return `<span class="bar range" aria-hidden="true"><i style="left:${pos(l)}%;width:${(pos(u) - pos(l)).toFixed(1)}%"></i><u style="left:${pos(m)}%"></u>${typeof extraValue === 'number' ? `<em style="left:${pos(extraValue)}%"></em>` : ''}</span>`;
}
const num3 = (x, L) => (L.locale === 'cs-CZ' ? x.toFixed(3).replace('.', ',') : x.toFixed(3));
const LONG = { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' };
const DAY = { weekday: 'long', day: 'numeric', month: 'long' };
const fmtDay = (d, L) => new Intl.DateTimeFormat(L.locale, { day: 'numeric', month: 'long', timeZone: 'UTC' }).format(new Date(`${d}T12:00:00Z`));
const fmtDate = (d, L, opts = LONG) => new Intl.DateTimeFormat(L.locale, { ...opts, timeZone: 'UTC' }).format(new Date(`${d}T12:00:00Z`));
/** The day or days an edition reports: one day, or Saturday and Sunday for a weekend edition (METHODOLOGY 24). */
const fmtEvents = (ed, L) => (ed.weekend && ed.events_end ? L.both(fmtDate(ed.events_date, L, DAY), fmtDate(ed.events_end, L, DAY)) : fmtDate(ed.events_date, L, DAY));
/** The edition's date line, with "Weekend edition" in front when it is one. */
const fmtEdition = (ed, L) => `${ed.weekend ? `${L.weekend} · ` : ''}${fmtDate(ed.edition_date, L)}`;
const fmtStamp = (s, L) => {
  const m = s.match(/^(\d{4}-\d{2}-\d{2})T(\d{2}:\d{2}).*([+-]\d{2}:\d{2}|Z)$/);
  if (!m) return s;
  const zone = { '+01:00': 'CET', '+02:00': 'CEST', Z: 'UTC' }[m[3]] || m[3];
  return `${fmtDate(m[1], L, DAY)}, ${m[2]} ${zone}`;
};
const hhmm = (st) => (st.match(/T(\d{2}:\d{2})/) || [])[1] || '';
const write = (rel, html) => {
  const file = path.join(DIST, rel);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, html);
};
const link = (L, p) => `${L.prefix}${p}`;
const fill = (s, L) => s.replaceAll('{p}', L.prefix);

/** Overlay an edition's Czech text (fields under "cs") onto a copy of it. Falls back to English. */
function localise(ed, lang) {
  if (lang === 'en') return ed;
  const c = structuredClone(ed);
  const top = ed.cs || {};
  if (top.weather && c.weather) Object.assign(c.weather, top.weather);
  if (top.layout) { c.front = top.layout.front; c.sections = top.layout.sections; }
  else if (top.sections) c.sections = c.sections.map((s, i) => ({ ...s, ...(top.sections[i] || {}) }));
  if (top.diary) c.diary = top.diary;
  // With its own layout, the Czech edition may lead with a story that is small in the English one, and vice versa.
  const role = new Map();
  if (top.layout) {
    role.set(top.layout.front.lead, 'lead');
    for (const id of top.layout.front.rail || []) role.set(id, 'rail');
  }
  c.stories = c.stories.map((s) => {
    const x = s.cs || {};
    const out = { ...s };
    if (top.layout) out.size = role.get(s.id) || (s.size === 'lead' || s.size === 'rail' ? 'half' : s.size);
    for (const k of ['kicker', 'headline', 'standfirst', 'body', 'basis', 'analysis']) if (x[k]) out[k] = x[k];
    if (x.table && s.table) out.table = { caption: x.table.caption || s.table.caption, rows: s.table.rows.map((r, i) => ({ ...r, ...(x.table.rows?.[i] || {}) })) };
    out.claims = s.claims.map((cl) => {
      const o = { ...cl, ...(x.claims?.[cl.id] || {}) };
      if (cl.update?.reason_cs) o.update = { ...cl.update, reason: cl.update.reason_cs };
      return o;
    });
    return out;
  });
  return c;
}

// ---------- morning edition by e-mail: RSS feed read by the mailing service, sign-up form ----------
const NEWS = loadConfig().newsletter || {};
const SITE = NEWS.site || 'https://overmorrownews.com';
function signupBox(L) {
  const S = L.signup;
  const rss = `<a href="${link(L, '/feed.xml')}">${S.rss}</a>`;
  if (!NEWS.username) return `<p class="rssline">${rss}</p>`;
  return `<section class="signup" aria-labelledby="signup-h"><h4 id="signup-h">${S.h}</h4><p>${S.p}</p>
<form action="https://buttondown.com/api/emails/embed-subscribe/${esc(NEWS.username)}" method="post" target="_blank"><input type="email" name="email" required placeholder="${S.ph}" aria-label="E-mail"><input type="hidden" name="tag" value="${L === T.cs ? 'cs' : 'en'}"><button type="submit">${S.btn}</button></form><p class="rssline">${rss}</p></section>`;
}
const rfc822 = (iso) => new Date(Date.parse(iso)).toUTCString();
const cdata = (h) => `<![CDATA[${h.replaceAll(']]>', ']]]]><![CDATA[>')}]]>`;
/** E-mail-friendly HTML of one edition, with the morning figures (an afternoon update never changes what was sent). */
function mailHtml(original, L, editions) {
  const lang = L === T.cs ? 'cs' : 'en';
  const ed = localise(original, lang);
  const byId = new Map(ed.stories.map((x) => [x.id, x]));
  const url = `${SITE}${link(L, `/edition/${ed.id}/`)}`;
  const fig = (c) => {
    if (isInterval(c)) { const q = { ...c, quantiles: c.morning_quantiles || c.quantiles }; return `${esc(c.label)}: <b>${ivNum(q.quantiles.q50, q, L)}</b> (${ivRange(q, L)})`; }
    const p = c.morning ?? c.probability;
    return p === null || p === undefined ? '' : `${esc(c.label)}: <b>${pctNum(p, L)}</b>`;
  };
  const claimsList = (st) => `<ul>${st.claims.map((c) => fig(c)).filter(Boolean).map((x) => `<li>${x}</li>`).join('')}</ul>`;
  const lead = byId.get(ed.front.lead);
  let h = `<p><i>${esc(L.feed.notice(fmtEvents(ed, L)))}</i></p>`;
  const dayD = (original.frozen_at || '').slice(0, 10);
  const scored = editions.find((e) => e.edition_date === dayD);
  if (scored) { const sm = summarise(scoredClaims([scored])); if (sm) h += `<p>${esc(L.feed.results(fmtDate(scored.edition_date, L, { day: 'numeric', month: 'long' }), sm.hits, sm.n, num3(sm.brier, L)))} <a href="${SITE}${link(L, `/edition/${scored.id}/`)}">→</a></p>`; }
  if (lead) h += `<p><small>${esc(lead.kicker)}</small></p><h2><a href="${url}">${esc(lead.headline)}</a></h2>${lead.standfirst ? `<p>${esc(lead.standfirst)}</p>` : ''}${claimsList(lead)}`;
  const seen = new Set([ed.front.lead]);
  const rail = (ed.front.rail || []).map((id) => byId.get(id)).filter(Boolean);
  const groups = [];
  if (rail.length) groups.push({ name: L.feed.more, stories: rail });
  for (const sec of ed.sections || []) if (!sec.update) groups.push({ name: sec.name, stories: (sec.stories || []).map((id) => byId.get(id)).filter(Boolean) });
  for (const g of groups) {
    const list = g.stories.filter((x) => !seen.has(x.id));
    if (!list.length) continue;
    h += `<h3>${esc(g.name)}</h3>`;
    for (const st of list) { seen.add(st.id); h += `<p><b>${esc(st.headline)}</b></p>${claimsList(st)}`; }
  }
  h += `<p><a href="${url}"><b>${L.feed.read} →</b></a></p><p><small>${esc(L.motto)}</small></p>`;
  return h;
}
function feedXml(editions, L) {
  const lang = L === T.cs ? 'cs' : 'en';
  const items = [...editions].reverse().slice(0, 10).map((e) => {
    const ed = localise(e, lang);
    const lead = ed.stories.find((x) => x.id === ed.front.lead);
    const url = `${SITE}${link(L, `/edition/${e.id}/`)}`;
    return `<item><title>${esc(L.feed.item(fmtDate(e.edition_date, L), e.number))}: ${esc(lead?.headline || '')}</title><link>${url}</link><guid isPermaLink="true">${url}</guid><pubDate>${rfc822(e.frozen_at)}</pubDate><description>${esc(lead?.standfirst || lead?.headline || '')}</description><content:encoded>${cdata(mailHtml(e, L, editions))}</content:encoded></item>`;
  }).join('\n');
  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:content="http://purl.org/rss/1.0/modules/content/" xmlns:atom="http://www.w3.org/2005/Atom">
<channel><title>${esc(L.feed.title)}</title><link>${SITE}${link(L, '/')}</link><description>${esc(L.feed.desc)}</description><language>${lang}</language><atom:link href="${SITE}${link(L, '/feed.xml')}" rel="self" type="application/rss+xml"/>
${items}
</channel></rss>
`;
}

// ---------- page frame ----------
function layout(L, { title, nav, header, main, description, path: pagePath }) {
  const keys = ['today', 'watch', 'archive', 'accuracy', 'method', 'ask'];
  const hrefs = ['/', '/watch/', '/archive/', '/accuracy/', '/method/', '/ask/'];
  const other = T[L.otherLang];
  return `<!doctype html>
<html lang="${L === T.cs ? 'cs' : 'en'}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description || L.motto)}">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="alternate" hreflang="en" href="${pagePath}">
<link rel="alternate" hreflang="cs" href="/cs${pagePath}">
<link rel="alternate" type="application/rss+xml" title="${esc(L.feed.title)}" href="${link(L, '/feed.xml')}">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Newsreader:ital,opsz,wght@0,6..72,400;0,6..72,500;0,6..72,600;0,6..72,700;1,6..72,400&family=IBM+Plex+Sans+Condensed:wght@400;500;600&display=swap">
<link rel="stylesheet" href="/style.css">
</head>
<body>
<div class="page">
${header}
<nav class="nav" aria-label="Sections">${keys.map((k, i) => `<a href="${link(L, hrefs[i])}"${k === nav ? ' aria-current="page"' : ''}>${L.nav[i]}</a>`).join('')}<button class="spiderbtn" type="button" data-spider title="${L.spider}" aria-label="${L.spider}"><svg viewBox="0 0 28 20" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="1.1" stroke-linecap="round"><path d="M11 8 6 3 1 5M10.5 10 5 8 1 11M10.5 11 5 13 2 17M11 12 7 16 4 19M17 8 22 3 27 5M17.5 10 23 8 27 11M17.5 11 23 13 26 17M17 12 21 16 24 19"/></g><ellipse cx="14" cy="12.5" rx="3.6" ry="4.5" fill="currentColor"/><circle cx="14" cy="6.5" r="2.3" fill="currentColor"/></svg></button><a class="lang" href="${link(other, pagePath)}" hreflang="${L.otherLang}">${L.other}</a></nav>
${main}
${signupBox(L)}
<footer>${L.footer.map(([h, p]) => `<div><h4>${h}</h4><p>${fill(p, L)}</p></div>`).join('')}</footer>
</div>

<script src="/spider.js" defer></script>${nav === 'ask' ? '\n<script src="/ask.js" defer></script>' : ''}
</body>
</html>
`;
}

function masthead(L, ed, latestDate, printHref) {
  const top = ed ? L.forecastEdition(fmtStamp(ed.frozen_at, L)) + (ed.evening ? L.upd.at(hhmm(ed.evening.frozen_at)) : ed.update ? L.upd.at(hhmm(ed.update.frozen_at)) : '') : L.forecastPaper;
  const line = ed
    ? `<span>${fmtEdition(ed, L)}</span><span>No. ${ed.number}${ed.pilot ? ` · ${L.pilot}` : ''}${printHref ? ` · <a href="${printHref}">${L.print}</a>` : ''}</span><span>${L.reporting(fmtEvents(ed, L))}</span>`
    : `<span>${L.writtenAhead}</span><span>${L.latest}: <a href="${link(L, '/')}">${fmtDate(latestDate, L, DAY)}</a></span>`;
  return `<header>
  <div class="topline"><span>${esc(top)}</span><span>${L.places}</span></div>
  <div class="mast"><a href="${link(L, '/')}"><img class="logo" src="/logo.svg" width="400" height="400" alt=""><span class="mastcol"><span class="title">The Overmorrow</span><span class="motto">${esc(L.motto)}</span></span></a></div>
  <script>
  // The motto spans exactly the width of the title, and the logo is as tall as title and motto together.
  (function () {
    var col = document.currentScript.previousElementSibling.querySelector('.mastcol'); if (!col) return;
    var t = col.querySelector('.title'), m = col.querySelector('.motto'), logo = col.parentNode.querySelector('.logo');
    function fit() {
      m.style.fontSize = '100px';
      var w = m.getBoundingClientRect().width, tw = t.getBoundingClientRect().width;
      if (w && tw) m.style.fontSize = Math.max(11, 100 * tw / w * 0.995) + 'px';
      if (getComputedStyle(col.parentNode).flexDirection === 'row') { var h = col.getBoundingClientRect().height; logo.style.width = logo.style.height = h + 'px'; }
      else logo.style.width = logo.style.height = '';
    }
    fit(); (document.fonts ? document.fonts.ready : Promise.resolve()).then(fit);
    var r; window.addEventListener('resize', function () { clearTimeout(r); r = setTimeout(fit, 100); });
  })();
  </script>
  <div class="dateline">${line}</div>
</header>`;
}

// ---------- edition ----------
// How close a forecast came: the probability we gave to what actually happened (1 = spot on, 0 = missed completely).
const closeness = (claim, r) => (!r || !claim ? null : r.outcome === 'measured' && isInterval(claim) ? intervalCloseness(claim, r.value) : r.outcome === 'yes' ? claim.probability : r.outcome === 'no' ? 1 - claim.probability : null);
// Red (0) through amber to green (1).
const hue = (x) => Math.round(4 + 136 * x);

function stampFor(result, L, claim) {
  if (!result) return `<span class="stamp pending">${L.stamp.pending}</span>`;
  const c = closeness(claim, result);
  const style = c === null ? '' : ` style="--h:${hue(c)}"`;
  if (result.outcome === 'measured' && isInterval(claim)) return `<span class="stamp measured scored"${style}>${L.iv.actual} ${ivNum(result.value, claim, L, true)} · ${intervalHit(claim, result.value) ? L.iv.inside : L.iv.outside}${result.corrected ? ` (${L.stamp.corrected})` : ''}</span>`;
  return `<span class="stamp ${result.outcome}${c === null ? '' : ' scored'}"${style}>${L.stamp[result.outcome]}${c === null ? '' : ` · ${L.gave(pctNum(claim.probability, L))}`}${result.corrected ? ` (${L.stamp.corrected})` : ''}</span>`;
}

/** Class and colour for a whole story once results are in: the mean closeness of its resolved claims. */
function storyTone(story, results) {
  const xs = story.claims.map((c) => closeness(c, results.get(c.id))).filter((x) => x !== null);
  if (!xs.length) return { cls: '', style: '' };
  const m = xs.reduce((a, b) => a + b, 0) / xs.length;
  return { cls: ' scored', style: ` style="--h:${hue(m)}"` };
}

function likelihood(claim, results, show, L) {
  const r = results.get(claim.id);
  if (isInterval(claim)) {
    const val = show && r?.outcome === 'measured' ? r.value : undefined;
    const mq = claim.morning_quantiles;
    const was = mq ? `<s title="${L.upd.morning}">${ivNum(mq.q50, claim, L)}</s> → ` : '';
    const ivWhy = mq && claim.update?.reason ? `<p class="why"><b>${L.upd.why}:</b> ${esc(claim.update.reason)}${(claim.update.sources || []).filter((x) => x.url).map((x) => ` <a href="${esc(x.url)}">${esc(x.title)}</a>`).join(';')}</p>` : '';
    return `<div class="lk iv${mq ? ' rev' : ''}">${ivBar(claim, val)}<span>${esc(claim.label)}: ${was}<b>${ivNum(claim.quantiles.q50, claim, L)}</b> <small>(${ivRange(claim, L)})${mq ? ` ${L.upd.afternoon} ${hhmm(claim.update.frozen_at)}` : ''}</small></span>${show ? stampFor(r, L, claim) : ''}</div>${ivWhy}${
      r && r.note ? `<p class="resnote">${esc(r.note)}${r.evidence ? ` <a href="${esc(r.evidence)}">${L.evidence}</a>` : ''}</p>` : ''}`;
  }
  const revised = claim.update && claim.morning !== null && claim.morning !== undefined && claim.morning !== claim.probability;
  const figure = revised
    ? `<s title="${L.upd.morning}">${pctNum(claim.morning, L)}</s> → ${claim.update.stage === 'evening' && claim.afternoon !== null && claim.afternoon !== undefined ? `<s title="${L.upd.afternoon}">${pctNum(claim.afternoon, L)}</s> → ` : ''}<b>${pctNum(claim.probability, L)}</b> <small>${claim.update.stage === 'evening' ? L.upd.evening : L.upd.afternoon} ${hhmm(claim.update.frozen_at)}</small>`
    : `<b>${pctNum(claim.probability, L)}</b>`;
  const why = revised && claim.update.reason ? `<p class="why"><b>${L.upd.why}:</b> ${esc(claim.update.reason)}${(claim.update.sources || []).filter((x) => x.url).map((x) => ` <a href="${esc(x.url)}">${esc(x.title)}</a>`).join(';')}</p>` : '';
  return `<div class="lk${revised ? ' rev' : ''}"><span class="bar" aria-hidden="true"><i style="width:${Math.round(claim.probability * 100)}%"></i></span><span>${esc(claim.label)}: ${figure}</span>${show ? stampFor(r, L, claim) : ''}</div>${why}${
    r && r.note ? `<p class="resnote">${esc(r.note)}${r.evidence ? ` <a href="${esc(r.evidence)}">${L.evidence}</a>` : ''}</p>` : ''}`;
}

function storyHtml(story, results, show, L, opts = {}) {
  const isLead = story.size === 'lead';
  const H = isLead || story.size === 'half' ? 'h3' : 'h4';
  const tableClaims = new Set((story.table?.rows || []).map((r) => r.claim));
  const lines = story.claims.filter((c, i) => i === 0 || !tableClaims.has(c.id)).map((c) => likelihood(c, results, show, L)).join('');
  const table = story.table ? `<figure class="alt"><table><caption>${esc(story.table.caption)}</caption>${story.table.rows.map((row) => {
    const c = story.claims.find((x) => x.id === row.claim);
    const r = results.get(row.claim);
    return `<tr><td>${esc(row.label)}${row.note ? ` <small>· ${esc(row.note)}</small>` : ''}</td><td class="n">${c ? pctNum(c.probability, L) : ''}${show && r ? ` ${stampFor(r, L, c)}` : ''}</td></tr>`;
  }).join('')}</table></figure>` : '';
  const paras = story.body.map((p) => `<p>${esc(p)}</p>`);
  if (table) paras.splice(Math.min(2, paras.length), 0, table);
  const sources = (story.sources || []).filter((s) => s.url).map((s) => `<a href="${esc(s.url)}">${esc(s.title)}</a>`).join('; ');
  const checks = `<details class="check"><summary>${L.howChecked(story.claims.length > 1)}</summary>${story.claims
    .map((c) => `<p><b>${esc(c.text)}</b> ${esc(c.criterion)}${c.event_window ? ` ${L.window}: ${esc(fmtStamp(c.event_window.start, L))} – ${esc(fmtStamp(c.event_window.end, L))}${c.tz ? ` (${esc(c.tz)})` : ''}.` : ''}${c.evidence_at ? ` ${L.evidenceAt}: ${esc(fmtStamp(c.evidence_at, L))}.` : ''} ${L.deadline}: ${esc(fmtStamp(c.resolves_by, L))}.</p>`).join('')}</details>`;
  const fixes = (opts.corrections || []).map((c) => `<p class="correction"><b>${c.kind === 'note' ? L.edNote : L.correction} (${esc(fmtDay(c.date, L))}):</b> ${esc(c.text)}${c.url ? ` <a href="${esc(c.url)}">${L.sources}</a>` : ''}</p>`).join('');
  // Basis, sources and the checking rule stay folded until the reader opens them; editor's notes and corrections stay visible.
  const basis = `<details class="basisbox"><summary>${L.basisShow}</summary>${(story.analysis || []).map((t) => `<p class="analysis">${esc(t)}</p>`).join('')}${story.rewritten ? `<p class="basis">${L.rewritten(fmtDay(story.rewritten, L))}</p>` : ''}<p class="basis">${L.basis}: ${esc(story.basis.replace(/^(Basis|Podklad):\s*/i, ''))}${sources ? ` ${L.sources}: ${sources}.` : ''}</p>${checks}</details>${fixes}`;
  const content = (isLead || opts.wide) && !opts.flat ? `<div class="cols">${paras.join('')}</div>${basis}` : `${paras.join('')}${basis}`;
  const Hx = opts.h || H;
  const ph = opts.photo;
  const photo = ph ? `<figure class="photo"><img src="/photos/${esc(ph.edition)}/${esc(ph.file)}" width="${ph.width}" height="${ph.height}" alt="${esc(ph.alt)}" decoding="async"><figcaption>${esc(ph.caption)} <span class="credit">${L.photo}: ${esc(ph.credit)}, ${ph.license_url ? `<a href="${esc(ph.license_url)}">${esc(ph.license)}</a>` : esc(ph.license)}, <a href="${esc(ph.source_url)}">Wikimedia Commons</a></span></figcaption></figure>` : '';
  const top = opts.top ?? isLead;
  return `${top ? photo : ''}<div class="hgroup"><div class="kicker">${story.added ? `<span class="addtag">${L.upd.added}</span> ` : ''}${esc(story.kicker)}</div><${Hx}>${esc(story.headline)}</${Hx}>${story.standfirst ? `<p class="standfirst">${esc(story.standfirst)}</p>` : ''}${lines}</div>${top ? '' : photo}${content}`;
}

/** Experimental illustrative photographs, kept apart from the frozen edition in data/images/<edition>.json. */
function photosFor(id, lang) {
  const f = path.join(ROOT, 'data', 'images', `${id}.json`);
  if (!fs.existsSync(f)) return {};
  const out = {};
  for (const [sid, p] of Object.entries(JSON.parse(fs.readFileSync(f, 'utf8')).photos || {})) {
    if (!fs.existsSync(path.join(ROOT, 'site', 'photos', id, p.file))) continue;
    out[sid] = { ...p, edition: id, alt: (lang === 'cs' && p.alt_cs) || p.alt, caption: (lang === 'cs' && p.caption_cs) || p.caption };
  }
  return out;
}

// Blank areas are not allowed on the page (publisher's rule, repeated in Nov and Dec 2026). The build estimates heights
// from text length; this script then measures the real page and fixes what the estimate missed:
// 1. front page: while the rail beside the lead ends far above or below it, move a story from a section (a section left empty
//    loses its heading) into the shorter column, whichever move leaves the two ends closest, and shift the width split
//    between the two columns until they end level;
// 2. sections: if any flowing column is left with a blank stretch, move the photo (above the headline or after the
//    text) and, only if that is not enough, use fewer columns.
const NO_GAPS_JS = `(function () {
  var TOL = 110;
  function bottom(el) { var m = 0; el.querySelectorAll('*').forEach(function (e) { var r = e.getClientRects(); for (var i = 0; i < r.length; i++) if (r[i].height > 0) m = Math.max(m, r[i].bottom); }); return m; }
  function blank(f) {
    var n = parseInt(getComputedStyle(f).columnCount, 10) || 1; if (n < 2) return 0;
    var fr = f.getBoundingClientRect(), cw = fr.width / n, b = []; for (var i = 0; i < n; i++) b.push(0);
    f.querySelectorAll('p,h3,h4,figure,.lk,summary,.kicker,li,table').forEach(function (e) { var rs = e.getClientRects(); for (var j = 0; j < rs.length; j++) { var r = rs[j]; if (r.height <= 0) continue; var c = Math.min(n - 1, Math.max(0, Math.floor((r.left + r.width / 2 - fr.left) / cw))); b[c] = Math.max(b[c], r.bottom); } });
    var B = Math.max.apply(null, b); return Math.max.apply(null, b.map(function (x) { return B - x; }));
  }
  // A photo can sit under the headline (as built), above it, or at the end of the text.
  function photos(f, mode) {
    f.querySelectorAll(':scope>.story>.photo').forEach(function (ph) {
      var a = ph.parentNode; if (!ph._home) ph._home = ph.nextSibling;
      if (mode === 'top') a.insertBefore(ph, a.firstChild);
      else if (mode === 'end') a.insertBefore(ph, a.querySelector(':scope>.basisbox'));
      else a.insertBefore(ph, ph._home);
    });
  }
  function fixFlows() {
    document.querySelectorAll('.flow,.cols').forEach(function (f) {
      f.style.columnCount = ''; photos(f, 'mid'); var n = parseInt(getComputedStyle(f).columnCount, 10) || 1, best = null;
      var modes = f.querySelector(':scope>.story>.photo') ? ['mid', 'top', 'end'] : ['mid'];
      outer: for (var k = n; k >= 1; k--) for (var m = 0; m < modes.length; m++) {
        f.style.columnCount = k; photos(f, modes[m]); var g = blank(f);
        if (!best || g < best.g - 20) best = { k: k, m: modes[m], g: g };
        if (g <= TOL) { best = { k: k, m: modes[m], g: g }; break outer; }
      }
      f.style.columnCount = best.k === n ? '' : best.k; photos(f, best.m);
    });
  }
  function toFront(a) {
    a.classList.add('second');
    if (!a.querySelector(':scope>.cols')) { var c = document.createElement('div'); c.className = 'cols'; var first = a.querySelector(':scope>p,:scope>figure.alt'); if (first) { a.insertBefore(c, first); a.querySelectorAll(':scope>p,:scope>figure.alt').forEach(function (p) { c.appendChild(p); }); } }
  }
  function fromFront(a) {
    a.classList.remove('second'); var c = a.querySelector(':scope>.cols'); if (!c) return;
    while (c.firstChild) a.insertBefore(c.firstChild, c); c.remove();
  }
  function balanceFront() {
    var fc = document.querySelector('.frontcol'), rail = document.querySelector('.rail');
    if (!fc || !rail || rail.getBoundingClientRect().left < fc.getBoundingClientRect().right) return;
    for (var moves = 0; moves < 6; moves++) {
      var diff = bottom(fc) - bottom(rail); if (Math.abs(diff) <= TOL) return;
      var target = diff > 0 ? rail : fc, best = null;
      document.querySelectorAll('.flow').forEach(function (f) {
        var arts = f.querySelectorAll(':scope>.story');
        arts.forEach(function (a) {
          var next = a.nextSibling; if (target === fc) toFront(a); target.appendChild(a);
          var d = Math.abs(bottom(fc) - bottom(rail));
          if (target === fc) fromFront(a); f.insertBefore(a, next);
          if (!best || d < best.d) best = { a: a, d: d };
        });
      });
      if (!best || best.d >= Math.abs(diff)) return;
      var from = best.a.parentNode; if (target === fc) toFront(best.a); target.appendChild(best.a);
      if (!from.querySelector(':scope>.story')) { from.hidden = true; var h = from.previousElementSibling; if (h && h.classList.contains('section')) h.hidden = true; }
    }
  }
  // Shift the split between the lead column and the rail (default 8:4 of 12) until both end level.
  function balanceWidth() {
    var g = document.querySelector('main.grid'), fc = document.querySelector('.frontcol'), rail = document.querySelector('.rail');
    if (!g || !fc || !rail) return;
    g.style.gridTemplateColumns = fc.style.gridColumn = rail.style.gridColumn = '';
    if (rail.getBoundingClientRect().left < fc.getBoundingClientRect().right) return;
    var best = null;
    for (var a = 0.50; a <= 0.761; a += 0.02) {
      g.style.gridTemplateColumns = 'minmax(0,' + a.toFixed(2) + 'fr) minmax(0,' + (1 - a).toFixed(2) + 'fr)'; fc.style.gridColumn = '1'; rail.style.gridColumn = '2';
      var score = Math.abs(bottom(fc) - bottom(rail)) + 600 * Math.abs(a - 2 / 3);
      if (!best || score < best.score) best = { a: a, score: score };
    }
    g.style.gridTemplateColumns = 'minmax(0,' + best.a.toFixed(2) + 'fr) minmax(0,' + (1 - best.a).toFixed(2) + 'fr)';
  }
  function run() { fixFlows(); balanceWidth(); balanceFront(); balanceWidth(); fixFlows(); }
  (document.fonts ? document.fonts.ready : Promise.resolve()).then(function () { if (document.readyState === 'complete') run(); else window.addEventListener('load', run); });
  var t; window.addEventListener('resize', function () { clearTimeout(t); t = setTimeout(function () { fixFlows(); balanceWidth(); }, 150); });
})();`;

const spanClass = { half: 's6', third: 's4', quarter: 's3' };

function editionMain(original, L, isLatest = false) {
  const ed = localise(original, L === T.cs ? 'cs' : 'en');
  const results = resultsFor(ed.id);
  const byId = new Map(ed.stories.map((s) => [s.id, s]));
  const show = results.size > 0;
  const sum = summarise(scoredClaims([original]));
  const openSum = summarise(openOnly(scoredClaims([original])));
  const total = claimsOf(original).length;
  const voids = [...results.values()].filter((r) => r.outcome === 'void').length;

  const scorebar = show ? `<div class="scorebar"><b>${L.results}</b><span>${sum ? L.wentOurWay(sum.hits, sum.n) : L.noScored}</span>${sum ? `<span>${L.brierNote(num3(sum.brier, L))}</span>` : ''}${openSum ? `<span>${L.openWay(openSum.hits, openSum.n, num3(openSum.brier, L))}</span>` : ''}<span>${L.awaiting(total - results.size, voids)}</span><span class="legend"><span>${L.scale[0]}</span><i aria-hidden="true"></i><span>${L.scale[1]}</span></span><small>${L.scaleNote}</small></div>` : '';
  const tone = (st) => storyTone(st, results);
  const fixesFor = correctionsFor(original.id, L === T.cs ? 'cs' : 'en');
  const photos = photosFor(original.id, L === T.cs ? 'cs' : 'en');
  const art = (st, cls, wide, extra = {}) => { const t = tone(st); return `<article id="s-${esc(st.id)}" class="story${cls ? ` ${cls}` : ''}${t.cls}"${t.style}>${storyHtml(st, results, show, L, { wide, corrections: fixesFor.get(st.id), photo: photos[st.id], ...extra })}</article>`; };
  // The weather box was dropped on 24 October 2026: a forecast of D+1 weather reads as a report of weather already past.
  const w = null;
  const weather = w ? `<div class="box"><h4>${esc(w.title)}</h4><div class="wx">${w.rows.map(([a, b]) => `<span>${esc(a)}</span><span>${esc(b)}</span>`).join('')}</div>${w.note ? `<p class="note">${esc(w.note)}</p>` : ''}</div>` : '';

  // Front page balance: the lead column (8/12) and the rail (4/12) should end level. Estimate heights from text
  // length per column width; while the rail is clearly taller, move the first story of the sections up under the lead.
  // Heights in px, fitted on rendered editions (November 2026): basis and sources are folded and do not count.
  const textLen = (st) => [st.headline, st.standfirst || '', ...st.body].join(' ').length;
  const railCost = (id) => 0.8 * textLen(byId.get(id)) + 175 + (photos[id] ? 235 : 0);
  const secondCost = (id) => 0.44 * textLen(byId.get(id)) + 150 + (photos[id] ? 300 : 0); // large headline, two columns
  const railIds = [...(ed.front.rail || [])];
  let railH = railIds.reduce((a, id) => a + railCost(id), 0) + (w ? 300 : 0);
  let leadH = 0.21 * textLen(byId.get(ed.front.lead)) + 510 + (photos[ed.front.lead] ? 450 : 0);
  const secs = (ed.sections || []).map((sec) => ({ ...sec, stories: [...sec.stories] }));
  const frontExtra = [];
  // Move section stories up, one at a time, into whichever column is shorter: the rail (an empty or short rail leaves
  // a blank column beside the lead) or under the lead. Best fit first; each section keeps at least one story; a move
  // is made only if it narrows the gap, except that an empty rail always takes one story.
  for (let moves = 0; moves < 5 && Math.abs(leadH - railH) > 120; moves++) {
    const toRail = leadH > railH;
    const gap = Math.abs(leadH - railH);
    const cost = toRail ? railCost : secondCost;
    if (!toRail && frontExtra.length >= 2) break;
    let best = null;
    for (const sec of secs) if (sec.stories.length > 1) for (const id of sec.stories) {
      const miss = Math.abs(gap - cost(id));
      if (!best || miss < best.miss) best = { sec, id, miss };
    }
    if (!best || (best.miss >= gap && !(toRail && !railIds.length))) break;
    best.sec.stories.splice(best.sec.stories.indexOf(best.id), 1);
    if (toRail) { railIds.push(best.id); railH += cost(best.id); }
    else { frontExtra.push(byId.get(best.id)); leadH += cost(best.id); }
  }
  const rail = railIds.map((id) => art(byId.get(id), '')).join('');

  // Sections: stories flow through newspaper columns (3 / 2 / 1 by screen width). Text may continue into the next
  // column, the headline block never splits, so columns end level and no gaps or squeezed columns appear.
  let sections = '';
  for (const sec of secs) {
    sections += `<div class="section"><h2>${esc(sec.name)}</h2>${sec.dek ? `<span>${esc(sec.dek)}</span>` : ''}</div>`;
    sections += `<div class="flow s12">${sec.stories.map((id) => art(byId.get(id), '', false, { flat: true, h: byId.get(id).size === 'half' ? 'h3' : 'h4' })).join('')}</div>`;
  }
  const diary = ed.diary?.length ? `<div class="section"><h2>${L.comingUp}</h2><span>${L.comingDek}</span></div><div class="s12"><ul class="diary">${ed.diary.map((d) => `<li><time>${esc(d.date)}</time>${esc(d.text)}</li>`).join('')}</ul></div>` : '';

  const sa = ed.meta?.source_access;
  const limitedBanner = sa?.limited ? `<p class="updbanner">${L.limited(sa.reference?.read, sa.reference?.total, sa.factcheck?.opened, sa.factcheck?.total)}</p>` : '';
  const updBanner = (ed.update ? `<p class="updbanner">${L.upd.banner(hhmm(ed.update.frozen_at), ed.update.revisions, ed.update.added)}</p>` : '') + (ed.evening ? `<p class="updbanner">${L.upd.eveningBanner(hhmm(ed.evening.frozen_at), ed.evening.revisions)}</p>` : '');
  if (L === T.cs) {
    // Czech edition: two desks side by side, foreign news left, domestic right; tabs on narrow screens.
    const enSec = new Map(); for (const sc of original.sections || []) for (const id of sc.stories) enSec.set(id, sc.name);
    const domestic = (st) => st.desk ? st.desk === 'domestic' : st.id.startsWith('cz-') || /czech/i.test(enSec.get(st.id) || '') || (original.front.rail || []).includes(st.id);
    const enOrder = [original.front.lead, ...(original.front.rail || []), ...(original.sections || []).flatMap((x) => x.stories)];
    const csOrder = [ed.front.lead, ...(ed.front.rail || []), ...(ed.sections || []).flatMap((x) => x.stories)];
    const uniq = (a) => [...new Set(a)].filter((id) => byId.has(id));
    const foreign = uniq(enOrder).filter((id) => !domestic(byId.get(id)));
    const home = uniq([...csOrder, ...enOrder]).filter((id) => domestic(byId.get(id)));
    // Balance: choose the width split and, for the longer desk, one or two inner columns so that both desks end at
    // about the same height. Height is estimated as text length / column width; the lead story always spans the desk.
    const len = (id) => textLen(byId.get(id));
    const est = (ids, extra, share, k) => (ids.reduce((a, id) => a + len(id), 0) + extra) / (share * k) * (k > 1 ? 1.1 : 1);
    let best = null;
    for (let sh = 0.34; sh <= 0.661; sh += 0.02) for (const kf of [1, 2]) for (const kh of [1, 2]) {
      if ((kf === 2 && sh < 0.5) || (kh === 2 && sh > 0.5)) continue; // two inner columns only in the wider desk
      const diff = Math.abs(est(foreign, 0, sh, kf) - est(home, w ? 600 : 0, 1 - sh, kh));
      const score = diff * (1 + 0.15 * (kf + kh - 2)) + Math.abs(sh - 0.5) * 400; // prefer single columns and an even split
      if (!best || score < best.score) best = { score, sh, kf, kh };
    }
    const cols = `style="--fw:${best.sh.toFixed(2)}fr;--hw:${(1 - best.sh).toFixed(2)}fr"`;
    // With two inner columns the whole desk flows, lead included; with one, the lead heads the desk.
    const desk = (ids, key, title, k, tail = '') => `<section class="desk ${key}${k > 1 ? ' two' : ''}" aria-labelledby="desk-${key}"><h2 class="deskhead" id="desk-${key}">${title}</h2><div class="deskbody">${ids.map((id, i) => art(byId.get(id), i === 0 ? 'dlead' : '', false, { flat: true, h: i === 0 ? 'h3' : 'h4', top: i === 0 })).join('')}${tail}</div></section>`;
    // When the domestic desk is still the shorter one, the diary moves into it instead of running across the page.
    const homeShort = est(home, w ? 600 : 0, 1 - best.sh, best.kh) < est(foreign, 0, best.sh, best.kf) * 0.8;
    const diaryBox = ed.diary?.length ? `<div class="box diarybox"><h4>${L.comingUp}</h4><ul class="diary">${ed.diary.map((d) => `<li><time>${esc(d.date)}</time>${esc(d.text)}</li>`).join('')}</ul></div>` : '';
    return `<p class="method">${L.notice(fmtEvents(ed, L), show)}</p>
${limitedBanner}${updBanner}
${scorebar}
<input type="radio" name="desk" id="tab-foreign" class="tabin" checked><input type="radio" name="desk" id="tab-home" class="tabin">
<div class="tabs" role="tablist"><label for="tab-foreign">Zahraničí</label><label for="tab-home">Domácí</label></div>
<main class="desks" ${cols}>
  ${desk(foreign, 'foreign', 'Zahraničí', best.kf)}
  ${desk(home, 'home', 'Domácí', best.kh, weather + (diaryBox ? diaryBox.replace('class="box diarybox"', `class="box diarybox"${homeShort ? '' : ' hidden'}`) : ''))}
</main>
<div class="grid">${isLatest ? watchStrip(L) : ''}${diary ? `<div class="fulldiary"${homeShort ? ' hidden' : ''}>${diary}</div>` : ''}</div>
<script>
// Measure both desks and pick the width split, inner columns and diary placement that end them most nearly level.
(function () {
  var desks = document.querySelector('.desks'); if (!desks) return;
  var f = desks.querySelector('.foreign'), h = desks.querySelector('.home');
  var box = h.querySelector('.diarybox'), full = document.querySelector('.fulldiary');
  function bottom(el) { var m = 0; el.querySelectorAll('.story,.box').forEach(function (e) { if (e.hidden) return; var r = e.getClientRects(); for (var i = 0; i < r.length; i++) m = Math.max(m, r[i].bottom); }); return m; }
  function apply(c) { desks.style.setProperty('--fw', c.sh + 'fr'); desks.style.setProperty('--hw', (1 - c.sh).toFixed(2) + 'fr'); f.classList.toggle('two', c.kf > 1); h.classList.toggle('two', c.kh > 1); if (box) { box.hidden = !c.diary; if (full) full.hidden = c.diary; } }
  function balance() {
    if (getComputedStyle(desks).display !== 'grid') return;
    var best = null;
    for (var sh = 0.34; sh <= 0.701; sh += 0.02) for (var kf = 1; kf <= 2; kf++) for (var kh = 1; kh <= 2; kh++) for (var d = 0; d <= (box ? 1 : 0); d++) {
      if ((kf === 2 && sh < 0.54) || (kh === 2 && sh > 0.46)) continue;
      var c = { sh: +sh.toFixed(2), kf: kf, kh: kh, diary: !!d }; apply(c);
      var diff = Math.abs(bottom(f) - bottom(h));
      var score = diff + 60 * (kf + kh - 2) + 300 * Math.abs(c.sh - 0.5) + (d ? 40 : 0);
      if (!best || score < best.score) { best = c; best.score = score; }
    }
    apply(best);
  }
  var t; window.addEventListener('resize', function () { clearTimeout(t); t = setTimeout(balance, 150); });
  (document.fonts ? document.fonts.ready : Promise.resolve()).then(balance);
})();
</script>`;
  }
  return `<p class="method">${L.notice(fmtEvents(ed, L), show)}</p>
${limitedBanner}${updBanner}
${scorebar}
<main class="grid">
  <div class="frontcol ${rail || weather ? 's8' : 's12'}">${art(byId.get(ed.front.lead), 'lead')}${frontExtra.map((st) => art(st, 'second', true)).join('')}</div>
  ${rail || weather ? `<aside class="rail s4 vr">${rail}${weather}</aside>` : ''}
  ${sections}
  ${isLatest ? watchStrip(L) : ''}
  ${diary}
</main>
<script>${NO_GAPS_JS}</script>`;
}


// ---------- one-page print edition ----------
function printPage(original, L) {
  const ed = localise(original, L === T.cs ? 'cs' : 'en');
  const results = resultsFor(ed.id);
  const byId = new Map(ed.stories.map((s) => [s.id, s]));
  const scored = results.size > 0;
  const claimLine = (c) => {
    const r = results.get(c.id), k = closeness(c, r);
    if (isInterval(c)) {
      const res = scored ? (r ? ` <span class="res"${k === null ? '' : ` style="--h:${hue(k)}"`}>${r.outcome === 'measured' ? `${L.iv.actual} ${ivNum(r.value, c, L, true)}` : L.stamp[r.outcome]}</span>` : ` <span class="res pend">${L.stamp.pending}</span>`) : '';
      return `<p class="lk">${esc(c.label)}: <b>${ivNum(c.quantiles.q50, c, L)}</b> (${ivRange(c, L)})${res}</p>`;
    }
    const res = scored ? (r ? ` <span class="res"${k === null ? '' : ` style="--h:${hue(k)}"`}>${L.stamp[r.outcome]}${k === null ? '' : ` · ${L.gave(pctNum(c.probability, L))}`}</span>` : ` <span class="res pend">${L.stamp.pending}</span>`) : '';
    const rev = c.update && c.morning !== null && c.morning !== undefined && c.morning !== c.probability;
    return `<p class="lk"><span class="bar"><i style="width:${Math.round(c.probability * 100)}%"></i></span>${esc(c.label)}: ${rev ? `<s>${pctNum(c.morning, L)}</s> → ` : ''}<b>${pctNum(c.probability, L)}</b>${res}</p>`;
  };
  const story = (s, lead) => {
    const tableClaims = new Set((s.table?.rows || []).map((r) => r.claim));
    const lines = s.claims.filter((c, i) => i === 0 || !tableClaims.has(c.id)).map(claimLine).join('');
    const table = s.table ? `<table>${s.table.rows.map((row) => { const c = s.claims.find((x) => x.id === row.claim); return `<tr><td>${esc(row.label)}</td><td>${c ? pctNum(c.probability, L) : ''}</td></tr>`; }).join('')}</table>` : '';
    const paras = s.body.map((t, i) => `<p class="${i === 0 ? 'first' : lead ? 'extra lead-extra' : 'extra'}">${esc(t)}</p>`).join('');
    const t = storyTone(s, results);
    return `<article class="${lead ? 'lead' : 'st'}${t.cls}"${t.style}><div class="kick">${esc(s.kicker)}</div><h${lead ? 2 : 3}>${esc(s.headline)}</h${lead ? 2 : 3}>${lead && s.standfirst ? `<p class="stand">${esc(s.standfirst)}</p>` : ''}${lines}${lead ? `<div class="leadcols">${paras}${table}</div>` : paras + table}</article>`;
  };
  const order = [...ed.front.rail, ...ed.sections.flatMap((x) => x.stories)];
  const secOf = new Map(); ed.sections.forEach((x) => x.stories.forEach((id, i) => { if (i === 0) secOf.set(id, x.name); }));
  const flow = order.map((id) => `${secOf.has(id) ? `<h4 class="sec">${esc(secOf.get(id))}</h4>` : ''}${story(byId.get(id), false)}`).join('');
  const w = null; // weather box dropped (see editionMain)
  const extras = `${w ? `<div class="box"><h4>${esc(w.title)}</h4>${w.rows.map(([a, b]) => `<div class="row"><span>${esc(a)}</span><span>${esc(b)}</span></div>`).join('')}</div>` : ''}${ed.diary?.length ? `<div class="box"><h4>${L.comingUp}</h4>${ed.diary.map((d) => `<p><b>${esc(d.date)}</b> ${esc(d.text)}</p>`).join('')}</div>` : ''}`;
  const site = `${L.prefix}/edition/${ed.id}/`;
  return `<!doctype html>
<html lang="${L === T.cs ? 'cs' : 'en'}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>The Overmorrow — ${fmtDate(ed.edition_date, L, { day: 'numeric', month: 'long', year: 'numeric' })} · ${L.print}</title>
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Newsreader:ital,opsz,wght@0,6..72,400;0,6..72,600;0,6..72,700;1,6..72,400&family=IBM+Plex+Sans+Condensed:wght@400;500;600&display=swap">
<style>
@page{size:A4;margin:10mm}
:root{--ink:#111;--ink2:#444;--hair:#bbb;--acc:#1f3a5f;--serif:"Newsreader",Georgia,serif;--sans:"IBM Plex Sans Condensed","Arial Narrow",Arial,sans-serif}
*{box-sizing:border-box}
html{background:#e8e6e1}
body{margin:0;color:var(--ink);font-family:var(--serif)}
.tools{max-width:210mm;margin:16px auto 10px;padding:0 16px;display:flex;gap:14px;align-items:center;flex-wrap:wrap;font-family:var(--sans);font-size:14px}
.tools button{font:inherit;font-weight:600;background:#111;color:#fff;border:0;padding:8px 14px;cursor:pointer}
.tools a{color:var(--ink2)}
.paper{background:#fff;width:210mm;max-width:100%;margin:0 auto 24px;padding:10mm;box-shadow:0 2px 12px rgba(0,0,0,.15);overflow-x:auto}
.sheet{width:190mm;height:277mm;overflow:hidden;font-size:9.5pt;line-height:1.28}
.mh{display:grid;grid-template-columns:auto 1fr auto;align-items:center;gap:4mm;border-bottom:.4mm solid var(--ink);padding-bottom:1.5mm}
.mh img{width:19mm;height:19mm;display:block}
.mh .t{font-weight:700;font-size:2.9em;line-height:1;letter-spacing:-.01em;text-align:center}
.mh .m{font-style:italic;font-size:.95em;color:var(--ink2);text-align:center;margin-top:.8mm}
.mh .r{font-family:var(--sans);font-size:.72em;text-align:right;color:var(--ink2);line-height:1.35}
.dl{display:flex;justify-content:space-between;font-family:var(--sans);font-size:.72em;letter-spacing:.05em;text-transform:uppercase;border-bottom:.8mm double var(--ink);padding:1mm 0;margin-bottom:1.6mm}
.note{font-family:var(--sans);font-size:.7em;color:var(--ink2);margin:0 0 2mm}
.body{column-count:4;column-gap:4mm;column-rule:.2mm solid var(--hair);column-fill:auto;height:var(--bodyh,200mm)}
.lead{column-span:all;border-bottom:.3mm solid var(--ink);padding-bottom:2mm;margin-bottom:2mm}
.lead h2{font-size:1.85em;line-height:1.08;margin:.5mm 0 1mm}
.stand{font-size:1.08em;color:var(--ink2);margin:0 0 1mm}
.leadcols{column-count:3;column-gap:4mm;column-rule:.2mm solid var(--hair)}
.st{break-inside:avoid-column;padding-bottom:1.6mm;margin-bottom:1.6mm;border-bottom:.2mm solid var(--hair)}
h3{font-size:1.18em;line-height:1.12;margin:.3mm 0 .8mm}
h4.sec{font-family:var(--sans);font-size:.75em;letter-spacing:.12em;text-transform:uppercase;border-top:.5mm solid var(--ink);padding-top:.6mm;margin:0 0 1mm;break-after:avoid}
.kick{font-family:var(--sans);font-size:.68em;font-weight:600;letter-spacing:.07em;text-transform:uppercase;color:var(--acc)}
p{margin:0 0 .9mm;hyphens:auto;-webkit-hyphens:auto}
.lk{font-family:var(--sans);font-size:.74em;color:var(--ink2);text-align:left;display:flex;flex-wrap:wrap;align-items:center;gap:1mm 1.5mm}
.lk b{color:var(--ink)}
.bar{display:inline-block;width:9mm;height:.9mm;background:#ddd;position:relative}.bar i{position:absolute;inset:0 auto 0 0;background:var(--acc)}
.res{font-weight:600;text-transform:uppercase;font-size:.92em;padding:0 1mm;color:hsl(var(--h,0) 60% 28%);background:hsl(var(--h,0) 70% 90%)}
.res.pend{color:var(--ink2);background:#eee}
.scored{background:hsl(var(--h) 65% 95%);box-shadow:inset .8mm 0 0 hsl(var(--h) 55% 42%);padding-left:1.8mm}
table{width:100%;border-collapse:collapse;font-family:var(--sans);font-size:.8em;margin:.5mm 0 1mm;break-inside:avoid}
td{border-bottom:.2mm solid var(--hair);padding:.3mm 0}td+td{text-align:right}
.basis{font-family:var(--sans);font-size:.66em;color:var(--ink2);text-align:left;margin-top:.6mm}
.box{break-inside:avoid-column;background:#f1efea;padding:1.5mm 2mm;margin-bottom:1.6mm;font-size:.85em}
.box h4{font-family:var(--sans);font-size:.85em;letter-spacing:.08em;text-transform:uppercase;margin:0 0 .8mm}
.box .row{display:flex;justify-content:space-between;font-family:var(--sans)}
.box p{text-align:left;margin:0 0 .6mm}
.foot{font-family:var(--sans);font-size:.62em;color:var(--ink2);border-top:.4mm solid var(--ink);padding-top:.8mm;margin-top:1mm;display:flex;justify-content:space-between;gap:4mm}
.hide{display:none!important}
@media print{html{background:#fff}.tools{display:none}.paper{box-shadow:none;margin:0;padding:0;width:auto}.sheet{height:277mm}*{-webkit-print-color-adjust:exact;print-color-adjust:exact}}
</style></head>
<body>
<div class="tools"><button type="button" onclick="window.print()">${L.printBtn}</button><span>${L.printNote}</span><a href="${site}">← ${esc(L.nav[0])}</a></div>
<div class="paper"><div class="sheet" id="sheet">
  <div class="mh"><img src="/logo.svg" alt=""><div><div class="t">The Overmorrow</div><div class="m">${esc(L.motto)}</div></div><div class="r">${L.places}<br>No. ${ed.number}${ed.pilot ? ` · ${L.pilot}` : ''}</div></div>
  <div class="dl"><span>${fmtEdition(ed, L)}</span><span>${L.reporting(fmtEvents(ed, L))}</span></div>
  <p class="note">${L.notice(fmtEvents(ed, L), scored)}</p>
  <div class="body" id="body">${story(byId.get(ed.front.lead), true)}${flow}${extras}</div>
  <div class="foot" id="foot"><span>${L.printFoot} <span id="addr">${site}</span></span><span>${L.forecastEdition(fmtStamp(ed.frozen_at, L))}</span></div>
</div></div>
<script>
// Fit the whole edition on one A4 page: drop secondary paragraphs first, then reduce the type size.
(function () {
  const sheet = document.getElementById('sheet'), body = document.getElementById('body'), foot = document.getElementById('foot');
  const mm = (n) => n * 96 / 25.4;
  function setBodyHeight() { const top = body.getBoundingClientRect().top - sheet.getBoundingClientRect().top; body.style.setProperty('--bodyh', (mm(277) - top - foot.offsetHeight - mm(1.5)) + 'px'); }
  function overflows() { setBodyHeight(); return body.scrollWidth > body.clientWidth + 2; }
  function fit() {
    let size = 9.5;
    sheet.style.fontSize = size + 'pt';
    const extras = [...document.querySelectorAll('.extra:not(.lead-extra)')].reverse(), leadExtras = [...document.querySelectorAll('.lead-extra')].reverse();
    while (overflows() && size > 8) { size -= 0.25; sheet.style.fontSize = size + 'pt'; }
    for (const el of extras) { if (!overflows()) break; el.classList.add('hide'); }
    for (const el of leadExtras) { if (!overflows()) break; el.classList.add('hide'); }
    while (overflows() && size > 6) { size -= 0.25; sheet.style.fontSize = size + 'pt'; }
    // Give back whatever still fits: lead paragraphs first, then the others in reading order.
    for (const el of [...leadExtras.reverse(), ...extras.reverse()]) {
      if (!el.classList.contains('hide')) continue;
      el.classList.remove('hide');
      if (overflows()) el.classList.add('hide');
    }
  }
  document.getElementById('addr').textContent = location.host + location.pathname.replace('print/', '');
  (document.fonts ? document.fonts.ready : Promise.resolve()).then(fit);
  window.addEventListener('beforeprint', fit);
})();
</script>
</body></html>
`;
}

// ---------- forecast board ----------
const SCOPES = { en: ['world', 'europe', 'cz'], cs: ['cz', 'europe', 'world'] };
const qText = (q, lang, k) => (lang === 'cs' && q[`${k}_cs`]) || q[k];
const lastH = (q) => (q.history || [])[q.history.length - 1];
/** Change against the figure in force seven days before the latest entry (or the first figure, if younger). */
function watchChange(q) {
  const h = q.history || [];
  if (h.length < 2) return null;
  const last = h[h.length - 1];
  const ref = watchProbAt(q, Date.parse(last.at) - 7 * 864e5) ?? h[0].p;
  return last.p - ref;
}
const signed = (d, L) => (d === null ? '' : d === 0 ? '±0' : `${d > 0 ? '+' : '−'}${Math.round(Math.abs(d) * 100)}`);
function sparkline(q) {
  const h = q.history || [];
  if (h.length < 2) return '';
  const t0 = Date.parse(h[0].at), t1 = Math.max(Date.parse(h[h.length - 1].at), t0 + 1);
  const W = 90, H = 22, x = (t) => ((t - t0) / (t1 - t0)) * W, y = (p) => H - p * H;
  let d = '';
  h.forEach((e, i) => { const X = x(Date.parse(e.at)).toFixed(1), Y = y(e.p).toFixed(1); d += i ? ` H${X} V${Y}` : `M${X} ${Y}`; });
  return `<svg class="spark" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" aria-hidden="true"><line x1="0" y1="${H / 2}" x2="${W}" y2="${H / 2}" stroke="#d6d3cd"/><path d="${d}" fill="none" stroke="#1f3a5f" stroke-width="1.6"/></svg>`;
}
function watchRow(q, L, lang, full) {
  const W = L.watch, last = lastH(q);
  const m = last?.market;
  const ch = watchChange(q);
  const details = full ? `<details class="check"><summary>${W.how}</summary><p><b>${esc(qText(q, lang, 'question'))}</b> ${esc(qText(q, lang, 'criterion'))} ${L.deadline}: ${esc(fmtStamp(q.resolves_by, L))}.</p>${last?.note ? `<p>${esc(qText(last, lang, 'note'))}</p>` : ''}${last?.market_note ? `<p>${esc(qText(last, lang, 'market_note'))}</p>` : ''}<p class="basis">${W.history}: ${(q.history || []).map((h) => `${fmtDate(h.at.slice(0, 10), L, { day: 'numeric', month: 'numeric' })} ${pctNum(h.p, L)}`).join(' · ')}${(q.sources || []).length ? `. ${L.sources}: ${q.sources.map((x) => `<a href="${esc(x.url)}">${esc(x.title)}</a>`).join('; ')}` : ''}.</p></details>` : '';
  return `<tr><td><span class="wq">${esc(qText(q, lang, 'question'))}</span>${details}</td><td class="n"><b>${last ? pctNum(last.p, L) : '–'}</b>${sparkline(q)}</td><td class="n ch${ch > 0 ? ' up' : ch < 0 ? ' down' : ''}">${signed(ch, L)}</td><td class="n">${m && m.p !== null && m.p !== undefined ? `<a href="${esc(m.url)}">${pctNum(m.p, L)}</a>` : W.none}</td><td class="n">${fmtDate(q.resolves_by.slice(0, 10), L, { day: 'numeric', month: 'short' })}</td></tr>`;
}
function watchTable(list, L, lang, full) {
  const W = L.watch;
  return `<div class="tbl"><table class="watch"><thead><tr><th>${W.cols[0]}</th><th class="n">${W.cols[1]}</th><th class="n">${W.cols[2]}</th><th class="n">${W.cols[3]}</th><th class="n">${W.cols[4]}</th></tr></thead><tbody>${list.map((q) => watchRow(q, L, lang, full)).join('')}</tbody></table></div>`;
}
function watchPage(L) {
  const lang = L === T.cs ? 'cs' : 'en', W = L.watch;
  const qs = loadWatchlist().questions || [];
  const open = qs.filter((q) => !q.result), done = qs.filter((q) => q.result);
  const latest = qs.flatMap((q) => q.history || []).map((h) => h.at).sort().pop();
  let out = `<div class="prose wide"><h1>${W.h}</h1><p class="lede">${W.lede}</p>${latest ? `<p class="note">${W.updated(fmtStamp(latest, L))}</p>` : ''}`;
  for (const sc of SCOPES[lang]) {
    const list = open.filter((q) => q.scope === sc).sort((a, b) => a.resolves_by.localeCompare(b.resolves_by));
    if (list.length) out += `<h2>${W.scopes[sc]}</h2>${watchTable(list, L, lang, true)}`;
  }
  if (done.length) {
    out += `<h2>${W.resolvedH}</h2><div class="tbl"><table><thead><tr>${W.resolvedCols.map((c, i) => `<th${i ? ' class="n"' : ''}>${c}</th>`).join('')}</tr></thead><tbody>${done.map((q) => { const sc = watchScore(q); return `<tr><td>${esc(qText(q, lang, 'question'))}${q.result.evidence ? ` <a href="${esc(q.result.evidence)}">${L.evidence}</a>` : ''}</td><td class="n">${sc ? pctNum(sc.final, L) : '–'}</td><td class="n">${L.stamp[q.result.outcome]}</td><td class="n">${sc ? num3(sc.brier, L) : '–'}</td></tr>`; }).join('')}</tbody></table></div>`;
  }
  return `${out}<p class="note">${W.note}</p></div>`;
}
/** Front-page strip: six open questions, home scope first, biggest recent movers and nearest deadlines. */
function watchStrip(L) {
  const lang = L === T.cs ? 'cs' : 'en', W = L.watch;
  const open = (loadWatchlist().questions || []).filter((q) => !q.result && (q.history || []).length);
  if (!open.length) return '';
  const rank = (q) => Math.abs(watchChange(q) || 0) * 3 + 1 / (1 + (Date.parse(q.resolves_by) - Date.now()) / 864e5 / 30);
  const pick = [];
  for (const sc of SCOPES[lang]) pick.push(...open.filter((q) => q.scope === sc).sort((a, b) => rank(b) - rank(a)).slice(0, 2));
  return `<div class="section"><h2>${W.strip}</h2><span>${W.stripDek} · <a href="${link(L, '/watch/')}">${W.all}</a></span></div><div class="s12">${watchTable(pick, L, lang, false)}</div>`;
}

// ---------- readers' questions (METHODOLOGY 21) ----------
const rText = (r, lang, k) => (lang === 'cs' && r[`${k}_cs`]) || r[k];
/** The answer to a reader as a card: the claim, the likelier outcome with its probability, the reasons, the check. */
function requestCard(r, L, lang) {
  const A = L.ask, p = r.forecast.p, c = r.claim;
  const fav = p > 0.5 ? A.yes : p < 0.5 ? A.no : A.even, favP = Math.max(p, 1 - p);
  const src = (r.sources || []).map((x) => `<a href="${esc(x.url)}" rel="nofollow noopener">${esc(x.title)}</a>`).join('; ');
  const res = r.result;
  return `<article class="ask-card" id="${r.id}">
<p class="ask-meta">${r.mode === 'quick' ? A.quick : A.desk} · ${A.asked(esc(fmtStamp(r.asked_at, L)))} · ${A.day(fmtDate(r.events_date, L, DAY))}</p>
<h3>${esc(rText(r, lang, 'topic'))}</h3>
<p class="ask-claim">${esc(rText(c, lang, 'text'))}</p>
<div class="lk"><span class="bar" aria-hidden="true"><i style="width:${Math.round(p * 100)}%"></i></span><span>${fav}: <b>${pctNum(favP, L)}</b></span>${stampFor(res, L, { probability: p })}</div>
${res && res.note ? `<p class="resnote">${esc(rText(res, lang, 'note'))}${res.evidence ? ` <a href="${esc(res.evidence)}" rel="nofollow noopener">${L.evidence}</a>` : ''}</p>` : ''}
<p>${esc(rText(r, lang, 'reasoning'))}</p>
<details class="check"><summary>${A.how}</summary><p>${esc(rText(c, lang, 'criterion'))} ${A.checked}: ${esc(fmtStamp(c.evidence_at, L))} (${esc(c.resolution_source)}).</p>${src ? `<p class="basis">${L.sources}: ${src}.</p>` : ''}</details>
</article>`;
}
function requestScore(list) {
  const rows = scoredRequests(list);
  return { rows, sum: summarise(rows) };
}
function askPage(L) {
  const lang = L === T.cs ? 'cs' : 'en', A = L.ask;
  const all = loadRequests();
  const answered = all.filter((r) => r.status === 'answered').reverse().slice(0, 100);
  const { sum } = requestScore(all);
  const score = sum ? `<h2>${A.scoreH}</h2><div class="figures"><div><b>${sum.n}</b><span>${A.figs[0]}</span></div><div><b>${num3(sum.brier, L)}</b><span>${A.figs[1]}</span></div><div><b>${sum.hits}</b><span>${A.figs[2]}</span></div></div>` : '';
  return `<div class="prose ask" data-ask data-max="${REQ.topic_max_chars}" data-min="${REQ.topic_min_chars}">
<h1>${A.h}</h1><p class="lede">${A.lede}</p>
<form class="ask-form" novalidate><label for="ask-topic">${A.label}</label><div class="ask-row"><input id="ask-topic" name="topic" type="text" maxlength="${REQ.topic_max_chars}" autocomplete="off" placeholder="${esc(A.ph)}" required><button type="submit">${A.btn}</button></div><input class="ask-hp" type="text" name="website" tabindex="-1" autocomplete="off" aria-hidden="true"><p class="note">${A.rules(REQ.topic_max_chars)}</p><p class="ask-msg" role="status" aria-live="polite"></p></form>
<section class="ask-mine" hidden><h2>${A.mineH}</h2><div></div></section>
<h2>${A.listH}</h2>
${answered.length ? answered.map((r) => requestCard(r, L, lang)).join('\n') : `<div class="empty">${A.listEmpty}</div>`}
${score}
<h2>${A.howH}</h2><p>${A.howP(link(L, '/method/'))}</p>
</div>`;
}
/** The accuracy page's block on readers' questions: scored apart from everything else on the page. */
function requestsBlock(L) {
  const A = L.ask, all = loadRequests();
  const row = (name, list) => { const answered = list.filter((r) => r.status === 'answered'); const s = summarise(scoredRequests(list)); return `<tr><td>${name}</td><td class="n">${answered.length}</td><td class="n">${s ? s.n : 0}</td><td class="n">${s ? num3(s.brier, L) : '–'}</td><td class="n">${s ? s.hits : '–'}</td></tr>`; };
  if (!all.some((r) => r.status === 'answered')) return '';
  return `<h2>${A.accH}</h2><p>${A.accNote} <a href="${link(L, '/ask/')}">${A.h}</a>.</p><div class="tbl"><table><thead><tr><th></th><th class="n">${A.accCols[0]}</th><th class="n">${A.accCols[1]}</th><th class="n">${A.accCols[2]}</th><th class="n">${A.accCols[3]}</th></tr></thead><tbody>${row(A.accRows[0], all)}${row(A.accRows[1], all.filter((r) => r.mode === 'quick'))}${row(A.accRows[2], all.filter((r) => r.mode === 'desk'))}</tbody></table></div>`;
}

// ---------- archive ----------
function archivePage(editions, L) {
  const A = L.archive;
  const rows = [...editions].reverse().map((orig) => {
    const ed = localise(orig, L === T.cs ? 'cs' : 'en');
    const sum = summarise(scoredClaims([orig]));
    const total = claimsOf(orig).length;
    const res = resultsFor(orig.id);
    const status = !res.size ? A.awaiting : sum ? `${L.wentOurWay(sum.hits, sum.n)} · Brier ${num3(sum.brier, L)}${res.size < total ? ` · ${total - res.size} ${A.pending}` : ''}` : A.partly;
    return `<tr><td><a href="${link(L, `/edition/${ed.id}/`)}">${fmtDate(ed.edition_date, L, { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' })}</a>${ed.weekend ? ` · ${L.weekend}` : ''}</td><td class="n">${ed.number}${ed.pilot ? ` (${A.pilot})` : ''}</td><td>${esc(ed.stories.find((s) => s.id === ed.front.lead).headline)}</td><td class="n">${total}</td><td>${status}</td></tr>`;
  }).join('');
  return `<div class="prose" style="max-width:1000px"><h1>${A.h}</h1><p class="lede">${A.lede}</p>
<div class="tbl"><table><thead><tr><th>${A.cols[0]}</th><th class="n">${A.cols[1]}</th><th>${A.cols[2]}</th><th class="n">${A.cols[3]}</th><th>${A.cols[4]}</th></tr></thead><tbody>${rows}</tbody></table></div></div>`;
}

// ---------- accuracy ----------
function calibrationSvg(bins, L) {
  const W = 360, H = 300, Lm = 44, B = 36, Tm = 12, R = 12;
  const x = (p) => Lm + p * (W - Lm - R), y = (p) => H - B - p * (H - B - Tm);
  let g = [0, 0.25, 0.5, 0.75, 1].map((t) => `<line x1="${x(0)}" y1="${y(t)}" x2="${x(1)}" y2="${y(t)}" stroke="#d6d3cd"/><text x="${Lm - 6}" y="${y(t) + 4}" text-anchor="end" font-size="11" fill="#4b4b4b">${pctNum(t, L)}</text><text x="${x(t)}" y="${H - B + 16}" text-anchor="middle" font-size="11" fill="#4b4b4b">${pctNum(t, L)}</text>`).join('');
  g += `<line x1="${x(0)}" y1="${y(0)}" x2="${x(1)}" y2="${y(1)}" stroke="#6f6f6f" stroke-dasharray="4 3"/>`;
  g += bins.filter((b) => b.n).map((b) => `<circle cx="${x(b.meanP)}" cy="${y(b.freq)}" r="${Math.min(4 + Math.sqrt(b.n) * 2, 12)}" fill="#1f3a5f" fill-opacity="0.85"><title>${b.label}: ${pctNum(b.meanP, L)} → ${pctNum(b.freq, L)} (${b.n})</title></circle>`).join('');
  g += `<text x="${(x(0) + x(1)) / 2}" y="${H - 4}" text-anchor="middle" font-size="11.5" fill="#161616">${L.acc.axisX}</text>`;
  g += `<text transform="translate(12 ${(y(0) + y(1)) / 2}) rotate(-90)" text-anchor="middle" font-size="11.5" fill="#161616">${L.acc.axisY}</text>`;
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${L.acc.calH}" font-family="IBM Plex Sans Condensed, Arial, sans-serif">${g}</svg>`;
}

function trackBlock(editions, L) {
  if (!editions.some((e) => e.update || e.evening)) return '';
  const A = L.acc;
  const morning = scoredClaims(editions, 'morning'), latest = scoredClaims(editions, 'latest'), fc = scoredClaims(editions, 'forecast');
  const isRev = (r) => r.update && r.morning !== null && r.morning !== undefined;
  const revM = morning.filter(isRev), revA = latest.filter(isRev);
  const row = (label, rows) => { const x = summarise(rows); return `<tr><td>${label}</td><td class="n">${x ? x.n : 0}</td><td class="n">${x ? num3(x.brier, L) : '–'}</td></tr>`; };
  return `<h2>${A.trackH}</h2><p>${A.trackNote}</p><div class="tbl"><table><thead><tr><th>${A.trackCols[0]}</th><th class="n">${A.trackCols[1]}</th><th class="n">${A.trackCols[2]}</th></tr></thead><tbody>${row(A.tracks[0], morning)}${row(A.tracks[1], fc)}${row(A.tracks[2], latest)}${row(A.tracks[3], revM)}${row(A.tracks[4], revA)}</tbody></table></div>`;
}

/** Benchmarks, forecasters, scope and the forecast board, from the structured forecast records (edition No. 4 on). */
function benchBlocks(rows, L) {
  const A = L.acc;
  const mean = (xs) => xs.reduce((a, b) => a + b, 0) / xs.length;
  const sk = (x, L) => (x === null ? '–' : `${x >= 0 ? '+' : '−'}${num3(Math.abs(x), L)}`);
  const line = (label, list, other) => { if (!list.length) return ''; const o = mean(list.map((r) => brier(r.probability, r.outcome))), b = mean(list.map((r) => brier(other(r), r.outcome))); return `<tr><td>${label}</td><td class="n">${list.length}</td><td class="n">${num3(o, L)}</td><td class="n">${num3(b, L)}</td><td class="n">${sk(skill(o, b), L)}</td></tr>`; };
  const withBase = rows.filter((r) => typeof r.forecast?.base_rate?.rate === 'number');
  const withMarket = rows.filter((r) => typeof r.forecast?.market?.p === 'number');
  const informative = rows.filter((r) => r.probability >= 0.15 && r.probability <= 0.85);
  const byKind = (k) => withMarket.filter((r) => (r.forecast.market.kind || 'exchange') === k);
  const kinds = ['exchange', 'bookmaker', 'platform'].filter((k) => byKind(k).length);
  const kindRows = kinds.length > 1 ? kinds.map((k) => line(A.bench2[k], byKind(k), (r) => r.forecast.market.p)).join('') : '';
  let out = `<h2>${A.benchH}</h2><p>${A.benchNote} ${A.skillNote}</p><div class="tbl"><table><thead><tr>${[...A.benchCols, A.skillCol].map((c, i) => `<th${i ? ' class="n"' : ''}>${c}</th>`).join('')}</tr></thead><tbody>${line(A.bench.coin, rows, () => 0.5)}${line(A.bench.base, withBase, (r) => r.forecast.base_rate.rate)}${line(A.bench.market, withMarket, (r) => r.forecast.market.p)}${kindRows}${line(A.bench.informative, informative, () => 0.5)}</tbody></table></div>`;
  const byRole = new Map();
  for (const r of rows) for (const a of r.forecast?.agents || []) { if (!byRole.has(a.role)) byRole.set(a.role, []); byRole.get(a.role).push(brier(a.p, r.outcome)); }
  if (byRole.size) out += `<h2>${A.agentH}</h2><p>${A.agentNote}</p><div class="tbl"><table><thead><tr>${A.agentCols.map((c, i) => `<th${i ? ' class="n"' : ''}>${c}</th>`).join('')}</tr></thead><tbody>${[...byRole].map(([role, xs]) => `<tr><td>${esc(A.roles[role] || role)}</td><td class="n">${xs.length}</td><td class="n">${num3(mean(xs), L)}</td></tr>`).join('')}</tbody></table></div>`;
  const scoped = rows.filter((r) => r.story.scope);
  if (scoped.length) {
    const names = L.watch.scopes;
    out += `<h2>${A.scopeH}</h2><div class="tbl"><table><thead><tr>${A.scopeCols.map((c, i) => `<th${i ? ' class="n"' : ''}>${c}</th>`).join('')}</tr></thead><tbody>${['cz', 'europe', 'world'].map((sc) => { const x = summarise(scoped.filter((r) => r.story.scope === sc)); return x ? `<tr><td>${names[sc]}</td><td class="n">${x.n}</td><td class="n">${x.hits}</td><td class="n">${num3(x.brier, L)}</td></tr>` : ''; }).join('')}</tbody></table></div>`;
  }
  const done = (loadWatchlist().questions || []).map(watchScore).filter(Boolean);
  if (done.length) out += `<h2>${A.watchH}</h2><p>${A.watchNote(done.length, num3(mean(done.map((x) => x.brier)), L))} <a href="${link(L, '/watch/')}">${L.watch.all}</a></p>`;
  return out;
}

const tbl2 = (cols, rows) => `<div class="tbl"><table><thead><tr>${cols.map((c, i) => `<th${i ? ' class="n"' : ''}>${c}</th>`).join('')}</tr></thead><tbody>${rows.map((r) => `<tr>${r.map((x, i) => `<td${i ? ' class="n"' : ''}>${x}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;

/** Blocks added on 23 Oct 2026: decomposition, number forecasts, schedule slips, checkability, calibration status, publisher. */
function moreBlocks(editions, rows, L) {
  const A = L.acc;
  const mean = (xs) => xs.reduce((a, b) => a + b, 0) / xs.length;
  const share = (k, n) => (n ? `${pctNum(k / n, L)} (${k})` : '–');
  let out = '';
  const m = murphy(rows);
  if (m) out += `<h2>${A.murphyH}</h2><p>${A.murphyNote}</p>${tbl2(A.murphyCols, [[A.murphyRows[0], num3(m.reliability, L)], [A.murphyRows[1], num3(m.resolution, L)], [A.murphyRows[2], num3(m.uncertainty, L)], [A.murphyRows[3], num3(m.reliability - m.resolution + m.uncertainty, L)]])}`;

  const iv = measuredClaims(editions);
  if (iv.length) {
    const withCons = iv.filter((r) => typeof r.forecast?.consensus?.value === 'number');
    const rowsIv = [[A.ivRows[0], String(iv.length)], [A.ivRows[1], share(iv.filter((r) => intervalHit(r, r.value)).length, iv.length)], [A.ivRows[2], num3(mean(iv.map((r) => intervalScore(r, r.value))), L)], [A.ivRows[3], num3(mean(iv.map((r) => scaledError(r, r.value))), L)]];
    if (withCons.length) rowsIv.push([`${A.ivRows[4]} (${withCons.length})`, num3(mean(withCons.map((r) => scaledError(r, r.value, r.forecast.consensus.value))), L)]);
    out += `<h2>${A.ivH}</h2><p>${A.ivNote}</p>${tbl2(A.ivCols, rowsIv)}`;
  }

  const slips = slipTable(editions).filter((k) => k.own_n > 0);
  out += `<h2>${A.slipH}</h2><p>${A.slipNote}</p>${slips.length ? tbl2(A.slipCols, slips.map((k) => [esc(k.description), `${k.own.slipped} / ${k.own_n}`, pctNum(k.prior_rate, L), pctNum(k.rate, L)])) : `<p><i>${A.slipEmpty}</i></p>`}`;

  const all = allResults(editions);
  if (all.length) {
    const n = all.length;
    const late = all.filter(({ claim, result }) => Date.parse(result.resolved_at) - Date.parse(claim.resolves_by) > 48 * 3600e3).length;
    const checked = all.filter(({ claim, result }) => typeof result.held === 'boolean' && claim.slip_class && claim.slip_class !== 'none');
    out += `<h2>${A.qualH}</h2>${tbl2(A.qualCols, [[A.qualRows[0], String(n)], [A.qualRows[1], share(all.filter(({ result }) => result.outcome === 'void').length, n)], [A.qualRows[2], share(all.filter(({ result }) => result.ambiguous).length, n)], [A.qualRows[3], share(late, n)], [A.qualRows[4], checked.length ? share(checked.filter(({ result }) => result.held === false).length, checked.length) : A.notYet], [A.qualRows[5], String(pendingClaims(editions).length)], [A.qualRows[6], String(overdueClaims(editions, loadConfig().v5?.due_hours ?? 72).length)]])}`;
  }

  const cal = loadCalibration(), cfg = loadConfig();
  if (cal) out += `<h2>${A.calStH}</h2><p>${A.calSt(cal.resolved, cfg.weighting_min_resolved, cfg.calibration_min_resolved, cal.active.weights, cal.active.platt, num3(cal.params.platt.a, L), num3(cal.params.platt.b, L))}</p>`;

  const pubRows = [];
  const byEd = new Map(editions.map((e) => [e.id, e]));
  for (const pf of loadPublisher()) {
    const ed = byEd.get(pf.file.replace('.json', ''));
    if (!ed) continue;
    const res = resultsFor(ed.id);
    for (const e of pf.entries || []) {
      const c = claimsOf(ed).find((x) => x.id === e.claim), r = res.get(e.claim);
      if (!c || isInterval(c) || !r || !['yes', 'no'].includes(r.outcome)) continue;
      const lo = (q) => Math.log(q / (1 - q));
      const avg = 1 / (1 + Math.exp(-(lo(c.morning ?? c.probability) + lo(e.p)) / 2));
      pubRows.push({ paper: c.morning ?? c.probability, pub: e.p, avg, saw: e.saw_paper, outcome: r.outcome });
    }
  }
  if (pubRows.length) {
    const b = (list, k) => num3(mean(list.map((x) => brier(x[k], x.outcome))), L);
    const blind = pubRows.filter((x) => !x.saw);
    const rowsP = [[A.pubRows[0], String(pubRows.length), b(pubRows, 'paper')], [A.pubRows[1], String(pubRows.length), b(pubRows, 'pub')], [A.pubRows[2], String(pubRows.length), b(pubRows, 'avg')]];
    if (blind.length) rowsP.push([A.pubRows[3], String(blind.length), b(blind, 'pub')]);
    out += `<h2>${A.pubH}</h2><p>${A.pubNote}</p>${tbl2(A.pubCols, rowsP)}`;
  }
  return out;
}

/** Added 24 Oct 2026: method versions, small-sample warning, combination rules, timing vs outcome, coverage. */
const fullRecord = (r) => (r.forecast?.agents || []).filter((a) => typeof a.p === 'number').length >= 3;
function versionBlock(editions, rows, L) {
  const A = L.acc;
  const cfg = loadConfig();
  const fmtCI = (ci) => (ci ? ` (${num3(ci.lo, L)}–${num3(ci.hi, L)})` : '');
  const vers = [...new Set(editions.map((e) => methodVersion(e, cfg)))].sort();
  const lines = vers.map((v) => {
    const eds = editions.filter((e) => methodVersion(e, cfg) === v);
    const list = rows.filter((r) => methodVersion(r.edition, cfg) === v);
    const nums = eds.map((e) => e.number);
    const range = nums.length > 1 ? `${Math.min(...nums)}–${Math.max(...nums)}` : String(nums[0]);
    if (!list.length) return [esc(A.ver[v] || `v${v}`), range, '0', '0', '–', '–'];
    const sm = summarise(list);
    const ci = brierInterval(list);
    return [esc(A.ver[v] || `v${v}`), range, String(sm.n), String(new Set(list.map(eventKey)).size), `${num3(sm.brier, L)}${fmtCI(ci)}`, `${list.filter(fullRecord).length} / ${list.length}`];
  });
  const ci = brierInterval(rows);
  const warn = ci && new Set(rows.map(caseKey)).size < (cfg.v3?.small_sample_n ?? 100) * 2 ? `<p class="note warnbox">${A.small(rows.length, ci.events, num3(ci.lo, L), num3(ci.hi, L))}</p>` : '';
  // Added 24 Nov 2026 (METHODOLOGY 20): the same score with every running story counted once, so one wrong reading repeated over
  // several claims or days weighs as one error.
  const groups = new Map();
  for (const r of rows) { const k = caseKey(r); if (!groups.has(k)) groups.set(k, []); groups.get(k).push(brier(r.probability, r.outcome)); }
  const per = [...groups.values()].map((xs) => xs.reduce((a, b) => a + b, 0) / xs.length);
  const once = rows.length ? `<p class="note">${A.byCase(num3(summarise(rows).brier, L), rows.length, num3(per.reduce((a, b) => a + b, 0) / per.length, L), per.length)}</p>` : '';
  return `${warn}<h2>${A.verH}</h2><p>${A.verNote}</p>${tbl2(A.verCols, lines)}${once}`;
}
function comboBlock(rows, L) {
  const A = L.acc;
  const mean = (xs) => xs.reduce((a, b) => a + b, 0) / xs.length;
  const full = rows.filter((r) => altCombos(r));
  let out = `<h2>${A.comboH}</h2><p>${A.comboNote}</p>`;
  if (!full.length) return `${out}<p><i>${A.comboEmpty}</i></p>`;
  const line = (label, list, pf) => { if (!list.length) return null; const b = mean(list.map((r) => brier(pf(r), r.outcome))), ours = mean(list.map((r) => brier(r.probability, r.outcome))), coin = mean(list.map((r) => brier(0.5, r.outcome))); const k = skill(b, coin); return [label, String(list.length), num3(b, L), num3(ours, L), k === null ? '–' : `${k >= 0 ? '+' : '−'}${num3(Math.abs(k), L)}`]; };
  const R = A.comboRows;
  const withBlind = full.filter((r) => altCombos(r).blind !== null);
  const withMarket = full.filter((r) => typeof r.forecast?.market?.p === 'number');
  const withBase = full.filter((r) => typeof r.forecast?.base_rate?.rate === 'number' && r.forecast.base_rate.rate >= 0 && r.forecast.base_rate.rate <= 1);
  const lines = [line(R.pub, full, (r) => r.probability), line(R.geo, full, (r) => altCombos(r).geo), line(R.mean, full, (r) => altCombos(r).mean), line(R.median, full, (r) => altCombos(r).median), line(R.blind, withBlind, (r) => altCombos(r).blind), line(R.market, withMarket, (r) => r.forecast.market.p), line(R.base, withBase, (r) => r.forecast.base_rate.rate)].filter(Boolean);
  return out + tbl2(A.comboCols, lines);
}
/** Added 9 Nov 2026: shadow trials (METHODOLOGY 16). Morning figures only; every row is set against the published morning figure on its own claims. */
function shadowBlock(editions, L) {
  const A = L.acc, cfg = loadConfig(), S = cfg.shadow;
  if (!S) return '';
  const rows = scoredClaims(editions, 'morning');
  const mean = (xs) => xs.reduce((a, b) => a + b, 0) / xs.length;
  const sgn = (x) => `${x >= 0 ? '+' : '−'}${num3(Math.abs(x), L)}`;
  const began = Date.parse(`${S.adopted}T23:59:59Z`);
  const line = (label, pf, since = began) => {
    const list = rows.filter((r) => pf(r) !== null);
    if (!list.length) return [label, '0', '0', A.shadowNone, A.shadowNone, A.shadowNone, A.shadowNone];
    const b = mean(list.map((r) => brier(pf(r), r.outcome))), ours = mean(list.map((r) => brier(r.probability, r.outcome)));
    return [label, String(list.length), String(list.filter((r) => Date.parse(r.edition.frozen_at) >= since).length), String(new Set(list.map(caseKey)).size), num3(b, L), num3(ours, L), sgn(ours - b)];
  };
  // Added 24 Nov 2026 (METHODOLOGY 19): two rules computed from what each claim already records. They count as "since the trial began" from 24 November.
  const began19 = Date.parse('2026-11-24T00:00:00Z');
  const five = (r) => (Array.isArray(r.forecast?.agents) && r.forecast.agents.length >= 5 && r.forecast.agents.every((a) => a.p > 0 && a.p < 1) ? r.forecast.agents : null);
  const noOutsider = (r) => { const ag = five(r); if (!ag || !ag.some((a) => a.role === 'outsider')) return null; return geoMeanOdds(ag.filter((a) => a.role !== 'outsider').map((a) => a.p)); };
  // Added 24 Nov 2026 (METHODOLOGY 20): surprises within one running story tend to go the same way. The published figure is moved,
  // in log-odds, by the mean of (outcome − our figure) over the story's earlier claims, using only editions dated at least three
  // days before (their results were known at the freeze) and only where there are two or more of them.
  const lo = (p) => Math.log(p / (1 - p)), day = 864e5;
  const byCase = new Map();
  for (const r of rows) { const k = caseKey(r); if (!byCase.has(k)) byCase.set(k, []); byCase.get(k).push(r); }
  const caseDrift = (r) => {
    const t = Date.parse(r.edition.id), past = (byCase.get(caseKey(r)) || []).filter((q) => Date.parse(q.edition.id) <= t - 3 * day);
    if (past.length < 2 || !(r.probability > 0 && r.probability < 1)) return null;
    const drift = mean(past.map((q) => (q.outcome === 'yes' ? 1 : 0) - q.probability));
    return 1 / (1 + Math.exp(-(lo(r.probability) + drift)));
  };
  const smallClassCap = (r) => { const b = r.forecast?.base_rate, n = typeof b?.hint?.n === 'number' ? b.hint.n : b?.n; if (typeof n !== 'number' || n >= 10) return null; return Math.min(0.85, Math.max(0.15, r.probability)); };
  const mkt = (r) => (typeof r.forecast?.market?.p === 'number' && r.forecast.market.p > 0 && r.forecast.market.p < 1 ? r.forecast.market.p : null);
  const plus = (kind) => (r) => { const p = shadowP(r, kind); return p === null ? null : withVoices(r, kind === 'sequential' ? [p] : (r.forecast.shadow[kind] || []).map((e) => e.p).filter((x) => x > 0 && x < 1)); };
  // Added 20 Dec 2026 (METHODOLOGY 25): the same recipe as the published figure, with the forecasters that also ran on
  // the stronger model (forecast.shadow.fable: [{role, model, p}]) put in place of ours. Same claims, same combination.
  const began25 = Date.parse('2026-12-21T00:00:00Z');
  const fable = (r) => {
    const fx = r.forecast?.shadow?.fable, ag = r.forecast?.agents;
    if (!Array.isArray(fx) || !fx.length || !Array.isArray(ag)) return null;
    const sub = ag.map((a) => { const x = fx.find((e) => e.role === a.role && e.p > 0 && e.p < 1); return x ? { ...a, p: x.p } : a; });
    let p = combine(sub, r.forecast.combination?.method === 'calibrated' ? r.forecast.combination : null);
    if (r.forecast.market_blend && typeof r.forecast.market?.p === 'number') p = marketBlend(p, r.forecast.market.p, r.forecast.market_blend.w);
    return Math.min(0.99, Math.max(0.01, p));
  };
  const R = A.shadowRows;
  const lines = [
    ...(S.market_blend?.weights || []).map((w) => line(R.blend(L.locale === 'cs-CZ' ? String(w).replace('.', ',') : String(w)), (r) => (mkt(r) === null ? null : marketBlend(r.probability, mkt(r), w)))),
    line(R.seq, (r) => shadowP(r, 'sequential')), line(R.seqPlus, plus('sequential')),
    line(R.ext, (r) => shadowP(r, 'external')), line(R.extPlus, plus('external')),
    ...(S.external?.research ? [line(R.res, (r) => shadowP(r, 'research')), line(R.resPlus, plus('research'))] : []),
    line(R.noOutsider, noOutsider, began19), line(R.smallClass, smallClassCap, began19), line(R.caseDrift, caseDrift, began19),
    line(R.fable, fable, began25),
  ];
  const extOn = S.external?.enabled && (S.external.providers || []).some((p) => p.model);
  let out = `<h2 id="shadow">${A.shadowH}</h2><p>${A.shadowNote(num3(cfg.v6?.backtest_min_gain ?? 0.002, L), cfg.v6?.backtest_min_test ?? 100, fmtDate(S.adopted, L, { day: 'numeric', month: 'long', year: 'numeric' }))}</p><p>${A.shadowExplain}${extOn ? '' : ` ${A.shadowExtOff}`}</p>${tbl2(A.shadowCols, lines)}`;
  const measured = measuredClaims(editions), ranges = empiricalRanges(measured, cfg);
  const both = measured.filter((c) => ranges.has(`${c.edition.id}:${c.id}`));
  if (both.length) {
    const pub = both.map((c) => ({ ...c, quantiles: c.morning_quantiles || c.quantiles })), emp = both.map((c) => ({ ...c, quantiles: ranges.get(`${c.edition.id}:${c.id}`) }));
    const row = (label, list) => [label, String(list.length), `${pctNum(list.filter((c) => intervalHit(c, c.value)).length / list.length, L)} (${list.filter((c) => intervalHit(c, c.value)).length})`, num3(mean(list.map((c) => intervalScore(c, c.value))), L)];
    out += `<h3>${A.shadowIvH}</h3><p>${A.shadowIvNote}</p>${tbl2(A.shadowIvCols, [row(A.shadowIvRows[0], pub), row(A.shadowIvRows[1], emp)])}`;
  }
  return out;
}

function decompBlock(rows, L) {
  const A = L.acc;
  const mean = (xs) => xs.reduce((a, b) => a + b, 0) / xs.length;
  const d = rows.filter((r) => r.forecast?.decomposition && typeof r.result.held === 'boolean');
  if (!d.length) return '';
  const held = d.filter((r) => r.result.held);
  const b1 = mean(d.map((r) => (r.forecast.decomposition.p_held - (r.result.held ? 1 : 0)) ** 2));
  const lines = [[A.decRows[0], String(d.length), num3(b1, L)]];
  if (held.length) lines.push([A.decRows[1], String(held.length), num3(mean(held.map((r) => brier(r.forecast.decomposition.p_if_held, r.outcome))), L)]);
  return `<h2>${A.decH}</h2><p>${A.decNote}</p>${tbl2(A.decCols, lines)}`;
}
function coverageBlock(L) {
  const A = L.acc;
  const all = loadCoverage().flatMap((c) => c.events || []);
  if (!all.length) return `<h2>${A.covH}</h2><p>${A.covNote}</p><p><i>${A.covEmpty}</i></p>`;
  const cnt = (st, sc) => String(all.filter((e) => e.status === st && e.scope === sc).length);
  const lines = ['covered', 'dropped', 'missed'].map((st) => [A.covRows[st], cnt(st, 'cz'), cnt(st, 'europe'), cnt(st, 'world')]);
  const missed = all.filter((e) => e.status === 'missed').slice(-8).map((e) => `<li>${esc(e.title)}${e.note ? ` — <small>${esc(e.note)}</small>` : ''}</li>`).join('');
  return `<h2>${A.covH}</h2><p>${A.covNote}</p>${tbl2(A.covCols, lines)}${missed ? `<ul class="missed">${missed}</ul>` : ''}`;
}

/** Added in method version 6: hard questions, the baseline, the single analyst, the audit and the cost of a run. */
function honestBlocks(editions, L) {
  const A = L.acc, cfg = loadConfig();
  const m = scoredClaims(editions, 'morning');
  const mean = (xs) => xs.reduce((a, b) => a + b, 0) / xs.length;
  const skillTxt = (k) => (k === null ? '–' : `${k >= 0 ? '+' : '−'}${num3(Math.abs(k), L)}`);
  const line = (label, list, pf) => { if (!list.length) return null; const o = mean(list.map((r) => brier(r.probability, r.outcome))), b = mean(list.map((r) => brier(pf(r), r.outcome))); return [label, String(list.length), num3(o, L), num3(b, L), skillTxt(skill(o, b))]; };
  const base = baselineMap(m, cfg);
  const role = cfg.v6?.single_analyst || 'anchor';
  const solo = (r) => r.forecast?.agents?.find((a) => a.role === role)?.p;
  const full = m.filter((r) => typeof solo(r) === 'number');
  const v6 = full.filter((r) => methodVersion(r.edition, cfg) >= 6);
  const lines = [
    line(A.hardRows.hard, openOnly(m), () => 0.5),
    line(A.hardRows.base, m.filter((r) => statusQuoOf(r) !== 'unclear'), (r) => base.get(`${r.edition.id}:${r.id}`)),
    line(A.hardRows.analyst(esc(A.roles[role] || role)), full, solo),
    line(A.hardRows.v6, v6, solo),
  ].filter(Boolean);
  let out = `<h2>${A.hardH}</h2><p>${A.hardNote}</p>${tbl2(A.hardCols, lines)}`;
  const sample = auditSample(editions, cfg), au = auditRows(editions);
  const settled = au.filter((r) => r.agrees !== null);
  out += `<h2>${A.auditH}</h2><p>${A.auditNote}</p>${au.length ? tbl2(A.auditCols, [[A.auditRows[0], String(sample.length)], [A.auditRows[1], String(au.length)], [A.auditRows[2], String(settled.filter((r) => r.agrees).length)], [A.auditRows[3], String(settled.filter((r) => !r.agrees).length)], [A.auditRows[4], String(au.length - settled.length)]]) : `<p><i>${A.auditEmpty}</i></p>`}`;
  const runs = editions.map((e) => e.meta?.run).filter((r) => r && Date.parse(r.finished_at) > Date.parse(r.started_at));
  out += `<h2>${A.runH}</h2><p>${A.runNote}</p>${runs.length ? tbl2(A.runCols, [[A.runRows[0], String(runs.length)], [A.runRows[1], String(Math.round(mean(runs.map((r) => (Date.parse(r.finished_at) - Date.parse(r.started_at)) / 60000))))], [A.runRows[2], String(Math.round(mean(runs.map((r) => r.agents || 0))))], [A.runRows[3], String(Math.round(mean(runs.map((r) => r.searches || 0))))]]) : `<p><i>${A.runEmpty}</i></p>`}`;
  return out;
}

/** Publisher's decision, 9 November 2026: lead with the open questions; near-certain claims shown apart. */
function openOnly(rows) {
  const [lo, hi] = loadConfig().open_questions?.band || [0.2, 0.8];
  return rows.filter((r) => r.probability >= lo - 1e-9 && r.probability <= hi + 1e-9);
}
function openFigures(rows, sum, L) {
  const A = L.acc;
  const [lo, hi] = loadConfig().open_questions?.band || [0.2, 0.8];
  const o = summarise(openOnly(rows));
  const easy = rows.filter((r) => !openOnly([r]).length), e = summarise(easy);
  const all = `<p class="note">${A.allNote(sum.n, num3(sum.brier, L), pctNum(sum.hits / sum.n, L), easy.length, e ? pctNum(e.hits / e.n, L) : '–')}</p>`;
  if (!o) return all;
  const sk = skill(o.brier, 0.25);
  return `<h2>${A.openH}</h2><p>${A.openNote(Math.round(lo * 100), Math.round(hi * 100))}</p>
<div class="figures">
  <div><b>${o.n}</b><span>${A.openFigs[0]}</span></div>
  <div><b>${num3(o.brier, L)}</b><span>${A.openFigs[1]}</span></div>
  <div><b>${pctNum(o.hits / o.n, L)}</b><span>${A.openFigs[2]}</span></div>
  <div><b>${sk === null ? '–' : `${sk >= 0 ? '+' : '−'}${pctNum(Math.abs(sk), L)}`}</b><span>${A.openFigs[3]}</span></div>
</div>
${all}`;
}

function accuracyPage(editions, L) {
  const A = L.acc;
  const rows = scoredClaims(editions, 'forecast');
  const sum = summarise(rows);
  const head = `<div class="prose"><h1>${A.h}</h1><p class="lede">${A.lede}</p>`;
  if (!sum) return `${head}<div class="empty">${A.empty(fmtDate(editions[0].edition_date, L, DAY))}</div><h2>${A.howH}</h2><p>${A.how}</p></div>`;

  const bins = Array.from({ length: 10 }, (_, i) => ({ label: `${i * 10}–${(i + 1) * 10} %`, items: [] }));
  for (const r of rows) bins[Math.min(9, Math.floor(r.probability * 10))].items.push(r);
  for (const b of bins) { b.n = b.items.length; b.meanP = b.n ? b.items.reduce((s, r) => s + r.probability, 0) / b.n : 0; b.freq = b.n ? b.items.filter((r) => r.outcome === 'yes').length / b.n : 0; }

  const lang = L === T.cs ? 'cs' : 'en';
  const bySection = new Map();
  for (const r of rows) {
    const secIdx = (r.edition.sections || []).findIndex((s) => s.name === r.section);
    const name = secIdx < 0 ? A.front : (lang === 'cs' && r.edition.cs?.sections?.[secIdx]?.name) || r.section;
    if (!bySection.has(name)) bySection.set(name, []);
    bySection.get(name).push(r);
  }
  const secRows = [...bySection].map(([name, list]) => { const s = summarise(list); return `<tr><td>${esc(name)}</td><td class="n">${s.n}</td><td class="n">${s.hits}</td><td class="n">${num3(s.brier, L)}</td></tr>`; }).join('');
  const claimText = (r) => (lang === 'cs' && r.story.cs?.claims?.[r.id]?.text) || r.text;
  const worst = [...rows].sort((a, b) => brier(b.probability, b.outcome) - brier(a.probability, a.outcome)).slice(0, 5)
    .map((r) => `<tr><td><a href="${link(L, `/edition/${r.edition.id}/`)}">${fmtDate(r.edition.edition_date, L, { day: 'numeric', month: 'short' })}</a></td><td>${esc(claimText(r))}</td><td class="n">${pctNum(r.probability, L)}</td><td>${L.stamp[r.outcome]}</td></tr>`).join('');

  return `${head}
${openFigures(rows, sum, L)}
${versionBlock(editions, rows, L)}
${honestBlocks(editions, L)}
<h2>${A.calH}</h2><p>${A.cal}</p>
<div class="chart">${calibrationSvg(bins, L)}</div>
<div class="tbl"><table><thead><tr><th>${A.calCols[0]}</th><th class="n">${A.calCols[1]}</th><th class="n">${A.calCols[2]}</th><th class="n">${A.calCols[3]}</th></tr></thead><tbody>${bins.filter((b) => b.n).map((b) => `<tr><td>${b.label}</td><td class="n">${b.n}</td><td class="n">${pctNum(b.meanP, L)}</td><td class="n">${pctNum(b.freq, L)}</td></tr>`).join('')}</tbody></table></div>
<h2>${A.secH}</h2>
<div class="tbl"><table><thead><tr><th>${A.secCols[0]}</th><th class="n">${A.secCols[1]}</th><th class="n">${A.secCols[2]}</th><th class="n">${A.secCols[3]}</th></tr></thead><tbody>${secRows}</tbody></table></div>
${benchBlocks(rows, L)}
${comboBlock(scoredClaims(editions, 'morning'), L)}
${shadowBlock(editions, L)}
${decompBlock(rows, L)}
${moreBlocks(editions, rows, L)}
${coverageBlock(L)}
${trackBlock(editions, L)}
${requestsBlock(L)}
<h2>${A.missH}</h2>
<div class="tbl"><table><thead><tr><th>${A.missCols[0]}</th><th>${A.missCols[1]}</th><th class="n">${A.missCols[2]}</th><th>${A.missCols[3]}</th></tr></thead><tbody>${worst}</tbody></table></div>
</div>`;
}

// ---------- minimal Markdown (headings, paragraphs, lists, tables, code, bold, inline code, links) ----------
function md(src) {
  const inline = (s) => esc(s)
    .replace(/`([^`]+)`/g, '<code>$1</code>')
    .replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>')
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_, t, u) => `<a href="${/^https?:/.test(u) ? u : `${REPO}/blob/main/${u.replace(/^(\.\.\/)+/, '')}`}">${t}</a>`);
  const lines = src.split('\n');
  let out = '', i = 0;
  while (i < lines.length) {
    const l = lines[i];
    if (/^```/.test(l)) { const buf = []; i++; while (i < lines.length && !/^```/.test(lines[i])) buf.push(esc(lines[i++])); i++; out += `<pre><code>${buf.join('\n')}</code></pre>`; continue; }
    const h = l.match(/^(#{1,3})\s+(.*)/);
    if (h) { out += `<h${h[1].length}>${inline(h[2])}</h${h[1].length}>`; i++; continue; }
    if (/^\|/.test(l)) {
      const rows = []; while (i < lines.length && /^\|/.test(lines[i])) rows.push(lines[i++]);
      const cells = (r) => r.replace(/^\||\|$/g, '').split('|').map((c) => c.trim());
      out += `<div class="tbl"><table><thead><tr>${cells(rows[0]).map((c) => `<th>${inline(c)}</th>`).join('')}</tr></thead><tbody>${rows.slice(2).map((r) => `<tr>${cells(r).map((c) => `<td>${inline(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
      continue;
    }
    if (/^\s*(- |\d+\. )/.test(l)) {
      const ordered = /^\s*\d+\. /.test(l); const items = [];
      while (i < lines.length && /^\s*(- |\d+\. )/.test(lines[i])) { let t = lines[i++].replace(/^\s*(- |\d+\. )/, ''); while (i < lines.length && /^\s{2,}\S/.test(lines[i]) && !/^\s*(- |\d+\. )/.test(lines[i])) t += ' ' + lines[i++].trim(); items.push(t); }
      out += `<${ordered ? 'ol' : 'ul'}>${items.map((t) => `<li>${inline(t)}</li>`).join('')}</${ordered ? 'ol' : 'ul'}>`;
      continue;
    }
    if (!l.trim()) { i++; continue; }
    const buf = []; while (i < lines.length && lines[i].trim() && !/^(#|\||```|\s*(- |\d+\. ))/.test(lines[i])) buf.push(lines[i++]);
    out += `<p>${inline(buf.join(' '))}</p>`;
  }
  return out;
}

// ---------- search ----------
/** The Spider's index: every story of every edition, with its claims and results, plus the forecast board. Fetched only when the Spider is opened. */
function searchIndex(editions, L, lang) {
  const stories = [];
  for (const original of editions) {
    const ed = localise(original, lang);
    const results = resultsFor(ed.id);
    for (const st of ed.stories) {
      stories.push({ e: ed.id, d: ed.edition_date, id: st.id, k: st.kicker, h: st.headline, s: st.standfirst || '', t: (st.body || []).join(' '),
        c: st.claims.map((cl) => {
          const r = results.get(cl.id);
          const near = closeness(cl, r);
          const out = { l: cl.label, x: cl.text || '', p: isInterval(cl) ? null : cl.probability };
          if (isInterval(cl)) out.v = ivNum(cl.quantiles.q50, cl, L);
          out.o = r ? r.outcome : 'pending';
          out.st = stampFor(r, L, cl).replace(/<[^>]+>/g, '');
          if (near !== null) out.hue = hue(near);
          if (r && (r.outcome === 'yes' || r.outcome === 'no') && !isInterval(cl)) out.y = (cl.probability > 0.5) === (r.outcome === 'yes') ? 1 : 0;
          return out;
        }) });
    }
  }
  const watch = loadWatchlist().questions.filter((q) => !q.result).map((q) => ({ topic: qText(q, lang, 'topic'), q: qText(q, lang, 'question'), p: lastH(q)?.p })).filter((q) => typeof q.p === 'number');
  const newest = editions[editions.length - 1].id;
  const tips = [...new Set(stories.filter((s) => s.e === newest).map((s) => s.k.split(' · ')[0]))].filter((k) => k.length <= 24).slice(0, 5);
  return { editions: editions.length, tips, stories, watch };
}

// ---------- build ----------
fs.rmSync(DIST, { recursive: true, force: true });
fs.mkdirSync(DIST, { recursive: true });
fs.copyFileSync(path.join(ROOT, 'site', 'style.css'), path.join(DIST, 'style.css'));
for (const f of ['logo.svg', 'favicon.svg', 'spider.js', 'ask.js']) fs.copyFileSync(path.join(ROOT, 'site', f), path.join(DIST, f));
if (fs.existsSync(path.join(ROOT, 'site', 'photos'))) fs.cpSync(path.join(ROOT, 'site', 'photos'), path.join(DIST, 'photos'), { recursive: true });

const editions = loadEditions();
const latest = editions[editions.length - 1];

for (const lang of LANGS) {
  const L = T[lang];
  const pre = lang === 'en' ? '' : 'cs/';
  for (const ed of editions) {
    const header = masthead(L, ed, null, link(L, `/edition/${ed.id}/print/`));
    write(`${pre}edition/${ed.id}/print/index.html`, printPage(ed, L));
    const main = editionMain(ed, L, ed === latest);
    const p = `/edition/${ed.id}/`;
    write(`${pre}edition/${ed.id}/index.html`, layout(L, { title: `The Overmorrow — ${fmtDate(ed.edition_date, L, { day: 'numeric', month: 'long', year: 'numeric' })}`, nav: ed === latest ? 'today' : 'archive', header, main, path: p }));
    if (ed === latest) {
      write(`${pre}index.html`, layout(L, { title: 'The Overmorrow', nav: 'today', header, main, path: '/' }));
      write(`${pre}print/index.html`, printPage(ed, L));
    }
  }
  const plain = masthead(L, null, latest.edition_date);
  write(`${pre}watch/index.html`, layout(L, { title: `${L.watch.h} — The Overmorrow`, nav: 'watch', header: plain, main: watchPage(L), path: '/watch/' }));
  write(`${pre}ask/index.html`, layout(L, { title: `${L.ask.h} — The Overmorrow`, nav: 'ask', header: plain, main: askPage(L), description: L.ask.lede, path: '/ask/' }));
  write(`${pre}archive/index.html`, layout(L, { title: `${L.archive.h} — The Overmorrow`, nav: 'archive', header: plain, main: archivePage(editions, L), path: '/archive/' }));
  fs.writeFileSync(path.join(DIST, `${pre}feed.xml`), feedXml(editions, L));
  fs.writeFileSync(path.join(DIST, `${pre}search.json`), JSON.stringify(searchIndex(editions, L, lang)));
  write(`${pre}accuracy/index.html`, layout(L, { title: `${L.acc.h} — The Overmorrow`, nav: 'accuracy', header: plain, main: accuracyPage(editions, L), path: '/accuracy/' }));
  const mdFile = path.join(ROOT, lang === 'en' ? 'METHODOLOGY.md' : 'METHODOLOGY.cs.md');
  const method = fs.readFileSync(fs.existsSync(mdFile) ? mdFile : path.join(ROOT, 'METHODOLOGY.md'), 'utf8');
  write(`${pre}method/index.html`, layout(L, { title: `${L.nav[4]} — The Overmorrow`, nav: 'method', header: plain, main: `<div class="prose">${md(method)}</div>`, path: '/method/' }));
  write(`${pre}404.html`, layout(L, { title: `${L.notFound[0]} — The Overmorrow`, nav: '', header: plain, main: `<div class="prose"><h1>${L.notFound[0]}</h1><p>${fill(L.notFound[1], L)}</p></div>`, path: '/' }));
}

// Readers' questions as static files: the page of a reader who asked fetches /requests/<id>.json to see the answer.
for (const r of loadRequests()) { const { file, ...rec } = r; write(`requests/${r.id}.json`, JSON.stringify(rec)); }

console.log(`Built ${editions.length} edition(s) in ${LANGS.join(' and ')} into dist/. Latest: ${latest.id}.`);
