# The Overmorrow

*Tomorrow happens. Overmorrow reports it. You read it today.*

A newspaper written two days ahead, in English (default) and Czech (/cs/), with a one-page A4 print edition of every issue (/print/, /edition/DATE/print/). Each edition reports the scheduled and expected events of the next day as if they had happened, and attaches a probability to every forecast. After the events, each forecast is checked and scored, and the result is stamped onto the archived edition.

- **How it works:** [METHODOLOGY.md](METHODOLOGY.md)
- **Evening desk (agenda, dossiers, forecast board):** [pipeline/PLANNER.md](pipeline/PLANNER.md)
- **Producing an edition:** [pipeline/EDITOR.md](pipeline/EDITOR.md)
- **Afternoon update:** [pipeline/UPDATE.md](pipeline/UPDATE.md)
- **Scoring an edition:** [pipeline/RESOLVER.md](pipeline/RESOLVER.md)
- **Answering readers' questions:** [pipeline/REQUESTS.md](pipeline/REQUESTS.md)

## Repository layout

| Path | What it holds |
|---|---|
| `data/editions/YYYY-MM-DD.json` | One file per edition, named by its date. Never edited after publication. |
| `data/updates/YYYY-MM-DD.json` | The afternoon update of that edition: revised probabilities and added stories. |
| `data/resolutions/YYYY-MM-DD.json` | Results for that edition's claims, added as they fall due. Append-only. |
| `data/corrections/YYYY-MM-DD.json` | Corrections to facts in a published edition's text, shown under the story. |
| `data/watchlist.json` | The forecast board: standing questions, their full forecast history and results. |
| `data/planning/` | The evening desk's 14-day agenda and the shortlist for the next edition. |
| `data/dossiers/YYYY-MM-DD/` | Research dossiers behind each claim of that edition. |
| `data/postmortems.md` | Reviews of confident misses and of badly designed claims. |
| `data/publisher/YYYY-MM-DD.json` | The publisher's own probabilities on that edition's claims, scored separately (METHODOLOGY 11). |
| `data/evening/YYYY-MM-DD.json` | The evening update of that edition (METHODOLOGY 25): revisions on the eve of the events, after the afternoon update. |
| `data/reviews/YYYY-MM-DD.md` | Dated evaluations of the method and the paper (`config.reviews`), with their full tables. |
| `data/audits/YYYY-MM-DD.json` | Independent re-resolution of a fixed sample of results (RESOLVER 3a). Append-only. |
| `data/requests/<id>.json` | Readers' questions and the paper's answers (METHODOLOGY 21), one file per question; scored apart from the paper. |
| `netlify/functions/` | The site's functions for readers' questions: `/api/ask` (takes a topic), `/api/ask/status`, `/api/ask/queue` (read by the readers' desk), `/api/ask/quick` (the quick forecast, in the background). |
| `scripts/requests-core.mjs`, `requests-quick.mjs`, `requests.mjs` | The rules and limits of readers' questions, the quick forecast, and the readers' desk's tools (`pull`, `due`, `window`, `combine`, `check`, `leads`). Tests: `node --test scripts/requests.test.mjs`. |
| `data/claim-labels.json` | Event, case and status-quo labels for editions before method version 6, made without sight of outcomes. |
| `data/revision-classes.json` | Older revisions that confirmed reported news; from version 6 the update file says so itself. |
| `METHODOLOGY.cs.md` | Czech version of the methodology, shown at /cs/method/. |
| `pipeline/` | Source registry, reference classes, settings and manuals (EDITOR, PLANNER, RESOLVER, UPDATE). |
| `pipeline/reference-data/` | Base rates computed from data, rebuilt by `scripts/refdata/`, and schedule-slip rates (`schedule-slip.json`). |
| `pipeline/calibration.json` | Forecaster weights and bias correction fitted on our own record by `scripts/calibrate.mjs`. |
| `scripts/markets.mjs` | Prediction-market lookup (Polymarket, Kalshi, Manifold, Metaculus with a token). Bookmakers' odds: `scripts/refdata/models.mjs odds`. |
| `scripts/audit.mjs` | Lists the audit sample and compares audits with the record. |
| `scripts/refdata/series.mjs` | History of surprises for number forecasts (`pipeline/reference-data/series.json`). |
| `scripts/refdata/election-sim.mjs` | Joint simulation of linked races. |
| `.claude/settings.json` | Allows `WebFetch` and `WebSearch` in unattended runs (WebFetch is no longer used: pages are read with `node scripts/read.mjs`). |
| `scripts/read.mjs` | Reads a web page as text from the shell (title, publication time, paragraphs, or a front page's links), so unattended runs never wait for per-site approval. |
| `scripts/external.mjs` | Shadow forecasters on other vendors' models (OpenAI-compatible endpoints). Keys are network secrets of the runs' environment; models and the switch are in `config.shadow.external`. |
| `scripts/validate.mjs` | Checks all data against the rules. The Netlify build fails on any error. |
| `scripts/build.mjs` | Generates the site into `dist/`. No dependencies beyond Node 20. |
| `site/style.css` | The stylesheet. |
| `site/logo.svg`, `site/favicon.svg` | The engraved seal logo and the simplified favicon, generated by `tools/make-logo.mjs`. |

## The publisher's forecasts

To add your own figures, tell Claude (in this project) the edition date, the claim ids or headlines and your probabilities, and whether you had read the paper's figure first. They are written to `data/publisher/<edition date>.json`:

```json
{ "edition": "2026-10-26", "entries": [ { "claim": "cz-budget-second-reading", "p": 0.7, "at": "2026-10-24T07:30:00+02:00", "saw_paper": true } ] }
```

Only figures given before the events day begins count. They never change the paper.

## Local build

```
node scripts/validate.mjs
node scripts/build.mjs
npx serve dist
```

## Netlify

Connect the repository; `netlify.toml` sets the build command and the `dist` publish directory. Deploy previews for pull requests are used to review each edition before it is merged.

## Photographs (experiment)

Optional illustrative photographs per edition live in `data/images/<edition>.json` (story id → file, alt text, caption, credit, licence, Commons source; Czech `alt_cs`/`caption_cs`), with the image files in `site/photos/<edition>/` (960 px wide JPEG). Only freely licensed photos of places and objects, never people at events that have not happened yet; every photo is credited and marked as illustrative. The edition file itself is never touched; deleting the JSON removes the photos. Not used in the print edition.

## Method version 3 (from edition No. 5, adopted 24 October 2026)

After an outside review the rules changed; see METHODOLOGY section 12. In short: every claim has `tz`, `event_window` (the event must happen by 23:59 local time on D+1) and `evidence_at`, kept apart from `resolves_by`; missing evidence is pending, not "no"; every forecaster records model, time, inputs and a blind estimate made before the signals file (`<claim>.signals.md`, kept out of the dossier); scheduled events carry `forecast.decomposition` (timing × outcome); binary claims about an interval quantity are `derived` from it; no quotas on probability bands; afternoon recomputations are stored in `checks`; the resolver writes `data/coverage/<edition>.json` (covered / dropped / missed). The accuracy page reports results by method version, with the number of separate events and a bootstrap interval. `node scripts/refdata/models.mjs derive q10 q50 q90 '<' x` computes a derived probability.

## Method version 4 (from edition No. 6, adopted 25 October 2026)

Stories are chosen by news value; the biggest running stories of the day (`meta.running`, from the reference front pages in `config.v4.running_lists`) are covered with a claim on their next development; every story has a `topic` and at least three are `economy`; every edition carries 3–6 illustrative Commons photographs added with `node scripts/photos.mjs` (credits in `data/images/<edition>.json`).

## Method version 7 (from edition No. 60, adopted 18 December 2026)

After the evaluation of 57 editions (METHODOLOGY section 23, tables in `data/reviews/2026-12-18.md`): the evening check no longer reruns the five forecasters on other vendors' facts unless a fact is decisive (`config.shadow.external.check.rerun`); xAI's own-search forecasts (`research_claims: false`) and Google's dossier forecasts (`dossier: false`) have ended; up to five interval claims per edition, and a story whose question is a count leads with the range; a recurring question runs at most twice a calendar week (`config.recurring`, a validator warning); reviews are dated in `config.reviews` and the validator warns when one is overdue without its record in `data/reviews/`. The next review is on 15 January 2027.

Also from the publisher's decisions of the same day (METHODOLOGY section 24): three forecasters instead of five (`config.ensemble_roles`: evidence, adversarial, anchor; `scripts/calibrate.mjs` fits on the same three roles over the whole record); from the edition dated 27 December 2026 the Sunday-dated edition is a weekend edition for Saturday and Sunday (`weekend: true`, `events_end`; `config.weekend`), planned on Thursday and published on Friday, with no Monday-dated edition, which the validator enforces; the readers' desk runs twice a day.

## Further steps of 20 December 2026

METHODOLOGY section 25: an evening update (`data/evening/`, scheduled task "Overmorrow evening update", about 21:35; `pipeline/UPDATE.md`); our record by kind of question (`node scripts/refdata/type-record.mjs`, `pipeline/reference-data/type-record.json`, refreshed by the resolver); a blend with matching markets from edition No. 62 (`config.market_blend`, `forecast.market_blend`, recomputed by the validator); a shadow trial of the evidence and anchor forecasters on Fable 5.2 (`config.shadow.fable`, `forecast.shadow.fable`, a row on the accuracy page); and up to three claims a day named in the morning report for the publisher's own figures.

## Search: the Spider

Type `spider` anywhere on the site, or use the small spider in the navigation (the only way in on a phone). `site/spider.js` draws the search overlay, taken over from How ANO Vote and redrawn in the paper's ink; credit to @rybinfx stays in the overlay. `scripts/build.mjs` writes `search.json` and `cs/search.json` on every build from all editions, their results and the open questions on the forecast board, so a new edition needs no extra step. The index is fetched only when the Spider is opened. Stories have anchors of the form `#s-<story id>`.

## Shadow trials (from 9 November 2026)

Methods under test are scored beside the published figure and never change it; see METHODOLOGY section 16 and the "Trials in the shadow" table on the accuracy page. Two are computed from stored data (a blend with the market price; empirical ranges for number forecasts), one is an extra forecaster recorded in `forecast.shadow.sequential` with its step-by-step belief file `data/dossiers/<edition>/<claim>.belief.json`, and one is a set of forecasters on other vendors' models, recorded in `forecast.shadow.external`. From 21 November 2026 the same models also forecast at most three contested claims an edition from their own search (`config.shadow.external.research`, `node scripts/external.mjs research`, recorded in `forecast.shadow.research`). From edition No. 34 the morning run checks the facts those models cite where they land 15 points or more from our figure (`node scripts/external-gaps.mjs`, EDITOR step 4d, `forecast.external_check`); Google's search runs on its own interface, which takes the key in the header `x-goog-api-key`, so the Google secret is set with that header name and an empty prefix.

Other vendors' models (OpenAI, Google, xAI; `config.shadow.external`) work for the paper from 21 November 2026. Their API keys are network secrets of the cloud environment Default at claude.ai/code (one per host: `api.openai.com` and `api.x.ai` as Bearer, `generativelanguage.googleapis.com` with the header `x-goog-api-key` and an empty prefix); that environment's proxy adds the key to each request, so no key reaches a run, a prompt or the repository. Only sessions started in that environment get the keys, so the vendors are called by four scheduled tasks of their own, each running one script and committing what it wrote:

| Task (Europe/Paris) | Command | Writes | Read by |
|---|---|---|---|
| Overmorrow external agenda, 17:35 | `node scripts/external-desk.mjs agenda` | `data/external/agenda/<events date>.json` | evening desk (PLANNER step 3) |
| Overmorrow external models, 20:07 | `node scripts/external-run.mjs latest` | planning file, `<claim>.research.json`, `<claim>.wording.json` | evening check (PLANNER step 12), red team (EDITOR step 5) |
| Overmorrow external resolve, 04:20 | `node scripts/external-desk.mjs resolve` | `data/external/resolve/<today>.json` | morning resolver (RESOLVER step 2a) |
| Overmorrow external factcheck, 06:25 | `node scripts/external-desk.mjs factcheck` | `data/external/factcheck/<edition>.json` | afternoon update (UPDATE step 3a) |

A fifth task on our own models, "Overmorrow evening check" (21:10), confirms the vendors' facts on their sources and reruns our forecasters where one is material. Every script can be run again: it skips what is recorded. `node scripts/external.mjs check` shows what is configured; `node scripts/backtest-external.mjs report` prints the backtest of 22 November 2026 that ended the dossier trial for two of the three. To change a key, delete the secret and add it again. Keys never go into the repository.

## Readers' questions (from 25 November 2026)

On `/ask/` (and `/cs/ask/`) a reader names a subject and gets the paper's forecast for the next event in it; see METHODOLOGY section 21 and [pipeline/REQUESTS.md](pipeline/REQUESTS.md).

- **The queue.** `netlify/functions/ask.mjs` takes a topic (plain text, at most 160 characters, no links; a limit per visitor and per day), stores it in the site's own storage (Netlify Blobs, store `requests`) and returns an id. The reader's page follows the id until the answer is there. Topics wait at most three days. The limits are in `scripts/requests-core.mjs` (`REQ`).
- **The readers' desk.** A scheduled task ("Overmorrow readers' desk", twice a day at 09:23 and 17:23 since 18 December 2026; hourly before) runs `node scripts/requests.mjs pull`, answers the waiting topics by REQUESTS.md (one research agent and three forecasters), records results of earlier answers when they fall due, and commits to `data/requests/` only.
- **The quick estimate.** Off until the publisher sets `ASK_QUICK=on` in the site's environment variables on Netlify, because every quick answer costs money (one desk call with web search, three forecasters, one editor). `/api/ask` then hands each topic to the background function `ask-quick`, which runs `scripts/requests-quick.mjs` and answers in a few minutes; if it fails, the topic stays for the readers' desk, and `node scripts/requests.mjs pull` shows the error under `quick_errors`. The model calls go through Netlify's AI Gateway, which gives every function `ANTHROPIC_API_KEY` and `ANTHROPIC_BASE_URL` by itself and bills the site's Netlify credits; to pay Anthropic directly instead, set your own `ANTHROPIC_API_KEY` (web search must be enabled for its organisation in the Claude Console). At most `quick_per_day_max` quick answers a day (`REQ` in `scripts/requests-core.mjs`). Optional variables: `ASK_MODEL_DESK`, `ASK_MODEL_BASE_RATE`, `ASK_MODEL_EVIDENCE`, `ASK_MODEL_OUTSIDER`, `ASK_MODEL_EDITOR` (other models), `ANTHROPIC_VERSION`, `ASK_QUEUE_TOKEN` (if set, `/api/ask/queue` requires it in the header `x-ask-token`, and the readers' desk needs the same value as a network secret). The quick path has been tested against a stand-in for the model service, not yet against the live one: after switching it on, ask one question and check the answer.
- **Safety.** A faulty record in `data/requests/` is only a warning in `scripts/validate.mjs` and is left out of the site, so an answer to a reader can never stop an edition; the readers' desk uses the strict `node scripts/requests.mjs check`. The package in `package.json` (`@netlify/blobs`) serves the functions only; the site build still needs nothing beyond Node 20.

