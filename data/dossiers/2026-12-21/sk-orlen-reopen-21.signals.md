# sk-orlen-reopen-21 — signals

Written 2026-12-18 19:00 CET. All searches run in /home/claude/overmorrow after `source <scratchpad>/env.sh` in the same shell command.

## Market searches
1. `node scripts/markets.mjs search "Orlen"` — read 2026-12-18T17:57:56Z — 33 hits (Manifold, Polymarket, Metaculus): none about the Orlen cyberattack or its stations. Nearest topical: Manifold "Poland: Will Daniel Obajtek be jailed by 2030?" and "Will the first SMR nuclear power plant in Poland produce energy before 2029?" — unrelated question, deadline and settlement. The rest are "Orl…" name matches (Orlando, Orléans, Leyton Orient, Pyrénées-Orientales).
2. `node scripts/markets.mjs search "Orlen Slovakia stations"` — read 2026-12-18T17:58:00Z — 10 hits, none relevant (Nations League promotions, Slovak elections, unrelated Metaculus questions).
3. `node scripts/markets.mjs search "cyberattack Poland"` — read 2026-12-18T17:58:06Z — 28 hits, none about Orlen or fuel stations (Polish politics, NATO/Russia, US/Taiwan cyberattack questions).
4. `node scripts/markets.mjs search "Orlen cyberattack reopen"` — read 2026-12-18T17:58:10Z — 11 hits, none relevant (embassy reopenings, Hormuz, grid outages).

**No market or forecasting-platform question matches this claim.**

## Published models or stated probabilities by others
None found. The company gives no estimate ("Nemáme časový odhad opětovného otevření čerpacích stanic", ČTK via ČT24, 18 Dec); the JOJ 24 analyst said the duration cannot be reliably estimated (dossier).

## Our earlier figures in this case
The command `node scripts/case-ledger.mjs cz-orlen-cyberattack-2026 --before 2026-12-21 --series sk-orlen-reopen-21` (run 2026-12-18 ~17:52Z) printed only the "Case record" block ("No earlier claim of this case in our editions.") and no block titled "Our earlier figures in this case". Nothing to paste; no earlier figure of ours in this case is recorded by the ledger.
