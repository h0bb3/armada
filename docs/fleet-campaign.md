# Kampanjen (t1544)

Tobias den 30 december 2026: ”Det är ju jättetråkigt i Armada att spela samma typ fyra banor om igen. Jag fattar inte hur det här kan ha hänt. Banorna är dessutom väldigt små och lite fåniga. Det är inte kampanj i storlek här direkt.”

## Orsaken

Det fanns ingen generator. `layouts` i `realm.js` var fyra handritade kartor, en per akt, med 11, 16, 16 och 6 system. Slumpen speglade kartan, bytte namn och valde vilken av tre flottor som stod var. Akt 3 och slutstriden låg alltid i samma sektor. Varje slag hade samma mål, att fälla flaggskeppet, och ingen terräng. Allt annat som byggdes under december (bossar, räder, jakt, moduler, teknikträd) lades ovanpå samma fyra kartor.

## Vad som är nytt

1. **Kartorna ritas av regler** (`src/fleet/charts.js`). Tolv former, var och en med sitt eget sätt att spelas, i slumpad storlek och med slumpade luckor. Kartan bär själv sin plan (`m.plan`: form, bossens tider, räder). En gammal sparad karta saknar `plan` och följer de gamla talen (`layouts`).
2. **Platsen avgör slaget** (`src/fleet/sites.js`). Varje bevakat system har en terräng och ett uppdrag. Terrängen gäller båda flottorna. Uppdraget säger hur man vinner. De ligger i fiendens flotta som ren data, så att vinstchans, repris och råd efter Game over räknar med dem av sig själva.
3. **Tio sektorer i stället för sex**, så att varje akt och även slutstriden kan utkämpas på minst två ställen. Varje sektor har egna flottor, terränger, uppdrag, kartformer och en egen boss med ett eget grepp.
4. **System som ger något medan man håller dem**: en modul till före varje slag (Arsenal), 2 command (Command post), ett skepp till i handen (Reserve camp), tredubbel inkomst (Colony), ett förråd som räknas tredubbelt mot bossen (War depot) och hoppportar som binder ihop två ställen på kartan.
5. **Tolv nya händelser** (25 i stället för 13), några bara i vissa sektorer.
6. **Räder även medan bossen är på väg**, men aldrig samma runda som den själv tar något.

## Före och efter

Mätt över 50 krig med samma verktyg i den gamla och den nya koden (`node tools/variety.mjs 50`):

| | Före | Efter |
|---|---|---|
| System per akt | 11 / 16 / 16 / 6, alltid | 20 (18–22) / 27 (24–29) / 32 (29–35) / 15 (13–17) |
| System i ett krig | 49 | 94 |
| Olika kartbilder av 50, per akt | 1 / 1 / 1 / 1 | 48 / 46 / 45 / 48 |
| Samma karta som i kriget innan | 49 gånger av 49 | 0 |
| Grannar som är lika (plats, uppdrag, fiende) | 0 / 3 / 7 / 0 % | 0 % i alla akter |
| Sektorer och bossar | 6 | 10 |
| Olika slag (plats, uppdrag, fiende) | 10 | 600 |

Balansen, med `tools/campaign.mjs` (den kloka spelaren utan stjärnkarta):

| Vunna krig | Före | Efter |
|---|---|---|
| Danger 0 | 40 % | 46 % |
| Danger 2 | 34 % | 36 % |
| Danger 4 | 25 % | 25 % |
| Danger 10 | 0 % | 6 % |
| Den som bara trycker, Danger 0 | 22 % | 5 % |
| Slag i ett vunnet krig | 27 | 30 |
| Chanser mellan 10 och 90 % i akt 1, 2 och 3 | – | 46 / 42 / 42 % |

Felmarginalen är 3–5 procentenheter. En sista mätning på det färdiga bygget gav 50, 27 och 2 % på Danger 0, Danger 4 och för den som bara trycker. Med hela stjärnkartan vinner den kloka 87 % på Danger 0 och 70 % på Danger 4.

## Regler som inte får brytas

- Två slag bredvid varandra på kartan har inte både samma terräng och samma uppdrag.
- Det finns alltid minst två skilda vägar mellan Home och bossen, och alltid ett ställe att ta vägen när bossen kommer.
- Första slaget är det gamla: öppen rymd, fäll flaggskeppet.
- Terräng och uppdrag syns på kartan innan man väljer, på brädet och som nedräkning i slaget. Allt som sägs räknas fram ur samma siffror som striden använder.
- Hur mycket svårare ett ställe gör slaget är uppmätt (`tools/sites.mjs`) och dras av från fiendens styrka. Det är alltså inte svårare att slåss i ett asteroidbälte, men det kräver en annan flotta.
- Ett slag som förloras utan att flaggskeppet faller är inte Game over.
- Vad en seger kostar står bredvid chansen, på kartan och på brädet, och är räknat ur samma slag.

## Blindrundorna

Fem spelare som aldrig sett spelet, ur tre modellfamiljer, bara med skärmbilder. Frågan var bland annat ”vill du spela igen?”, 1–10.

| Spelare | Bygge | Betyg | Det som drog ned mest, och vad som gjordes |
|---|---|---|---|
| A (Codex) | första | 6 | 99 % utan att veta vad det kostar; uppdrag som inte krävde något. Kostnaden står bredvid chansen, och konvojen kräver en uppställning. |
| B (Gemini) | första | 7 | Akt 1 för lätt, bossen vandrade fram och tillbaka, vyn i Refit gick sönder. Allt tre rättat. |
| C (Claude) | andra | 6 | Akt 1 avgjord i förväg, tomma rundor efter bossen. Akt 2 kallades ”a different and better game”. Akt 1 gjordes brantare, och bossen vänder inte längre om. |
| D (Codex) | tredje, svårare akt 1 | 6 | ”Costs a ship” och fyra föll; transporterna sänktes på 3 s båda gångerna; ett tryck på fel plats startade ett slag på 1 %. Nu sägs hur många som brukar falla, den andra transporten kommer senare, det uppdraget gäller är märkt på brädet, och under 10 % krävs ett tryck till. |
| E (Gemini) | fjärde | 7 | ”Real 'aha!' moments where thinking beat the Auto button”, och akt 2 kändes tydligt annorlunda. Drog ned: samma handgrepp före varje slag (byta skepp, sätta samma moduler igen), väntan mellan slagen, chansen på kartan räknar utan moduler. Rättat: kartan i akt 2 ryms hel på en telefon, pilen täcker inte chansen, ”Unknown” är borta ur rutorna. |

Betygen är alltså 6, 7, 6, 6 och 7. Det som återstår är arbetet mellan slagen, inte banorna.
