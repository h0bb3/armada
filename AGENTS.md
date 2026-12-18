# Armada

En självgående 3D-upplevelse. Länken ska öppna direkt i slaget och ljudet får börja först efter en användargest. Ingen telemetri eller extern medieserver.

## Publicering

Tobias eget publika projekt h0bb3/armada. Enligt Tobias beslut för egna projekt gör arbetaren commit, sammanför testade ändringar till main, pushar och kontrollerar GitHub Pages på https://h0bb3.github.io/armada/ utan separat fråga. Ingen omskrivning av historik, radering, hantering av hemligheter, ändrad synlighet eller ändring av publiceringsregeln utan Tobias uttryckliga ja. Visuella ändringar granskas live på dator och 390 px av en annan modellfamilj som utforskar scenen fritt. Rätta fynd och låt granskaren testa igen.

Pages läser /docs på main. Ändra src och kör bygget före commit. Ta med docs och kontrollera att den publicerade HTML-filens skriptrevision stämmer. Three.js följer med bygget och dess MIT-text finns i docs/three-license.txt. Referensen SpaceshipGenerator har olika licenser för kod och genererat material. Armada använder en egen generator utan material från referensen.

## Scen och verifiering

- En längdenhet motsvarar tio meter. Lokalt +X är fören, Y är uppåt. Slagets frö styr både grafik och partitur. Använd separata slumpsekvenser för nya system så att gamla länkar förblir reproducerbara. Händelser och rörelser samplas med stridstid så att tidshopp och olika bildfrekvenser ger samma utfall. Musikens puls fortsätter i realtid genom slow motion.
- Regissören är förvald på skärm. I WebXR styr besökaren själv, utan kameraklipp. Stereo går direkt till XR-lagret. Vanliga skärmar får HDR där det stöds, bloom och tonmappning. Ingen verifiering på fysiskt headset ännu.
- README beskriver bygg- och granskningsverktygen. Med frågeparametern test körs bara manuella bildsteg via window.armada.frame(sekunder). bench håller animeringen igång och mäter bildintervall och GPU-tid när drivrutinen medger det. Dessa parametrar följer inte med delningslänken.
- Förändringar i språk styrs av webbläsarens svenska språkval med engelska för övriga besökare. Kontrollera båda, med och utan synliga reglage.
- Höjden för en större farkost väljs för hela flygbanan. Regissören prövar på motsvarande sätt ett helt klipp vid första visningen och använder en konstant höjdförskjutning för att undvika skroven. Vid ändrade klipp behöver proven i både stående och liggande läge gå igenom.
- tools/xr_check.py använder en simulerad session med två ögon och testar även slagbyte i VR. Vid generering av himmelstexturer måste XR tillfälligt kopplas förbi och föregående renderingsmål återställas.
