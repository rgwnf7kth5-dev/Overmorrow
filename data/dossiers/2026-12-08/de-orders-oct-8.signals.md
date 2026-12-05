# de-orders-oct-8 — signals (also covers the derived claim de-orders-up-8)

## Markets (node scripts/markets.mjs search, METACULUS_TOKEN set in the shell only)
- `node scripts/markets.mjs search German factory orders` (read 2026-12-05T18:02:47Z), `search Germany industrial orders October` (read 2026-12-05T18:02:52Z), `search Germany manufacturing orders` (read 2026-12-05T18:02:57Z): only unrelated German political markets (Merz out as chancellor, Sachsen-Anhalt minister-president, Berlin mayor, coalition break). Nothing on German new orders, industrial production or any December data release. No match.

## Other people's models / probabilities
- None found. No nowcast or published probability for the October orders figure.

## Consensus and starting quantiles
- Consensus +1.0% m/m (Econoday, https://www.cmegroup.com/education/events/econoday/674522, read 2026-12-05T18:00Z); no range published.
- Usual surprise 5.1 pp (rms of first release − Econoday consensus, last twelve releases; see dossier table).
- `node scripts/refdata/models.mjs quantiles 1.0 5.1 1.6` → {"q10": -9.4575, "q50": 1, "q90": 11.4575} (recorded as normal_start).
- For comparison only, with the robust scale 3.3 pp (1.4826 × median absolute surprise 2.25): `quantiles 1.0 3.3 1.6` → {"q10": -5.7666, "q50": 1, "q90": 7.7666}.

## Our earlier figures in this case: de-factory-orders
No earlier claim of this case in our editions (case-ledger run 2026-12-05T18:02Z printed only the Case record block).
