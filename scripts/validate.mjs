// Checks every edition and resolution file against the rules in METHODOLOGY.md.
// Exits with code 1 on any error. Run: node scripts/validate.mjs
import { auditRows, auditSample, loadAudits, resultsFor, loadEditions, loadResolution, loadCorrections, loadConfig, claimsOf, loadUpdate, mergeUpdate, loadWatchlist, geoMeanOdds, combine, isInterval, loadSlip, loadCalibration, loadPublisher, oddsToProbs, methodVersion, zonedTime, isZone, derivedProb, logit, loadCoverage, normCdf, overdueClaims, loadRequests, ROOT, lastEventsDay, loadEvening, marketBlend } from './lib.mjs';
import { dueRequests } from './requests-core.mjs';
import fsv from 'node:fs';
import pathv from 'node:path';

const cfg = loadConfig();
const errors = [];
const warnings = [];
const err = (where, msg) => errors.push(`${where}: ${msg}`);
const warn = (where, msg) => warnings.push(`${where}: ${msg}`);

const isDate = (s) => typeof s === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(s);
const isStamp = (s) => typeof s === 'string' && /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}(:\d{2})?([+-]\d{2}:\d{2}|Z)$/.test(s) && !isNaN(Date.parse(s));
const addDays = (d, n) => { const t = new Date(`${d}T12:00:00Z`); t.setUTCDate(t.getUTCDate() + n); return t.toISOString().slice(0, 10); };
const nonEmpty = (s) => typeof s === 'string' && s.trim().length > 0;

// Quality rules added on 23 October 2026 after an audit of edition No. 3; they apply from edition No. 4.
const QUALITY_FROM = 4;
// Rules added in the afternoon of 23 October 2026 (schedule-slip classes, publication check, contested claims,
// intervals, calibrated combination); they apply from config.new_rules_from.
const NEW_FROM = cfg.new_rules_from ?? 4;
const SLIP_IDS = new Set((loadSlip().classes || []).map((k) => k.id));
const CAL = loadCalibration();
const MARKET_KINDS = ['exchange', 'bookmaker', 'platform'];
const WEAK_DOMAINS = ['archyde.com', 'bloomingbit.io', 'cryptobriefing.com', 'octagonai.co', 'newsquawk.com'];
const domainOf = (u) => { try { return new URL(u).hostname.replace(/^(www|m|en|cs|amp)\./, ''); } catch { return ''; } };
const V3 = cfg.v3 || {};
const DOSSIER_SIGNAL_WORDS = /polymarket|kalshi|betfair|tipsport|fortuna|metaculus|manifold|good judgment|smarkets|oddschecker|\bodds\b|\bkurzy?\b/i;
const fileText = (rel) => { const f = pathv.join(process.cwd(), rel || ''); return rel && fsv.existsSync(f) ? fsv.readFileSync(f, 'utf8') : null; };
const words = (xs) => xs.join(' ').split(/\s+/).filter(Boolean).length;

function checkQuality(s, sw) {
  const urls = (s.sources || []).map((x) => x.url).filter((u) => /^https?:\/\//.test(u || ''));
  const weak = urls.filter((u) => WEAK_DOMAINS.some((d) => domainOf(u).endsWith(d)));
  if (weak.length) err(sw, `aggregator or content-farm source not allowed: ${weak.join(', ')}`);
  const solid = new Set(urls.filter((u) => !domainOf(u).endsWith('wikipedia.org') && !weak.includes(u)).map(domainOf));
  if (solid.size < 2) err(sw, 'needs sources from at least two different sites (Wikipedia and aggregators do not count)');
  const w = words(s.body || []);
  if (s.size === 'lead' && (w < 380 || (s.body || []).length < 5)) err(sw, `lead must have at least 5 paragraphs and 380 words (has ${(s.body || []).length} and ${w})`);
  if (s.size !== 'lead' && w < 90) err(sw, `story body too thin (${w} words; at least 90)`);
}

function checkStory(s, sw, ed) {
  if (!ed.pilot && ed.number >= QUALITY_FROM) checkQuality(s, sw);
  for (const f of ["kicker", "headline", "basis"]) if (!nonEmpty(s[f])) err(sw, `missing ${f}`);
  if (!['lead', 'rail', 'half', 'third', 'quarter'].includes(s.size)) err(sw, 'size must be lead, rail, half, third or quarter');
  if (!Array.isArray(s.body) || !s.body.length) err(sw, 'body must be a non-empty list of paragraphs');
  if (!Array.isArray(s.claims) || !s.claims.length) err(sw, 'at least one claim required');
  if (!Array.isArray(s.sources) || !s.sources.some((x) => /^https?:\/\//.test(x.url || ''))) err(sw, 'at least one source with a URL required');
  const cs = s.cs;
  if (!cs) err(sw, 'Czech text (cs) missing');
  else {
    for (const f of ['kicker', 'headline', 'basis']) if (!nonEmpty(cs[f])) err(sw, `cs.${f} missing`);
    if (!Array.isArray(cs.body) || !cs.body.length) err(sw, 'cs.body missing');
    if (s.standfirst && !nonEmpty(cs.standfirst)) err(sw, 'cs.standfirst missing');
    if (s.table && (!cs.table || (cs.table.rows || []).length !== s.table.rows.length)) err(sw, 'cs.table must have the same rows');
    for (const c of s.claims || []) {
      const t = cs.claims?.[c.id];
      if (!t || !nonEmpty(t.label) || !nonEmpty(t.text) || !nonEmpty(t.criterion)) err(sw, `cs.claims.${c.id} needs label, text and criterion`);
    }
  }
  // House rule: foreign surnames from the English text must not be feminised in Czech (Metsola, not Metsolaová).
  if (cs) {
    const en = JSON.stringify([s.kicker, s.headline, s.standfirst, s.body, s.basis, s.claims, s.table]);
    const czText = JSON.stringify(cs);
    const names = new Set((en.match(/\b[A-Z][a-z]{2,}\b/g) || []).filter((n) => !/(ová|ova)$/.test(n)));
    for (const n of names) {
      const stems = [n, n.replace(/[aeiouy]$/, '')];
      const fem = new RegExp(`(?:^|[^\\p{L}])(${stems.join('|')})(ová|ové|ovou|ovy|ových|ovým|ovými)(?![\\p{L}])`, 'u');
      const m = czText.match(fem);
      if (m) err(sw, `feminised foreign surname in Czech text: "${m[1]}${m[2]}" (write "${n}")`);
    }
  }
  for (const t of s.body || []) if (/“[^”]{20,}”/.test(t) && !ed.pilot) warn(sw, 'body contains a long quotation; check it is sourced, not invented');
  // From config.news_style_from: the report is a news report; forecasting talk belongs in analysis and basis.
  if (ed.number >= (cfg.news_style_from ?? Infinity)) {
    const EN = /\b(our|we) (forecast|forecasters|estimate[sd]?|put|gave|give|expect(ed)?|thought)\b|\bforecast(s|ers|ing)?\b|\bprobabilit|\bchances? (of|that)\b|\bodds\b|main risk|\bthe polls? (suggested|pointed|implied)|\bwas expected to\b|\bwould have (been|won|passed)\b/i;
    const CS = /\b(náš|naše|našich|našim|naši) (predikc|předpov|odhad|prognost)|předpov[ěí]d|\bpredikc|pravděpodobnost|\bšanc|hlavní riziko|průzkumy (naznačovaly|ukazovaly na)|se očekávalo, že/i;
    const chk = (txt, re, where) => { const m = (txt || '').match(re); if (m) err(sw, `${where}: forecast language "${m[0]}" in the report; write it as news and move the reasoning to analysis`); };
    for (const t of [s.standfirst, ...(s.body || [])]) chk(t, EN, 'body');
    for (const t of [cs?.standfirst, ...(cs?.body || [])]) chk(t, CS, 'cs.body');
    if (!Array.isArray(s.analysis) || !s.analysis.length) err(sw, 'analysis: the forecasting discussion (polls, markets, reasoning, risks) as short paragraphs');
    if (cs && (!Array.isArray(cs.analysis) || !cs.analysis.length)) err(sw, 'cs.analysis missing');
  }
}

// Structured ensemble record (edition No. 4 on): five independent forecasters, combined by the geometric mean of odds.
function checkForecast(c, cw) {
  const f = c.forecast;
  if (!f || !Array.isArray(f.agents)) return err(cw, 'forecast.agents missing: record every forecaster (role, model, p)');
  const roles = new Set(f.agents.map((a) => a.role));
  for (const r of cfg.ensemble_roles) if (!roles.has(r)) err(cw, `forecast.agents lacks the ${r} forecaster`);
  for (const a of f.agents) if (typeof a.p !== 'number' || a.p <= 0 || a.p >= 1 || !nonEmpty(a.model)) err(cw, `forecast agent ${a.role}: needs model and 0 < p < 1`);
  if (f.agents.length && f.agents.every((a) => typeof a.p === 'number' && a.p > 0 && a.p < 1)) {
    const g = geoMeanOdds(f.agents.map((a) => a.p));
    if (Math.abs((f.combined ?? -1) - g) > 0.006) err(cw, `forecast.combined must be the geometric mean of odds (${g.toFixed(3)})`);
    const comb = f.combination;
    if (comb && !['geo-odds', 'calibrated'].includes(comb.method)) err(cw, 'forecast.combination.method must be geo-odds or calibrated');
    const calOn = CAL && CAL.params?.method === 'calibrated' && c.edition && isStamp(c.edition.frozen_at) && Date.parse(c.edition.frozen_at) > Date.parse(CAL.fitted_at);
    if (calOn && comb?.method !== 'calibrated') err(cw, `calibration ${CAL.version} is active: copy pipeline/calibration.json params into forecast.combination`);
    let final = comb?.method === 'calibrated' ? combine(f.agents, comb) : g;
    if (comb?.method === 'calibrated' && typeof f.calibrated === 'number' && Math.abs(f.calibrated - final) > 0.006) err(cw, `forecast.calibrated must be ${final.toFixed(3)} (combination applied to the agents)`);
    // Blend with a matching market (METHODOLOGY 25): from config.market_blend.from_edition, the published figure is the
    // ensemble figure and the market price averaged in log-odds with the fixed weight; recorded in forecast.market_blend.
    const mb = cfg.market_blend;
    if (f.market_blend) {
      if (!mb || !c.edition || c.edition.number < mb.from_edition) err(cw, 'forecast.market_blend is used only from config.market_blend.from_edition');
      else if (typeof f.market?.p !== 'number') err(cw, 'forecast.market_blend needs forecast.market with p');
      else if (Math.abs((f.market_blend.w ?? -1) - mb.weight) > 1e-9) err(cw, `forecast.market_blend.w must be ${mb.weight}`);
      else { if (typeof f.market_blend.before === 'number' && Math.abs(f.market_blend.before - final) > 0.006) err(cw, `forecast.market_blend.before must be the ensemble figure ${final.toFixed(3)}`); final = marketBlend(final, f.market.p, mb.weight); }
    } else if (mb && c.edition && c.edition.number >= mb.from_edition && typeof f.market?.p === 'number' && !c.derived && !isInterval(c)) warn(cw, 'a matching market is recorded but not blended: add forecast.market_blend {w, before} (METHODOLOGY 25), or say in forecast.market_note why the market does not match');
    const v3c = c.edition && methodVersion(c.edition, cfg) >= 3;
    const expect = Math.round(Math.min(v3c ? V3.probability_max : cfg.probability_max, Math.max(v3c ? V3.probability_min : cfg.probability_min, final)) * 100) / 100;
    if (Math.abs(c.probability - expect) > 0.005 && !nonEmpty(f.adjustment)) err(cw, `probability ${c.probability} differs from the ensemble (${expect}); explain in forecast.adjustment`);
  }
  if (f.market) {
    if (typeof f.market.p !== 'number' || !/^https?:\/\//.test(f.market.url || '') || !isStamp(f.market.read_at)) err(cw, 'forecast.market needs p, url and read_at');
    if (f.market.kind !== undefined && !MARKET_KINDS.includes(f.market.kind)) err(cw, `forecast.market.kind must be one of ${MARKET_KINDS.join(', ')}`);
    if (f.market.kind === 'bookmaker') {
      const o = f.market.odds;
      if (!Array.isArray(o) || o.length < 2 || o.some((x) => !(x > 1)) || !Number.isInteger(f.market.outcome) || !(f.market.outcome >= 0 && f.market.outcome < o.length)) err(cw, 'bookmaker market needs odds (decimal odds of every outcome) and outcome (index of the outcome the claim is about)');
      else { const q = oddsToProbs(o).probs[f.market.outcome]; if (Math.abs(q - f.market.p) > 0.011) err(cw, `bookmaker p must be the margin-free probability ${q.toFixed(3)} (node scripts/refdata/models.mjs odds …)`); }
    }
    else if (Math.abs(c.probability - f.market.p) > cfg.market_departure_flag && !nonEmpty(f.market_note)) err(cw, `departs from the market (${f.market.p}) by more than ${cfg.market_departure_flag}; explain in forecast.market_note`);
  }
  if (f.base_rate && (typeof f.base_rate.rate !== 'number' || !nonEmpty(f.base_rate.class))) err(cw, 'forecast.base_rate needs class and rate');
  if (!nonEmpty(f.dossier)) err(cw, 'forecast.dossier: path of the research dossier (data/dossiers/...)');
  if (c.edition && c.edition.number >= NEW_FROM && new Set((f.agents || []).map((a) => a.model)).size < 2) warn(cw, 'all forecasters ran on the same model; use config.ensemble_models');
}

// Interval claims (kind "interval"): quantiles of a published number; forecasters give quantiles, combined by averaging.
function checkInterval(c, cw) {
  for (const f of ['label', 'text', 'criterion', 'resolution_source', 'quantity']) if (!nonEmpty(c[f])) err(cw, `missing ${f}`);
  if (typeof c.unit !== 'string') err(cw, 'unit must be a string (may be empty)');
  if (c.probability !== undefined) err(cw, 'an interval claim has quantiles, not a probability');
  const q = c.quantiles;
  if (!q || ![q.q10, q.q50, q.q90].every((x) => typeof x === 'number') || !(q.q10 < q.q50 && q.q50 < q.q90)) err(cw, 'quantiles must have numbers q10 < q50 < q90');
  if (!(c.scale > 0)) err(cw, 'scale must be the usual surprise size for this indicator (> 0), with its source in forecast.scale_source');
  if (c.exclusive_set) err(cw, 'interval claims cannot be in an exclusive set');
  const f = c.forecast;
  if (!f || !Array.isArray(f.agents) || f.agents.length < 3) return err(cw, 'forecast.agents: at least three forecasters with q10, q50, q90');
  for (const a of f.agents) if (![a.q10, a.q50, a.q90].every((x) => typeof x === 'number') || !(a.q10 < a.q50 && a.q50 < a.q90) || !nonEmpty(a.model)) err(cw, `forecast agent ${a.role}: needs model and q10 < q50 < q90`);
  if (q && f.agents.every((a) => typeof a.q50 === 'number')) for (const k of ['q10', 'q50', 'q90']) {
    const m = f.agents.reduce((s, a) => s + a[k], 0) / f.agents.length;
    if (Math.abs(m - q[k]) > Math.max(1e-6, (c.scale || 1) * 0.05) && !nonEmpty(f.adjustment)) err(cw, `quantiles.${k} should be the forecasters' mean ${m.toFixed(3)}; explain in forecast.adjustment`);
  }
  if (f.consensus && (typeof f.consensus.value !== 'number' || !nonEmpty(f.consensus.source))) err(cw, 'forecast.consensus needs value and source');
  if (!nonEmpty(f.scale_source)) err(cw, 'forecast.scale_source: where the surprise size comes from');
  if (!nonEmpty(f.dossier)) err(cw, 'forecast.dossier: path of the research dossier (data/dossiers/...)');
}

// ---------- method version 3 (edition No. 5 on): window, evidence time, full record, coherence ----------

/** The event must happen between the start of day D (the day of the freeze) and the end of D+1, in the zone where it happens. */
function checkWindow(c, cw, frozen) {
  const ed = c.edition;
  if (!isZone(c.tz)) return err(cw, 'tz: the IANA time zone where the event happens (e.g. Europe/Prague, America/Sao_Paulo)');
  const w = c.event_window;
  if (!w || !isStamp(w.start) || !isStamp(w.end)) return err(cw, 'event_window {start, end}: ISO times with offset of the period in which the event must happen');
  const s = Date.parse(w.start), e = Date.parse(w.end);
  if (!(s < e)) err(cw, 'event_window.start must be before event_window.end');
  const lastDay = lastEventsDay(ed);
  const dayEnd = zonedTime(lastDay, c.tz, 23, 59, 59) + 999;
  const dayD = addDays(ed.events_date, -1);
  const dStart = zonedTime(dayD, c.tz, 0, 0, 0);
  if (e > dayEnd) err(cw, `event_window ends after ${lastDay} 23:59 ${c.tz}: the edition reports the events of ${ed.weekend ? `${ed.events_date} and ${lastDay}` : lastDay}; move a later event to the next edition (evidence may come later, the event may not)`);
  if (s < dStart) err(cw, `event_window starts before ${dayD} in ${c.tz}: an event that already happened is not a forecast`);
  if (isStamp(frozen) && e <= Date.parse(frozen)) err(cw, 'event_window ends before the freeze');
  if (!isStamp(c.evidence_at)) err(cw, 'evidence_at: ISO time when the deciding source is expected to publish (see publishes)');
  else {
    if (Date.parse(c.evidence_at) < s) err(cw, 'evidence_at is before the event window opens');
    if (isStamp(c.resolves_by) && Date.parse(c.evidence_at) > Date.parse(c.resolves_by)) err(cw, 'evidence_at is after resolves_by: give the resolver time to read the evidence');
  }
  if (/\b(publish(es|ed)?|issues?|releases?|reports?) no\b|\bno (result|results|figure|data)\b[^.]{0,60}\bby the deadline/i.test(c.criterion || '')) err(cw, 'criterion counts missing evidence as NO; a late or missing source leaves the claim pending (RESOLVER step 4). NO is for the event not happening in the window.');
}

function checkAgentV3(a, cw, frozen, interval) {
  const where = `${cw} agent ${a.role}`;
  if (!/\d/.test(a.model || '')) err(where, 'model must be the exact model id with its version (e.g. claude-opus-5-5)');
  if (!isStamp(a.at)) err(where, 'at: ISO time of the final estimate');
  else if (isStamp(frozen) && Date.parse(a.at) > Date.parse(frozen)) err(where, 'estimate made after the freeze');
  const ok = new Set(V3.agent_inputs || []);
  const ins = (x) => Array.isArray(x) && x.length && x.every((i) => ok.has(i));
  if (!ins(a.inputs)) err(where, `inputs: what the forecaster had for its final estimate, from ${[...ok].join(', ')}`);
  if (!interval && a.role !== 'anchor') {
    if (typeof a.p_blind !== 'number' || a.p_blind <= 0 || a.p_blind >= 1) err(where, 'p_blind: the estimate made before seeing any market, bookmaker or published model (the signals file)');
    if (!ins(a.inputs_blind) || a.inputs_blind.includes('signals')) err(where, 'inputs_blind: inputs of the blind estimate, without signals');
    if (a.role === 'evidence' && !(a.inputs_blind || []).includes('own-research')) err(where, 'the evidence forecaster starts from its own research, before the shared dossier (inputs_blind must include own-research)');
  }
  for (const r of a.rounds || []) if (typeof r.p !== 'number' || !isStamp(r.at) || !nonEmpty(r.reason)) err(where, 'every earlier round needs p, at and reason');
}

function checkForecastV3(c, cw, frozen) {
  const f = c.forecast || {};
  const interval = isInterval(c);
  const missing = new Map((f.missing || []).map((m) => [m.step, m.why]));
  for (const [k, why] of missing) if (!nonEmpty(why)) err(cw, `forecast.missing ${k}: say why the step was not done`);
  const roles = new Set((f.agents || []).map((a) => a.role));
  for (const r of cfg.ensemble_roles) if (!roles.has(r) && !missing.has(r)) err(cw, `forecaster ${r} missing: record it, or list it in forecast.missing with the reason`);
  for (const a of f.agents || []) checkAgentV3(a, cw, frozen, interval);
  if (!interval && (f.agents || []).length) {
    const ps = f.agents.map((a) => a.p);
    if (Math.max(...ps) - Math.min(...ps) > cfg.ensemble_disagreement_limit && !(f.disagreement && ['interpretation', 'inputs', 'genuine'].includes(f.disagreement.cause) && nonEmpty(f.disagreement.note)))
      err(cw, 'forecasters disagree beyond the limit: record forecast.disagreement {cause: interpretation | inputs | genuine, note}; rerun only for the first two causes');
    if (c.slip_class && c.slip_class !== 'none') {
      const d = f.decomposition;
      if (!d || ![d.p_held, d.p_if_held].every((x) => typeof x === 'number' && x >= 0 && x <= 1)) err(cw, 'forecast.decomposition {p_held, p_if_held, p_if_not_held}: chance the event happens in the window, and the outcome if it does');
      else {
        const q = d.p_held * d.p_if_held + (1 - d.p_held) * (d.p_if_not_held ?? 0);
        if (Math.abs(q - c.probability) > (V3.decomposition_tolerance ?? 0.02) && !nonEmpty(f.adjustment)) err(cw, `decomposition gives ${q.toFixed(3)}, published ${c.probability}`);
      }
    }
  }
  if (f.market && !nonEmpty(f.signals)) err(cw, 'forecast.signals: path of the signals file (markets, odds, published models) next to the dossier');
  const dos = fileText(f.dossier);
  if (f.dossier && dos === null) err(cw, `dossier ${f.dossier} not found`);
  else if (dos && DOSSIER_SIGNAL_WORDS.test(dos)) err(cw, `dossier ${f.dossier} mentions markets or odds; move them to the signals file so blind estimates stay blind`);
  if (f.signals && fileText(f.signals) === null) err(cw, `signals file ${f.signals} not found`);
}

function checkCoherence(ed, w) {
  const byId = new Map(claimsOf(ed).map((c) => [c.id, c]));
  for (const c of byId.values()) {
    if (!c.derived) continue;
    const cw = `${w} claim ${c.id}`;
    const src = byId.get(c.derived.from);
    if (!src || !isInterval(src)) { err(cw, 'derived.from must name an interval claim of this edition'); continue; }
    const q = derivedProb(src, c.derived);
    if (q === null) { err(cw, 'derived.event must be <, >, between or outside'); continue; }
    if (Math.abs(q - c.probability) > (V3.coherence_tolerance ?? 0.03) && !nonEmpty(c.coherence_note)) err(cw, `the interval ${src.id} implies ${q.toFixed(3)}, published ${c.probability}: derive both from one distribution, or explain in coherence_note`);
  }
  for (const st of ed.stories || []) {
    const iv = (st.claims || []).filter(isInterval);
    if (iv.length && (st.claims || []).some((c) => !isInterval(c) && !c.derived && !c.not_derived)) warn(`${w} story ${st.id}`, 'has an interval claim and binary claims: if a binary claim is about the same quantity, set derived; otherwise set not_derived: true');
  }
  // From edition No. 36 (METHODOLOGY 20): one main yes/no claim per story; every other one says how it hangs on the main one.
  if ((ed.number ?? 0) >= 36) for (const st of ed.stories || []) {
    const bin = (st.claims || []).filter((c) => !isInterval(c) && !c.derived);
    if (bin.length < 2) continue;
    const mains = bin.filter((c) => !c.depends && !c.independent);
    if (mains.length !== 1) warn(`${w} story ${st.id}`, `${bin.length} yes/no claims, ${mains.length} without depends or independent: exactly one is the main claim; give each other one depends {on, p_if, p_if_not} or independent: "<why its outcome does not hang on the main claim>"`);
    for (const c of bin.filter((x) => x.depends)) {
      const cw = `${w} claim ${c.id}`, d = c.depends, src = byId.get(d.on);
      if (!src || isInterval(src) || ![d.p_if, d.p_if_not].every((x) => typeof x === 'number' && x >= 0 && x <= 1)) { warn(cw, 'depends needs on (a yes/no claim of this edition), p_if and p_if_not between 0 and 1'); continue; }
      const q = src.probability * d.p_if + (1 - src.probability) * d.p_if_not;
      if (Math.abs(q - c.probability) > (V3.coherence_tolerance ?? 0.03) && !nonEmpty(c.coherence_note)) warn(cw, `depends on ${src.id} implies ${q.toFixed(3)}, published ${c.probability}: make them agree or explain in coherence_note`);
    }
  }
  const wl = new Map((loadWatchlist().questions || []).map((q) => [q.id, q]));
  for (const c of byId.values()) {
    if (!c.watch) continue;
    const cw = `${w} claim ${c.id}`;
    const q = wl.get(c.watch.id);
    if (!q) { err(cw, `watch.id ${c.watch.id} is not on the forecast board`); continue; }
    const t = Date.parse(ed.frozen_at);
    const h = (q.history || []).filter((x) => Date.parse(x.at) <= t).pop();
    if (!h) continue;
    const board = c.watch.inverse ? 1 - h.p : h.p;
    if (Math.abs(board - c.probability) > (V3.watch_tolerance ?? 0.05) && !nonEmpty(c.watch.note)) err(cw, `forecast board says ${board.toFixed(2)} for the same outcome: append a board entry at the freeze, or explain the difference (deadline, wording) in watch.note`);
  }
}

// ---------- method version 4 (edition No. 6 on): news value, running stories, economy desk, photographs ----------
const V4 = cfg.v4 || {};
const V5 = cfg.v5 || {};
const V6 = cfg.v6 || {};
const STRICT_DUE = process.argv.includes('--strict-due') || process.env.OVERMORROW_STRICT_DUE === '1';

// ---------- method version 6 (see config.v6): honest measurement ----------
const BASELINE_VALUES = ['yes', 'no', 'unclear'];
const seriesFile = () => { const f = pathv.join(process.cwd(), 'pipeline/reference-data/series.json'); return fsv.existsSync(f) ? JSON.parse(fsv.readFileSync(f, 'utf8')) : { series: {} }; };
function checkV6Claim(c, cw) {
  const f = c.forecast || {};
  if (isInterval(c)) {
    if (!(V6.scale_bases || []).includes(f.scale_basis)) err(cw, `forecast.scale_basis must be one of ${(V6.scale_bases || []).join(', ')}: say where the surprise scale comes from (node scripts/refdata/series.mjs scale <key>)`);
    if (f.scale_basis === 'series' && !seriesFile().series?.[f.series]?.n) err(cw, 'scale_basis "series" needs forecast.series naming a series with recorded surprises');
    if (f.scale_basis === 'published' && !/^https?:\/\//.test(f.scale_url || '')) err(cw, 'scale_basis "published" needs forecast.scale_url');
    const src = String(f.scale_source || '').toLowerCase();
    for (const w of V6.banned_scale_words || []) if (src.includes(w)) err(cw, `scale_source says "${w}": a scale needs a sourced history, not memory or the forecasters' own spread`);
  } else if (!c.derived && !BASELINE_VALUES.includes(f.baseline?.status_quo)) err(cw, 'forecast.baseline.status_quo must be yes, no or unclear, set before the forecasters report');
  if (c.election?.kind === 'chamber') {
    const s = f.sim;
    if (!s || typeof s.p !== 'number' || !(s.draws >= V6.sim_min_draws) || !fileText(s.input)) err(cw, `a chamber claim needs forecast.sim {input, draws of at least ${V6.sim_min_draws}, p} from scripts/refdata/election-sim.mjs, with the input file committed`);
    else if (Math.abs(c.probability - s.p) > V5.election_model_tolerance && !nonEmpty(s.note)) err(cw, `published ${c.probability} is more than ${V5.election_model_tolerance * 100} points from the simulation (${s.p}); forecast.sim.note must give the reason`);
  }
}
function checkV6Edition(ed, w) {
  const sa = ed.meta?.source_access;
  const share = (a, b) => (b > 0 ? a / b : 1);
  if (!sa || typeof sa.reference?.read !== 'number' || typeof sa.reference?.total !== 'number' || typeof sa.factcheck?.opened !== 'number' || typeof sa.factcheck?.total !== 'number' || typeof sa.limited !== 'boolean') err(w, 'meta.source_access {reference: {read, total}, factcheck: {opened, total}, limited} required');
  else if (!sa.limited && Math.min(share(sa.reference.read, sa.reference.total), share(sa.factcheck.opened, sa.factcheck.total)) < V6.source_access_min_share) err(w, `under ${V6.source_access_min_share * 100}% of sources were read: meta.source_access.limited must be true, so readers see it`);
  const run = ed.meta?.run;
  if (!run || !isStamp(run.started_at) || !isStamp(run.finished_at) || typeof run.agents !== 'number' || typeof run.searches !== 'number') err(w, 'meta.run {started_at, finished_at, agents, searches} required');
  for (const s of ed.stories || []) if (!/^[a-z0-9-]+$/.test(s.event_key || '') || !/^[a-z0-9-]+$/.test(s.case_key || '')) err(`${w} story ${s.id}`, 'event_key and case_key required (kebab-case; case_key stays the same across editions: read the last edition)');
}

// ---------- method version 5 (edition No. 13 on): lessons from the first 132 resolved claims ----------
function checkV5(c, cw) {
  const f = c.forecast || {};
  const sc = (x) => x / (c.scale || 1);
  if (isInterval(c)) {
    const q = c.quantiles;
    if (q && c.scale > 0) {
      if (sc(q.q90 - q.q10) < V5.interval_width_min_scales - 1e-9) err(cw, `80% range ${q.q10}–${q.q90} is ${sc(q.q90 - q.q10).toFixed(2)} surprise scales wide; at least ${V5.interval_width_min_scales} (our ranges held only 7 of 13 results)`);
      const cons = f.consensus?.value;
      if (typeof cons === 'number' && sc(Math.abs(q.q50 - cons)) > V5.interval_centre_max_scales && !nonEmpty(f.consensus_note)) err(cw, `central figure ${q.q50} is ${sc(Math.abs(q.q50 - cons)).toFixed(2)} scales from consensus ${cons}; stay within ${V5.interval_centre_max_scales} or explain in forecast.consensus_note`);
    }
  } else if (c.slip_class === 'stats-release' && !c.derived) {
    const r = f.release;
    if (!r || ![r.consensus, r.threshold, r.scale].every((x) => typeof x === 'number') || !(r.scale > 0) || !nonEmpty(r.source)) err(cw, 'a yes/no claim on a data release needs forecast.release {consensus, threshold, scale, source}, or derived from an interval claim');
    else if (Math.abs(r.consensus - r.threshold) / r.scale < V5.release_threshold_min_scales) err(cw, `threshold ${r.threshold} is within ${V5.release_threshold_min_scales} surprise scales of consensus ${r.consensus}: a coin toss; forecast the number as an interval claim instead`);
  }
  if (c.slip_class === 'election-held' && !isInterval(c) && !c.derived) {
    const e = c.election;
    if (!e || !['winner', 'margin', 'rank', 'turnout', 'other'].includes(e.kind) || !['national', 'regional', 'local'].includes(e.level)) err(cw, 'election {kind: winner | margin | rank | turnout | other, level: national | regional | local} required for election claims');
    else if (['winner', 'margin', 'rank'].includes(e.kind)) {
      const m = f.poll_model;
      if (m?.none) {
        const [lo, hi] = V5.election_no_poll_range;
        if (!nonEmpty(m.why)) err(cw, 'poll_model.none: say why no poll is usable');
        if ((c.probability < lo || c.probability > hi) && !nonEmpty(m.note)) err(cw, `no usable polls: keep the probability between ${lo * 100} and ${hi * 100}% or explain in poll_model.note`);
      } else if (!m || ![m.lead, m.sd].every((x) => typeof x === 'number') || !nonEmpty(m.source)) err(cw, 'forecast.poll_model {lead, sd, threshold?, p, source} required: the lead (pp) of the side the claim is about in the latest poll average, its error sd and the implied probability; or poll_model.none with why');
      else {
        const min = V5.election_lead_sd_min[e.level];
        if (m.sd < min) err(cw, `poll_model.sd ${m.sd} below the minimum ${min} pp for a ${e.level} race`);
        const p = normCdf((m.lead - (m.threshold || 0)) / m.sd);
        if (typeof m.p !== 'number' || Math.abs(m.p - p) > 0.02) err(cw, `poll_model.p must be ${p.toFixed(3)} = Φ((lead − threshold) / sd)`);
        if (Math.abs(c.probability - p) > V5.election_model_tolerance && !nonEmpty(m.note)) err(cw, `published ${c.probability} is more than ${V5.election_model_tolerance * 100} points from the poll model (${p.toFixed(2)}); explain in poll_model.note (a market price alone is not a reason)`);
      }
    }
  }
  if (!f.market) {
    const s = f.market_search;
    if (!s || !isStamp(s.at) || !Array.isArray(s.checked) || !s.checked.length || !(V5.market_search_tools || []).every((t) => s.checked.some((x) => String(x).includes(t)))) err(cw, `forecast.market or forecast.market_search {at, checked: ["markets.mjs search …", …], note}: record the search even when nothing matches`);
  }
  if (!isInterval(c) && (f.agents || []).length >= 3) {
    const ps = f.agents.map((a) => a.p).filter((x) => typeof x === 'number');
    if (ps.length && Math.max(...ps) - Math.min(...ps) > V5.research_spread) {
      const r = f.research;
      if (!r || !isStamp(r.at) || !nonEmpty(r.question) || !nonEmpty(r.finding)) err(cw, `forecasters span ${Math.round((Math.max(...ps) - Math.min(...ps)) * 100)} points: record forecast.research {at, question (the disputed fact), finding, sources} from the targeted research before the freeze`);
      else if (isStamp(c.edition?.frozen_at) && Date.parse(r.at) > Date.parse(c.edition.frozen_at)) err(cw, 'forecast.research after the freeze');
    }
  }
  const out = (f.agents || []).find((a) => a.role === 'outsider');
  if (out && (out.inputs || []).includes('dossier')) err(cw, 'the outsider works without the shared dossier from method version 5 (its own short research and reference data only)');
}
const OK_LICENCE = /^(public domain|pd\b|cc0|cc by(-sa)? \d)/i;
function checkSelectionV4(ed, w) {
  const stories = ed.stories || [];
  for (const st of stories) if (!(V4.topics || []).includes(st.topic)) err(`${w} story ${st.id}`, `topic must be one of ${(V4.topics || []).join(', ')}`);
  const econ = stories.filter((st) => st.topic === 'economy').length;
  if (econ < (V4.economy_min ?? 3) && !nonEmpty(ed.meta?.economy_shortfall)) err(w, `${econ} economy stories; at least ${V4.economy_min}, or say why in meta.economy_shortfall`);
  const run = ed.meta?.running;
  if (!Array.isArray(run) || run.length < (V4.running_list_min ?? 8)) err(w, `meta.running: the ${V4.running_list_min} biggest running stories of the day from the reference front pages (PLANNER step 3a)`);
  else {
    const ids = new Set(stories.map((x) => x.id));
    for (const r of run) {
      const rw = `${w} running "${r.title || '?'}"`;
      // Exception (approved by the publisher on 26 Oct 2026): when reference front pages are blocked, an entry may list fewer
      // than two pages if meta.running_shortfall says which pages failed and the entry's lists_note says what was checked.
      const listsExcused = nonEmpty(ed.meta?.running_shortfall) && nonEmpty(r.lists_note);
      if (!nonEmpty(r.title) || !Array.isArray(r.lists) || (r.lists.length < 2 && !listsExcused)) err(rw, 'title and lists (at least two reference front pages) required, or lists_note with meta.running_shortfall when the pages were unreachable');
      if (r.status === 'covered') { if (!ids.has(r.story)) err(rw, 'covered: name the story id'); }
      else if (r.status === 'not_covered') { if (!nonEmpty(r.why) || /^no (dated|scheduled) step\.?$/i.test(r.why.trim())) err(rw, 'not_covered needs a real reason; "no dated step" is not one: forecast what happens by the end of the day'); }
      else err(rw, 'status must be covered or not_covered');
    }
    const cov = run.filter((r) => r.status === 'covered').length;
    if (cov < (V4.running_min ?? 6) && !nonEmpty(ed.meta?.running_shortfall)) err(w, `${cov} of the running stories covered; at least ${V4.running_min}, or say why in meta.running_shortfall`);
  }
  const ph = loadPhotos(ed.id);
  const n = Object.keys(ph?.photos || {}).length;
  if (n < (V4.photos_min ?? 3) && !nonEmpty(ed.meta?.photos_shortfall)) err(w, `${n} photographs; at least ${V4.photos_min} (scripts/photos.mjs), or say why in meta.photos_shortfall`);
  if (n > (V4.photos_max ?? 6)) err(w, `${n} photographs; at most ${V4.photos_max}`);
}
function loadPhotos(id) { const t = fileText(`data/images/${id}.json`); return t ? JSON.parse(t) : null; }
function checkPhotos(ed, w) {
  const ph = loadPhotos(ed.id);
  if (!ph) return;
  const ids = new Set((mergeUpdate(ed).stories || []).map((x) => x.id));
  for (const [sid, p] of Object.entries(ph.photos || {})) {
    const pw = `images/${ed.id}.json ${sid}`;
    if (!ids.has(sid)) err(pw, 'no story with this id');
    for (const f of ['file', 'alt', 'alt_cs', 'caption', 'caption_cs', 'credit', 'license', 'source_url']) if (!nonEmpty(p[f])) err(pw, `${f} required`);
    if (!(p.width > 0 && p.height > 0)) err(pw, 'width and height required');
    if (p.license && !OK_LICENCE.test(p.license)) err(pw, `licence not allowed: ${p.license}`);
    if (p.file && fileText(`site/photos/${ed.id}/${p.file}`) === null) err(pw, `site/photos/${ed.id}/${p.file} missing`);
  }
}

/**
 * Shadow trials (METHODOLOGY 16): forecasters recorded beside the published figure. They are scored on the accuracy
 * page and must never be one of forecast.agents, so the published figure cannot depend on them.
 */
function checkShadow(c, cw, frozen) {
  const f = c.forecast || {}, s = f.shadow;
  for (const a of f.agents || []) if (['sequential', 'external', 'research'].includes(a.role)) err(cw, `forecast.agents holds a shadow forecaster (${a.role}); record it under forecast.shadow`);
  if (s === undefined) return;
  if (!s || typeof s !== 'object' || Array.isArray(s)) return err(cw, 'forecast.shadow must be an object {sequential?, external?, research?, fable?}');
  const prob = (p) => typeof p === 'number' && p > 0 && p < 1;
  const late = (at) => isStamp(frozen) && Date.parse(at) > Date.parse(frozen);
  const q = s.sequential;
  if (q !== undefined) {
    if (!q || !prob(q.p) || !nonEmpty(q.model) || !isStamp(q.at)) err(cw, 'forecast.shadow.sequential needs model, at and p strictly between 0 and 1');
    else {
      if (late(q.at)) err(cw, 'forecast.shadow.sequential recorded after the freeze');
      if (q.p_blind !== undefined && !prob(q.p_blind)) err(cw, 'forecast.shadow.sequential.p_blind must lie strictly between 0 and 1');
      const lim = cfg.shadow?.sequential || {};
      if (!Number.isInteger(q.steps) || q.steps < 1 || (lim.steps_max && q.steps > lim.steps_max)) err(cw, `forecast.shadow.sequential.steps must be between 1 and ${lim.steps_max ?? '?'}`);
      if (!Number.isInteger(q.searches) || q.searches < 0 || (lim.searches_max && q.searches > lim.searches_max)) err(cw, `forecast.shadow.sequential.searches must be between 0 and ${lim.searches_max ?? '?'}`);
      const trace = fileText(q.trace);
      if (!nonEmpty(q.trace) || trace === null) err(cw, 'forecast.shadow.sequential.trace: path of the belief file (<claim>.belief.json) next to the dossier');
      else {
        let t; try { t = JSON.parse(trace); } catch { t = null; }
        if (!t || !Array.isArray(t.steps) || t.steps.length !== q.steps || !t.steps.every((x) => nonEmpty(x.action) && x.belief && prob(x.belief.p))) err(cw, `${q.trace}: steps [{action, belief {p, …}}], one per recorded step`);
      }
    }
  }
  if (s.external !== undefined) {
    if (!Array.isArray(s.external)) err(cw, 'forecast.shadow.external must be a list');
    else for (const e of s.external) {
      if (!e || !nonEmpty(e.provider) || !nonEmpty(e.model) || !isStamp(e.at) || !prob(e.p)) err(cw, 'forecast.shadow.external entries need provider, model, at and p strictly between 0 and 1');
      else if (late(e.at)) err(cw, `forecast.shadow.external ${e.provider} recorded after the freeze`);
    }
  }
  // Stronger model (METHODOLOGY 25, from 20 Dec 2026): forecasters of the given roles rerun on Fable 5.2, scored in the shadow.
  if (s.fable !== undefined) {
    const roles = cfg.shadow?.fable?.roles || [];
    if (!Array.isArray(s.fable)) err(cw, 'forecast.shadow.fable must be a list');
    else for (const e of s.fable) {
      if (!e || !roles.includes(e.role) || !nonEmpty(e.model) || !isStamp(e.at) || !prob(e.p)) err(cw, `forecast.shadow.fable entries need role (${roles.join(' or ')}), model, at and p strictly between 0 and 1`);
      else if (late(e.at)) err(cw, `forecast.shadow.fable ${e.role} recorded after the freeze`);
    }
  }
  // The morning's check of the vendors' own search (EDITOR step 4d, from edition No. 34).
  const xc = c.forecast?.external_check;
  if (xc !== undefined) {
    if (!xc || typeof xc !== 'object' || !isStamp(xc.at) || !Array.isArray(xc.providers) || !Number.isInteger(xc.facts_confirmed) || typeof xc.reforecast !== 'boolean') err(cw, 'forecast.external_check needs at, providers, facts_confirmed and reforecast');
    else {
      if (late(xc.at)) err(cw, 'forecast.external_check recorded after the freeze');
      if (xc.reforecast && (!prob(xc.before) || !prob(xc.after))) err(cw, 'forecast.external_check with reforecast needs before and after');
      if (xc.reforecast && xc.facts_confirmed < 1) err(cw, 'forecast.external_check: a rerun needs at least one confirmed fact');
    }
  }
  // Other vendors' models with their own search (from 21 Nov 2026). Structure only: a provider that searched more than
  // asked is a matter for the report, not a reason to stop an edition.
  if (s.research !== undefined) {
    if (!Array.isArray(s.research)) err(cw, 'forecast.shadow.research must be a list');
    else for (const e of s.research) {
      if (!e || !nonEmpty(e.provider) || !nonEmpty(e.model) || !isStamp(e.at) || !prob(e.p)) err(cw, 'forecast.shadow.research entries need provider, model, at and p strictly between 0 and 1');
      else {
        if (late(e.at)) err(cw, `forecast.shadow.research ${e.provider} recorded after the freeze`);
        if (!Number.isInteger(e.searches) || e.searches < 0) err(cw, `forecast.shadow.research ${e.provider}: searches must be a whole number`);
        if (e.trace !== undefined && fileText(e.trace) === null) err(cw, `forecast.shadow.research ${e.provider}: trace file ${e.trace} not found`);
      }
    }
  }
}

function checkClaim(c, cw, frozen) {
  const ed = c.edition;
  if (ed && ed.number >= NEW_FROM) {
    if (!nonEmpty(c.slip_class) || (c.slip_class !== 'none' && !SLIP_IDS.has(c.slip_class))) err(cw, `slip_class must be a class from pipeline/reference-data/schedule-slip.json or "none"`);
    if (!nonEmpty(c.publishes)) err(cw, 'publishes: when and where the resolution source will publish the result (resolvability check)');
  }
  const v3 = ed && methodVersion(ed, cfg) >= 3;
  if (v3) { checkWindow(c, cw, frozen); if (!c.added || c.forecast) checkForecastV3(c, cw, frozen); }
  if (ed && methodVersion(ed, cfg) >= 5 && (!c.added || c.forecast)) checkV5(c, cw);
  if (ed && methodVersion(ed, cfg) >= 6 && (!c.added || c.forecast)) checkV6Claim(c, cw);
  checkShadow(c, cw, frozen);
  if (isInterval(c)) {
    if (!isStamp(c.resolves_by)) err(cw, 'resolves_by must be an ISO timestamp with offset');
    else if (isStamp(frozen) && Date.parse(c.resolves_by) <= Date.parse(frozen)) err(cw, 'resolves_by must be after frozen_at');
    if (!['official', 'reported', 'speculative'].includes(c.schedule)) err(cw, 'schedule must be official, reported or speculative');
    if (ed && !ed.pilot && ed.number >= QUALITY_FROM && !c.added) checkInterval(c, cw);
    return;
  }
    for (const f of ['label', 'text', 'criterion', 'resolution_source']) if (!nonEmpty(c[f])) err(cw, `missing ${f}`);
  const pmin = v3 ? V3.probability_min : cfg.probability_min, pmax = v3 ? V3.probability_max : cfg.probability_max;
  if (typeof c.probability !== 'number' || c.probability < pmin || c.probability > pmax)
    err(cw, `probability must be a number between ${pmin} and ${pmax}`);
  if (!isStamp(c.resolves_by)) err(cw, 'resolves_by must be an ISO timestamp with offset');
  else if (isStamp(frozen) && Date.parse(c.resolves_by) <= Date.parse(frozen)) err(cw, 'resolves_by must be after frozen_at');
  if (!['official', 'reported', 'speculative'].includes(c.schedule)) err(cw, 'schedule must be official, reported or speculative');
  if (c.schedule === 'speculative' && c.story.size === 'lead') err(cw, 'speculative events cannot lead the paper');
  if (c.edition && !c.edition.pilot && c.edition.number >= QUALITY_FROM && !c.added) checkForecast(c, cw);
}

const editions = loadEditions({ merged: false });
if (!editions.length) err('data/editions', 'no editions found');

let prevNumber = 0;
for (const ed of editions) {
  const w = `editions/${ed.file}`;
  if (ed.id !== ed.file.replace('.json', '')) err(w, 'id must match file name');
  if (ed.edition_date !== ed.id) err(w, 'edition_date must equal id');
  if (!isDate(ed.events_date) || addDays(ed.events_date, 1) !== ed.edition_date) err(w, 'events_date must be the day before edition_date');
  // Weekend edition (METHODOLOGY 24, from method version 7): dated Sunday, events of Saturday and Sunday.
  if (ed.weekend || ed.events_end !== undefined) {
    if (!ed.weekend || ed.events_end !== ed.edition_date) err(w, 'a weekend edition has weekend: true and events_end equal to edition_date (the Sunday)');
    if (isDate(ed.events_date) && new Date(`${ed.events_date}T12:00:00Z`).getUTCDay() !== 6) err(w, 'a weekend edition reports Saturday and Sunday: events_date must be a Saturday');
    if (methodVersion(ed, cfg) < 7) err(w, 'weekend editions start with method version 7');
  }
  if (cfg.weekend?.from && isDate(ed.edition_date) && ed.edition_date >= cfg.weekend.from) {
    const wd = new Date(`${ed.edition_date}T12:00:00Z`).getUTCDay();
    if (wd === 0 && !ed.weekend) err(w, `from ${cfg.weekend.from} the edition dated Sunday is the weekend edition: set weekend: true and events_end (METHODOLOGY 24)`);
    if (wd === 1) err(w, `from ${cfg.weekend.from} no edition is dated Monday: Sunday's events belong to the weekend edition (METHODOLOGY 24)`);
  }
  if (!isStamp(ed.frozen_at)) err(w, 'frozen_at must be an ISO timestamp with offset');
  else {
    const offset = ed.frozen_at.match(/([+-]\d{2}:\d{2}|Z)$/)[1];
    if (Date.parse(ed.frozen_at) >= Date.parse(`${ed.events_date}T00:00:00${offset}`)) err(w, 'frozen_at must be before the events day begins');
  }
  if (ed.number !== prevNumber + 1) err(w, `number should be ${prevNumber + 1}`);
  prevNumber = ed.number;

  const ids = new Set();
  for (const s of ed.stories || []) {
    const sw = `${w} story ${s.id}`;
    if (!nonEmpty(s.id) || ids.has(s.id)) err(sw, 'missing or duplicate id');
    ids.add(s.id);
    checkStory(s, sw, ed);
  }

  const claimIds = new Set();
  const sets = new Map();
  for (const c of claimsOf(ed)) {
    const cw = `${w} claim ${c.id}`;
    if (!nonEmpty(c.id) || claimIds.has(c.id)) err(cw, 'missing or duplicate id');
    claimIds.add(c.id);
    checkClaim(c, cw, ed.frozen_at);
    if (c.exclusive_set && !isInterval(c)) sets.set(c.exclusive_set, (sets.get(c.exclusive_set) || 0) + c.probability);
  }
  const ver = methodVersion(ed, cfg);
  const openSet = (set) => ver >= 3 && claimsOf(ed).some((c) => c.exclusive_set === set && c.set_exhaustive === false);
  for (const [set, sum] of sets) {
    if (openSet(set)) { if (sum > 1.011) err(`${w} set ${set}`, `mutually exclusive claims sum to ${sum.toFixed(2)}, more than 1.00`); }
    else if (Math.abs(sum - 1) > 0.011) err(`${w} set ${set}`, `exclusive set sums to ${sum.toFixed(2)}, must be 1.00 (if the set does not cover every outcome, e.g. "not yet decided", mark its claims set_exhaustive: false)`);
  }
  if (ver >= 3) checkCoherence(ed, w);
  // From config.positive_from: report what happens; at most negative_stories_max "nothing happened" stories.
  if (ed.number >= (cfg.positive_from ?? Infinity)) {
    const NEG_EN = /\b(no|not|without|neither|nor|didn['’]t|did not|failed to|fails? to|held off|holds off|still|yet to|stays? silent|stayed silent)\b/i;
    const NEG_CS = /(^|[\s„"(])(ne(?!děl|mocn|mec|měc|ček|bo|jen|jv|jl|jd|jn|jm|jp|js|jz|ž)[a-zá-žěščřžýáíéůú]{2,}(l|la|lo|li|ly|í|á|ou|ují|ají|ěl|ala|je|jí)|bez|stále|ani)(?=[\s,.;:!?“"]|$)/i;
    const neg = (ed.stories || []).filter((st) => {
      const main = (st.claims || [])[0]; // a number forecast leading the story reports a figure, not a non-event
      return (main && !isInterval(main) && main.probability < 0.5) || NEG_EN.test(st.headline || '') || NEG_CS.test(st.cs?.headline || '');
    });
    const NE = cfg.nonevent || {};
    const strict = ed.number >= (NE.from ?? Infinity);
    if (strict) {
      // Publisher's decision, 16 November 2026: a non-event is a story only when the event was announced or scheduled.
      for (const st of neg) if (!nonEmpty(st.awaited?.what) || !nonEmpty(st.awaited?.source)) err(`${w} story ${st.id}`, 'reports that something did not happen (main claim below 50% or a negative headline) but has no awaited.what and awaited.source naming what had been announced or scheduled for that day. If nothing was, this is not a story: lead with something that does happen, phrase a threshold towards the likelier side or use an interval claim, or move the running story to the diary (EDITOR step 2, "Report what happens").');
      const REP_EN = /\b(restat\w*|repeat\w*|reiterat\w*|reaffirm\w*|again (says|said|states|stated)|stands by|sticks to|insists)\b/i;
      const REP_CS = /(zopak\w*|opak(uje|oval\w*)|znovu (řekl|uvedl|prohlásil|potvrdil)\w*|trvá na|trval\w* na)/i;
      for (const st of ed.stories || []) {
        const main = (st.claims || [])[0];
        if (REP_EN.test(st.headline || '') || REP_CS.test(st.cs?.headline || '') || (main && REP_EN.test(main.text || '')))
          err(`${w} story ${st.id}`, 'leads with someone repeating (or not repeating) a known position. That is not news either way; lead with a decision, a vote, a meeting and what it agreed, a figure, or a change of position (EDITOR step 2, "Report what happens").');
      }
    }
    const negMax = strict ? (cfg.negative_stories_max ?? 1) : Math.max(cfg.negative_stories_max ?? 3, 3);
    if (neg.length > negMax) err(w, `${neg.length} stories report that something did not happen (main claim below 50% or a negative headline): ${neg.map((x) => x.id).join(', ')}; at most ${negMax}. Lead each story with something that happens that day (EDITOR step 2, "Report what happens").`);
  }
  // From config.open_questions.from (publisher's decision, 9 November 2026): ask the open question, not the safe one.
  const OQ = cfg.open_questions || {};
  if (ed.number >= (OQ.from ?? Infinity)) {
    const conf = (c) => Math.max(c.probability, 1 - c.probability);
    const easy = (ed.stories || []).filter((st) => { const m = (st.claims || [])[0]; return m && !isInterval(m) && conf(m) >= OQ.easy_main_threshold - 1e-9; });
    if (easy.length > OQ.easy_main_max) err(w, `${easy.length} stories lead with a near-certain claim (${Math.round(OQ.easy_main_threshold * 100)}% or more either way): ${easy.map((x) => x.id).join(', ')}; at most ${OQ.easy_main_max}. Lead with the question a reader actually asks (who wins, how much, how a vote goes, what is decided); reframe the claim, do not drop the story (EDITOR step 2, "Ask the open question").`);
    for (const st of ed.stories || []) for (const c of (st.claims || []).slice(1)) {
      if (isInterval(c) || c.derived || conf(c) < OQ.sure_claim - 1e-9) continue;
      const ob = c.forecast?.open_because;
      if (!ob || !nonEmpty(ob.why) || !/^https?:\/\//.test(ob.source || '')) err(`${w} claim ${c.id}`, `${Math.round(c.probability * 100)}%: a secondary claim this sure says nothing to the reader and only flatters the score. Drop it, or give forecast.open_because {why, source} showing that the question is genuinely open (someone credible expects or demands it, with a URL).`);
    }
  }
  checkPhotos(ed, w);
  { let need = null; for (const m of cfg.method_versions || []) if (m.version >= 3 && ed.number >= m.from) need = m.version;
    if (need !== null && ed.method_version !== need) err(w, `method_version: ${need} required for this edition`); }
  if (ver >= 4) checkSelectionV4(ed, w);
  if (ver >= 6) checkV6Edition(ed, w);

  if (ed.number >= QUALITY_FROM) {
    const all = claimsOf(ed).filter((c) => !isInterval(c));
    const extreme = all.filter((c) => c.probability < cfg.extreme_below || c.probability > cfg.extreme_above).length;
    if (ver < 3 && all.length && extreme / all.length > cfg.extreme_share_max) err(w, `${extreme} of ${all.length} claims are below ${cfg.extreme_below} or above ${cfg.extreme_above}; at most ${Math.round(cfg.extreme_share_max * 100)}% may be: target the uncertain part`);
    if (ed.number >= NEW_FROM && ver < 3) {
      const [lo, hi] = cfg.contested_band;
      const contested = all.filter((c) => c.probability >= lo && c.probability <= hi).length;
      if (contested < cfg.contested_min) err(w, `${contested} contested claims (${Math.round(lo * 100)}–${Math.round(hi * 100)}%); each edition needs at least ${cfg.contested_min}: genuinely open questions are where skill shows`);
    }
    if (ed.number >= NEW_FROM) {
      const iv = claimsOf(ed).filter(isInterval).length;
      if (iv > cfg.interval_claims_max) err(w, `${iv} interval claims; at most ${cfg.interval_claims_max}`);
    }
    for (const st of ed.stories || []) if (!['cz', 'europe', 'world'].includes(st.scope)) err(`${w} story ${st.id}`, 'scope must be cz, europe or world');
    const cz = (ed.stories || []).filter((st) => st.scope === 'cz');
    if (cz.length < cfg.cz_stories_min && !(ver >= 3 && nonEmpty(ed.meta?.cz_shortfall))) err(w, `${cz.length} Czech stories; the Czech edition needs at least ${cfg.cz_stories_min}`);
    const GEO = cfg.geography || {};
    if (ed.number >= (GEO.from ?? Infinity)) {
      const all = ed.stories || [];
      const world = all.filter((st) => st.scope === 'world').length;
      if (world > (GEO.world_max ?? 4)) err(w, `${world} world stories; at most ${GEO.world_max} (publisher's decision, 4 December 2026: Europe first, the rest of the world only for first-rank news)`);
      const home = all.length - world;
      if (all.length && home / all.length < (GEO.home_share_min ?? 0.65)) err(w, `${home} of ${all.length} stories are Czech or European; at least ${Math.round((GEO.home_share_min ?? 0.65) * 100)}% must be`);
      for (const st of all) {
        const text = [st.kicker, st.headline, st.cs?.headline, ...(st.claims || []).map((c) => c.text)].filter(Boolean).join(' | ');
        for (const x of GEO.excluded_subjects || []) if (new RegExp(x.pattern, 'i').test(text)) err(`${w} story ${st.id}`, `excluded subject ${x.id} in its headline or a claim: drop the story, or the claim if the story stands without it. ${x.why}`);
      }
    }
    if (!(ed.meta?.candidates >= cfg.candidate_pool_min)) err(w, `meta.candidates must record a pool of at least ${cfg.candidate_pool_min}`);
    const lay = ed.cs?.layout;
    if (!lay) err(w, 'cs.layout missing: the Czech edition has its own front page and sections (Domov first)');
    else {
      const placed = [lay.front?.lead, ...(lay.front?.rail || []), ...(lay.sections || []).flatMap((x) => x.stories || [])];
      for (const id of ids) if (placed.filter((x) => x === id).length !== 1) err(w, `cs.layout must place story ${id} exactly once`);
      for (const id of placed) if (!ids.has(id)) err(w, `cs.layout refers to unknown story ${id}`);
      for (const id of lay.front?.rail || []) if ((ed.stories || []).find((x) => x.id === id)?.scope !== 'cz') err(w, `cs.layout rail story ${id} must be Czech (scope cz)`);
      const first = (lay.sections || [])[0];
      if (!first || !(first.stories || []).every((id) => (ed.stories || []).find((x) => x.id === id)?.scope === 'cz')) err(w, 'the first Czech section must be Domov, with Czech stories only');
    }
    const railWords = (ed.front?.rail || []).map((id) => words((ed.stories || []).find((x) => x.id === id)?.body || []));
    const leadWords = words((ed.stories || []).find((x) => x.id === ed.front?.lead)?.body || []);
    if (railWords.some((n) => n > leadWords)) err(w, 'a rail story is longer than the lead');
    // From config.rail_from: the English front page carries one to three rail stories beside the lead (no blank column).
    if (ed.number >= (cfg.rail_from ?? Infinity) && (ed.stories || []).length >= (cfg.rail_min_stories ?? 6)) {
      const n = (ed.front?.rail || []).length;
      if (n < 1 || n > 3) err(w, `front.rail has ${n} stories; put the one or two most important stories after the lead there (at most three)`);
    }
    for (const row of ed.weather?.rows || []) if (!nonEmpty(row[1]) || /^[-—–\s]*$/.test(row[1])) err(w, `weather row "${row[0]}" is empty; use a fallback forecast source`);
  }
  const fix = loadCorrections(ed.id);
  if (fix) {
    const fw = `corrections/${fix.file}`;
    if (fix.edition !== ed.id) err(fw, 'edition must equal the file name');
    for (const c of fix.corrections || []) {
      if (!ids.has(c.story)) err(fw, `unknown story ${c.story}`);
      if (!isDate(c.date)) err(fw, `story ${c.story}: date must be YYYY-MM-DD`);
      if (c.kind !== undefined && !['correction', 'note'].includes(c.kind)) err(fw, `story ${c.story}: kind must be correction or note`);
      if (!nonEmpty(c.text) || !nonEmpty(c.text_cs)) err(fw, `story ${c.story}: text and text_cs required`);
      if (c.url && !/^https?:\/\//.test(c.url)) err(fw, `story ${c.story}: url must be http(s)`);
    }
  }

  if (!ed.cs) err(w, 'edition-level Czech text (cs) missing');
  else if ((ed.cs.sections || []).length !== (ed.sections || []).length) err(w, 'cs.sections must match sections');

  const referenced = [ed.front?.lead, ...(ed.front?.rail || []), ...(ed.sections || []).flatMap((s) => s.stories)];
  for (const id of referenced) if (!ids.has(id)) err(w, `layout refers to unknown story ${id}`);
  for (const id of ids) if (!referenced.includes(id)) err(w, `story ${id} is not placed in front or sections`);
  if (!ed.pilot && ed.number >= QUALITY_FROM) {
    const n = ids.size;
    if (n < cfg.stories_min || n > cfg.stories_max) warn(w, `${n} stories; target is ${cfg.stories_min}-${cfg.stories_max}`);
  }

  // Afternoon update: revisions of morning claims and stories added after the morning freeze.
  const up = loadUpdate(ed.id);
  if (up) {
    const uw = `updates/${up.file}`;
    if (up.edition !== ed.id) err(uw, 'edition must equal the file name');
    if (!isStamp(up.frozen_at)) err(uw, 'frozen_at must be an ISO timestamp with offset');
    else {
      if (isStamp(ed.frozen_at) && Date.parse(up.frozen_at) <= Date.parse(ed.frozen_at)) err(uw, 'frozen_at must be after the morning freeze');
      const offset = up.frozen_at.match(/([+-]\d{2}:\d{2}|Z)$/)[1];
      if (Date.parse(up.frozen_at) >= Date.parse(`${ed.events_date}T00:00:00${offset}`)) err(uw, 'frozen_at must be before the events day begins');
    }
    if ((up.added || []).length && (!nonEmpty(up.summary) || !nonEmpty(up.summary_cs))) err(uw, 'summary and summary_cs required when stories are added');
    for (const r of up.revisions || []) {
      const rw = `${uw} revision ${r.claim}`;
      if (!claimIds.has(r.claim)) err(rw, 'unknown claim');
      const mc = claimsOf(ed).find((c) => c.id === r.claim);
      if (mc && isInterval(mc)) {
        if (ver < 3) err(rw, 'interval claims are not revised in the afternoon (method version 3 allows it)');
        else if (!r.quantiles || !(r.quantiles.q10 < r.quantiles.q50 && r.quantiles.q50 < r.quantiles.q90)) err(rw, 'an interval revision needs quantiles q10 < q50 < q90');
      } else {
        const pmin = ver >= 3 ? V3.probability_min : cfg.probability_min, pmax = ver >= 3 ? V3.probability_max : cfg.probability_max;
        if (typeof r.probability !== 'number' || r.probability < pmin || r.probability > pmax) err(rw, 'probability out of range');
        else if (mc && ver >= 3 && Math.abs(r.probability - mc.probability) < (V3.revision_min_pp ?? 0.05) - 1e-9 && Math.abs(logit(r.probability) - logit(mc.probability)) < (V3.revision_min_logit ?? 0.5)) err(rw, 'change below the display threshold (5 points or 0.5 in log-odds): record it in checks, not as a revision');
      }
      if (ver >= 6 && !['forecast', 'confirmation'].includes(r.kind)) err(rw, 'kind required: "confirmation" if the deciding news had already been reported, otherwise "forecast"');
      if (!nonEmpty(r.reason) || !nonEmpty(r.reason_cs)) err(rw, 'reason and reason_cs required: name the new fact');
      if (!Array.isArray(r.sources) || !r.sources.some((x) => /^https?:\/\//.test(x.url || ''))) err(rw, 'at least one source with a URL for the new fact');
    }
    for (const st of up.added || []) {
      const sw = `${uw} story ${st.id}`;
      if (ids.has(st.id)) err(sw, 'duplicate story id');
      ids.add(st.id);
      checkStory({ size: 'quarter', ...st }, sw, ed);
      for (const c of st.claims || []) {
        if (claimIds.has(c.id)) err(`${sw} claim ${c.id}`, 'duplicate claim id');
        claimIds.add(c.id);
        checkClaim({ ...c, story: st, edition: ed, added: true }, `${sw} claim ${c.id}`, up.frozen_at);
      }
    }
    for (const k of up.checks || []) {
      const kw = `${uw} check ${k.claim}`;
      if (!claimIds.has(k.claim)) err(kw, 'unknown claim');
      if (!isStamp(k.at)) err(kw, 'at must be an ISO time');
      if (!Array.isArray(k.agents) || k.agents.length < 3) err(kw, 'record the forecasters of the recomputation (at least 3)');
      if (typeof k.combined !== 'number' && !k.quantiles) err(kw, 'combined (or quantiles) required');
    }
    const merged = mergeUpdate(ed);
    const setsAfter = new Map();
    for (const c of claimsOf(merged)) if (c.exclusive_set) setsAfter.set(c.exclusive_set, (setsAfter.get(c.exclusive_set) || 0) + c.probability);
    for (const [set, sum] of setsAfter) {
      // UPDATE.md step 6: a set marked set_exhaustive: false may sum to at most 1.00 (same rule as the morning check).
      if (openSet(set)) { if (sum > 1.011) err(`${uw} set ${set}`, `after revision the open exclusive set sums to ${sum.toFixed(2)}, must be at most 1.00`); }
      else if (Math.abs(sum - 1) > 0.011) err(`${uw} set ${set}`, `after revision the exclusive set sums to ${sum.toFixed(2)}, must be 1.00`);
    }
  }

  // Evening update (METHODOLOGY 25): revisions only, after the afternoon, each before its own claim's event window opens.
  const ev = loadEvening(ed.id);
  if (ev) {
    const vw = `evening/${ev.file}`;
    if (ev.edition !== ed.id) err(vw, 'edition must equal the file name');
    if (ver < 7) err(vw, 'evening updates start with method version 7');
    if (!isStamp(ev.frozen_at)) err(vw, 'frozen_at must be an ISO timestamp with offset');
    else {
      if (isStamp(ed.frozen_at) && Date.parse(ev.frozen_at) <= Date.parse(ed.frozen_at)) err(vw, 'frozen_at must be after the morning freeze');
      if (up && isStamp(up.frozen_at) && Date.parse(ev.frozen_at) <= Date.parse(up.frozen_at)) err(vw, 'frozen_at must be after the afternoon update');
    }
    if ((ev.added || []).length) err(vw, 'the evening update revises figures only; it adds no stories');
    const afternoon = new Map(claimsOf(mergeUpdate(ed, { evening: false })).map((c) => [c.id, c]));
    for (const r of ev.revisions || []) {
      const rw = `${vw} revision ${r.claim}`;
      const mc = afternoon.get(r.claim);
      if (!mc) { err(rw, 'unknown claim'); continue; }
      const rAt = r.frozen_at || ev.frozen_at;
      if (r.frozen_at && (!isStamp(r.frozen_at) || Date.parse(r.frozen_at) < Date.parse(ev.frozen_at))) err(rw, 'a revision\'s own frozen_at must be an ISO time no earlier than the file\'s');
      if (isStamp(rAt) && mc.event_window?.start && Date.parse(rAt) >= Date.parse(mc.event_window.start)) err(rw, 'frozen after the claim\'s event window opened: the evening may revise only claims whose window is still closed');
      if (isInterval(mc)) {
        if (!r.quantiles || !(r.quantiles.q10 < r.quantiles.q50 && r.quantiles.q50 < r.quantiles.q90)) err(rw, 'an interval revision needs quantiles q10 < q50 < q90');
      } else {
        if (typeof r.probability !== 'number' || r.probability < V3.probability_min || r.probability > V3.probability_max) err(rw, 'probability out of range');
        else if (Math.abs(r.probability - mc.probability) < (V3.revision_min_pp ?? 0.05) - 1e-9 && Math.abs(logit(r.probability) - logit(mc.probability)) < (V3.revision_min_logit ?? 0.5)) err(rw, 'change below the display threshold (5 points or 0.5 in log-odds): record it in checks, not as a revision');
      }
      if (!['forecast', 'confirmation'].includes(r.kind)) err(rw, 'kind required: "confirmation" if the deciding news had already been reported, otherwise "forecast"');
      if (!nonEmpty(r.reason) || !nonEmpty(r.reason_cs)) err(rw, 'reason and reason_cs required: name the new fact');
      if (!Array.isArray(r.sources) || !r.sources.some((x) => /^https?:\/\//.test(x.url || ''))) err(rw, 'at least one source with a URL for the new fact');
    }
    for (const k of ev.checks || []) {
      const kw = `${vw} check ${k.claim}`;
      if (!claimIds.has(k.claim)) err(kw, 'unknown claim');
      if (!isStamp(k.at)) err(kw, 'at must be an ISO time');
      if (!Array.isArray(k.agents) || k.agents.length < 3) err(kw, 'record the forecasters of the recomputation (at least 3)');
      if (typeof k.combined !== 'number' && !k.quantiles) err(kw, 'combined (or quantiles) required');
    }
  }

  const res = loadResolution(ed.id);
  if (res) {
    const rw = `resolutions/${res.file}`;
    const seen = new Set();
    for (const r of [...(res.results || []), ...(res.corrections || [])]) {
      const isCorr = (res.corrections || []).includes(r);
      if (!claimIds.has(r.claim)) err(rw, `unknown claim ${r.claim}`);
      if (!isCorr) { if (seen.has(r.claim)) err(rw, `claim ${r.claim} resolved twice; use corrections`); seen.add(r.claim); }
      const claim = claimsOf(mergeUpdate(ed)).find((c) => c.id === r.claim);
      const iv = isInterval(claim);
      if (!(iv ? ['measured', 'void'] : ['yes', 'no', 'void']).includes(r.outcome)) err(rw, `claim ${r.claim}: outcome must be ${iv ? 'measured or void' : 'yes, no or void'}`);
      if (r.outcome === 'measured' && typeof r.value !== 'number') err(rw, `claim ${r.claim}: value (number) required for a measured outcome`);
      if (!nonEmpty(r.note)) err(rw, `claim ${r.claim}: note required`);
      if (r.outcome !== 'void' && !/^https?:\/\//.test(r.evidence || '')) err(rw, `claim ${r.claim}: evidence URL required`);
      if (!isStamp(r.resolved_at)) err(rw, `claim ${r.claim}: resolved_at must be an ISO timestamp`);
      if (r.held !== undefined && typeof r.held !== 'boolean') err(rw, `claim ${r.claim}: held must be true or false`);
      if (r.ambiguous !== undefined && typeof r.ambiguous !== 'boolean') err(rw, `claim ${r.claim}: ambiguous must be true or false`);
      if (!isCorr && claim && ed.number >= NEW_FROM && claim.slip_class && claim.slip_class !== 'none' && r.outcome !== 'void' && typeof r.held !== 'boolean') err(rw, `claim ${r.claim}: held (did the scheduled event take place that day?) required for slip_class ${claim.slip_class}`);
      if (claim && isStamp(r.resolved_at) && Date.parse(r.resolved_at) < Date.parse(claim.resolves_by)) err(rw, `claim ${r.claim}: resolved before its deadline`);
    }
  }
}

// Coverage files (RESOLVER 7): significant events of the forecast day that the paper had, dropped or missed
{
  const eds = new Map(editions.map((e) => [e.id, e]));
  for (const cv of loadCoverage()) {
    const cw = `coverage/${cv.file}`;
    const ed = eds.get(cv.file.replace('.json', ''));
    if (!ed) { err(cw, 'no edition with this date'); continue; }
    if (cv.edition !== ed.id) err(cw, 'edition must equal the file name');
    if (!isStamp(cv.checked_at)) err(cw, 'checked_at must be an ISO time');
    if (!nonEmpty(cv.procedure)) err(cw, 'procedure: version of the fixed significance procedure used (RESOLVER 7)');
    const storyIds = new Set((mergeUpdate(ed).stories || []).map((x) => x.id));
    for (const e of cv.events || []) {
      const ew = `${cw} event "${e.title || '?'}"`;
      if (!nonEmpty(e.title) || !['cz', 'europe', 'world'].includes(e.scope)) err(ew, 'title and scope (cz, europe, world) required');
      if (!Array.isArray(e.lists) || e.lists.length < 2) err(ew, 'lists: the significance lists the event appears in (at least two, RESOLVER 7)');
      if (!['covered', 'dropped', 'missed'].includes(e.status)) err(ew, 'status must be covered, dropped or missed');
      if (e.status === 'covered' && !storyIds.has(e.story)) err(ew, 'covered events name their story');
      if (e.status !== 'covered' && !nonEmpty(e.note)) err(ew, 'note: why it was dropped, or why we missed it');
      if (!/^https?:\/\//.test(e.source || '')) err(ew, 'source URL required');
    }
  }
}

// Text rewrites of published editions: text only, news form
{
  const eds = new Map(editions.map((e) => [e.id, e]));
  const dir = pathv.join(process.cwd(), 'data', 'rewrites');
  if (fsv.existsSync(dir)) for (const f of fsv.readdirSync(dir).filter((x) => x.endsWith('.json'))) {
    const rw = JSON.parse(fsv.readFileSync(pathv.join(dir, f), 'utf8'));
    const ed = eds.get(f.replace('.json', ''));
    const rw0 = `rewrites/${f}`;
    if (!ed) { err(rw0, 'no edition with this date'); continue; }
    if (!isDate(rw.date)) err(rw0, 'date (YYYY-MM-DD) required');
    const ids = new Set(ed.stories.map((x) => x.id));
    const EN = /\b(our|we) (forecast|forecasters|estimate[sd]?|put|gave|give|expect(ed)?|thought)\b|\bforecast(s|ers|ing)?\b|\bprobabilit|\bchances? (of|that)\b|\bodds\b|main risk|\bthe polls? (suggested|pointed|implied)|\bwas expected to\b|\bwould have (been|won|passed)\b/i;
    const CS = /\b(náš|naše|našich|našim|naši) (predikc|předpov|odhad|prognost)|předpov[ěí]d|\bpredikc|pravděpodobnost|\bšanc|hlavní riziko|průzkumy (naznačovaly|ukazovaly na)|se očekávalo, že/i;
    for (const [sid, x] of Object.entries(rw.stories || {})) {
      const sw = `${rw0} ${sid}`;
      if (!ids.has(sid)) { err(sw, 'unknown story'); continue; }
      if (!nonEmpty(x.headline) || !Array.isArray(x.body) || !x.body.length || !Array.isArray(x.analysis)) err(sw, 'headline, body and analysis required');
      if (!x.cs || !nonEmpty(x.cs.headline) || !Array.isArray(x.cs.body) || !Array.isArray(x.cs.analysis)) err(sw, 'cs.headline, cs.body and cs.analysis required');
      for (const t of [x.standfirst, ...(x.body || [])]) { const m = (t || '').match(EN); if (m) err(sw, `forecast language "${m[0]}" in the report`); }
      for (const t of [x.cs?.standfirst, ...(x.cs?.body || [])]) { const m = (t || '').match(CS); if (m) err(sw, `forecast language "${m[0]}" in the Czech report`); }
    }
  }
}

// Planning files (evening desk)
{
  const fsx = await import('node:fs');
  const pathx = await import('node:path');
  const dir = pathx.join(process.cwd(), 'data', 'planning');
  if (fsx.existsSync(dir)) for (const f of fsx.readdirSync(dir).filter((x) => x.endsWith('.json'))) {
    let d; try { d = JSON.parse(fsx.readFileSync(pathx.join(dir, f), 'utf8')); } catch (e) { err(`planning/${f}`, `invalid JSON: ${e.message}`); continue; }
    if (f === 'agenda.json') { for (const it of d.items || []) if (!isDate(it.date) || !nonEmpty(it.title) || !/^https?:\/\//.test(it.source || '') || !['cz', 'europe', 'world'].includes(it.scope)) err(`planning/${f}`, `agenda item needs date, title, scope and source URL: ${it.title || '?'}`); continue; }
    if (d.edition !== f.replace('.json', '')) err(`planning/${f}`, 'edition must equal the file name');
  }
}

// Publisher's own forecasts (separate track)
{
  const byId = new Map(editions.map((e) => [e.id, mergeUpdate(e)]));
  for (const pf of loadPublisher()) {
    const pw = `publisher/${pf.file}`;
    const ed = byId.get(pf.file.replace('.json', ''));
    if (!ed) { err(pw, 'no edition with this date'); continue; }
    const offset = (ed.frozen_at || '+00:00').match(/([+-]\d{2}:\d{2}|Z)$/)?.[1] || 'Z';
    const start = Date.parse(`${ed.events_date}T00:00:00${offset}`);
    const seenP = new Set();
    for (const e of pf.entries || []) {
      const c = claimsOf(ed).find((x) => x.id === e.claim);
      if (!c) { err(pw, `unknown claim ${e.claim}`); continue; }
      if (isInterval(c)) err(pw, `claim ${e.claim}: the publisher track covers binary claims only`);
      if (seenP.has(e.claim)) err(pw, `claim ${e.claim} entered twice`);
      seenP.add(e.claim);
      if (typeof e.p !== 'number' || e.p < 0.01 || e.p > 0.99) err(pw, `claim ${e.claim}: p between 0.01 and 0.99`);
      if (!isStamp(e.at) || Date.parse(e.at) >= start) err(pw, `claim ${e.claim}: at must be an ISO time before the events day begins`);
      if (typeof e.saw_paper !== 'boolean') err(pw, `claim ${e.claim}: saw_paper (true/false) required`);
    }
  }
}

// Forecast board
{
  const wl = loadWatchlist();
  const seen = new Set();
  for (const q of wl.questions || []) {
    const qw = `watchlist ${q.id}`;
    if (!nonEmpty(q.id) || seen.has(q.id)) err(qw, 'missing or duplicate id');
    seen.add(q.id);
    if (!['cz', 'europe', 'world'].includes(q.scope)) err(qw, 'scope must be cz, europe or world');
    for (const f of ['question', 'question_cs', 'criterion', 'criterion_cs', 'resolution_source']) if (!nonEmpty(q[f])) err(qw, `missing ${f}`);
    if (!isStamp(q.resolves_by)) err(qw, 'resolves_by must be an ISO timestamp with offset');
    if (!Array.isArray(q.sources) || new Set(q.sources.map((x) => { try { return new URL(x.url).hostname; } catch { return ''; } }).filter(Boolean)).size < 2) err(qw, 'needs sources from at least two different sites');
    let prev = 0;
    for (const h of q.history || []) {
      if (!isStamp(h.at) || Date.parse(h.at) < prev) err(qw, 'history entries need ISO times in order');
      prev = Date.parse(h.at);
      if (typeof h.p !== 'number' || h.p < cfg.probability_min || h.p > cfg.probability_max) err(qw, `history p at ${h.at} out of range`);
      if (!Array.isArray(h.agents) || h.agents.length < 3) err(qw, `history entry ${h.at}: record the forecasters (at least 3; 5 for a full re-forecast)`);
      if (!nonEmpty(h.note) || !nonEmpty(h.note_cs)) err(qw, `history entry ${h.at}: note and note_cs required (what changed)`);
      if (q.resolves_by && Date.parse(h.at) > Date.parse(q.resolves_by)) err(qw, 'history entry after the deadline');
      if (h.market && typeof h.market.p === 'number' && Math.abs(h.market.p - h.p) > cfg.market_departure_flag && !nonEmpty(h.market_note)) err(qw, `history entry ${h.at}: departs from the market by more than ${cfg.market_departure_flag}; explain in market_note`);
      if (Array.isArray(h.agents) && h.agents.length && typeof h.combined === 'number') { const g = geoMeanOdds(h.agents.map((a) => a.p)); if (Math.abs(g - h.combined) > 0.006) err(qw, `history entry ${h.at}: combined must be the geometric mean of odds (${g.toFixed(3)})`); }
    }
    if (!(q.history || []).length) err(qw, 'needs at least one forecast in history');
    if (q.result) {
      if (!['yes', 'no', 'void'].includes(q.result.outcome)) err(qw, 'result.outcome must be yes, no or void');
      if (!nonEmpty(q.result.note) || (q.result.outcome !== 'void' && !/^https?:\/\//.test(q.result.evidence || ''))) err(qw, 'result needs note and evidence URL');
      if (!isStamp(q.result.resolved_at)) err(qw, 'result.resolved_at must be an ISO timestamp');
    }
  }
}

// Results due: a claim more than v5.due_hours past its deadline without a result (RESOLVER step 4).
for (const o of overdueClaims(loadEditions(), V5.due_hours ?? 72)) (STRICT_DUE ? err : warn)(`resolutions/${o.edition}.json`, `claim ${o.claim} is ${o.hours} hours past its deadline without a result; resolve it from the best available evidence`);

// Audit: a result in the fixed sample of a version 6 edition must be audited within v6.audit_due_days.
{ const eds = loadEditions();
  const done = new Set(auditRows(eds).map((r) => `${r.edition}:${r.claim}`));
  for (const s of auditSample(eds, cfg)) {
    if (done.has(`${s.edition}:${s.claim}`)) continue;
    const ed = eds.find((e) => e.id === s.edition), r = resultsFor(s.edition).get(s.claim);
    if (methodVersion(ed, cfg) >= 6 && Date.now() - Date.parse(r.resolved_at) > (V6.audit_due_days ?? 7) * 86400e3) (STRICT_DUE ? err : warn)(`audits/${s.edition}.json`, `claim ${s.claim} is in the audit sample and not audited (RESOLVER step 3c)`);
  }
  for (const a of loadAudits()) for (const e of a.entries || []) if (!['yes', 'no', 'measured', 'void', 'unresolved'].includes(e.outcome) || !nonEmpty(e.note) || !isStamp(e.at)) err(`audits/${a.file}`, `entry ${e.claim}: outcome, note and at required`); }

// Readers' questions (METHODOLOGY 21). A faulty record is a warning here and the build leaves it out, so an answer
// to a reader can never stop an edition. The readers' desk uses the strict check: node scripts/requests.mjs check.
for (const r of loadRequests({ faults: true })) for (const f of r.faults || []) warn(`requests/${r.file}`, f);
for (const r of dueRequests(loadRequests())) if (Date.now() > Date.parse(r.claim.resolves_by)) warn(`requests/${r.file}`, 'past its deadline without a result (REQUESTS step 4)');

// Recurring questions (METHODOLOGY 23, from method version 7): the same running story asked in more than
// recurring.max_per_week editions of one calendar week (by events date) is filler, not news. The question is read from
// the first claim's id, which the desk keeps from day to day for the same question. A warning only.
{ const max = cfg.recurring?.max_per_week;
  if (max) {
    const isoWeek = (d) => { const t = new Date(`${d}T12:00:00Z`); const day = (t.getUTCDay() + 6) % 7; t.setUTCDate(t.getUTCDate() - day + 3); const y = t.getUTCFullYear(); const first = new Date(Date.UTC(y, 0, 4)); return `${y}-${Math.round(((t - first) / 86400e3 - 3 + ((first.getUTCDay() + 6) % 7)) / 7) + 1}`; };
    const seen = new Map();
    for (const ed of editions) {
      if (methodVersion(ed, cfg) < 7) continue;
      for (const st of ed.stories || []) {
        // The question is the story's first claim, by its id without the day suffix (cz-fuel-diesel-15 -> cz-fuel-diesel).
        const q = String(st.claims?.[0]?.id || '').replace(/-\d{1,2}$/, '');
        if (!q) continue;
        const k = `${isoWeek(ed.events_date)}:${q}`;
        const list = [...(seen.get(k) || []), ed.id];
        seen.set(k, list);
        if (list.length > max) warn(`editions/${ed.id}.json story ${st.id}`, `question ${q} already ran in ${list.length - 1} editions this week (${list.slice(0, -1).join(', ')}); at most ${max} unless the rationale says why (METHODOLOGY 23)`);
      }
    }
  } }

// Dated reviews (METHODOLOGY 23): a review in config.reviews whose date has passed must have its record file.
for (const r of cfg.reviews || []) {
  if (!r.due || !r.record || Date.now() < Date.parse(`${r.due}T23:59:59+01:00`)) continue;
  if (!fsv.existsSync(pathv.join(ROOT, r.record))) warn('pipeline/config.json', `review ${r.id} (${r.what}) was due on ${r.due} and ${r.record} does not exist`);
}

for (const x of warnings) console.warn(`warning  ${x}`);
for (const x of errors) console.error(`error    ${x}`);
console.log(`${editions.length} edition(s) checked: ${errors.length} error(s), ${warnings.length} warning(s).`);
process.exit(errors.length ? 1 : 0);
