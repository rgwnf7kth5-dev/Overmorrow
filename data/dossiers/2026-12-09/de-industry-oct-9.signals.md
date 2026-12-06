# de-industry-oct-9 — signals (also covers the derived claim de-industry-up-9)

## Markets (node scripts/markets.mjs search, METACULUS_TOKEN set in the shell only)
- `node scripts/markets.mjs search German industrial production` (read 2026-12-06T18:01:02Z), `node scripts/markets.mjs search Germany industrial output October` (read 2026-12-06T18:01:07Z), `node scripts/markets.mjs search Germany production December` (read 2026-12-06T18:01:12Z): only unrelated markets (German chancellor and state-government questions, Merz out as chancellor, EU diesel stocks, Germany Q4 2026 GDP growth brackets, Russia–Ukraine meeting places). Nothing on German industrial production or on any 8 December data release. No match.

## Other people's models / probabilities
- None found. No nowcast or published probability for the October production figure.

## Consensus and starting quantiles
- Analysts' consensus for October: none published as of 2026-12-06T18:00Z (Econoday page https://www.cmegroup.com/education/events/econoday/674393 has no consensus paragraph yet). The morning run must add Monday's poll.
- Placeholder centre +0.2% (mean of the previous twelve consensus figures and of the previous twelve first releases; not a forecast for October).
- Usual surprise 1.04 pp (rms of first release − consensus, last twelve releases; see dossier table).
- `node scripts/refdata/models.mjs quantiles 0.2 1.04 1.6` → {"q10":-1.9325,"q50":0.2,"q90":2.3325} (recorded as normal_start).
- With centre 0.0: `quantiles 0.0 1.04 1.6` → {"q10":-2.1325,"q50":0,"q90":2.1325}.

## Our earlier figures in this case: de-industrial-production
none (case-ledger run 2026-12-06T18:00Z printed only "No earlier claim of this case in our editions.")
