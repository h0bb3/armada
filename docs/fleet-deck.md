# Armada Fleet: skeppen är en lek

Utkast 26 december 2026 (t1274). Tobias tyckte att det var tråkig administration att flytta skepp mellan flottor och sa ja till en deck builder. Förra versionen ligger kvar på `/fleet/v1/`.

## Loopen

1. **Handen.** Du har alltid en hand med fem skepp ur leken (sex efter första bossen). Den delas ut före kartan, så du vet vad du har innan du väljer mål.
2. **Kartan.** Vinstchansen på varje system räknas på just den handen. En svag hand passar en patrull eller ett varv, en stark hand en elit eller bossen.
3. **Brädet.** Skeppen spelas från handen och kostar command. Allt får sällan plats, så varje hand är ett val. `Auto` lägger ut ett rimligt förslag. `Redraw` byter valfria kort en gång per hand.
4. **Slaget.** Flaggskeppet är alltid med och är inget kort. Faller det är spelet slut (Tobias 26 december 2026) och man börjar om med en ny lek. Rekorden finns kvar.
5. **Förlusterna.** Ett skepp som faller är borta, om du inte bygger upp det på en gång för scrap. Det som inte byggs upp lämnar scrap och alla sina moduler. De andra behåller sina skador (t1388): laga för scrap i Refit eller gratis i en docka, eller låt skeppet stå över ett slag och få tillbaka 20 %.
6. **Belöningen.** Välj ett av tre skepp till leken, eller hoppa över och få lite scrap. Det nya skeppet kommer i nästa hand.
7. **Refit.** Leken är öppen: flytta moduler mellan skeppen och använd scrap. `Shuffle and deal` blandar hela leken, delar ut nästa hand och låser leken tills det slaget är över.

## Refit

Tobias 27 december 2026: ”ett editera deckläge där man kan redigera sin lek … byta moduler mellan skeppen … så är det så att säga ett steg innan varje omgång … Det är även i detta läget man kan använda sina scraps. När däcket är blandat är det så att säga låst till nästa omgång.”

Valet blir vad leken ska vara bra på i snitt, innan du vet vilka fem du får. Hade det gått att flytta moduler efter utdelningen hade alla moduler alltid hamnat på handens skepp, och leken hade inte spelat någon roll.

- `Take off` på skeppets sida lossar en modul, och nästa tryck sätter den på ett annat skepp. På ett fullt skepp väljer du vilken som ger plats, och den kan gå vidare direkt.
- En modul som ingen behöver kan skrotas för 30 % av sitt värde.
- Platser på kartan fungerar som förut mitt i en omgång. Det du köper hos handlaren monteras vid nästa Refit.

## Sidorna

Tobias 26 december 2026: ”det ska vara en separat sida för att bygga sitt deck, en annan sida för att spela sitt deck - dvs placera och spela de kort man får.” Och 31 december 2026: ”Moduldecken bör ha sin egna sida som funkar som skeppens deck. Det blir för knöligt att klämma in allt på samma sida liksom.”

- **Ships.** Alla skepp i leken, med handen först. Sidan är låst tills slaget är över. I Refit är den öppen, och då finns bara den och Modules.
- **Modules.** Alla modulkort, på samma sätt: kort eller lista, i egen ordning, med priset för nästa nivå på kortet. Ett tryck på kortet visar allt om modulen, och där skrotas den. Modulerna sätts på skeppen först på Battle, när de är utdelade.
- **Map.** Här väljs målet.
- **Battle.** Här finns bara handen och brädet: placera, byta plats, dra om och anfalla. Detaljvyn visar vad ett skepp gör.

## Game over

Första slaget vinns alltid. Därefter är ett förlorat flaggskepp slutet. Skärmen visar vunna slag, sänkta skepp, klarade sektorer och om spelet kom längre än något tidigare. Lek, rang, scrap och karta börjar om. Rekord, ljudval och lästa tips finns kvar.

När en förlust kostar allt måste oddsen vara schyssta. Fiendens styrka sänktes därför till 75 % i alla sektorer (`mercy` i `cards.js`). I vanliga slag håller spelet kvar vinstchansen under ungefär 97 % och mot bossen under 92 % för en stark flotta (`reach` i `rules.js`), så risken försvinner aldrig helt.

## Leken

- Startlek, tio skepp: 5 jagare, 3 kryssare, 2 jaktgrupper.
- **Allt blandas varje gång.** Varje skepp har samma chans att komma i varje hand, hälften med tio skepp i leken. Ett nytt skepp är alltid med i nästa hand.
- **Moduler.** De följer med sitt skepp när det dras och flyttas fritt i Refit. Flaggskeppets moduler är med i varje slag.
- **Nya skepp kommer utrustade.** Många av de tre skeppen har redan en modul ombord. Lösa moduler kommer från var tredje seger, eliter, bossar, handlaren och förstörda skepp.
- **Pensionera.** Att ta bort ett skepp kostar ungefär ett slags inkomst och blir dyrare varje gång. Inget scrap tillbaka, men modulerna blir kvar. Det går bara så länge leken är större än två fulla händer (tio skepp, tolv efter första bossen). Med sju skepp fick den som bytte smart samma fem favoriter i 78 % av slagen, med tio i 13 %. Ett varv gör det gratis i stället för att förbättra ett kort.
- **Nåla fast.** Från rangen Commander kan ett skepp alltid vara med i handen. Det ersätter loadouts. Risken är att det också är med i varje slag.
- **Reserver.** Räcker leken inte till en hand fyller lånade jagare på för det slaget. Man kan alltså aldrig fastna.

## Varför skeppen går att bygga upp

I dagens strider faller i snitt 1,6–2 av sex skepp även när man vinner. Med ett nytt kort per seger och ingen återuppbyggnad gick leken i simuleringen ned till två–tre skepp redan i första sektorn och till noll för en del spelare. Med återuppbyggnad ligger den på 9–13. Priset gör det till ett val: ett skepp du ändå vill bli av med låter du gå, och får betalt för det du annars hade betalat för.

Reparationsskeppet räddar ett fallet skepp gratis om det självt klarar sig.

## Siffror

| | |
|---|---|
| Hand | 5, och 6 efter första bossen |
| Command | 5 från start, +1 vartannat steg på kartan, +1 till köps på sidan Deck |
| Skepp | jagare 1, kryssare 2, slagskepp 4, reparationsskepp 2, jaktgrupp 1, bombgrupp 2 |
| Bygga upp | 30 % av vad skeppet kostar hos handlaren: jagare 5, kryssare 5, slagskepp 8 på nivå 1 |
| Håller man ett varv | halva priset för att bygga upp |
| Laga | 50 % av skeppets pris för ett helt skrov, i proportion till skadan. Hälften medan man håller en docka |
| Uppbyggt skepp | halva skrovet kvar |
| Stå över ett slag | +20 procentenheter skrov |
| Repair dock | lagar allt gratis, eller 60 % av ett slags inkomst |
| Wreck | 90 % scrap, 75 % modul, 55 % sällsynt modul; fälla: −20 % skrov på alla |
| Låta gå | 5 scrap och halva uppgraderingen tillbaka, modulerna kvar |
| Hoppa över belöning | 40 % av vad slaget gav |
| Pensionera | 80 % av ett slags inkomst, +35 procentenheter per gång |
| Minsta lek för att pensionera | två händer: 10, och 12 efter första bossen |

## Simulerat med game over

`tools/campaign.mjs` spelar tills flaggskeppet faller. Andel av de spel som nådde sektorn och klarade den, med fiendens styrka 75 %:

| | Sektor 1 | Sektor 2 |
|---|---|---|
| Väljer mål och bygger om klokt (16 spel) | 100 % | 88 % |
| Som ovan med så liten lek som möjligt (16 spel) | 94 % | 93 % |
| Väljer högsta chansen men lägger på måfå (96 spel) | 44 % | |
| Struntar i chansen och lägger på måfå (96 spel) | 17 % | |

Mätt med tio skepp från start och Refit. Utan Refit var de två sista 50 och 18 %, alltså samma inom felmarginalen.

Med den gamla styrkan klarade den första spelstilen 54 %, 35 % och 0 %. Inget slag slutade med förlust medan flaggskeppet levde.

## Simulerad första karta, före game over

24 kampanjer per spelstil med `tools/campaign.mjs`, reglerna ovan och samma fiendestyrka som i första versionen:

| | Läser kartan och spelar på siffran | Lägger på måfå |
|---|---|---|
| Vinner tidiga / sena slag | 100 % / 86 % | 100 % / 48 % |
| Vinner elit | 74 % | 13 % |
| Slår bossen vid första försöket | 86 % | 22 % |
| Försök på bossen | 1,1 | 2,7 |
| Slag till sektorn är klar | 7,1 | 13,0 |
| Lek efter bossen (som minst) | 9,3 skepp (6) | 10,8 skepp (4) |

En upprepad körning skiljer upp till tio procentenheter (bossen 87 % och 32 %). Alla blir klara och leken dör aldrig ut. En medvetet tunn lek (7,4 skepp) slår bossen 87 % av gångerna och en som tar allt 89 %, så ingen av dem är det enda rätta. Fiendens styrka behövde inte ändras. Kartorna efter den första är spelbara men inte inställda för lekens regler.

## Sparning

Den nya versionen har en egen nyckel (`armada-fleet-deck-1`) och börjar om från början, eftersom en gammal flotta på 30 kort med fria moduler inte går att översätta rättvist. Den gamla flottan ligger orörd i `armada-fleet-1` och öppnas på `/fleet/v1/`. Länken finns i menyn och visas första gången för den som har en gammal sparning.

Dagens krig (Daily run) har en egen nyckel, `armada-fleet-daily-1`, och rör aldrig det egna kriget.

## Borta

Flotta 2 och 3 och allt som flyttar skepp mellan dem, loadouts, skadade skepp och reparationer, sammanslagning av kort, verkstadens ”bygg valfritt kort”, att skrota skepp mot betalning och att sälja skepp.

## Kvar

Uppgraderingar, moduler, ranger, Records, Codex, kartan med räder, vinstchansen, repriser, 3D-slagen, ljud och musik (oförändrade).
