# cz-insurers-bill-1 — signals
Read at 2026-11-28T18:04Z.

## Markets
- `node scripts/markets.mjs search "Czech government"` (read 2026-11-28T18:04:24Z): only football markets (UEFA EURO 2028 winner) — nothing relevant.
- `node scripts/markets.mjs search "Czech visa"` (read 2026-11-28T18:04:30Z): same football markets — nothing relevant.
- `node scripts/markets.mjs search "Babis"` (read 2026-11-28T18:04Z): Guinea-Bissau election markets only — nothing relevant.
- No bookmaker odds (Tipsport/Fortuna do not list cabinet decisions) and no published models.

Conclusion: nothing matches.

## Our earlier figures in this case: cz-work-migration-quotas
`node scripts/case-ledger.mjs cz-work-migration-quotas --before 2026-12-01 --series cz-insurers-bill-1` (same case) printed only "No earlier claim of this case in our editions." — no earlier figures.
For reference (other cases, same kind of claim): our published figures on Babiš-cabinet approvals were cz-cabinet-26-koruna 0.272 (yes), cz-kvacr-1 0.696 (yes), cz-sfa-budget-1 0.635 (yes), cz-drone-bill-10 0.672 (yes), cz-fuelcap-ext-20 0.232 (no), cz-fuel-24 0.451 (yes), cz-safe-24 0.208 (yes): 6 of 7 came true, mostly from figures well under 0.7 — we have run low on cabinet approvals.
