# Armada Fleet: skeppen är en lek

Utkast 26 december 2026 (t1274). Tobias tyckte att det var tråkig administration att flytta skepp mellan flottor och sa ja till en deck builder. Förra versionen ligger kvar på `/fleet/v1/`.

## Loopen

1. **Handen.** Du har alltid en hand med fem skepp ur leken (sex efter första bossen). Den delas ut direkt efter förra slaget, så du vet vad du har innan du väljer mål.
2. **Kartan.** Vinstchansen på varje system räknas på just den handen. En svag hand passar en patrull eller ett varv, en stark hand en elit eller bossen.
3. **Brädet.** Skeppen spelas från handen och kostar command. Allt får sällan plats, så varje hand är ett val. `Auto` lägger ut ett rimligt förslag. `Redraw` byter valfria kort en gång per hand.
4. **Slaget.** Flaggskeppet är alltid med och är inget kort. Faller det är slaget förlorat, men aldrig spelet.
5. **Förlusterna.** Ett skepp som faller är borta, om du inte bygger upp det på en gång för scrap. Det som inte byggs upp lämnar scrap och alla sina moduler. Resten lagas gratis.
6. **Belöningen.** Välj ett av tre skepp till leken, eller hoppa över och få lite scrap. Det nya skeppet kommer i nästa hand.

## Leken

- Startlek: 4 jagare, 2 kryssare, 1 jaktgrupp.
- **Draghög och vilande skepp.** De som har varit ute vilar tills högen är slut, sedan blandas allt om. Därför går det att spara på sig: ligger slagskeppet kvar i högen kommer det snart. Sidan Deck visar handen, högen och de vilande.
- **Modulen hör till skeppet.** En modul som monterats sitter kvar och följer med varje gång skeppet dras. Den som byter ut en skrotar den gamla. Då finns inget att flytta runt mellan slagen. Flaggskeppets moduler är med i varje slag.
- **Nya skepp kommer utrustade.** Många av de tre skeppen har redan en modul ombord. Lösa moduler kommer från var tredje seger, eliter, bossar, handlaren och förstörda skepp.
- **Pensionera.** Att ta bort ett skepp kostar ungefär ett slags inkomst och blir dyrare varje gång. Inget scrap tillbaka, men modulerna blir kvar. Leken kan aldrig bli mindre än två fler än handen, annars ger omdragningen samma hand varje gång. Ett varv gör det gratis i stället för att förbättra ett kort.
- **Nåla fast.** Från rangen Commander kan ett skepp alltid vara med i handen. Det ersätter loadouts. Risken är att det också är med i varje slag.
- **Reserver.** Räcker leken inte till en hand fyller lånade jagare på för det slaget. Man kan alltså aldrig fastna.

## Varför skeppen går att bygga upp

I dagens strider faller i snitt 1,6–2 av sex skepp även när man vinner. Med ett nytt kort per seger och ingen återuppbyggnad gick leken i simuleringen ned till två–tre skepp redan i första sektorn och till noll för en del spelare. Med återuppbyggnad ligger den på 9–13. Priset gör det till ett val: ett skepp du ändå vill bli av med låter du gå, och får betalt för det du annars hade betalat för.

Reparationsskeppet räddar ett fallet skepp gratis om det självt klarar sig.

## Siffror

| | |
|---|---|
| Hand | 5, och 6 efter första bossen |
| Command | 5 från start, +1 vartannat steg på kartan, +1 till köps i verkstaden |
| Skepp | jagare 1, kryssare 2, slagskepp 4, reparationsskepp 2, jaktgrupp 1, bombgrupp 2 |
| Bygga upp | 30 % av vad skeppet kostar hos handlaren: jagare 5, kryssare 5, slagskepp 8 på nivå 1 |
| Håller man ett varv | halva priset för att bygga upp |
| Låta gå | 5 scrap och halva uppgraderingen tillbaka, modulerna kvar |
| Hoppa över belöning | 40 % av vad slaget gav |
| Pensionera | 80 % av ett slags inkomst, +35 procentenheter per gång |
| Minsta lek | två fler än handen, alltså 7 från start |

## Simulerad första karta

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

## Borta

Flotta 2 och 3 och allt som flyttar skepp mellan dem, loadouts, skadade skepp och reparationer, sammanslagning av kort, verkstadens ”bygg valfritt kort”, att skrota skepp mot betalning och att sälja skepp.

## Kvar

Uppgraderingar, moduler, ranger, Records, Codex, kartan med räder, vinstchansen, repriser, 3D-slagen, ljud och musik (oförändrade).
