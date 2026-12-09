# cz-fuel-second-12
- **Claim:** The maximum retail price of diesel that the Czech Finance Ministry sets on Friday 11 December 2026 for Saturday 12 to Monday 14 December is lower than CZK 41.87 per litre, the cap valid on Thursday 10 December.
- **Criterion:** YES if the diesel (B7) maximum price in CZK per litre including VAT declared for 12 Dec 2026 in the Finance Ministry's Cenový věstník issued on Fri 11 Dec 2026 (or as given on mf.gov.cz or reported by ČTK) is 41.86 or lower. NO if it is 41.87 or higher, or if no notice with a diesel maximum for 12 Dec is issued by 23:59 on 11 Dec 2026 (Europe/Prague). A notice issued but not yet readable leaves the claim pending.
- **Derived from:** cz-fuel-diesel-12 (same figure, threshold 41.87). All facts, schedule, base rate, case record, slip and risks are in data/dossiers/2026-12-12/cz-fuel-diesel-12.md.
- **Event window:** 2026-12-11T00:00:00+01:00 to 2026-12-11T23:59:00+01:00 (Europe/Prague)
- **Written at:** 2026-12-09T20:25+01:00

## Key facts
- Cap for 10 Dec: 41.87 CZK/l diesel — https://mf.gov.cz/assets/attachments/2026-12-09_Cenovy-vestnik-142-2026.pdf (published Wed 9 Dec 13:33 GMT, read 2026-12-09T19:07Z) "41,87 Kč s DPH / litr."
- Diesel caps 8, 9, 10 Dec: 42.82, 42.28, 41.87 (věstníky 140–142, read 2026-12-09T19:07Z); ČTK https://www.ceskenoviny.cz/zpravy/nejvyssi-cena-nafty-ve-ctvrtek-klesne-pod-42-kc-benzin-zlevni-poprve-v-prosinci/2912031 (published 2026-12-09 14:14, read 2026-12-09T19:07:52Z) "oproti dnešku zlevní o 41 haléřů na 41,87 koruny za litr".
- Friday's notice uses wholesale offers of 9–11 Dec and Platts quotations of 8–10 Dec (regulation 231/2026 § 2(2)); it covers 12–14 Dec (§ 2(5)).

## Base rate
- Two-notice changes of the diesel cap, věstníky 127–142 (n = 13): lower after two notices in 8 of 13 (0.62). Source: caps listed in cz-fuel-diesel-12.md.

## Schedule slip
- other-scheduled: rate 0.076 (13/170) [estimate], `node scripts/refdata/slip.mjs other-scheduled`, run 2026-12-09T19:10Z.

## Risks
- See cz-fuel-diesel-12.md. Thursday's notice (cap for Fri 11 Dec) is unknown at the freeze.
