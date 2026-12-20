# Jak The Overmorrow funguje

The Overmorrow jsou noviny psané dva dny dopředu. Vydání s datem D+2 vychází v 6:00 dne D a popisuje, co podle nás nastane dne D+1. Každá zpráva stojí na události, která je naplánovaná nebo pevně očekávaná, a každá nese aspoň jednu predikci: tvrzení typu ano/ne s uvedenou pravděpodobností, termínem a pravidlem, podle kterého se ověří.

Po událostech se každé tvrzení ověří podle primárního zdroje a ohodnotí. Vydání se po zveřejnění nikdy neupravují. Celý záznam včetně všech omylů je veřejný v archivu a na stránce přesnosti a historie repozitáře přesně ukazuje, kdy která predikce vznikla.

Tento dokument popisuje celý postup. Podrobné pracovní návody pro lidi a agenty, kteří noviny připravují, jsou v [`pipeline/EDITOR.md`](pipeline/EDITOR.md) (psaní vydání) a [`pipeline/RESOLVER.md`](pipeline/RESOLVER.md) (vyhodnocení), zatím v angličtině.

## 1. Časový rozvrh

Večerní redakce den předem odvede pomalou práci: vede výhled na 14 dní, vybírá kandidáty, ke každému navrženému tvrzení sepíše podklad (dossier), provede první kolo predikcí a aktualizuje sledované otázky (oddíl 10). Ranní běh pak vyhodnotí, co je splatné, zkontroluje, co se změnilo přes noc, znovu odhadne, co se pohnulo, a napíše a vydá nové vydání. Kratší běh po poledni vydání aktualizuje o to, co se od rána dozvíme (oddíl 4.8).

| Krok | Kdy (středoevropský čas) |
|---|---|
| Večerní redakce: výhled, podklady, první predikce, sledované otázky | Kolem 18:40 dne D−1 |
| Začátek ranního běhu | Kolem 5:00 dne D |
| Vyhodnocení splatných tvrzení a razítka v archivu | První část běhu |
| Uzávěrka informací | Brzy ráno dne D, zapsaná jako `frozen_at` |
| Vydání s datem D+2 vychází | Do 6:00 dne D |
| Odpolední aktualizace téhož vydání | Běh začíná ve 12:20, vychází do 13:30 dne D |
| Předchozí vydání přechází do archivu | Ve stejnou chvíli, kdy ho nové nahradí |
| Predikované události | Den D+1 |
| Vyhodnocení tvrzení tohoto vydání | V běhu v 6:00 dne D+2, kdy jsou výsledky dne známé |

Od vydání s datem 27. prosince 2026 je vydání s nedělním datem víkendové, pro sobotu i neděli, vychází v pátek a žádné vydání nemá datum pondělí (oddíl 24).

Vydání je tedy jeden den na titulní straně, druhý den ráno jde do archivu a třetí den ráno, v den, kterým je datováno, dostane výsledky.

Nic, co vyjde najevo po `frozen_at`, se ve vydání nesmí použít. Když se mezi uzávěrkou a zveřejněním objeví rozhodující fakt, vydání se uzavře znovu a zapíše se nový čas.

## 2. Hledání událostí

### 2.1 Kalendáře

Každé vydání začíná průchodem oficiálních kalendářů na den D+1. Seznam zdrojů je v [`pipeline/sources.json`](pipeline/sources.json) a pokaždé se prochází celý. Zahrnuje:

- **Česko:** harmonogram a pořad schůzí Sněmovny, Senát, očekávané události vlády (vlada.cz), vyhlašování nálezů Ústavního soudu, kalendář ČNB, termíny ČSÚ, program prezidenta.
- **Svět:** volební kalendáře (IFES ElectionGuide), program Rady bezpečnosti OSN a agentur OSN, NATO, G7 a G20, Africká unie, ASEAN, summity a státní návštěvy, parlamenty a vlády USA, Spojeného království, Německa, Francie, Polska a dalších velkých zemí, hlavní centrální banky, národní statistické úřady.
- **Evropská unie:** program pléna Parlamentu, výhled Rady a kalendář předsednictví, program kolegia Komise, soudní kalendář Soudního dvora, kalendář ECB, kalendář Eurostatu.
- **Soudy:** naplánované rozsudky mezinárodních a vrcholných národních soudů.
- **Věda, zdraví a kultura:** starty raket (ESA, NASA a další), WHO, velké ceny a vyhlášení, velké festivaly a premiéry.

### 2.2 Probíhající kauzy

Mnoho důležitých událostí v žádném kalendáři není: vyjednávání, války, krize, kampaně. U každé probíhající kauzy čteme zpravodajství za posledních 48 hodin aspoň ze dvou nezávislých zdrojů a určíme další krok, který se čeká na den D+1.

Od vydání č. 6 začíná výběr **hlavními tématy dne**: kauzami, které vedou, nebo jsou mezi prvními pěti, aspoň na dvou referenčních titulních stránkách (Reuters World a Business, AP, BBC, Financial Times, ČT24, Seznam Zprávy, iROZHLAS). O nich budou čtenáři dne D+1 slyšet, a proto každá dostane zprávu s predikcí dalšího vývoje do konce toho dne, i když žádná instituce nic nenaplánovala. Od vydání č. 15 zpráva začíná něčím, co se ten den skutečně stane, a hlásí jeho výsledek; zpráva o tom, že se něco nestalo, je zprávou jen tehdy, když se to všeobecně čekalo, a ve vydání směly být nanejvýš tři takové. Od vydání č. 28 smí být ve vydání nanejvýš jedna, a jen když byla událost na ten den ohlášena nebo naplánována; zpráva o tom, že někdo zopakoval nebo nezopakoval známý postoj, se nepíše vůbec a kauza, v níž se ten den nic k zaznamenání neděje, se uvede jen v kalendáři. Aspoň šest z osmi až deseti největších musí být v novinách; u ostatních se zapíše důvod.

### 2.3 Záznam kandidátů

Každý kandidát se zapíše s údaji:

- datum a čas, místo, instituce;
- rubrika (Česko, Evropa, Svět, Ekonomika, Věda a zdraví, Kultura);
- odkaz na zdroj;
- **stav termínu**: `official` (v kalendáři instituce), `reported` (ohlášeno aspoň ve dvou důvěryhodných médiích) nebo `speculative`. Spekulace nikdy nejdou na titulní stranu;
- **třída skluzu**: druh naplánované události z [`pipeline/reference-data/schedule-slip.json`](pipeline/reference-data/schedule-slip.json) (bod Sněmovny s pevným zařazením, schválení v Radě, rozsudek, start rakety…), nebo `none`. Každá třída nese míru, s jakou se takové události v plánovaný den nekonají (oddíl 4.1).

Před výběrem musí být na jedno vydání aspoň 40 kandidátů.

### 2.4 Výběr

Každý kandidát dostane tři známky od 1 do 5:

- **Dopad**: kolika lidí a jaké politiky, peněz nebo bezpečnosti se týká.
- **Dosah**: pro kolik čtenářů je důležitý. Jsou to všeobecné noviny s českým zázemím a pohledem na svět, ne bulletin EU: nejvíc váží české události a velké světové události; instituce EU dostanou vysokou známku jen tehdy, když má rozhodnutí skutečné důsledky mimo Brusel (peníze, zákony měnící každodenní život, zahraniční politika).
- **Hodnota nejistoty**: kolik čtenáři predikce řekne. Téměř jistý výsledek nebo čistý hod mincí bez informací dostane málo; sporný výsledek, ke kterému existují podklady, hodně.

Redakční skóre je Dopad × Dosah × Hodnota nejistoty. Od vydání č. 6 se zprávy vybírají podle zpravodajské hodnoty, Dopad × Dosah; Hodnota nejistoty rozhoduje, jaké tvrzení zpráva ponese, nikdy ne o tom, zda velká kauza vyjde. Každé vydání má ekonomickou rubriku nejméně se třemi zprávami: statistická data, centrální banky, rozpočty a daně, výsledky a rozhodnutí firem, energie a regulované ceny, obchod a cla, práce a stávky. Vyloučené jsou jen tržní ceny (akciové indexy, kurzy měn, ceny komodit a kryptoměn). Každé vydání má také tři až šest ilustračních fotografií míst a předmětů z Wikimedia Commons pod svobodnou licencí, s uvedením autora a označením jako ilustrace; nikdy ne snímky lidí při událostech, které se ještě nestaly. Kandidáti se seřadí a rozdělí do rubrik tak, aby každé vydání pokrylo Česko, svět, Evropu, ekonomiku a, když se najde, aspoň jednu věc z vědy, zdraví nebo kultury. Do vydání č. 45 byla největší rubrika Svět a zpráv o institucích EU smělo být nejvýš tři; od vydání č. 46 má přednost Evropa (oddíl 22). Sport a ceny na finančních trzích jsou vyloučené.

Počet českých zpráv (`cz_stories_min`) je cíl, ne kvóta, kterou je nutné naplnit za každou cenu. Když den nenabízí dost českých událostí skutečné váhy, vydání je kratší a důvod se zapíše (`meta.cz_shortfall`). Tvrzení, že se něco *nestane* (nebude sankce, dohoda, oznámení), je v pořádku, když je krok opravdu ve hře; není to způsob, jak zaplnit stránku.

Každý zvažovaný a nevybraný kandidát zůstává v plánovacím souboru i s důvodem a hodnotitel později zjišťuje, které významné události dne jsme měli, vyřadili nebo přehlédli (oddíl 7).

## 3. Jak formulovat tvrzení

Každá zpráva nese jedno nebo více tvrzení. Tvrzení musí být:

1. **Binární**: buď se splní, nebo ne. Žádné „částečně“.
2. **Uvnitř dne, o kterém vydání píše**: událost se musí stát v předpovídaném období a rozlišují se čtyři časy:
   - informační uzávěrka (`frozen_at`);
   - **okno události** (`event_window`, s časovým pásmem místa, `tz`): období, ve kterém se událost musí stát. Smí začít dne D po uzávěrce a musí skončit nejpozději ve 23:59 místního času dne D+1 tam, kde se událost koná (brazilské volby se posuzují podle brazilské neděle). Událost dne D+2 patří do dalšího vydání, ať připadne na D+2 jakkoli brzy; „do pondělního poledne“ není nedělní předpověď;
   - očekávané zveřejnění rozhodujícího dokladu (`evidence_at`), které může přijít později: nedělní volby sečtené přes noc jsou pořád nedělní událost;
   - termín vyhodnocení (`resolves_by`), do kterého hodnotitel doklad přečte.
3. **Ověřitelné**: jmenuje primární zdroj, který rozhodne (`resolution_source`), a přesný test (`criterion`).
4. **Nepodmíněné**: když se událost v okně nestane, tvrzení se nesplní. Riziko odkladu je proto součástí pravděpodobnosti. Chybějící doklad ale neznamená „ne“: když zdroj mešká, tvrzení čeká (oddíl 6). Neplatné je tvrzení jen tehdy, když zdroj přestane existovat nebo kritérium nejde použít.
5. **Informativní**: míří na nejistou část události. „Sacharovova cena bude oznámena“ nic neříká; „Sacharovovu cenu dostane Tundu Lissu“ ano.
6. **Včas ověřitelné**: tvrzení v poli `publishes` uvádí, kdy a kde rozhodující zdroj výsledek zveřejní („tisková zpráva ČSÚ v 9:00 dne 30. října“). Když to nikdo neumí říct, tvrzení se přepíše. Text tvrzení a kritérium musí říkat totéž; tvrzení, jehož text a kritérium se rozcházejí, se před uzávěrkou přepíše.

Zveřejněné pravděpodobnosti jsou mezi 1 a 99 %. I 98 % je predikce, ne fakt; redakce může téměř jistý výsledek vynechat jako málo zajímavý, ale samotné číslo se nikdy neposouvá ke středu ani k okrajům kvůli pravidlu.

Vzájemně se vylučující tvrzení, která dohromady pokrývají všechny výsledky (například kdo ze tří finalistů vyhraje), se zveřejňují společně a jejich součet musí být 100 %. Když množina některý výsledek vynechává (například „do půlnoci nerozhodnuto“), označí se jako neúplná a součet smí být menší.

### 3.1 Číselné predikce

Když je výsledkem číslo zveřejněné oficiálním zdrojem (rychlý odhad inflace, HDP, nezaměstnanost, počet hlasů, účast), binární práh zahazuje informaci. Taková zpráva může místo něj nést **intervalové tvrzení** (`kind: "interval"`): střední hodnotu a 80% rozpětí, zadané jako 10., 50. a 90. percentil, s jednotkou a obvyklou velikostí překvapení u daného ukazatele (`scale`, se zdrojem). Každý prognostik dá tři percentily; zprůměrují se. Konsenzus analytiků, kde existuje, se zapíše jako měřítko. Nejvýš tři intervalová tvrzení na vydání do vydání č. 59, od vydání č. 60 pět (oddíl 23); hodnotí se zvlášť (oddíl 7). Když se binární tvrzení týká téže veličiny (kdo vyhraje, zda bude rozdíl pod čtyři body), odvozuje se ze stejného rozdělení (oddíl 4.6) a odpolední aktualizace, která posune jedno, posune i druhé.

## 4. Odhad pravděpodobnosti

Každé tvrzení projde stejným postupem. Všechny kroky se zapisují do souboru vydání pod `rationale`, aby šlo omyly později rozebrat.

### 4.1 Nejdřív pohled zvenku

Najít referenční třídu: soubor srovnatelných minulých případů. Například „dohody z trialogu předložené ke konečnému hlasování v 10. volebním období“, „první čtení rozpočtu při koaliční většině ve Sněmovně“, „průzkumy před druhým kolem s rozdílem do dvou bodů čtyři dny před volbami“. Zapsat základní četnost a velikost třídy. Základní četnosti se kde to jde berou z dat: [`pipeline/reference-data/`](pipeline/reference-data/README.md) obsahuje četnosti spočtené z otevřených dat o hlasování ve Sněmovně, z porovnání posledních průzkumů s výsledky voleb a z rozhodnutí centrálních bank, i se skripty, které je přepočítají. Knihovna referenčních tříd v [`pipeline/reference-classes.json`](pipeline/reference-classes.json) s každým vydáním roste.

**Bude se to ten den vůbec konat?** U novin na dva dny dopředu je nejčastější cestou k omylu ne špatný výsledek, ale událost, která se ten den nekoná. Třída skluzu každého tvrzení dává výchozí míru: u Sněmovny z dat (například v 9. volebním období se 381 z 565 bodů s pevným zařazením, zhruba dvě třetiny, projednalo na schůzi, na které byly zařazeny; jednotkou je schůze, ne den, takže pravděpodobnost pro jeden konkrétní den je ještě nižší), u ostatních institucí odhad.

U každého tvrzení o naplánované události se predikce zapisuje ve dvou částech: pravděpodobnost, že se událost v okně uskuteční (`p_held`), a pravděpodobnost výsledku, pokud se uskuteční (`p_if_held`); zveřejněné číslo je jejich součin. Hodnotitel zapíše, zda se událost uskutečnila (`held`), takže obě části se hodnotí zvlášť a poznáme, zda se mýlíme v kalendáři, nebo ve výsledku. Každá míra se zpřesňuje vlastním záznamem (`node scripts/refdata/slip.mjs`), takže během několika týdnů odhady nahradí naše pozorování. Prognostik od základní četnosti a oponent začínají riziko odkladu od této míry.

### 4.2 Pohled zevnitř

Vypsat konkrétní faktory, které tento případ od základní četnosti posouvají: aritmetika hlasů a postoje frakcí či stran, veřejná prohlášení, procedurální pravidla, dosavadní chování aktérů, riziko odkladu. Každý faktor se zapíše se směrem a přibližnou velikostí v logaritmu šancí, aby šlo výsledné číslo zrekonstruovat.

### 4.3 Vnější signály

Kde existují, použít nezávislé agregáty: predikční trhy (Polymarket, Kalshi, Betfair; vážené podle likvidity), kurzy sázkových kanceláří (Tipsport a Fortuna vypisují českou i zahraniční politiku), predikční platformy (Metaculus, Good Judgment Open, Manifold), průměry průzkumů místo jednotlivých průzkumů, konsenzus analytiků u statistických dat. Kurzy sázkových kanceláří se převádějí na pravděpodobnost bez marže kanceláře (`node scripts/refdata/models.mjs odds …`) a ukládají se i samotné kurzy, aby šel převod zkontrolovat. Každý signál se zapisuje s druhem (burza, sázková kancelář, platforma) a každý druh se jako měřítko vyhodnocuje zvlášť. Cena v okamžiku predikce se ukládá k tvrzení a slouží jako měřítko při hodnocení. Predikce, která se od likvidního trhu liší o víc než 15 procentních bodů, musí mít písemné zdůvodnění.

### 4.4 Nezávislý tým

Každé tvrzení začíná dvěma soubory. **Podklad** (dossier) obsahuje potvrzený termín, datovaná fakta se zdroji, základní četnost a rizika. Každý fakt nese zdroj, čas zveřejnění, čas, kdy jsme ho četli, a krátký podpůrný výňatek; agenturní zpráva převzatá několika médii se počítá jednou; průzkumy se berou z tabulek agentury a uvádějí, zda jde o platné hlasy, všechny hlasy, rozhodnuté respondenty, nebo pravděpodobné voliče; ekonomická čísla uvádějí, zda jde o první zveřejnění, nebo revizi. Samostatný soubor **signálů** obsahuje vše, co je samo pravděpodobností v jiném zápisu: ceny na trzích, kurzy sázkových kanceláří, predikční platformy a cizí modely, každý s časem odečtu a pokud možno s likviditou. Tržní cena je kotva pravděpodobnosti, proto do podkladu nepatří.

Pak pracuje pět prognostiků (od vydání č. 60 tři, oddíl 24), kteří nevidí čísla ostatních, ve dvou krocích. Nejdřív **slepý odhad** (`p_blind`) bez souboru signálů; pak se signály ukážou a každý dá konečný odhad (`p`). Ukládají se oba, takže lze měřit, zda nám trhy pomáhají, nebo nás jen kotví.

- **Od základní četnosti**: začne referenční třídou a upravuje opatrně;
- **Od důkazů**: nejdřív si udělá vlastní rešerši a teprve pak čte společný podklad, aby aspoň jeden prognostik nebyl vázán výběrem faktů v podkladu;
- **Oponent**: sestaví nejsilnější argument proti samozřejmému výsledku (odklad, procedurální pasti, pozdní obraty) a pak dá svůj poctivý nejlepší odhad, který se s ostatními klidně může shodovat;
- **Kotva**: začne kvantitativní kotvou, likvidním trhem nebo statistickým modelem (chyba průzkumů, aritmetika hlasů, konsenzus a obvyklá velikost překvapení), a odchýlí se od ní jen ze zapsaných důvodů;
- **Nezávislý**: jiný model, který má jen podklad, jako kontrola slepých míst, která ostatní sdílejí.

Prognostici neběží všichni na stejném modelu ([`config.ensemble_models`](pipeline/config.json)): prognostici postavení na jednom modelu dělají stejné chyby, a jejich průměr pak vypadá jistěji, než by měl.

Pět pravděpodobností se spojí geometrickým průměrem šancí. Když se liší o víc než 25 procentních bodů, nejdřív se zjistí příčina: jiný výklad otázky (tvrzení se přepíše), jiné informace (všech pět dostane souhrn faktů bez čísel a odhadne znovu), nebo skutečný nesouhlas nad stejnými fakty (rozptyl zůstane a řádek Podklad uvede, že podklady jsou smíšené). Shoda se nikdy nevynucuje jen kvůli menšímu rozptylu.

Ke každému tvrzení se zapisuje každý krok: u každého prognostika přesný model a verze, čas, vstupy, které měl (podklad, signály, vlastní rešerše, referenční data), slepý a konečný odhad, případné dřívější kolo s důvodem změny; pak použité pravidlo spojování a kalibrační parametry a nakonec výsledek s dokladem. Krok, který neproběhl, se zapíše jako chybějící i s důvodem; záznam se nikdy dodatečně nedotváří tak, aby vypadal, jako by krok proběhl před uzávěrkou.

Tvrzení vybíráme podle informační hodnoty, která je součástí redakčního skóre (oddíl 2.4): dáváme přednost otázkám, jejichž výsledek je opravdu otevřený. Žádná kvóta pravděpodobností v jakémkoli pásmu neexistuje. Číslo odpovídá důkazům; pestrost zajišťuje výběr témat.

### 4.5 Red team

Samostatný oponent čte hotové predikce s jedinou otázkou: co nás zítra nejspíš usvědčí z omylu? Každý nový rozhodující fakt vrací tvrzení do kroku 4.4.

### 4.6 Konzistence a kalibrace

- Vzájemně se vylučující a úplné množiny tvrzení musí dát dohromady 100 %; související tvrzení si nesmí odporovat.
- **Související čísla z jednoho modelu.** Když zpráva nese číselnou predikci a binární tvrzení o téže veličině (Lulův podíl hlasů; kdo vyhraje; zda bude rozdíl pod čtyři body), binární čísla se odvozují ze stejného rozdělení (`derived`) a validátor kontroluje, že se shodují do 3 bodů. Vydání č. 4 zveřejnilo šanci Flávia Bolsonara na vítězství (69 %) odděleně od rozpětí podílu hlasů, které odpovídalo zhruba 74 %; pod zprávou je o tom nyní poznámka.
- Když se tvrzení a otázka na tabuli sledovaných otázek týkají téhož výsledku, musí se čísla při uzávěrce shodovat do 5 bodů, nebo se rozdíl (jiný termín, jiné znění) vysvětlí.
- Pravidlo spojování se zlepšuje podle vlastního záznamu skriptem [`scripts/calibrate.mjs`](scripts/calibrate.mjs), který každé ráno spouští hodnotitel a který zapisuje [`pipeline/calibration.json`](pipeline/calibration.json):
  - **Korekce vlastního zkreslení** (od 50 vyhodnocených tvrzení): logit(p) = a + b·x, kde x je průměrný logaritmus šancí prognostiků. Sklon b nad 1 znamená, že surový tým byl příliš opatrný, a jeho čísla se posunou dál od 50 % (prognostici se společnými informacemi mají sklon reagovat společně slabě); nenulové a opravuje náklon k ano nebo ne. Odhad je tažen k „žádné korekci“, takže malé vzorky mění málo, a jeho účinek mimo vzorek se zveřejňuje.
  - **Váhy prognostiků** (od 120 vyhodnocených tvrzení): prognostici s lepším Brierovým skóre dostanou v průměru větší váhu, tlumenou směrem k rovným vahám.
- Dokud je korekce aktivní, každé nové tvrzení zapisuje použité parametry (`forecast.combination`), validátor z nich zveřejněné číslo přepočítá a stránka přesnosti ukazuje aktuální stav.
- *(v5)* Korekce se zapne, jen když pomáhá i mimo vzorek: když se odhadne pokaždé bez jednoho vyhodnoceného tvrzení, musí na něm vyjít lépe než prostý průměr týmu. Ke 1. listopadu při 91 tvrzeních vypadala korekce (sklon 1,30) dobře na vzorku, ale při vynechávání vyšla hůř (0,1528 proti 0,1507), a proto se vypnula.

### 4.7 Uzávěrka

Výsledná pravděpodobnost, text tvrzení, kritérium a zdůvodnění se zapíšou do souboru vydání, který se uloží s časovým razítkem. Od té chvíle se na něm nic nemění.

### 4.8 Odpolední aktualizace

Po poledni se totéž vydání aktualizuje podle [`pipeline/UPDATE.md`](pipeline/UPDATE.md). Každé skutečně přepočítané číslo se ukládá, ať je změna jakkoli malá. Čtenář změnu uvidí, když se číslo posune aspoň o 5 procentních bodů nebo aspoň o 0,5 v logaritmu šancí (96 % → 99 % je v bodech málo, ale riziko neúspěchu klesne na čtvrtinu); změna uvádí nový fakt a jeho zdroj. Odpoledne lze měnit i číselné predikce, spolu s binárními tvrzeními z nich odvozenými. Přibýt mohou až tři zprávy o událostech nově ohlášených na další den. Ranní soubor se nikdy nemění: změny a doplňky se ukládají zvlášť s vlastním časem uzávěrky, čtenář vidí „ráno 55 % → odpoledne 70 %“ a hodnotí se obě verze. Stránka přesnosti porovnává ranní a odpolední čísla na stejných tvrzeních, takže je vidět, zda aktualizace pomáhají.

## 5. Psaní zpráv

- Zprávy se píšou v minulém čase, jako by den už proběhl, a čtou se jako zpravodajství: nejpravděpodobnější výsledek se podává jako to, co se stalo, se skutečnými souvislostmi kolem. Od vydání č. 7 samotná zpráva o předpovídání nemluví: průzkumy, trhy, naše úvahy a rizika patří do rozboru a podkladu, které se zobrazí pod odkazem „Podklad a zdroje“, a čísla nesou proužky pravděpodobnosti.
- Známá fakta (termíny, čísla z dokumentů, už vyslovené postoje) se drží odděleně od predikce. Predikcí je tvrzení; rozbor ho vysvětluje.
- Žádné vymyšlené citace. Žádná vymyšlená čísla: každé číslo je buď z uvedeného zdroje, nebo je to samotná predikce.
- Každá zpráva končí řádkem **Podklad**, který říká, z čeho vychází a co je hlavní riziko predikce.
- Nepředpovídáme úmrtí, nehody, katastrofy, trestné činy ani zdravotní stav konkrétních lidí a nepíšeme o soukromých osobách.
- Každá stránka jasně uvádí, že jde o predikce.
- Cizí ženská příjmení v češtině nepřechylujeme: Roberta Metsola, Kaja Kallas, sestry Rahimi. Pád nese křestní jméno nebo funkce (předsedkyně Metsola, s Kajou Kallas).
- Noviny vycházejí anglicky (výchozí verze) a česky. Český text je věrný překlad pořízený ve stejném běhu; predikce, pravděpodobnosti i termíny jsou totožné. Překlad lze později opravit, predikci nikdy.
- Fakta kolem predikce před vydáním ověřuje proti uvedeným zdrojům někdo, kdo zprávu nepsal. Každá zpráva stojí nejméně na dvou nezávislých zdrojích, z nichž aspoň jeden je primární nebo z velkého média; agregátory a obsahové farmy se nepoužívají.
- Pokud se fakt ve zveřejněné zprávě ukáže jako chybný, pod zprávou vyjde oprava (z `data/corrections/`). Soubor vydání ani jeho predikce se nemění.

## 6. Ověřování

Vyhodnocuje oponent, který vydání nepsal, podle [`pipeline/RESOLVER.md`](pipeline/RESOLVER.md):

1. Počkat, až uplyne termín tvrzení.
2. Použít zveřejněné kritérium na jmenovaný primární zdroj. Sekundární zpravodajství jen tehdy, když primární zdroj mlčí, a to ze dvou nezávislých médií.
3. Zapsat `yes` (splněno), `no` (nesplněno) nebo `void` (neplatné) – u intervalového tvrzení `measured` se zveřejněnou hodnotou `value`, nebo `void` – s odkazem na doklad a jednou větou. Zapsat také, zda se naplánovaná událost ten den konala (`held`), a označit `ambiguous`, když bylo nutné kritérium vykládat.
4. Výsledek zapsat do samostatného souboru výsledků. Soubor vydání se nikdy nemění.

Když je kritérium nejednoznačné, použije se výklad, který by neutrální pozorovatel vyčetl ze samotného textu tvrzení, a nejednoznačnost se poznamená. Nejednoznačná tvrzení se počítají a při opakování se pravidla psaní zpřísní.

Nedostupný doklad neznamená „ne“. Když rozhodující zdroj ještě nezveřejnil výsledek, tvrzení čeká; hodnotitel to zkouší v dalších bězích a 72 hodin po termínu rozhodne podle nejlepšího dostupného dokladu (dvě nezávislá média) a uvede to v poznámce.

## 7. Hodnocení

- **Brierovo skóre** každého tvrzení: (pravděpodobnost − výsledek)², kde výsledek je 1 pro „splněno“ a 0 pro „nesplněno“. Nižší je lepší. Kdo vždy tipuje 50 %, má 0,25.
- **Logaritmické skóre** se vede souběžně, protože víc trestá sebejisté omyly.
- **Kalibrace**: tvrzení se seskupí podle pásma pravděpodobnosti (například 60–70 %) a porovná se, jak často se splnila.
- **Rozpad** podle rubrik a podle stavu termínu.
- **Srovnání a dovednost** se základní linií 50 %, se základní četností referenční třídy a s cenou na trhu, u sázkové kanceláře nebo na platformě v okamžiku uzávěrky, pokud existovala; naše informativní tvrzení (15–85 %) se hodnotí i samostatně. Každé srovnání se uvádí i jako dovednost, 1 − náš Brier ÷ Brier měřítka: nula znamená, že k měřítku nic nepřidáváme.
- **Kalibrace a rozlišení**: Brierovo skóre se rozkládá na chybu kalibrace (vycházejí naše tipy na 70 % v 70 % případů?), rozlišení (oddělují naše čísla to, co se stane, od toho, co ne?) a obtížnost otázek. Vysoká úspěšnost bez rozlišení by znamenala, že jsme si vybírali jen snadné otázky.
- **Číselné predikce**: podíl výsledků uvnitř našeho 80% rozpětí (má být kolem 80 %), intervalové skóre (šířka rozpětí plus penalizace za minutí, v jednotkách obvyklého překvapení) a chyba naší střední hodnoty proti konsenzu analytiků.
- **Skluzy termínů** podle druhu události a **ověřitelnost**: podíl neplatných, nejednoznačných a pozdě vyhodnocených tvrzení.
- **Prognostici**: Brierovo skóre každé z pěti rolí v týmu.
- **Oblast**: tvrzení o Česku, Evropě a světě zvlášť.
- **Verze metody**: výsledky se ukazují zvlášť pro každou verzi metody (oddíl 12). Pilot a první vydání, vzniklá před zaznamenáváním práce prognostiků, se nikdy nevydávají za doklad o dnešní metodě.
- **Poctivá velikost vzorku**: vedle počtu tvrzení uvádíme počet samostatných událostí, ze kterých pocházejí, a 90% interval Brierova skóre z bootstrapu, který převzorkovává celé události. Několik tvrzení k jedněm volbám není několik nezávislých zkoušek. Kalibrace a vážení se zapínají po 50 a 120 vyhodnocených tvrzeních jako opatrný postup, ne jako důkaz dostatečného vzorku; jejich účinek se posuzuje jen na dalších vydáních. Zpětné testy modely, které mohou znát výsledek, nikdy nepoužíváme jako doklad přesnosti.
- **Srovnání pravidel spojování**: na stejných tvrzeních hodnotíme zveřejněný geometrický průměr šancí, prostý průměr, medián, slepý tým (před trhy), trh a základní četnost. Trh slouží jako měřítko, jen když jeho otázka, termín a pravidla vypořádání odpovídají tvrzení (trh na konečného vítěze není trh na to, zda bude vítěz potvrzen do půlnoci); ukládá se čas odečtu a likvidita.
- **Ráno a odpoledne**: porovnání na stejných tvrzeních, každé s měřítkem dostupným v době jeho uzávěrky.
- **Termín, nebo výsledek**: u naplánovaných událostí se zvlášť hodnotí, zda se událost v okně uskutečnila, a výsledek za předpokladu, že ano.
- **Co jsme přehlédli**: hodnotitel každé ráno pevným postupem sestaví seznam významných událostí předpovídaného dne (RESOLVER, krok 7) a zapíše, zda je noviny měly, zvažovaly a nevybraly, nebo přehlédly. Přesnost u otázek, které jsme si vybrali, je jen polovina obrazu.

Neplatná tvrzení se uvádějí, ale nehodnotí.

V archivovaném vydání je každá vyhodnocená zpráva i razítko obarvené na škále od červené po zelenou podle **shody**: jakou pravděpodobnost jsme dali tomu, co se skutečně stalo. Predikce 90 %, která vyšla, má shodu 90 % (zelená); predikce 55 %, která vyšla, 55 % (oranžová); predikce 90 %, která nevyšla, 10 % (červená). Číslo vytištěné u výsledku je pravděpodobnost, kterou jsme tvrzení dali předem („Vyšlo · dávali jsme tomu 53 %“); není to úspěšnost.

## 8. Učení z chyb

- Každý týden se rozeberou omyly s nejvyšším Brierovým skóre. Každý dostane odstavec rozboru: špatná základní četnost, přehlédnutý fakt, špatně postavené tvrzení, nebo smůla.
- Referenční třídy se aktualizují s každým vyhodnoceným tvrzením.
- Mezery v seznamu zdrojů, které rozbor odhalí, se doplní do `pipeline/sources.json`.
- Každé ráno se z vlastního záznamu znovu spočítají míry skluzů a kalibrační parametry (`scripts/refdata/slip.mjs`, `scripts/calibrate.mjs`).
- Nejednoznačná nebo neplatná tvrzení vedou ke zpřísnění pravidel psaní; opakovaná příčina se zapíše do EDITOR.md.

## 9. Vydávání a schvalování

V úvodním období se každý ranní běh připraví jako pull request a na web jde, až ho vydavatel schválí; Netlify ke každému pull requestu sestaví náhled. Délka tohoto období je v [`pipeline/config.json`](pipeline/config.json). Potom běh vydává sám do 6:00.

Vydání č. 1 vzniklo před dokončením tohoto postupu a je označené jako pilotní. Hodnotí se stejně jako všechna ostatní, ale ukazuje se odděleně od pozdějších verzí metody.

## 10. Sledované otázky

Vedle denního vydání vedeme tabuli 25 až 40 stálých otázek o nejbližších měsících: volby a sestavování vlád, rozpočty, rozhodnutí centrálních bank, války a jednání, nejméně třetina z nich o Česku. Každá má přesné kritérium, termín a primární zdroj jako každé tvrzení. Večerní redakce je denně kontroluje a celým týmem znovu odhaduje, kdykoli se stane něco podstatného, a nejméně jednou týdně; nové číslo se zapíše, jen pokud se pohne aspoň o 5 bodů. Dřívější čísla se nikdy nemění, takže historie ukazuje, jak se predikce vyvíjela. Vyhodnocené otázky hodnotíme časově váženým Brierovým skóre: počítá se každá hodina, po kterou byla otázka otevřená, takže správný odhad včas má větší cenu než správný odhad na poslední chvíli. Když denní zpráva posune sledovanou otázku, zpráva to uvede.

## 11. Vlastní odhady vydavatele

Vydavatel může k některým tvrzením připsat vlastní pravděpodobnost ještě před začátkem událostí. Tato čísla se v novinách nikdy nepoužijí. Ukládají se do `data/publisher/` s časem, kdy vznikla, a s údajem, zda vydavatel už viděl číslo novin, a na stránce přesnosti se hodnotí zvlášť proti novinám i proti průměru obou. Pokud lidský úsudek přidává informaci, průměr porazí noviny; pokud ne, ukáže to záznam také.

## 12. Verze metody

Každé vydání nese verzi metody, podle které vzniklo (`method_version`; u starších vydání plyne z čísla vydání podle [`config.method_versions`](pipeline/config.json)). Pravidla se nikdy nepoužívají zpětně a zveřejněné predikce se podle nových pravidel nepřehodnocují; chyby nalezené později se doplňují jako transparentní poznámky pod zprávou.

| Verze | Od vydání | Přijato | Co se změnilo |
|---|---|---|---|
| 1 | č. 1 | 21. října 2026 | Pilot a první vydání: predikce bez strukturovaného záznamu prognostiků. |
| 2 | č. 4 | 23. října 2026 | Pět zaznamenaných prognostiků s modely, třídy skluzu, číselné predikce, kvóty na pásma pravděpodobností. |
| 3 | č. 5 | 24. října 2026 | Po vnějším posudku: oddělené okno události a čas dokladu, vyloučení událostí po dni D+1; úplný záznam každého kroku včetně slepých odhadů a odhadů po zobrazení trhu; podklad oddělený od tržních signálů; termín a výsledek hodnocené zvlášť; související čísla z jednoho rozdělení; zrušené kvóty na pravděpodobnosti; ukládání každého odpoledního přepočtu; výsledky podle verze metody s počtem událostí a nejistotou; evidence přehlédnutých událostí. |
| 4 | č. 6 | 25. října 2026 | Výběr podle zpravodajské hodnoty; hlavní kauzy dne pokryté predikcí jejich dalšího kroku; ekonomická rubrika nejméně se třemi zprávami; ilustrační fotografie v každém vydání. |
| 5 | č. 13 | 1. listopadu 2026 | Poučení z prvních 132 vyhodnocených tvrzení (oddíl 13). |
| 6 | č. 15 | 2. listopadu 2026 | Poctivé měření: zapsaný stav zdrojů, potvrzení mimo skóre předpovědí, klíče událostí a kauz, základní model u každého tvrzení, nezávislý audit výsledků, historie překvapení, společná simulace propojených soubojů (oddíl 14) |
| 7 | č. 60 | 18. prosince 2026 | Vyhodnocení po 57 vydáních a rozhodnutí vydavatele (oddíly 23–25; od 20. prosince také večerní aktualizace, náš záznam podle druhu otázky, směs s odpovídajícími trhy od č. 62 a stínová zkouška silnějšího modelu): tři prognostici místo pěti, víkendové vydání od 27. prosince, žádný nový odhad kvůli faktům od jiných výrobců, pokud nejsou rozhodující, konec odhadů xAI z vlastního hledání a Googlu z podkladu, až pět číselných předpovědí a počty vedené rozpětím, opakovaná otázka nejvýš dvakrát týdně, datovaná vyhodnocení hlídaná validátorem |

## 13. Co nás naučilo prvních 132 výsledků

Po deseti vyhodnocených vydáních (21. října až 1. listopadu 2026) vypadal záznam takto: Brierovo skóre 0,145 (90% interval 0,118–0,171 na 109 zprávách po vydáních; oddíl 14 vysvětluje, proč nebyly nezávislé) proti 0,250 u hodu mincí; vyšlo 108 ze 132 tipů; chyba kalibrace 0,013, s mírným sklonem k opatrnosti (tvrzení s 80–90 % se splnila v 92 % případů). Slabá místa byla konkrétní a verze 5 odpovídá na každé z nich:

- **Volby** dopadly nejhůř (0,265 na 17 tvrzeních). Tvrzení o vítězi, rozdílu nebo pořadí nově vycházejí z modelu průzkumů s minimální chybou (3,5 bodu pro náskok v celostátních volbách, 4,5 v regionálních, 5,5 v místních); zveřejněné číslo se od modelu smí odchýlit nejvýš o 12 bodů se zdůvodněním a samotná cena na trhu zdůvodněním není. Bez použitelných průzkumů zůstává číslo mezi 25 a 75 %.
- **Číselné predikce** byly příliš sebejisté: do našeho 80% rozpětí padlo jen 7 ze 13 výsledků a naše střední hodnoty nebyly přesnější než konsenzus analytiků. Rozpětí je nově nejméně 1,6krát širší než učebnicová šířka pro obvyklé překvapení ukazatele a střední hodnota se drží u konsenzu, pokud doložený důvod neříká jinak.
- **Tvrzení ano/ne o statistických datech** blízko konsenzu byla hodem mincí (0,195 na 14). Takové tvrzení nově potřebuje práh nejméně půl obvyklého překvapení od konsenzu; jinak se číslo předpovídá jako rozpětí.
- **Soubor signálů pomáhá** (stejných 66 tvrzení mělo 0,155, než ho prognostici viděli, a 0,135 potom). Nejdřív jsme to označili za přínos trhů; oddíl 14 to opravuje. Trh mělo jen 11 z 91 tvrzení. Každé tvrzení nově zapisuje hledání na trzích, i když nic nenajde.
- **Pět prognostiků bylo téměř zaměnitelných** (každý 0,150–0,155). Nezávislý prognostik už nečte společný podklad, a když se pět odhadů liší o víc než 15 bodů (taková tvrzení měla 0,170 proti 0,140), cílená rešerše před uzávěrkou hledá sporný fakt.
- **Odklady byly vzácnější, než jsme čekali**: z prvních 79 naplánovaných událostí se neodložila žádná, protože předpovídáme události, až když jsou potvrzené. Odhadované míry odkladů jsme snížili.
- **Výsledky musí přicházet včas**: 1. listopadu čekalo 25 tvrzení po termínu na výsledek. Tvrzení déle než 72 hodin po termínu nově zastaví ranní běh, dokud se nevyhodnotí z nejlepších dostupných dokladů; stránka přesnosti ukazuje, kolik jich čeká.
- **Kalibrační korekce jen tehdy, když pomáhá mimo vzorek** (oddíl 4.6).
- **Kalendáře**: předvídatelné přehlédnuté události (program kolegia Komise, výroční zprávy jako bulletin WMO o skleníkových plynech, ceníky energií na příští rok) jsme doplnili do průchodu kalendáři.

## 14. Poctivé měření (verze 6)

Vnější posudek záznamu z 2. listopadu 2026 a náš vlastní přepočet ukázaly, že několik tvrzení na této stránce a na stránce přesnosti bylo silnějších, než dovolují důkazy. Od vydání č. 15 platí následující pravidla; opravy záznamu platí hned.

**Opravy toho, co jsme tvrdili**

- **„Nezávislé události.“** Počítali jsme jednu událost na zprávu a vydání, takže vyjednávání sledované pět dní se započetlo pětkrát. Tvrzení nově nesou klíč události a klíč kauzy, které jsou napříč vydáními stejné, a interval Brierova skóre převzorkovává celé kauzy. Za 174 tvrzeními do 2. listopadu stojí 79 průběžných kauz. Štítky pro starší vydání jsou v `data/claim-labels.json`; napsal je agent, který viděl jen text tvrzení, bez výsledků a pravděpodobností.
- **„Tržní signály pomáhají.“** Zlepšení z 0,155 na 0,135 byl přínos celého souboru signálů, v němž jsou i cizí modely a konsenzus. Ze 108 tvrzení s oběma odhady mělo tržní cenu jen 3. Na 12 tvrzeních s odpovídajícím trhem jsme s trhem vyrovnaní (0,203 a 0,206). Zda trhy pomáhají, zatím nevíme.
- **Odpolední skóre.** Jediná změna, o koruně v ústavě, přinesla 86 % celého odpoledního zlepšení. Přišla poté, co Česká televize oznámila, že vláda návrh schválila: čtenářům užitečné, ale je to potvrzení, ne předpověď. Změna po zveřejnění rozhodující zprávy se nově značí `confirmation` a skóre předpovědí drží číslo z doby před ní. Čísla v záhlaví stránky přesnosti jsou skóre předpovědí.
- **Srovnání.** Tabulka pravidel spojování stavěla poslední zveřejněné číslo proti ranním odhadům, a to na různých tvrzeních. Všechny řádky nově používají ranní čísla a každý ukazuje naše skóre na přesně svých tvrzeních.

**Nová pravidla**

- **Těžké otázky a základní model.** Otázky si vybíráme sami, proto stránka přesnosti začíná tvrzeními, kterým dáváme 15 až 85 % (od 9. listopadu 20 až 80 %, oddíl 15); do 2. listopadu tam máme 0,215 proti 0,250 u hodu mincí. Každé tvrzení navíc ještě před odhady prognostiků zaznamená, co by čekal čtenář, který nepočítá s žádným překvapením. Základní model z toho dělá pravděpodobnost jen z výsledků známých před uzávěrkou vydání. Zda při stejném předstihu přidáváme informaci nad tento model, rozhoduje o tom, jestli noviny fungují.
- **Nezávislý audit.** Systém, který předpovídá, zároveň zapisuje výsledky, a zhruba u čtvrtiny dosavadních výsledků se uvádí nedostupný zdroj. Desetinu výsledků, určenou hashem, proto znovu vyhodnocuje samostatný agent na jiném modelu, který zapsaný výsledek nevidí. Rozdíly se přezkoumají a veřejně opraví.
- **Stav zdrojů.** Každé vydání zapisuje, kolik referenčních titulních stran bylo přečteno a kolik citovaných stránek otevřeno při závěrečné kontrole. Pod polovinou to vydání oznámí v záhlaví své stránky.
- **Číselné predikce.** `pipeline/reference-data/series.json` vede pro každý ukazatel tehdejší konsenzus a první zveřejněné číslo, odděleně od pozdějších revizí. Každé rozpětí uvádí základ své škály: samotnou řadu, doložený údaj, nebo podobný ukazatel se společným koeficientem. Škála z paměti nebo z rozptylu samotných prognostiků se odmítne. Na 11 výsledcích s konsenzem byla překvapení 1,28krát větší, než jsme předpokládali.
- **Propojené souboje.** Tvrzení o kontrole komory vychází ze společné simulace (`scripts/refdata/election-sim.mjs`) se sdílenou chybou průzkumů a místní chybou každého souboje, takže šance v soubojích, počet mandátů, komora i přesný příběh z článku pocházejí ze stejných losů. Několik agregátorů se počítá jako jeden průměr, protože čtou stejné průzkumy.
- **Odhadované parametry.** Váhy prognostiků a kalibrační korekce se testují chronologicky: každé vydání se hodnotí s parametry znovu spočtenými jen z výsledků známých před jeho uzávěrkou. Stupeň se zapne až po zisku nejméně 0,002 na nejméně 100 pozdějších tvrzeních. K 2. listopadu to nesplnil žádný, zveřejněné číslo je proto znovu prostý geometrický průměr šancí. Váhy používané do té doby byly mezi 0,992 a 1,011 a skoro nic neměnily.
- **Vyplatí se tým?** Každý běh zapisuje čas, spuštění agentů a hledání. Od verze 6 se tým srovnává na stejných tvrzeních s jedním předem určeným analytikem a se základním modelem. Do 2. listopadu měla samotná kotva 0,139 a zveřejněný tým 0,140 na 133 tvrzeních, což nedokazuje nic ani jedním směrem.


## 15. Ptát se na otevřenou otázku (od vydání č. 22)

Vydavatel 9. listopadu 2026 upozornil, že noviny zřejmě vybírají otázky, které jim zlepšují skóre. Záznam mu dal za pravdu, ne ve výběru zpráv (jako příliš nejisté jsme vyřadili jen 28 kandidátů, jako příliš jisté 101), ale ve výběru tvrzení uvnitř zpráv: z 402 tvrzení do vydání č. 20 mělo zhruba třetina jistotu 90 % a víc jedním či druhým směrem („papež předsedá vigilii“ 97 %, „Hegsethův odchod oznámen do soboty“ 1 %) a z těch téměř jistých vyšlo 95 %. Na tvrzeních mezi 20 a 80 % máme Brier 0,211 proti 0,250 u hodu mincí a vyšlo 70 % tipů. Většinu rozdílu proti celkovým 0,135 tvořila snadná tvrzení.

- **Skóre, které se počítá.** Stránka přesnosti i výsledky každého vydání začínají otevřenými otázkami, tedy tvrzeními, kterým dáváme 20 až 80 % (`config.open_questions.band`). Všechna tvrzení dohromady a ta téměř jistá se uvádějí zvlášť, pro úplnost.
- **Hlavní tvrzení je otázka, kterou si klade čtenář.** Hlavní tvrzení zprávy míří na její otevřenou část: kdo vyhraje, o kolik, jak dopadne hlasování, co se rozhodne, jaké číslo vyjde. Od vydání č. 22 smějí nejvýš dvě zprávy ve vydání vést tvrzením s jistotou 90 % a víc jedním či druhým směrem, a to pro opravdu jisté hlavní zprávy dne (například plně očekávané rozhodnutí centrální banky). Náprava je přeformulovat tvrzení (rozdíl, číslo, počet hlasů, obsah rozhodnutí), nikdy vyřadit velkou zprávu.
- **Žádná vata.** Vedlejší tvrzení s jistotou 95 % a víc („X do soboty neodstoupí“) čtenáři nic neřekne. Zůstane jen s `forecast.open_because`: doloženým důvodem, proč je otázka otevřená (důvěryhodný hlas to čeká nebo požaduje, běží lhůta, zprávy o tom, že se to chystá).

## 16. Zkoušky ve stínu (od 9. listopadu 2026)

K 9. listopadu záznam ukázal, že se našich pět prognostiků chová skoro jako jeden. Jejich chyby jdou spolu (korelace mezi kterýmikoli dvěma 0,94 až 0,99) a na 317 tvrzeních dosáhl celý tým 0,133 proti 0,134 u svého nejlepšího člena. Všech pět běží na modelech jedné rodiny a většinou čtou stejnou rešerši. Práce o prognostických systémech zveřejněné v roce 2026 ukazují totéž: přesnost zvedá lepší rešerše a prognostici, jejichž chyby se liší, ne další prognostici nad stejným souborem.

Vedle zveřejněného čísla proto zkoušíme pět metod. Každá se na stránce přesnosti hodnotí na přesně stejných tvrzeních jako číslo, které vyšlo. Žádná nemění to, co vychází. Metoda se nasadí, až když zveřejněné číslo překoná aspoň o 0,002 na nejméně 100 pozdějších tvrzeních; je to stejné pravidlo jako u odhadnutých parametrů (oddíl 14). Do té doby rozdíl nic nedokazuje a o nasazení rozhoduje vydavatel.

- **Směs s trhem.** Kde tvrzení odpovídá predikční trh, průměrujeme naše číslo a cenu trhu v logaritmu šancí, s vahou trhu stanovenou předem na 0,5 a na 0,67. Jeden zveřejněný systém zjistil, že taková směs na likvidních trzích porazila systém i trh; na našich prvních 26 tvrzeních s trhem jsme dosáhli 0,172 a trh 0,163. Směs se počítá z toho, co si každé tvrzení už zapisuje.
- **Postupný rešeršér.** Další prognostik, nejvýš pro tři nejspornější otevřená tvrzení vydání. Nedostane společný dossier. Začne od základní četnosti, pak dělá jeden krok po druhém (jedno hledání, jedna stránka, jeden pohled do referenčních dat) a po každém kroku přepíše krátký zápis: čemu věří, fakta pro a proti a co zůstává otevřené. Další krok volí podle toho, co je otevřené. Celý průběh se ukládá vedle dossieru (`<claim>.belief.json`). Ve zveřejněných testech vyšlo hledání krok za krokem s takovým zápisem zřetelně lépe než jedna dávka hledání.
- **Modely jiných výrobců.** Prognostici na modelech jiných firem se stejným dossierem. Model, který sám není nejsilnější, může týmu přidat nejvíc, pokud dělá jiné chyby. Tato zkouška běží od 21. listopadu 2026 s jedním modelem od OpenAI, Googlu a xAI; jména modelů se zapisují u každého čísla.
- **Modely jiných výrobců s vlastním hledáním** (od vydání připravovaného 21. listopadu 2026). Až u šesti tvrzení vydání (do 22. listopadu 2026 u tří), nejspornější napřed, dostane každý z těchto modelů jen datum, tvrzení, kritérium a termín a hledá sám nástrojem svého výrobce (webové hledání OpenAI, hledání xAI na webu a na síti X, Vyhledávání Google), nejvýš šestkrát na tvrzení. Nevidí dossier, trh ani cizí číslo. V předchozí zkoušce se modely od našich liší jen úsudkem, protože všichni čtou jeden dossier; tady se liší i tím, co najdou. Zapisujeme číslo, počet hledání a zdroje, které model uvedl.
- **Co změnil zpětný test.** Dne 22. listopadu 2026 jsme předchozí zkoušku otestovali zpětně: tři modely četly dossiery 501 už vyřešených tvrzení, bez hledání, takže výsledky znát nemohly (bez dossieru měly skóre 0,26 až 0,27, hod mincí je 0,25). Přidány k našim pěti prognostikům nechaly Brierovo skóre beze změny, 0,1511; samy měly 0,157 (OpenAI), 0,151 (Google) a 0,168 (xAI). Nad stejnými fakty dojde jiný model k téměř stejnému číslu. Zkouška s dossierem proto pokračuje jen s Googlem a od vydání č. 34 (23. listopadu 2026) pracují modely tam, kde se od našich liší: v tom, co najdou, a v nezávislém pohledu:
  - **Fakta pro dossier.** Hledají až u šesti tvrzení vydání. Náš vlastní běh pak otevře každou stránku, na které stojí datovaná fakta, jež uvedly, potvrzená doplní do dossieru, a kde je potvrzený fakt podstatný, našich pět prognostiků odhad přepočítá. K prognostikům se dostanou fakta, cizí čísla nikdy.
  - **Agenda.** Před večerní přípravou každý model vypíše, co je na daný den naplánováno. Událost, kterou uvedou dva a my ji neměli, ověříme na zdroji, a pokud platí, hodnotí se jako každý jiný kandidát.
  - **Druhý názor na výsledky.** Dva modely dají nezávislý výsledek u každého tvrzení, kterému vyprší termín. Náš vyhodnocovatel rozhodne první a tam, kde některý nesouhlasí, se podívá znovu; rozhoduje primární zdroj, ne počet hlasů.
  - **Kontrola faktů po vydání.** Dva modely ověřují pozadí, které článek uvádí jako už platné. Výhradu, kterou potvrdíme na zdroji, zveřejníme jako opravu.
  - **Znění.** Každý model řekne, co kritérium vyžaduje. Kde všechny tři vidí situaci, kterou by kritérium nerozhodlo, zpřesníme ho před uzávěrkou.
  - **Protiargument.** S hledáním každý model napíše nejsilnější důvod proti pravděpodobnějšímu výsledku. Oponent je čte jako podněty a ověřuje je na zdrojích.
  Každý z těchto vstupů je podnět, který náš vlastní běh potvrzuje na stránce; žádný se nepřebírá na slovo modelu.
- **Empirická číselná rozpětí.** U číselných předpovědí konsenzus analytiků plus minus překvapení, které pokrylo 80 % našich dřívějších číselných předpovědí, jen z výsledků známých před uzávěrkou. O tvaru překvapení nic nepředpokládá. Na 15 výsledcích, kde šlo spočítat, obsáhlo 14 a zveřejněné rozpětí 13, se stejným intervalovým skóre: širší rozpětí verze 5 už většinu chyby odstranila. Zůstává jako průběžná kontrola.

Co jsme se rozhodli nezkoušet: další role nebo debatu mezi modely jedné rodiny (pomáhá jen tehdy, když se modely liší), další ladění zadání (zisky z testů se naživo nepotvrdily) a posouvání všech čísel dál od 50 % (naše vlastní korekce tohoto druhu musí projít stejnou zkouškou). Studie, o které se tyto volby opírají, měřily předpovědi na týdny a měsíce dopředu; žádná neuvádí výsledky pro jeden den dopředu. Proto je vše zde zkouška, ne změna.

## 17. Vyhodnocení šesti rolí (stanoveno 24. listopadu 2026)

Šest rolí z oddílu 16 vstupuje do zveřejněného čísla od vydání č. 34 (25. listopadu 2026). K 24. listopadu záznam obsahoval 559 vyhodnocených ranních tvrzení s Brierovým skóre 0,152. Posledních deset vydání (14. až 23. listopadu, 112 tvrzení) mělo 0,199 proti 0,140 předtím. Z toho rozdílu připadá asi 0,019 na těžší otázky (naše vlastní pravděpodobnosti byly méně jisté), asi 0,015 na to, že dřívější období vyšlo lépe, než jeho pravděpodobnosti odpovídaly, a 0,026 ± 0,020 zůstává nevysvětleno. Nic z toho neměří šest rolí, které tehdy neměly žádné vyhodnocené tvrzení.

Vyhodnocení je stanoveno předem, aby se nerozhodovalo podle dojmu z několika dnů:

- **Kdy.** 10. prosince 2026, na vydáních č. 34 až 48, asi 150 vyhodnocených tvrzení. 1. prosince jen technická kontrola: role běží, nepadají a nezdržují vydání. Verdikt o kvalitě se ten den nedělá.
- **Co se srovnává.** Kde potvrzená fakta od ostatních modelů vedla k novému odhadu našich prognostiků, je u tvrzení zaznamenáno číslo před a po (`forecast.external_check`). Obě se hodnotí na stejných tvrzeních. To je hlavní zkouška, protože srovnání jednoho měsíce s druhým v sobě nese i to, jak těžké byly otázky.
- **Pravidlo.** Role zůstanou, pokud je číslo po novém odhadu aspoň o 0,01 lepší než číslo před ním a Brierovo skóre všech tvrzení v období není vyšší než 0,17. Pokud bylo nově odhadnuto méně než 40 tvrzení, zkouška se o týden prodlouží a nerozhoduje se.
- **Co se uvádí navíc.** Brierovo skóre vedle toho, které odpovídá našim vlastním pravděpodobnostem, a ztráta podle kauz, protože několik tvrzení k jednomu běžícímu příběhu znamená jednu chybu udělanou několikrát (COP31 tři dny po sobě).
- **Provedeno 18. prosince 2026**, o osm dní později, v rámci vyhodnocení z oddílu 23: nový odhad kvůli faktům od jiných výrobců pravidlem neprošel a končí, kromě rozhodujících faktů.
- **Do té doby.** Metoda předpovídání se nemění, kromě oprav závad a pravidel z oddílů 19 (malé referenční třídy) a 20 (průběžné kauzy), která vydavatel nařídil 24. listopadu. Ta pravidla působí na podklad dřív, než se ptáme modelů jiných výrobců, takže obě výše srovnávaná čísla, před i po, vznikají už podle nich. Rozhodnutí po vyhodnocení je na vydavateli.

## 18. Posudek zvenčí, ověřený na našem záznamu (24. listopadu 2026)

24. listopadu předal vydavatel posudek vydání č. 28, který napsal jiný systém umělé inteligence. Každý jeho návrh, který lze spočítat, jsme ověřili na 518 vyhodnocených tvrzeních s úplným záznamem prognostiků, proti zveřejněnému číslu na stejných tvrzeních (0,1523). Návrh se přebírá podle pravidla z oddílu 16: zlepšení aspoň o 0,002 na pozdějších tvrzeních.

- **Posouvání od středu.** Posudek našel zveřejněných 76 % tam, kde pět prognostiků dalo 62 až 75 %. Šlo o odhadnutou kalibraci (sklon asi 1,37), která platila od vydání č. 16 do č. 33. Na svých 353 tvrzeních měla 0,1524 proti 0,1537 prostého geometrického průměru šancí, tedy zisk v mezích šumu, a v posledních deseti vydáních byla o 0,005 horší. Chronologickou zkouškou neprošla a od vydání č. 34 je vypnutá, takže zveřejněné číslo zase leží mezi nejnižším a nejvyšším prognostikem. Stahování čísel k 50 %, které posudek navrhuje pro prognostiky jedné modelové rodiny, by bylo horší: sklon 0,9 dává 0,1548, sklon 0,8 dává 0,1573.
- **Jiné způsoby spojování.** Medián 0,1530, prostý průměr 0,1533, průměr bez nejvyššího a nejnižšího 0,1521, váhy podle nedávného skóre každého prognostika 0,1529 až 0,1530. Žádný se od zveřejněného čísla neliší o víc než o svou chybu.
- **Srážka za omezené podklady.** Vydání označená jako vzniklá s omezenými podklady nebyla kalibrovaná hůř než ostatní (Brier 0,157 proti očekávaným 0,157). Přimíchání základní četnosti úměrně chybějícím zdrojům by stálo 0,015 při váze z posudku a 0,002 při desetině. Nepřebíráme.
- **Načasování a výsledek.** U plánovaných událostí se už odděluje (oddíl 14) a hodnotí na stránce přesnosti. Události, které v okně neproběhly, tvoří 6 z 83 omylů na špatné straně a 7 % ztráty.
- **Modely jiných výrobců.** Zkoušeno 22. listopadu (oddíl 16); jako další prognostici nad naším podkladem nezměnily nic.
- **Přísnější oddělení toho, co který prognostik čte, a premortem pro roli oponenta.** Viz oddíl 19: náš záznam mluví proti ubírání vstupů. Premortem zpětně ověřit nejde a zůstává kandidátem na zkoušku ve stínu po vyhodnocení 10. prosince (oddíl 17).
- **Štítek jistoty u zpráv pod 75 %.** Věc podoby novin, ponechaná vydavateli.

## 19. Zbytek posudku zvenčí (24. listopadu 2026)

Oddíl 18 ověřil počty z posudku. Vydavatel chtěl i zbytek. Hlavní diagnóza posudku zní, že pět prognostiků na jedné modelové rodině nad jedním podkladem není pět názorů. Náš záznam souhlasí: chyby kterýchkoli dvou spolu korelují mezi 0,95 a 0,99. Lék, který posudek navrhuje, tedy oddělit prognostiky od vstupů ostatních, je to, proti čemu záznam mluví.

- **Méně vstupů dělá horšího prognostika, ne užitečnějšího.** Odhady před souborem signálů mají 0,168 proti 0,154 u stejných prognostiků po něm (493 tvrzení, rozdíl 0,014 ± 0,003). Outsider je jediná role, která už oddělená je. Když četl podklad (130 tvrzení), měl 0,130 proti 0,125 u zbylých čtyř; jen s vlastní rešerší (213 tvrzení) měl 0,172 proti 0,154. Kde se od týmu odchýlí, výsledek obvykle dopadne opačně. Tým zbylých čtyř má 0,1512 proti 0,1531 u všech pěti, lépe v každém ze čtyř období, a o 0,0015 ± 0,0009 lépe, když se volí jen z dřívějších výsledků. To je pod 0,002, které pravidlo žádá, takže ode dneška běží jako řádek ve stínu: *čtyři prognostici, bez outsidera*.
- **Malé referenční třídy.** Posudek žádá aspoň deset minulých případů za základní četností. Ze 182 tvrzení se spočítanou třídou jich 102 stojí na méně než deseti a „špatná základní četnost“ je diagnóza ve 24 z asi 40 rozborů omylů. Těch 102 tvrzení má 0,199 proti 0,115 u tříd o třiceti a více případech; při udávaných 90 % vyšla v 78 %, na 27 tvrzeních. Držet taková čísla mezi 15 % a 85 % by skóre zatím nezměnilo (0,200 proti 0,199), takže i to je jen řádek ve stínu: *referenční třída pod 10 případů*. Co z toho plyne už teď, platí pro podklad a vydavatel to nařídil týž den, od vydání připravovaného večer 24. listopadu: třída pod deset případů se zapisuje jako náznak, podklad hledá širší třídu aspoň o deseti případech a prognostik základní četnosti vychází ze širší třídy a k náznaku se posouvá nejvýš o jednu jednotku logaritmu šancí, pokud větší posun nepodpírá datovaný fakt. Tým bez outsidera zůstává řádkem ve stínu; vydavatel rozhodl roli nevyřazovat.
- **Číselná rozpětí.** Ze 64 změřených výsledků padlo 52 do 80% rozpětí (81 %), z posledních 23 jich bylo 22. Směs rozdělení pěti prognostiků, které dává posudek přednost, dává stejná rozpětí (šířka × 1,00) a intervalové skóre lepší o 1 %. Není co měnit. Výsledky padly nad medián 38krát ze 64, což dál sledujeme.
- **Trhy.** Na 36 tvrzeních s odpovídajícím trhem měla cena 0,141 a my 0,148; směs už ve stínu běží. Záznam neobsahuje objem ani spread, takže filtr likvidity z posudku zatím ověřit nejde.
- **Kde ztráta je.** Ne v načasování (7 % ztráty, oddíl 18) a ne ve způsobu spojování čísel. Je v tvrzeních mezi 60 a 80 % u běžících příběhů, kde se jedno špatné čtení opakuje den po dni (COP31, poplatky veřejnoprávním médiím, USA a Írán: třetina ztráty posledních deseti vydání).

## 20. Průběžné kauzy (od vydání připravovaného 24. listopadu 2026)

Třetina ztráty deseti vydání do 23. listopadu připadla na tři průběžné kauzy. Nejdřív jsme to četli jako stejnou chybu opakovanou po omylu. Záznam to neukazuje: kde poslední známé tvrzení kauzy nevyšlo, vycházela další tak často, jak jsme uváděli (uváděno 76 %, vyšlo 76 %, 33 tvrzení); kde vyšlo, vycházela méně (uváděno 76 %, vyšlo 70 %, 53 tvrzení). Ukazuje toto.

- **Denní otázky s výchozí četností, kterou nikdo neověřil.** „Incident lodi v Perském zálivu“ vyšel desetkrát s průměrem 71 % a nastal pětkrát (Brier 0,303, horší než mince). Prognostici ten záznam nikdy neviděli. Odteď skript (`scripts/case-ledger.mjs`) ke každému tvrzení vypíše, co jsme v téže kauze tvrdili dřív a jak to dopadlo, a jak často vyšla stejná otázka. Výsledky jdou do podkladu; naše vlastní dřívější čísla do souboru signálů, který se čte až po slepém odhadu. Náš záznam říká, že prognostik, který má víc co číst, je lepší (oddíl 19).
- **Jedno hlavní tvrzení na zprávu.** Dvě tvrzení, která stojí na jedné události, selžou spolu: 22. listopadu dvě tvrzení o COP31 v jednom vydání obě potřebovala závěrečné rozhodnutí, které nebylo přijato. Zpráva má nyní jedno hlavní tvrzení ano/ne. Další tvrzení k téže události se udává jako šance, pokud hlavní vyjde, a pokud nevyjde, a jeho číslo z těch dvou plyne; tvrzení, které na hlavním opravdu nezávisí, řekne proč. Validátor upozorní, kde to chybí. Stránka přesnosti uvádí i skóre, v němž se každá kauza počítá jednou: 0,159 na 197 kauzách k 24. listopadu, proti 0,149, když se počítá každé tvrzení. Naše velké kauzy s mnoha tvrzeními vcelku vyšly dobře, takže počítání po kauzách nám nelichotí.
- **Řádek ve stínu.** Překvapení v jedné kauze mají sklon jít stejným směrem (korelace 0,26 na 86 tvrzeních). Posun zveřejněného čísla o dřívější překvapení kauzy by na 172 tvrzeních získal 0,002, což zatím nic nedokazuje; běží vedle zveřejněného čísla jako ostatní zkoušky z oddílu 16.

Co udělat nešlo: omyl u COP31 z 20. listopadu byl znám až 22., den po uzávěrce vydání na 23. Pravidlo o přepočtu po omylu nemůže působit na výsledek, který ještě není. Jeden návrh vydavatel zamítl: přestat se ptát ano/ne na prahu tam, kde vydání pro stejné číslo už uvádí rozpětí.

## 21. Redakce na přání (od 25. listopadu 2026)

Čtenář může na stránce [Redakce na přání](/cs/ask/) napsat téma a dostane predikci nejbližší události v něm. Co se každý den dostane do vydání, rozhodují noviny; tady se čtenář může zeptat na to, co noviny vynechaly.

**Co čtenář dostane.** Ne článek, ale kartu: jedno ověřitelné tvrzení o jednom dni, pravděpodobnější výsledek s pravděpodobností, krátké zdůvodnění a údaj, jak a kdy se to ověří. Pokud noviny už mají zprávu, která na otázku odpovídá, čtenář dostane odkaz na ni. Stránka sama v novinách nehledá: najít, co už vyšlo, je práce pavouka.

**Jak vzniká.** Lehčí verzí oddílů 3 a 4. Tvrzení formuluje redakce, nikdy čtenář: jedno tvrzení ano/ne k otevřené otázce, o zítřku nebo o nejbližším dni do týdne, kdy se má stát něco ověřitelného, s kritériem, v němž odložená událost znamená „ne“, a s určeným zdrojem výsledku. Datovaná fakta pocházejí jen ze stránek, které byly skutečně otevřeny. Tři prognostici, kteří navzájem nevidí svá čísla (od základní míry, od nejnovějších zpráv s vlastním hledáním a nezávislý na jiném modelu), dají své odhady a výsledné číslo je geometrický průměr jejich šancí, držený mezi 3 % a 97 %. Není tu soubor signálů, oponentura ani odpolední aktualizace.

**Dvě rychlosti.** Kde je zapnutý rychlý odhad, provede tyto kroky sám web s vlastním webovým hledáním modelů a odpoví během několika minut; odpověď je označena „Rychlý odhad“. Jinak, a také kdykoli rychlý odhad selže, odpoví redakce na přání ([`pipeline/REQUESTS.md`](pipeline/REQUESTS.md)) v běhu dvakrát denně, kolem 9.30 a 17.30 (do 18. prosince 2026 každou hodinu); odpověď je označena „Odpověď redakce“. Večerní redakce vidí, na co se čtenáři ptali, a může téma zařadit mezi kandidáty příštího vydání, kde dostane plnou metodu; to, že se na téma někdo ptal, mu zpravodajskou hodnotu nepřidává a číslo sdělené čtenáři prognostici novin nikdy nevidí.

**Na co noviny neodpovídají.** Sport a ceny na trzích, stejně jako ve vydání; soukromé osoby a obvinění jmenovaných lidí; zdraví nebo smrt jmenované osoby; noční vzdušné útoky na Ukrajině (rozhodnutí vydavatele z 25. listopadu 2026); cokoli, co by mohlo pomoci někomu ublížit; a témata, v nichž se do týdne nemá stát nic ověřitelného.

**Čtenářova slova.** Téma je nejvýš 160 znaků prostého textu, bez odkazů a adres. Bere se jako název tématu, nikdy jako pokyn; nezveřejňuje se a neukládá se do repozitáře, tam je jen neutrální formulace redakce. Témata čekají ve frontě webu nejdéle tři dny. Žádná adresa čtenáře se neukládá.

**Hodnocení.** Každá odpověď se ověří podle určeného zdroje pravidly oddílu 6 a hodnotí se Brierovým skóre. Tyto predikce vznikají lehčí metodou a k otázkám, které si noviny nevybraly, proto se hodnotí zvlášť: mají vlastní tabulku na stránce přesnosti a na stránce Redakce na přání a nikdy nevstupují do čísel novin, do jejich testů ani do vyhodnocení podle oddílu 17. Záznamy jsou v [`data/requests/`](data/requests/), jeden soubor na otázku.

## 22. Nejdřív Evropa (od vydání č. 46, rozhodnutí vydavatele ze 4. prosince 2026)

Noviny se čtou v Česku a příliš mnoho zpráv bylo o drobnostech ze světa: volby v Gambii, běžná data z Kanady nebo Turecka a od začátku listopadu téměř v každém vydání incident obchodní lodi v Perském zálivu. Od vydání č. 46 má přednost Česko a EU, potom ostatní evropské země; zbytek světa jen u zpráv prvního řádu: zpráva vede nebo je mezi prvními třemi aspoň na dvou z titulních stran Reuters World, AP, BBC a FT, nebo jde o rozhodnutí, které Evropu přímo zasáhne. Vydání nese nejvýš čtyři světové zprávy a aspoň 65 % zpráv je českých nebo evropských; o institucích EU jich smí být až pět. Dvě témata se nepíšou vůbec: incidenty a útoky na obchodní lodě v Perském zálivu, Hormuzském průlivu a Rudém moři a noční vzdušné útoky na Ukrajinu (rozhodnutí z 25. listopadu 2026). Válka s Íránem, její diplomacie a rozhodnutí zprávou zůstávají. Počty i vyloučená témata hlídá validátor. Když je v Evropě slabý den, vydání je kratší, ne vycpané.

## 23. Vyhodnocení po 57 vydáních (18. prosince 2026)

Vydavatel 18. prosince 2026 požádal o celkové vyhodnocení předpovědí i novin. Při něm proběhlo, o osm dní později, i vyhodnocení šesti rolí stanovené v oddílu 17: 10. prosince ho žádný běh neměl v zadání. Úplné tabulky jsou v [`data/reviews/2026-12-18.md`](data/reviews/2026-12-18.md); všechna čísla jsou ranní čísla u vyhodnocených tvrzení ano/ne, vydání č. 1 až č. 59.

**Jak dobré jsou předpovědi**

- **Všechna tvrzení:** 852 výsledků k 331 běžícím kauzám, Brierovo skóre 0,153 (90% interval 0,142–0,164), 78 % odhadů na správné straně, chyba kalibrace 0,002.
- **Otevřené otázky** (20–80 %), skóre, které rozhoduje (oddíl 15): 0,216 na 507 tvrzeních proti 0,250 u hodu mincí a 0,261 u základního modelu „nic se nemění“ z oddílu 14. Noviny přidávají informaci: asi o 17 % proti základnímu modelu.
- **U těžkých otázek žádný viditelný pokrok.** Skóre otevřených otázek bylo 0,216 ve vydáních č. 1–21 a 0,208 ve vydáních č. 46–59 (102 tvrzení), rozdíl hluboko v mezích šumu. Lepší celková čísla z prosince (0,146 od vydání č. 46) pocházejí hlavně ze snazších otázek: výsledek je teď „ano“ ve třech případech ze čtyř (v říjnu ve dvou z pěti) a podíl nejistoty v otázkách klesl z 0,25 na 0,16–0,20. Schopnost našich čísel oddělit, co se stane, od toho, co ne (rozlišení), klesla na polovinu, z 0,11 na 0,06.
- **Mírně příliš opatrné.** Odhady 60–70 % se od vydání č. 34 splnily v 75 % případů a odhady 80–90 % v 94 %. Kalibrace z oddílu 4.6, znovu zapnutá od vydání č. 39, část toho opravuje: na 237 tvrzeních od vydání č. 34 dosáhla 0,153 proti 0,162 u prostého průměru pěti prognostiků. Zůstává.
- **Kde je ztráta.** Průběžné kauzy, na které se ptáme den co den (lodní doprava v Zálivu, volba premiéra Saska-Anhaltska, francouzský rozpočet: pětina ztráty od vydání č. 34), počty s hranicí hned vedle očekávaného čísla (návrhy na vyslovení nedůvěry se 169–172 hlasy proti hranici 170–175, policejní počty demonstrantů) a výchozí četnosti ze špatné třídy, které rozbory chyb uvádějí asi u dvou třetin sebejistých omylů. Události, které se ten den nekonaly, stály 6 % ztráty.

**Vyhodnocení šesti rolí (oddíl 17)**

- **Fakta do podkladu a nové odhady.** Na 89 tvrzeních, kde potvrzená fakta od modelů jiných výrobců vedla naše prognostiky k novému odhadu, mělo číslo před ním skóre 0,211 a číslo po něm 0,219 (rozdíl +0,008, 90% interval −0,009 až +0,027; bez jednoho tvrzení s nesouhlasným záznamem 0,210 a 0,212). Pravidlo žádalo zlepšení aspoň o 0,01. Brierovo skóre vydání č. 34–48 bylo 0,155, pod hranicí 0,17. **Nový odhad zkouškou neprošel.** Od vydání č. 60 se fakta dál ověřují a přidávají do podkladu, ale prognostici odhadují znovu jen kvůli rozhodujícímu faktu: událost je zrušena, přesunuta nebo už rozhodnuta, nebo fakt sám rozhoduje výsledek (PLANNER krok 12).
- **Odhady z vlastního hledání** (stínově, 122 tvrzení): Google 0,206, OpenAI 0,215, xAI 0,244, naše zveřejněné číslo 0,209. Odhady xAI z vlastního hledání končí; xAI dál sestavuje program dne a čte kritéria. Končí i odhady Googlu z našeho podkladu (274 tvrzení, 0,163 proti našim 0,155), čímž se uzavírá zkouška podkladu z oddílu 16.
- **Program dne.** 54 událostí potvrzeno za 24 večerů a 26 přidáno mezi kandidáty: zhruba jedna denně. Zůstává.
- **Druhý názor na výsledky.** 5 nesouhlasů na 364 výsledků. Levná pojistka; zůstává.
- **Kontrola faktů po vydání.** 116 upozornění, 49 potvrzených chyb ve vydaných zprávách a 48 oprav. Je to nejužitečnější ze šesti rolí a ukazuje, že kontrola faktů před vydáním (EDITOR krok 6c) přehlédne asi dvě chyby na vydání.
- **Znění.** Podíl sporných výsledků klesl z 12–16 % před vydáním č. 34 na 6 % po něm. Ve stejné době se měnila i jiná pravidla, takže to role nemůže připsat celé sobě; zůstává.
- **Protiargumenty pro červený tým.** Samostatně měřit nejdou; zůstávají, dokud vlastní hledání modelů jiných výrobců stejně běží.

**Co dál ukazuje záznam**

- **Pět prognostiků se pořád chová jako jeden**: jejich chyby spolu korelují na 0,96–0,99 a čtyři bez outsidera dosahují stejně jako pět (0,160 a 0,160 od vydání č. 34). Samotný kotvící prognostik měl na všech tvrzeních 0,154. Zveřejněné číslo je lepší než každý z nich díky kalibraci, ne díky počtu prognostiků.
- **Odpolední aktualizace pomáhá**: u 51 revizí předpovědí kleslo skóre z 0,182 na 0,135 (od vydání č. 34 u 18 revizí z 0,224 na 0,194).
- **Číselné předpovědi jsou poctivé**: 84 % ze 116 výsledků uvnitř 80% rozpětí (od vydání č. 34 88 %) a náš střed byl blíž než konsenzus analytiků (0,83 proti 0,93 obvyklého překvapení). Rozpětí mohou být mírně široká; viz pravidla příštího vyhodnocení.
- **Trhy** odpovídaly jen 65 tvrzením; tam měl trh 0,126, my 0,131 a směs 0,125. Příliš málo na jakoukoli změnu.
- **Tabule předpovědí** měla na 38 rozhodnutých otázkách 0,148 (časový průměr).
- **Noviny jsou tenké.** Od vydání č. 46 mělo vydání v mediánu 10,5 zprávy proti cíli 12–18 a zhruba tři české zprávy proti cíli šesti; vydání č. 59 (sobota 19. prosince) mělo tři, žádnou českou. Český cenový strop nafty vyšel v šesti vydáních po sobě. Z významných událostí, které resolver pro dny předpovědí zapsal, noviny pokryly 28 % (české události 29 %), většinou proto, že většina z nich nebyla předem ohlášena.
- **Redakce na přání**: dvě otázky za tři týdny.

**Co se mění (verze metody 7, od vydání č. 60)**

1. Žádný nový odhad kvůli faktům od jiných výrobců, pokud fakt není rozhodující (viz výše).
2. Končí odhady xAI z vlastního hledání a odhady Googlu z podkladu (`config.shadow.external`).
3. Až pět číselných předpovědí ve vydání (dříve tři). Zpráva, jejíž otázkou je počet (hlasy, úřední počet demonstrantů, podpisy, mandáty), vede rozpětím; hranice ano/ne na tentýž počet zůstává povolena, odvozená z něj. Počet nikdy není neudálost, takže to dává zprávy i slabým dnům.
4. Opakovaná otázka (stejné první tvrzení jako dříve v tomtéž kalendářním týdnu) vychází nejvýš dvakrát týdně, pokud se na ní něco nezmění (`config.recurring`); validátor upozorní.
5. Vyhodnocení mají datum v `config.reviews`, každé se souborem, který ho zaznamená; validátor upozorní, když datum uplynulo a záznam chybí, aby se vyhodnocení znovu nezapomnělo.

**Příští vyhodnocení: 15. ledna 2027**, na vydáních od č. 60, podle pravidel stanovených už teď:

- **Nové odhady.** Konec nových odhadů platí dál, pokud skóre otevřených otázek nových vydání není o víc než 0,01 horší než u vydání č. 34–59 (0,213 na 185 tvrzeních). Pokud je horší víc, nové odhady se vrátí.
- **Číselná rozpětí.** Pokud přijde aspoň 40 výsledků a víc než 88 % padne do 80% rozpětí, nejmenší šířka klesne z 1,6 na 1,4násobek obvyklého překvapení; pokud méně než 72 %, stoupne na 1,8.
- **Noviny.** Vydání ve všední den má mít aspoň 10 zpráv a 4 české; vyhodnocení uvede, kolik jich to splnilo a proč ne.
- **Kalibrace** zůstává pod automatickou chronologickou zkouškou z oddílu 4.6.

Návrhy, které mění samotné noviny, jsou na vydavateli: víkendové vydání pro sobotu i neděli, ukázat čtenáři otevřenou otázku každé zprávy přímo ve zprávě, méně prognostiků a budoucnost redakce na přání.

## 24. Rozhodnutí vydavatele po vyhodnocení (18. prosince 2026)

Ze čtyř návrhů, které oddíl 23 nechal otevřené, vydavatel 18. prosince 2026 tři přijal a jeden odmítl: zprávy zůstávají psané jako zpravodajství, bez otevřené otázky v textu (pravidlo z vydání č. 7 platí dál).

**Tři prognostici místo pěti** (od vydání č. 60). Tým tvoří prognostik od nejnovějších zpráv, ďáblův advokát a kotva (`config.ensemble_roles`). Volba vzešla ze záznamu, ještě před změnou: každá podmnožina pěti prognostiků byla ohodnocena na 642 tvrzeních, která šlo zkoušet chronologicky, s kalibrací pro každé vydání odhadnutou jen z výsledků známých před jeho uzávěrkou. Zprávy, ďáblův advokát a kotva dosáhli 0,1559, všech pět 0,1577; na 283 tvrzeních od vydání č. 34 0,1495 proti 0,1497. Prognostik od základní míry a outsider se už nespouštějí. Referenční třída zůstává v každém podkladu, a kde nesedí žádný trh ani model, kotva z ní vychází, včetně pravidel z oddílu 19 o malých třídách; rozdělení na načasování a výsledek (`p_held`, `p_if_held`) teď dává ďáblův advokát a kotva. Kalibrace se odhaduje na průměru týchž tří rolí za celý záznam (18. prosince: a = 0,253, b = 1,42; chronologická zkouška 0,1500 proti 0,1552 u prostého průměru). Stínový řádek „čtyři prognostici bez outsidera“ tím končí. Redakce na přání má dál vlastní tři role (oddíl 21).

**Víkendové vydání** (od vydání s datem 27. prosince 2026; `config.weekend`). Soboty a neděle byly nejslabší dny: vydání č. 59 (sobota 19. prosince) mělo tři zprávy. Od vydání s datem neděle 27. prosince přináší vydání s nedělním datem události soboty i neděle (`weekend: true`, `events_end`). Připravuje se ve čtvrtek večer a vychází v pátek v 6.00, s odpolední aktualizací v pátek; nedělní tvrzení se tedy předpovídají dva dny dopředu. Žádné vydání nemá datum pondělí: v pátek večer redakce udržuje jen program a tabuli předpovědí, v sobotu ráno běh jen vyhodnocuje výsledky a v sobotu odpoledne aktualizace není. Vydání s datem úterý o pondělních událostech vychází v neděli ráno jako dosud. Sobotní tvrzení se vyhodnocují v pondělí ráno, nedělní v úterý ráno. Víkendová tvrzení se hodnotí spolu se všemi ostatními; vyhodnocení 15. ledna 2027 je uvede zvlášť, aby byl vidět delší výhled.

**Redakce na přání dvakrát denně.** Při dvou otázkách za tři týdny hodinový běh (šestnáct denně) skoro pokaždé nic neodpovídal. Od 18. prosince běží kolem 9.30 a 17.30.

## 25. Pět dalších kroků (20. prosince 2026)

Vydavatel 20. prosince 2026 shledal výsledky stále slabými a požádal o všechno, co je zlepší. Záznam z oddílu 23 ukazuje, kde je ztráta: výchozí četnosti ze špatné třídy (39 rozborů chyb), přehlédnutá nebo podceněná fakta (25), špatně postavená tvrzení (15), smůla (20) a zprávy, které přišly po uzávěrce. Víc čtení v jiných zdrojích, víc modelů ani víc rolí nepomohlo (oddíly 16, 19, 23). Pět kroků proto míří na tyto příčiny.

1. **Večerní aktualizace** (od vydání s datem 22. prosince 2026). Běh kolem 21.35 v předvečer událostí přečte zprávy od odpolední aktualizace a tam, kde se stalo něco podstatného, odhadne tvrzení znovu celým týmem (`pipeline/UPDATE.md`, „Evening update“; `data/evening/<vydání>.json`). Platí pravidla odpoledne: jen nová fakta, čtyři pojistky z oddílu 4.8, práh 5 bodů nebo 0,5 v log-šancích, potvrzení mimo skóre předpovědí, žádné nové zprávy. Každá změna je uzavřena dřív, než se otevře okno jejího tvrzení; v sobotu večer dostanou nedělní tvrzení víkendového vydání druhý pohled. Čtenář vidí „ráno → odpoledne → večer“ a všechna čísla zůstávají v záznamu. Odpolední aktualizace dosud zlepšila změněná tvrzení z 0,182 na 0,135 a nejdražší chyby pocházely ze zpráv po uzávěrce (rozpočtový návrh zrušený večer předtím).
2. **Náš záznam podle druhu otázky** v každém podkladu. `scripts/refdata/type-record.mjs` spočítá pro každý druh naplánované události, jak často se naše tvrzení splnila a jak to odpovídá tomu, co jsme zveřejnili. U stávek a demonstrací například naše sebejisté odhady uváděly 78 % a vyšly v 57 %; u firemních událostí a statistik jsme byli příliš opatrní. Výsledky jdou do podkladu a naše vlastní čísla do souboru signálů; kde jsme byli příliš sebejistí nebo opatrní, musí prognostici říct, proč je tento případ jiný, nebo se posunout. Mechanická oprava podle druhu otázky byla vyzkoušena předem a mimo vzorek nic nepřinesla (0,1539 proti 0,1536 na 732 tvrzeních), takže jde o podklad pro úsudek, ne o vzorec.
3. **Otázky, které oceňují trhy, a směs s nimi** (od vydání č. 62). Kde likvidní trh oceňuje tutéž otevřenou otázku, tvrzení se formuluje tak, aby mu odpovídalo, a zveřejněné číslo je průměr čísla týmu a ceny trhu v log-šancích s váhou stanovenou 9. listopadu 2026 (0,5; `config.market_blend`). Trh byl na odpovídajících tvrzeních před námi při každém sčítání (0,141 proti 0,148 na 36 tvrzeních v listopadu, 0,126 proti 0,131 na 65 do 20. prosince). Vzorek je pod 100 tvrzeními z oddílu 16; vydavatel se rozhodl jednat podle shodného směru a vyhodnocení 15. ledna 2027 uvede směs zvlášť.
4. **Stínová zkouška silnějšího modelu.** U nejvýš osmi otevřených tvrzení ve vydání běží prognostik od zpráv a kotva navíc na Claude Fable 5.2 se stejnými vstupy (`forecast.shadow.fable`). Stránka přesnosti hodnotí zveřejněný postup s těmito dvěma čísly místo našich. Do ostrého provozu jde jen podle pravidla z oddílu 16, nejdřív při vyhodnocení 15. ledna 2027.
5. **Vydavatelovy vlastní odhady** (oddíl 11). Ranní zpráva nově jmenuje až tři otevřená česká nebo evropská tvrzení nového vydání, ke kterým může vydavatel dát své číslo, než začne den událostí; ukládají se do `data/publisher/` a hodnotí se odděleně od novin i proti průměru obou.
