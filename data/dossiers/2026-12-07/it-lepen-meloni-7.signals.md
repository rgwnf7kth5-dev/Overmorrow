# it-lepen-meloni-7 — signals

## Markets (node scripts/markets.mjs search, METACULUS_TOKEN set in the shell only)
- `node scripts/markets.mjs search Le Pen Meloni` (read 2026-12-04T17:51:34Z): nothing matches — returns 2027 French presidential winner markets (Polymarket "Will Marine Le Pen win the 2027 French presidential election?", Yes 0.4765, volume ~7.0M, liquidity ~449k). Question, deadline and settlement do not match.
- `node scripts/markets.mjs search Marine Le Pen meet` (read 2026-12-04T17:51:40Z): nothing matches — same French election markets.
- `node scripts/markets.mjs search Meloni meeting` (read 2026-12-04T17:51:45Z): nothing matches — unrelated (Polymarket "Will Trump meet with Kim Jong Un in 2026?").
- `node scripts/markets.mjs search Le Pen Italy` (read 2026-12-04T17:51:50Z): nothing matches — French election markets.
- `node scripts/markets.mjs search Atreju` (read 2026-12-04T17:51:57Z): nothing matches — unrelated Metaculus question (AISLE startup customers).
- `node scripts/markets.mjs search Le Pen 2027 candidate` (read 2026-12-04T17:52:06Z): context only — Manifold "Will Marine Le Pen be a candidate in the 2027 French presidential election?" 0.958, volume ~4.8k, liquidity 100, closes 2027-03-19. Does not match the claim.

## Bookmakers / published models / other forecasters
- None found. No news report quoting odds on the meeting.

## Our earlier figures in this case: it-atreju-2026
No earlier claim of this case in our editions (case-ledger run 2026-12-04T17:50Z printed only the Case record block: "No earlier claim of this case in our editions.").
