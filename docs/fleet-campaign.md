# Kampanjen (t1544)

Tobias den 30 december 2026: ”Det är ju jättetråkigt i Armada att spela samma typ fyra banor om igen. Jag fattar inte hur det här kan ha hänt. Banorna är dessutom väldigt små och lite fåniga. Det är inte kampanj i storlek här direkt.”

## Orsaken

Det fanns ingen generator. `layouts` i `realm.js` var fyra handritade kartor, en per akt, med 11, 16, 16 och 6 system. Slumpen speglade kartan, bytte namn och valde vilken av tre flottor som stod var. Akt 3 och slutstriden låg alltid i samma sektor. Varje slag hade samma mål, att fälla flaggskeppet, och ingen terräng. Allt annat som byggdes under december (bossar, räder, jakt, moduler, teknikträd) lades ovanpå samma fyra kartor.

## Vad som är nytt

1. **Kartorna ritas av regler** (`src/fleet/charts.js`). Elva former, var och en med sitt eget sätt att spelas, i slumpad storlek och med slumpade luckor. Kartan bär själv sin plan (`m.plan`: form, bossens tider, räder). En gammal sparad karta saknar `plan` och följer de gamla talen (`layouts`).
2. **Platsen avgör slaget** (`src/fleet/sites.js`). Varje bevakat system har en terräng och ett uppdrag. Terrängen gäller båda flottorna. Uppdraget säger hur man vinner. De ligger i fiendens flotta som ren data, så att vinstchans, repris och råd efter Game over räknar med dem av sig själva.
3. **Tio sektorer i stället för sex**, så att varje akt och även slutstriden kan utkämpas på minst två ställen. Varje sektor har egna flottor, terränger, uppdrag, kartformer och en egen boss med ett eget grepp.
4. **System som ger något medan man håller dem**: vapenlager, varvsö, koloni, förråd och hoppportar som binder ihop två ställen på kartan.
5. **Fler händelser**, några bara i vissa sektorer.

## Regler som inte får brytas

- Två slag bredvid varandra på kartan har inte både samma terräng och samma uppdrag.
- Det finns alltid minst två skilda vägar mellan Home och bossen, och alltid ett ställe att ta vägen när bossen kommer.
- Första slaget är det gamla: öppen rymd, fäll flaggskeppet.
- Terräng och uppdrag syns på kartan innan man väljer, på brädet och som nedräkning i slaget. Allt som sägs räknas fram ur samma siffror som striden använder.
- Hur mycket svårare ett ställe gör slaget är uppmätt (`tools/sites.mjs`) och dras av från fiendens styrka. Det är alltså inte svårare att slåss i ett asteroidbälte, men det kräver en annan flotta.
- Ett slag som förloras utan att flaggskeppet faller är inte Game over.
