import fs from 'node:fs';
import crypto from 'node:crypto';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { checkRequest } from './requests-core.mjs';

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
export const EDITIONS_DIR = path.join(ROOT, 'data', 'editions');
export const RESOLUTIONS_DIR = path.join(ROOT, 'data', 'resolutions');
export const UPDATES_DIR = path.join(ROOT, 'data', 'updates');
export const CORRECTIONS_DIR = path.join(ROOT, 'data', 'corrections');
export const WATCHLIST_FILE = path.join(ROOT, 'data', 'watchlist.json');

const readJson = (file) => JSON.parse(fs.readFileSync(file, 'utf8'));

export function loadConfig() {
  return readJson(path.join(ROOT, 'pipeline', 'config.json'));
}

/** All editions, oldest first. With merged=true (default) the afternoon update, if any, is applied. */
export function loadEditions({ merged = true } = {}) {
  if (!fs.existsSync(EDITIONS_DIR)) return [];
  return fs.readdirSync(EDITIONS_DIR)
    .filter((f) => /^\d{4}-\d{2}-\d{2}\.json$/.test(f))
    .sort()
    .map((f) => ({ file: f, ...readJson(path.join(EDITIONS_DIR, f)) }))
    .map((ed) => (merged ? applyRewrite(mergeUpdate(ed)) : ed));
}

export const REWRITES_DIR = path.join(ROOT, 'data', 'rewrites');
/** Text rewrites of a published edition (data/rewrites/<id>.json), or null. Only text: claims and figures never change. */
export function loadRewrite(id) {
  const file = path.join(REWRITES_DIR, `${id}.json`);
  return fs.existsSync(file) ? { file: `${id}.json`, ...readJson(file) } : null;
}
/**
 * Applies a text rewrite: on 26 October 2026 the publisher asked for reports written as news, without forecasting
 * talk; editions already published were rewritten in that form. The original text stays in the edition file and in git.
 */
export function applyRewrite(ed) {
  const rw = loadRewrite(ed.id);
  if (!rw) return ed;
  for (const s of ed.stories) {
    const x = rw.stories?.[s.id];
    if (!x) continue;
    for (const k of ['headline', 'standfirst', 'body', 'analysis']) if (x[k] !== undefined) s[k] = x[k];
    if (x.cs) { s.cs = { ...(s.cs || {}) }; for (const k of ['headline', 'standfirst', 'body', 'analysis']) if (x.cs[k] !== undefined) s.cs[k] = x.cs[k]; }
    s.rewritten = rw.date;
  }
  return ed;
}

/** Afternoon update file for an edition, or null. */
export function loadUpdate(id) {
  const file = path.join(UPDATES_DIR, `${id}.json`);
  return fs.existsSync(file) ? { file: `${id}.json`, ...readJson(file) } : null;
}

/**
 * Applies the afternoon update to a copy of the morning edition. The morning file is never changed:
 * every morning claim keeps its probability in `morning`; a revised claim gets `update` and its
 * `probability` becomes the afternoon figure; stories added in the afternoon go into their own
 * section and their claims have `morning: null`.
 */
export function mergeUpdate(base, { evening = true } = {}) {
  const ed = structuredClone(base);
  for (const s of ed.stories) for (const c of s.claims) c.morning = c.probability;
  const up = loadUpdate(ed.id);
  if (!up || (!(up.revisions || []).length && !(up.added || []).length)) return evening ? applyEvening(ed) : ed; // checks only: nothing changes for readers
  ed.update = { frozen_at: up.frozen_at, summary: up.summary, summary_cs: up.summary_cs, revisions: (up.revisions || []).length, added: (up.added || []).length };
  const byClaim = new Map();
  for (const s of ed.stories) for (const c of s.claims) byClaim.set(c.id, c);
  for (const r of up.revisions || []) {
    const c = byClaim.get(r.claim);
    if (!c) continue;
    if (r.quantiles && isInterval(c)) {
      c.morning_quantiles = c.quantiles;
      c.update = { quantiles: r.quantiles, reason: r.reason, reason_cs: r.reason_cs, sources: r.sources || [], frozen_at: up.frozen_at };
      c.quantiles = r.quantiles;
      continue;
    }
    const kind = r.kind || revisionClasses()[`${ed.id}:${r.claim}`]?.kind || 'forecast';
    c.update = { probability: r.probability, reason: r.reason, reason_cs: r.reason_cs, sources: r.sources || [], frozen_at: up.frozen_at, kind, stage: 'afternoon', prev: c.probability };
    c.probability = r.probability;
  }
  if ((up.added || []).length) {
    for (const st of up.added) {
      const story = { ...st, added: true, size: st.size || 'quarter' };
      story.claims = story.claims.map((c) => ({ ...c, morning: null, update: { probability: c.probability, frozen_at: up.frozen_at } }));
      ed.stories.push(story);
    }
    ed.sections = [{ name: 'Afternoon Update', dek: up.summary || '', stories: up.added.map((s) => s.id), update: true }, ...(ed.sections || [])];
    if (ed.cs) ed.cs.sections = [{ name: 'Odpolední aktualizace', dek: up.summary_cs || '' }, ...(ed.cs.sections || [])];
  }
  return evening ? applyEvening(ed) : ed;
}

/**
 * Evening update (METHODOLOGY 25, from 21 December 2026): data/evening/<edition>.json, revisions only, frozen about
 * 21:00 on the day before the events, after the afternoon update. Applied on top of it: `afternoon` keeps the figure
 * the afternoon left (null when it changed nothing), `update.prev` the figure the evening replaced. A revision may carry
 * its own `frozen_at`: on Saturday evening the weekend edition's Sunday claims get a second evening look (METHODOLOGY 25).
 */
export const EVENING_DIR = path.join(ROOT, 'data', 'evening');
export function loadEvening(id) {
  const file = path.join(EVENING_DIR, `${id}.json`);
  return fs.existsSync(file) ? { file: `${id}.json`, ...readJson(file) } : null;
}
function applyEvening(ed) {
  const ev = loadEvening(ed.id);
  if (!ev || !(ev.revisions || []).length) return ed;
  ed.evening = { frozen_at: ev.frozen_at, summary: ev.summary, summary_cs: ev.summary_cs, revisions: ev.revisions.length };
  const byClaim = new Map();
  for (const s of ed.stories) for (const c of s.claims) byClaim.set(c.id, c);
  for (const r of ev.revisions) {
    const c = byClaim.get(r.claim);
    if (!c) continue;
    if (r.quantiles && isInterval(c)) {
      if (!c.morning_quantiles) c.morning_quantiles = c.quantiles;
      c.update = { quantiles: r.quantiles, reason: r.reason, reason_cs: r.reason_cs, sources: r.sources || [], frozen_at: r.frozen_at || ev.frozen_at, stage: 'evening' };
      c.quantiles = r.quantiles;
      continue;
    }
    c.afternoon = c.update?.stage === 'afternoon' ? c.probability : null;
    c.update = { probability: r.probability, reason: r.reason, reason_cs: r.reason_cs, sources: r.sources || [], frozen_at: r.frozen_at || ev.frozen_at, kind: r.kind || 'forecast', stage: 'evening', prev: c.probability };
    c.probability = r.probability;
  }
  return ed;
}

/** Corrections to the text of a published edition (facts around the forecasts), or null. The edition file is never changed. */
export function loadCorrections(id) {
  const file = path.join(CORRECTIONS_DIR, `${id}.json`);
  return fs.existsSync(file) ? { file: `${id}.json`, ...readJson(file) } : null;
}

/** Map story id -> list of corrections in the given language. */
export function correctionsFor(id, lang = 'en') {
  const map = new Map();
  for (const c of loadCorrections(id)?.corrections || []) {
    const list = map.get(c.story) || [];
    list.push({ date: c.date, kind: c.kind, text: lang === 'cs' && c.text_cs ? c.text_cs : c.text, url: c.url });
    map.set(c.story, list);
  }
  return map;
}

/** Resolution file for an edition, or null. */
export function loadResolution(id) {
  const file = path.join(RESOLUTIONS_DIR, `${id}.json`);
  return fs.existsSync(file) ? { file: `${id}.json`, ...readJson(file) } : null;
}

/** Map claim id -> final result, with corrections applied. */
export function resultsFor(id) {
  const res = loadResolution(id);
  const map = new Map();
  if (!res) return map;
  for (const r of res.results || []) map.set(r.claim, { ...r });
  for (const c of res.corrections || []) {
    const prev = map.get(c.claim);
    map.set(c.claim, { ...prev, ...c, corrected: true, original: prev?.outcome });
  }
  return map;
}

/** Every claim in an edition, with its story and section. */
export function claimsOf(edition) {
  const sectionOf = new Map();
  for (const s of edition.sections || []) for (const id of s.stories) sectionOf.set(id, s.name);
  const out = [];
  for (const story of edition.stories) {
    const section = sectionOf.get(story.id) || 'Front page';
    for (const claim of story.claims || []) out.push({ ...claim, story, section, edition });
  }
  return out;
}

export const brier = (p, outcome) => (p - (outcome === 'yes' ? 1 : 0)) ** 2;
export const logLoss = (p, outcome) => -Math.log(outcome === 'yes' ? p : 1 - p);

/**
 * Scored records (yes/no only) across the given editions.
 * track 'latest': the last published probability (afternoon if revised or added, else morning);
 * track 'morning': morning probabilities only (afternoon-added claims are skipped);
 * track 'forecast': like 'latest', but a revision that only confirmed news already reported keeps the figure before it.
 */
export function scoredClaims(editions, track = 'latest') {
  const rows = [];
  for (const ed of editions) {
    const results = resultsFor(ed.id);
    for (const c of claimsOf(ed)) {
      const r = results.get(c.id);
      if (!r || (r.outcome !== 'yes' && r.outcome !== 'no')) continue;
      const p = track === 'morning' ? c.morning : track === 'forecast' && c.update?.kind === 'confirmation' ? (c.update.prev ?? c.morning) : c.probability;
      if (p === null || p === undefined) continue;
      rows.push({ ...c, probability: p, outcome: r.outcome, result: r });
    }
  }
  return rows;
}

export function summarise(rows) {
  if (!rows.length) return null;
  const n = rows.length;
  const b = rows.reduce((s, r) => s + brier(r.probability, r.outcome), 0) / n;
  const l = rows.reduce((s, r) => s + logLoss(r.probability, r.outcome), 0) / n;
  const hits = rows.filter((r) => (r.probability > 0.5) === (r.outcome === 'yes')).length;
  return { n, brier: b, log: l, hits };
}

/** Geometric mean of odds, the ensemble combination rule (METHODOLOGY 4.4). */
export function geoMeanOdds(ps) {
  const lo = ps.reduce((a, p) => a + Math.log(p / (1 - p)), 0) / ps.length;
  return 1 / (1 + Math.exp(-lo));
}

/** The forecast board: standing questions with longer horizons, re-forecast as evidence changes. */
export function loadWatchlist() {
  return fs.existsSync(WATCHLIST_FILE) ? readJson(WATCHLIST_FILE) : { questions: [] };
}

/** Probability in force for a watch question at a given time (the last history entry at or before it). */
export function watchProbAt(q, t) {
  let p = null;
  for (const h of q.history || []) if (Date.parse(h.at) <= t) p = h.p;
  return p;
}

/**
 * Time-averaged Brier score of a resolved watch question: the mean, over every hour from the first forecast to the
 * resolution, of the Brier score of the probability then in force. Rewards being right early, as Metaculus does.
 */
export function watchScore(q) {
  if (!q.result || !['yes', 'no'].includes(q.result.outcome) || !(q.history || []).length) return null;
  const start = Date.parse(q.history[0].at);
  const end = Math.min(Date.parse(q.result.resolved_at || q.resolves_by), Date.parse(q.resolves_by));
  if (!(end > start)) return { brier: brier(q.history[0].p, q.result.outcome), final: q.history[q.history.length - 1].p };
  let sum = 0, n = 0;
  for (let t = start; t <= end; t += 3600e3) { sum += brier(watchProbAt(q, t), q.result.outcome); n++; }
  return { brier: sum / n, final: watchProbAt(q, end) };
}

// ---------- added 23 Oct 2026: skill, calibration, intervals, schedule slips, publisher track ----------

export const PUBLISHER_DIR = path.join(ROOT, 'data', 'publisher');
export const CALIBRATION_FILE = path.join(ROOT, 'pipeline', 'calibration.json');
export const SLIP_FILE = path.join(ROOT, 'pipeline', 'reference-data', 'schedule-slip.json');

const logit = (p) => Math.log(p / (1 - p));
const sigmoid = (x) => 1 / (1 + Math.exp(-x));
export { logit, sigmoid };

/** True for a numeric-range claim (kind "interval"); every other claim is binary. */
export const isInterval = (c) => c?.kind === 'interval';

/**
 * Combination rule with fitted parameters (METHODOLOGY 4.6). Without parameters it is the plain geometric
 * mean of odds. With them: weighted mean of log-odds (weights by role, default 1), then the Platt map
 * logit(p) = a + b·x fitted on our own record (b > 1 extremizes, a corrects a lean towards yes or no).
 */
export function combine(agents, params) {
  if (!params || params.method === 'geo-odds') return geoMeanOdds(agents.map((a) => a.p));
  const w = params.weights || {};
  let sw = 0, sx = 0;
  for (const a of agents) { const wi = w[a.role] ?? 1; sw += wi; sx += wi * logit(a.p); }
  const x = sx / sw;
  const pl = params.platt || { a: 0, b: 1 };
  return sigmoid(pl.a + pl.b * x);
}

/** Brier skill score against a reference: 1 = perfect, 0 = no better than the reference, below 0 = worse. */
export const skill = (ours, ref) => (ref > 0 ? 1 - ours / ref : null);

/**
 * Murphy decomposition of the Brier score over ten probability bands:
 * Brier ≈ reliability − resolution + uncertainty. Low reliability = well calibrated; high resolution = the
 * forecasts separate what happens from what does not (the part a coin toss or a base rate cannot do).
 */
export function murphy(rows) {
  if (!rows.length) return null;
  const N = rows.length;
  const obar = rows.filter((r) => r.outcome === 'yes').length / N;
  const bins = new Map();
  for (const r of rows) { const k = Math.min(9, Math.floor(r.probability * 10)); if (!bins.has(k)) bins.set(k, []); bins.get(k).push(r); }
  let rel = 0, res = 0;
  for (const list of bins.values()) {
    const n = list.length;
    const pk = list.reduce((s, r) => s + r.probability, 0) / n;
    const ok = list.filter((r) => r.outcome === 'yes').length / n;
    rel += n * (pk - ok) ** 2; res += n * (ok - obar) ** 2;
  }
  return { reliability: rel / N, resolution: res / N, uncertainty: obar * (1 - obar), base: obar };
}

/**
 * Interval claims: quantiles q10, q50, q90 of a number published by a named source. Scored by the interval
 * score of the 80% range (width plus 10× the distance by which the value fell outside), divided by the claim's
 * `scale` (the usual size of a surprise for that indicator) so that different units can be averaged.
 */
export function intervalScore(c, y) {
  const { q10: l, q90: u } = c.quantiles;
  const a = 0.2;
  const is = (u - l) + (2 / a) * Math.max(0, l - y) + (2 / a) * Math.max(0, y - u);
  return is / (c.scale || 1);
}
export const intervalHit = (c, y) => y >= c.quantiles.q10 && y <= c.quantiles.q90;
/** Absolute error of the median in scale units; also used for the consensus benchmark. */
export const scaledError = (c, y, centre = c.quantiles.q50) => Math.abs(y - centre) / (c.scale || 1);
/** 0..1 closeness for colouring: 1 at the median, 0.5 at the edge of the 80% range, falling to 0 a range-width outside. */
export function intervalCloseness(c, y) {
  const { q10: l, q50: m, q90: u } = c.quantiles;
  if (y >= l && y <= u) { const half = y >= m ? u - m : m - l; return half > 0 ? 0.5 + 0.5 * (1 - Math.abs(y - m) / half) : 1; }
  const width = Math.max(u - l, 1e-9);
  const out = y < l ? l - y : y - u;
  return Math.max(0, 0.5 - 0.5 * (out / width));
}

/** Resolved interval claims across editions: rows with value. */
export function measuredClaims(editions) {
  const rows = [];
  for (const ed of editions) {
    const results = resultsFor(ed.id);
    for (const c of claimsOf(ed)) {
      if (!isInterval(c)) continue;
      const r = results.get(c.id);
      if (!r || r.outcome !== 'measured' || typeof r.value !== 'number') continue;
      rows.push({ ...c, value: r.value, result: r });
    }
  }
  return rows;
}

/** Every result, binary or measured, with its claim (for quality metrics: void, ambiguous, late, held). */
export function allResults(editions) {
  const rows = [];
  for (const ed of editions) {
    const results = resultsFor(ed.id);
    for (const c of claimsOf(ed)) { const r = results.get(c.id); if (r) rows.push({ claim: c, result: r }); }
  }
  return rows;
}

/** Schedule-slip classes: prior from reference data, updated with our own record (results with `held`). */
export function loadSlip() {
  return fs.existsSync(SLIP_FILE) ? readJson(SLIP_FILE) : { classes: [] };
}
export function slipTable(editions) {
  const ref = loadSlip();
  const own = new Map();
  for (const { claim, result } of allResults(editions)) {
    if (typeof result.held !== 'boolean' || !claim.slip_class || claim.slip_class === 'none') continue;
    const o = own.get(claim.slip_class) || { held: 0, slipped: 0 };
    result.held ? o.held++ : o.slipped++;
    own.set(claim.slip_class, o);
  }
  return (ref.classes || []).map((k) => {
    const o = own.get(k.id) || { held: 0, slipped: 0 };
    const n = o.held + o.slipped;
    const post = (k.prior_rate * k.prior_n + o.slipped) / (k.prior_n + n);
    return { ...k, own: o, own_n: n, rate: post };
  });
}

/** Fitted calibration parameters (scripts/calibrate.mjs), or null. */
export function loadCalibration() {
  return fs.existsSync(CALIBRATION_FILE) ? readJson(CALIBRATION_FILE) : null;
}

/** The publisher's own forecasts on the paper's claims (a separate, separately scored track). */
export function loadPublisher() {
  if (!fs.existsSync(PUBLISHER_DIR)) return [];
  return fs.readdirSync(PUBLISHER_DIR).filter((f) => /^\d{4}-\d{2}-\d{2}\.json$/.test(f)).sort()
    .map((f) => ({ file: f, ...readJson(path.join(PUBLISHER_DIR, f)) }));
}

/** Decimal bookmaker odds → probabilities with the margin (overround) removed proportionally. */
export function oddsToProbs(odds) {
  const inv = odds.map((o) => 1 / o);
  const s = inv.reduce((a, b) => a + b, 0);
  return { probs: inv.map((x) => x / s), overround: s - 1 };
}

// ---------- added 24 Oct 2026: method versions, event windows, coherent numbers, honest scoring ----------

/**
 * Method version of an edition (METHODOLOGY 12). Editions from config.method_versions[*].from on carry the
 * version in `method_version`; older ones are classified by number so their record is never rewritten.
 */
export function methodVersion(ed, cfg = loadConfig()) {
  if (typeof ed.method_version === 'number') return ed.method_version;
  let v = 1;
  for (const m of cfg.method_versions || []) if (ed.number >= m.from) v = m.version;
  return v;
}

/** Offset in ms of an IANA time zone at instant t (local wall time − UTC). Throws on an unknown zone. */
export function tzOffset(tz, t) {
  const f = new Intl.DateTimeFormat('en-US', { timeZone: tz, hourCycle: 'h23', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', second: '2-digit' });
  const p = Object.fromEntries(f.formatToParts(new Date(t)).map((x) => [x.type, x.value]));
  return Date.UTC(+p.year, +p.month - 1, +p.day, +p.hour, +p.minute, +p.second) - Math.floor(t / 1000) * 1000;
}
/**
 * Weekend edition (method version 7, METHODOLOGY 24): the edition dated Sunday reports the events of Saturday
 * (events_date) and Sunday (events_end, equal to the edition date). Every other edition reports one day.
 */
export const lastEventsDay = (ed) => (ed.weekend && ed.events_end ? ed.events_end : ed.events_date);
/** Instant of a local wall-clock time (YYYY-MM-DD, hh, mm, ss) in an IANA zone. */
export function zonedTime(date, tz, h = 0, m = 0, s = 0) {
  const [y, mo, d] = date.split('-').map(Number);
  const guess = Date.UTC(y, mo - 1, d, h, m, s);
  let t = guess - tzOffset(tz, guess);
  t = guess - tzOffset(tz, t);
  return t;
}
export const isZone = (tz) => { try { new Intl.DateTimeFormat('en-US', { timeZone: tz }); return typeof tz === 'string' && tz.includes('/'); } catch { return false; } };

/** Standard normal CDF (Abramowitz–Stegun 7.1.26, error below 1e-7). */
export function normCdf(z) {
  const t = 1 / (1 + 0.3275911 * Math.abs(z) / Math.SQRT2);
  const y = 1 - (((((1.061405429 * t - 1.453152027) * t) + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-(z * z) / 2);
  return z >= 0 ? 0.5 * (1 + y) : 0.5 * (1 - y);
}
/**
 * CDF of an interval claim's distribution: a two-piece normal through q10, q50 and q90 (each side has its own
 * spread, so a skewed range is kept). Used to derive binary claims about the same quantity (METHODOLOGY 4.6).
 */
export function intervalCdf(c, x) {
  const { q10, q50, q90 } = c.quantiles;
  const z90 = 1.2815516;
  const s = x < q50 ? (q50 - q10) / z90 : (q90 - q50) / z90;
  return normCdf((x - q50) / s);
}
/** Probability of a derived event on an interval claim: {event: '<' | '>' | 'between' | 'outside', x}. */
export function derivedProb(c, d) {
  const F = (x) => intervalCdf(c, x);
  if (d.event === '<') return F(d.x);
  if (d.event === '>') return 1 - F(d.x);
  if (d.event === 'between') return F(d.x[1]) - F(d.x[0]);
  if (d.event === 'outside') return 1 - (F(d.x[1]) - F(d.x[0]));
  return null;
}

const mulberry = (a) => () => { a |= 0; a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
/** The occurrence a claim is resolved on (one vote, one release): set on the story, or from the label overlay. */
export const eventKey = (r) => r.story?.event_key || labelOf(r.edition?.id, r.id).event || `${r.edition?.id}:${r.story?.id}`;
/** The running story behind a claim, the same across editions: US–Iran talks are one case however many days they last. */
export const caseKey = (r) => r.story?.case_key || labelOf(r.edition?.id, r.id).case || eventKey(r);
/**
 * 90% interval of the mean Brier score by a cluster bootstrap: whole running stories are resampled, because several
 * claims on one election, or a week of claims on one negotiation, are not independent experiences. Deterministic.
 */
export function brierInterval(rows, reps = 2000) {
  const groups = new Map();
  for (const r of rows) { const k = caseKey(r); if (!groups.has(k)) groups.set(k, []); groups.get(k).push(brier(r.probability, r.outcome)); }
  const gs = [...groups.values()];
  if (gs.length < 2) return null;
  const rnd = mulberry(20261024);
  const out = [];
  for (let i = 0; i < reps; i++) {
    let s = 0, n = 0;
    for (let j = 0; j < gs.length; j++) { const g = gs[Math.floor(rnd() * gs.length)]; for (const x of g) { s += x; n++; } }
    out.push(s / n);
  }
  out.sort((a, b) => a - b);
  return { lo: out[Math.floor(0.05 * reps)], hi: out[Math.floor(0.95 * reps)], events: gs.length };
}

/** Alternative combination rules, scored side by side on the same claims (METHODOLOGY 7). */
export function altCombos(c) {
  const ps = (c.forecast?.agents || []).map((a) => a.p).filter((p) => typeof p === 'number' && p > 0 && p < 1);
  if (ps.length < 3) return null;
  const sorted = [...ps].sort((a, b) => a - b);
  const mid = sorted.length / 2;
  const blind = (c.forecast.agents || []).map((a) => a.p_blind).filter((p) => typeof p === 'number' && p > 0 && p < 1);
  return {
    geo: geoMeanOdds(ps),
    mean: ps.reduce((a, b) => a + b, 0) / ps.length,
    median: sorted.length % 2 ? sorted[Math.floor(mid)] : (sorted[mid - 1] + sorted[mid]) / 2,
    blind: blind.length >= 3 ? geoMeanOdds(blind) : null,
  };
}

/** Coverage files: which significant events of the forecast day the paper had, dropped or missed (RESOLVER 7). */
export const COVERAGE_DIR = path.join(ROOT, 'data', 'coverage');
export function loadCoverage() {
  if (!fs.existsSync(COVERAGE_DIR)) return [];
  return fs.readdirSync(COVERAGE_DIR).filter((f) => /^\d{4}-\d{2}-\d{2}\.json$/.test(f)).sort().map((f) => ({ file: f, ...readJson(path.join(COVERAGE_DIR, f)) }));
}

/** Claims past resolves_by + hours without any result (overdue for the resolver). */
export function overdueClaims(editions, hours = 72, now = Date.now()) {
  const out = [];
  for (const ed of editions) {
    const res = resultsFor(ed.id);
    for (const c of claimsOf(ed)) {
      if (res.has(c.id) || !c.resolves_by) continue;
      const h = (now - Date.parse(c.resolves_by)) / 3600e3;
      if (h > hours) out.push({ edition: ed.id, claim: c.id, hours: Math.floor(h) });
    }
  }
  return out;
}
/** Claims past resolves_by without a result, overdue or not. */
export function pendingClaims(editions, now = Date.now()) {
  const out = [];
  for (const ed of editions) { const res = resultsFor(ed.id); for (const c of claimsOf(ed)) if (!res.has(c.id) && c.resolves_by && Date.parse(c.resolves_by) < now) out.push({ edition: ed.id, claim: c.id, hours: Math.floor((now - Date.parse(c.resolves_by)) / 3600e3) }); }
  return out;
}

// ---------- method version 6: results audit, event keys, baseline, revision classes ----------
export const AUDITS_DIR = path.join(ROOT, 'data', 'audits');
const readOpt = (f, d) => (fs.existsSync(f) ? readJson(f) : d);
const hash01 = (s) => { const h = crypto.createHash('sha256').update(s).digest(); return h.readUInt32BE(0) / 4294967296; };
/** Audit files, one per edition: {edition, entries: [{claim, outcome, value?, evidence, note, at, model}]}. */
export function loadAudits() {
  if (!fs.existsSync(AUDITS_DIR)) return [];
  return fs.readdirSync(AUDITS_DIR).filter((f) => /^\d{4}-\d{2}-\d{2}\.json$/.test(f)).sort().map((f) => ({ file: f, ...readJson(path.join(AUDITS_DIR, f)) }));
}
/** The fixed audit sample: results whose hash falls under the audit share. */
export function auditSample(editions, cfg) {
  const share = cfg.v6?.audit_share ?? 0.1;
  const out = [];
  for (const ed of editions) for (const [claim, r] of resultsFor(ed.id)) if (r.outcome !== 'void' && hash01(`audit-1:${ed.id}:${claim}`) < share) out.push({ edition: ed.id, claim });
  return out;
}
/** Audit entries compared with the recorded results; a number agrees within the claim's stated rounding. */
export function auditRows(editions) {
  const ids = new Set(editions.map((e) => e.id));
  const rows = [];
  for (const a of loadAudits()) {
    if (!ids.has(a.edition)) continue;
    const res = resultsFor(a.edition);
    for (const e of a.entries || []) {
      const r = res.get(e.claim);
      if (!r || e.outcome === 'unresolved') { rows.push({ edition: a.edition, claim: e.claim, recorded: r?.outcome, audit: e.outcome, agrees: null, note: e.note }); continue; }
      const same = r.outcome === 'measured' ? e.outcome === 'measured' && Math.abs(e.value - r.value) < 1e-9 : e.outcome === r.outcome;
      rows.push({ edition: a.edition, claim: e.claim, recorded: r.outcome === 'measured' ? r.value : r.outcome, audit: e.outcome === 'measured' ? e.value : e.outcome, agrees: same, note: e.note });
    }
  }
  return rows;
}
/** Overlay for editions published before version 6: event, case and baseline labels, never touching the edition files. */
export const labelsFile = () => readOpt(path.join(ROOT, 'data', 'claim-labels.json'), { claims: {} });
let _labels;
export const labelOf = (edition, claim) => { _labels ??= labelsFile(); return _labels.claims[`${edition}:${claim}`] || {}; };
/** Which revisions confirmed an outcome already reported, rather than forecast one (overlay for old update files). */
export const revisionClasses = () => readOpt(path.join(ROOT, 'data', 'revision-classes.json'), {});

/** Which outcome a mechanical "nothing surprising happens" reader expects: yes, no or unclear. */
export const statusQuoOf = (r) => r.forecast?.baseline?.status_quo || labelOf(r.edition?.id, r.id).status_quo || 'unclear';
/**
 * The persistence baseline, fixed in advance: for each edition, the share of status-quo outcomes among results
 * known before its freeze (with a Beta prior), given to the status-quo side of the claim; 0.5 where it is unclear.
 * Returns Map 'edition:claim' -> p. It learns only from the past, like a real forecast.
 */
export function baselineMap(rows, cfg) {
  const [a, b] = cfg.v6?.baseline_prior || [3, 1];
  const known = rows.filter((r) => statusQuoOf(r) !== 'unclear').map((r) => ({ at: Date.parse(r.result.resolved_at), hit: (r.outcome === 'yes') === (statusQuoOf(r) === 'yes') }));
  const out = new Map();
  for (const r of rows) {
    const sq = statusQuoOf(r);
    const past = known.filter((k) => k.at < Date.parse(r.edition.frozen_at));
    const share = (a + past.filter((k) => k.hit).length) / (a + b + past.length);
    out.set(`${r.edition.id}:${r.id}`, sq === 'yes' ? share : sq === 'no' ? 1 - share : 0.5);
  }
  return out;
}

/**
 * Chronological test of a fitted procedure: each edition is scored with parameters fitted only on results known
 * before its freeze. fit(train) returns a function (row) => probability, or null while there is too little to fit.
 * The reference is scored on the same claims. Returns {n, editions, brier, reference} or null.
 */
export function prequential(rows, fit, reference, minTrain) {
  const eds = [...new Map(rows.map((r) => [r.edition.id, r.edition])).values()];
  let n = 0, b = 0, c = 0, used = 0;
  for (const ed of eds) {
    const train = rows.filter((r) => Date.parse(r.result.resolved_at) < Date.parse(ed.frozen_at));
    if (train.length < minTrain) continue;
    const f = fit(train);
    if (!f) continue;
    used++;
    for (const r of rows.filter((x) => x.edition.id === ed.id)) { b += brier(Math.min(0.99, Math.max(0.01, f(r))), r.outcome); c += brier(reference(r), r.outcome); n++; }
  }
  return n ? { n, editions: used, brier: b / n, reference: c / n } : null;
}

// ---------- shadow trials (adopted 9 Nov 2026): methods scored beside the published figure, never part of it ----------
const clampP = (p, lo = 0.01, hi = 0.99) => Math.min(hi, Math.max(lo, p));
/** Our figure blended with a market price in log-odds, with a weight on the market fixed in advance (config.shadow). */
export const marketBlend = (p, m, w) => sigmoid((1 - w) * logit(clampP(p)) + w * logit(clampP(m)));
/** A shadow forecaster's probability recorded on a claim: forecast.shadow.sequential, or the mean (of odds) of forecast.shadow.external or forecast.shadow.research. */
export function shadowP(c, kind) {
  const s = c.forecast?.shadow;
  if (!s) return null;
  const ok = (p) => typeof p === 'number' && p > 0 && p < 1;
  if (kind === 'sequential') return ok(s.sequential?.p) ? s.sequential.p : null;
  if (kind === 'external' || kind === 'research') { const ps = (s[kind] || []).map((e) => e.p).filter(ok); return ps.length ? geoMeanOdds(ps) : null; }
  return null;
}
/** The five recorded forecasters plus extra voices, by the plain geometric mean of odds; null without a full record. */
export function withVoices(c, extra) {
  const ps = (c.forecast?.agents || []).map((a) => a.p).filter((p) => typeof p === 'number' && p > 0 && p < 1);
  return ps.length >= 3 && extra.length ? geoMeanOdds([...ps, ...extra]) : null;
}
/**
 * Empirical 80% ranges for number forecasts (split conformal): centre on the consensus, half-width = the
 * empirical quantile of |result − consensus| ÷ scale over number forecasts resolved before the edition's freeze.
 * Nothing is assumed about the shape of surprises. Returns Map 'edition:claim' -> {q10, q50, q90, n}.
 */
export function empiricalRanges(measured, cfg = loadConfig()) {
  const { coverage = 0.8, min_past = 8 } = cfg.shadow?.conformal || {};
  const usable = measured.filter((c) => typeof c.forecast?.consensus?.value === 'number' && c.scale > 0);
  const out = new Map();
  for (const c of usable) {
    const past = usable.filter((x) => Date.parse(x.result.resolved_at) < Date.parse(c.edition.frozen_at))
      .map((x) => Math.abs(x.value - x.forecast.consensus.value) / x.scale).sort((a, b) => a - b);
    if (past.length < min_past) continue;
    const k = Math.min(past.length, Math.ceil((past.length + 1) * coverage));
    const half = past[k - 1] * c.scale, mid = c.forecast.consensus.value;
    out.set(`${c.edition.id}:${c.id}`, { q10: mid - half, q50: mid, q90: mid + half, n: past.length });
  }
  return out;
}

// ---------- readers' questions (METHODOLOGY 21) ----------
export const REQUESTS_DIR = path.join(ROOT, 'data', 'requests');
/**
 * Readers' questions, oldest first: one file per question in data/requests/. A record that fails its check is left
 * out of the site (the validator warns), so a faulty answer to a reader can never stop an edition from being built.
 * With faults=true the faulty ones are returned too, each with its list of errors in `faults`.
 */
export function loadRequests({ faults = false } = {}) {
  if (!fs.existsSync(REQUESTS_DIR)) return [];
  const out = [];
  for (const f of fs.readdirSync(REQUESTS_DIR).filter((x) => /^r-\d{8}-[a-z0-9]{6}\.json$/.test(x)).sort()) {
    let rec, errs;
    try { rec = JSON.parse(fs.readFileSync(path.join(REQUESTS_DIR, f), 'utf8')); errs = checkRequest(rec); if (rec.id !== f.replace('.json', '')) errs.push('id must match the file name'); }
    catch (e) { rec = { id: f.replace('.json', '') }; errs = [`unreadable JSON: ${e.message}`]; }
    if (!errs.length) out.push({ file: f, ...rec });
    else if (faults) out.push({ file: f, ...rec, faults: errs });
  }
  return out.sort((a, b) => String(a.asked_at).localeCompare(String(b.asked_at)));
}
