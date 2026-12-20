// Our own record by kind of question (METHODOLOGY 25, from 21 December 2026). For each slip class (the kind of
// scheduled event: a strike or protest, a central-bank decision, a company event, a data release…) it lists how often
// such claims came true and how that compares with the figures we published, overall and for our confident calls.
// It is a reference class built from data, not from memory: the dossier gets the outcomes, the signals file gets
// our own earlier figures (they are probabilities, so the blind estimate stays blind).
//
//   node scripts/refdata/type-record.mjs                  table of all classes (markdown)
//   node scripts/refdata/type-record.mjs <slip_class>     the two blocks for one class, ready to paste
//   node scripts/refdata/type-record.mjs --json           writes pipeline/reference-data/type-record.json
//   [--before YYYY-MM-DD]                                 only editions dated before that day
//
// Tested on 18 December 2026: a mechanical per-class correction of the published figure gained nothing out of sample
// (0.1539 against 0.1536 on 732 claims), so this is an input for the forecasters' judgement, never an automatic shift.
import fs from 'node:fs';
import path from 'node:path';
import { ROOT, loadEditions, scoredClaims } from '../lib.mjs';

const args = process.argv.slice(2);
const opt = (n) => { const i = args.indexOf(n); return i >= 0 ? args[i + 1] : null; };
const before = opt('--before');
const target = args.find((a) => !a.startsWith('--') && a !== before);
const pct = (p) => `${Math.round(p * 100)}%`;

const eds = loadEditions().filter((e) => !before || e.id < before);
const rows = scoredClaims(eds, 'morning');
const groups = new Map();
for (const r of rows) {
  const k = r.slip_class || 'none';
  if (!groups.has(k)) groups.set(k, []);
  groups.get(k).push(r);
}
const y = (r) => (r.outcome === 'yes' ? 1 : 0);
function stat(list) {
  const n = list.length;
  if (!n) return null;
  const mean = (f) => list.reduce((s, r) => s + f(r), 0) / n;
  const conf = list.filter((r) => Math.max(r.probability, 1 - r.probability) >= 0.6);
  const confRight = conf.filter((r) => (r.probability >= 0.5) === (r.outcome === 'yes')).length;
  return {
    n, yes_rate: +mean(y).toFixed(3), stated: +mean((r) => r.probability).toFixed(3),
    brier: +mean((r) => (r.probability - y(r)) ** 2).toFixed(4),
    confident: { n: conf.length, stated: conf.length ? +(conf.reduce((s, r) => s + Math.max(r.probability, 1 - r.probability), 0) / conf.length).toFixed(3) : null, right: conf.length ? +(confRight / conf.length).toFixed(3) : null },
    recent: list.slice(-5).map((r) => ({ edition: r.edition.id, claim: r.id, p: r.probability, outcome: r.outcome })),
  };
}
const table = [...groups].map(([k, list]) => ({ class: k, ...stat(list) })).sort((a, b) => b.n - a.n);

if (args.includes('--json')) {
  const file = path.join(ROOT, 'pipeline', 'reference-data', 'type-record.json');
  fs.writeFileSync(file, `${JSON.stringify({ built_at: new Date().toISOString().replace(/\.\d+Z$/, 'Z'), before: before || null, claims: rows.length, classes: table }, null, 1)}\n`);
  console.log(`type-record: ${table.length} classes, ${rows.length} claims -> pipeline/reference-data/type-record.json`);
} else if (target) {
  const t = table.find((x) => x.class === target);
  if (!t) { console.log(`No resolved claims of class ${target} yet.`); process.exit(0); }
  console.log(`### Our record for this kind of question (dossier)\nClass ${t.class}: ${t.n} resolved claims in our editions${before ? ` before ${before}` : ''}; ${pct(t.yes_rate)} came true.${t.n < 10 ? ' Fewer than ten cases: a hint only (METHODOLOGY 19).' : ''}\n`);
  console.log(`### Our earlier figures for this kind of question (signals file)\nWe stated ${pct(t.stated)} on average for "yes" and ${pct(t.yes_rate)} came true (Brier ${t.brier}). Our calls of 60% or more either way: ${t.confident.n}, stated ${t.confident.stated === null ? '–' : pct(t.confident.stated)}, right ${t.confident.right === null ? '–' : pct(t.confident.right)}.${t.confident.n >= 8 && t.confident.stated - t.confident.right >= 0.1 ? ' We have been overconfident on this kind of question: say in your reason why this case differs, or come down.' : ''}${t.confident.n >= 8 && t.confident.right - t.confident.stated >= 0.1 ? ' We have been too timid on this kind of question: say in your reason why this case differs, or go further.' : ''}`);
} else {
  console.log('| Class | Claims | Came true | We stated | Brier | Calls ≥60%: n | stated | right |\n|---|---|---|---|---|---|---|---|');
  for (const t of table) console.log(`| ${t.class} | ${t.n} | ${pct(t.yes_rate)} | ${pct(t.stated)} | ${t.brier} | ${t.confident.n} | ${t.confident.stated === null ? '–' : pct(t.confident.stated)} | ${t.confident.right === null ? '–' : pct(t.confident.right)} |`);
}
