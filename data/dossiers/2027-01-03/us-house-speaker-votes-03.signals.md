# us-house-speaker-votes-03 — signals

Written 2026-12-31T19:11:18+01:00. Nothing here belongs in the dossier.

## Market searches
`node scripts/markets.mjs search …`, read 2026-12-31T17:59:09Z-18:01Z: "Jeffries speaker votes", "Jeffries", "first ballot speaker", "speaker of the house", "120th congress", "speaker election defect", "speaker vote January 3", "Jeffries votes first ballot", "How many votes will Hakeem Jeffries get", "Jeffries first ballot", "Jeffries at least 255 votes".

**Kalshi, "How many votes will Jeffries get on the first Speaker ballot?"** — https://kalshi.com/markets/kxjeffriesvotes . MATCHES in question (first roll call only, "Present" and other candidates not counted) and settlement (Clerk's record). Deadline differs: 31 January, and 0 if no roll call is held by then; ours has no value if there is none on 3 January. Bid / ask (volume):
- at least 254: 0.93 / 0.96 (2,555); 255: 0.94 / 0.97 (32,062); 256: 0.72 / 0.82 (5,595); 257: 0.62 / 0.75 (8,061)
- at least 258: 0.56 / 0.65 (18,939; last 0.68); 259: 0.21 / 0.27 (4,452); 260: 0.01 / 0.03 (26,203); 261: 0 / 0.01 (40,717)
- at least 253: 0.95 / 0.96 (9,579); 250: 0.99 / 1.00 (11,498)
- Reading of the midpoints (ours): the median is 258, with about 2% on 260, about 22% on 259 and about 36% on 258; about 5% lies below 255. The contracts at 256 and 257 are thin and wide. When the 258 contract's record was read at 18:02Z, only 0.01 contracts stood at the best prices.

**Polymarket, "How many votes will Hakeem Jeffries get on first ballot?"** — https://polymarket.com/event/how-many-votes-will-hakeem-jeffries-get-on-first-ballot . MATCHES in question and settlement (Clerk), with a last date of 31 January if no ballot is held. Event volume 94,906, liquidity 203,129. 244 or fewer 0.0065; 245-249 0.010; 250-254 0.017; **255-259 0.915**; 260-264 0.023; higher bands 0.004-0.012 each.

**Near markets, another question:**
- Kalshi, Democrats voting for another candidate or "Present" (absence not counted) — https://kalshi.com/markets/kxjeffriesdefect : at least 1: 0.93 / 0.94 (63,561); at least 2: 0.52 / 0.56 (6,903); at least 3: 0.13 / 0.17 (62,873); at least 4: 0.08 / 0.11; at least 5: 0.01 / 0.04 (111,397). The price for "at least 1" suggests that traders know of a declared or expected defector; we found no report naming one.
- Kalshi, single members voting for Jeffries: Avila Chevalier, Kiros, Haynes, McKinney, Jayapal, Ojeda, all bid 0.91 or more.
- Elected on the first ballot: Kalshi 0.99 / 1.00 (393,996); Polymarket 0.994 (21,091).

## Bookmakers, models, stated probabilities
- None found. `models.mjs quantiles 258 2.1 1.6`: 253.69 / 258 / 262.31 (stand-in centre, no ceiling).

## Our earlierfigures for this kind of question (signals file)
We stated 61% on average for "yes" and 63% came true (Brier 0.1477). Our calls of 60% or more either way: 196, stated 80%, right 82%.

## Our earlier figures in this case: us-120th-congress-opening
No earlier claim of this case in our editions.
