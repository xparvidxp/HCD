<!-- Wat heb ik vandaag gedaan?
Hoeveel tijd heeft dat gekost?
Wat heb ik geleerd?
Wat ga ik morgen doen? -->

# Opdracht HCD Ihab

De beginplek van de focus state is op bijna elke webpagina gewoon helemaal bovenaan de body. 
Maar meestal kan je hele stukken website gewoon overslaan. 
Het zou handig zijn als je voor websites die je veel gebruikt de startpositie van de focus state zelf zou kunnen bepalen.

# Dag 1 30 Maart

Vandaag heb ik gewerkt aan mijn Chrome extension en vooral geprobeerd te snappen hoe `content.js` en `popup.js` samenwerken. Ik ben vooral bezig geweest met debuggen en ervoor zorgen dat ik focusveranderingen op een pagina kan detecteren. Dit heeft me ongeveer 3 uur gekost. Ik heb geleerd dat popup en content script echt gescheiden zijn en dat je messages moet gebruiken om ze met elkaar te laten praten. Morgen ga ik verder met het opslaan van het huidige focus-element wanneer je op de knop drukt, en daarna proberen om daar later weer automatisch naartoe te springen.

# Artikel Weekly Geek

De artikelen van Vasilis gaan over dat je niet moet ontwerpen voor “iedereen tegelijk”, maar juist voor één specifiek persoon of een kleine groep, bijvoorbeeld iemand met een beperking. Door zo gericht te werken, kom je op nieuwe ideeën die uiteindelijk voor meer mensen goed werken. In het tweede artikel zeggen ze dat je soms juist designregels moet omdraaien of breken om creatiever te worden en betere oplossingen te bedenken.

# Dag 2 31 Maart - Testdag 1 met Ihab

Het testmoment met Ihab verliep prima, ik heb vooral geluisterd naar de vragen van andere studenten, en zelf nog vragen gesteld. Dit omdat mijn prototype nog niet functioneel was. Ik kreeg die dag vooral veel terug dat veel dingen al bestaan, en dat het best lastig kan worden om een origineel prototype te ontwikkelen. Ihab gaf aan dat screenreaders vaak al een bepaalde functie hebben, om sneller te navigeren.

Vandaag heb ik verder gewerkt aan mijn Chrome extension en me vooral gericht op het opslaan en terugzetten van focus. Ik heb geleerd hoe ik data kan opslaan met chrome.storage en hoe ik een element later weer kan terugvinden en focussen. Ook heb ik het zo gemaakt dat de focus automatisch wordt gezet bij het laden van de pagina. Dit heeft me ongeveer 3 uur gekost. Morgen wil ik het robuuster maken en verder testen.

# Week 1 Samenvatting

Deze week heb ik gewerkt aan een Chrome extension waarmee gebruikers zelf de startpositie van de focus state kunnen bepalen. Ik heb geleerd hoe content.js en popup.js samenwerken via messages en hoe ik focus-elementen kan opslaan met chrome.storage en later automatisch terugzetten. Tijdens het testmoment met Ihab kreeg ik feedback over bestaande oplossingen en de uitdaging om een origineel prototype te maken.

# Weekly Nerd - Rosa

Wat is een hacker: 
Een hacker is iemand met diepgaande kennis van computers en netwerken die digitale systemen onderzoekt, binnendringt of aanpast.

Zelf dingen maken wordt steeds lastiger door planned obsolescence.
Reparatie en hacken wordt expres tegengewerkt. De enige optie lijkt een product opnieuw kopen.
Je krijgt een grotere afhankelijkheid. Niet alleen als consumenten, maar ook producenten en overheden.
Veel overheidsdiensten die worden uitbesteed aan Amerikaanse bedrijven, zoals Microsoft.

Kan het ook anders? .. 

Low Tech Magazine
Server uit afval gevist en hergebruikt als publieke server

# Dag 3 6 April

Vrije dag

# Dag 4 7 April - Testdag 2 met Ihab

Testdag -> Positieve reactie, het ontwerp bevalt. Wel een aantal (mogelijke) toevoegingen:

- Geluidje bij focus
- Uitleg toevoegen in extension
- Optie om meerdere shortcuts toe te voegen
- Overzicht van de shortcuts die je al hebt gemaakt

# Week 2 Samenvatting

Deze week heb ik tijdens de Weekly Nerd geleerd over hackers, planned obsolescence en hoe reparatie van technologie vaak bewust moeilijk wordt gemaakt. Daarnaast had ik een tweede testdag met Ihab. Mijn prototype kreeg een positieve reactie en ik ontving feedback over mogelijke toevoegingen, zoals geluid bij focus, uitleg in de extension, meerdere shortcuts en een overzicht van opgeslagen shortcuts.

# Dag 5 8 April

Vandaag heb ik mijn extension verbeterd op basis van feedback, zoals het betrouwbaarder maken van het opslaan van de focus met chrome.storage. 
Ik heb hierbij vooral gekeken naar hoe de bestaande functionaliteiten stabieler en duidelijker gebruikt kunnen worden, 
zodat de gebruiker beter feedback krijgt op wat er gebeurt.

# Dag 6 13 April

Niet aan opdracht gewerkt i.v.m. Smashing Conference.

# Week 3 Samenvatting

Deze week heb ik verder gewerkt aan het verbeteren van mijn Chrome extension op basis van de ontvangen feedback. Ik heb vooral gewerkt aan het stabieler maken van het opslaan van focus met chrome.storage en gekeken hoe de gebruiker duidelijkere feedback kan krijgen tijdens het gebruik van de extension. Daarnaast heb ik door de Smashing Conference één dag niet aan de opdracht gewerkt.


# Dag 7 14 April - Testdag 3 met Wojchiech op Smashing Conference

Test met expert op Smashing Conference: Wojciech Blachut, Software Engineer bij Hitachi Energy. Hij gaf aan geprobeerd te hebben de plugin te breken door de shortkeys tegelijk in te drukken enz. De enige manier waarop het hem gelukt is, is door een hard refresh te doen op de browser waardoor de cache verwijderd wordt. Dan vergeet de extension de opgeslagen focus positie. Hij vond dat het goed werkte en zag de potentie erin. Hij had verder geen concrete feedback.

# Dag 8 20 April 

Vandaag heb ik gewerkt aan mijn Chrome extension en een in-page menu gemaakt dat je met een shortcut kunt openen en sluiten. Ik heb ervoor gezorgd dat de focus wordt opgeslagen en weer teruggezet, en dat zowel de popup-knoppen als de geïnjecteerde knoppen werken. Dit kostte ongeveer 4 uur.
Ik heb geleerd dat je dynamisch toegevoegde elementen pas daarna kunt selecteren en dat fouten bovenaan je script alles kunnen breken. Ook begrijp ik nu beter hoe popup en content scripts samenwerken. Morgen ga ik werken aan betere selectors en de gebruikservaring voor screenreader-gebruikers verbeteren.

# Dag 9 21 April Test Ihab 

Ik heb nonsense toegevoegd met de audio cues voor het opslaan, verwijderen en springen naar een element. Ihab gaf aan dat hij het prettiger vond als er een toon klonk, i.p.v. een stem. Dit omdat het verwarrend werkt samen met een screenreader. Dit ga ik aanpassen. Verder kwamen we erachter tijdens het testen dat het programma maar één shortkey kan opslaan. Het moet er één per website kunnen opslaan, dus dit wordt ook aangepast in de laatste versie.

# Week 4 Samenvatting

Deze week heb ik mijn Chrome extension getest met een expert op de Smashing Conference. De feedback was positief en de extension bleek stabiel, behalve na een harde refresh waarbij de opgeslagen focus verloren gaat. Daarnaast heb ik een in-page menu toegevoegd met shortcuts en gewerkt aan audio cues. Uit de test met Ihab bleek dat tonen beter werken dan stemmen en dat de extension meerdere shortcuts per website moet kunnen opslaan.