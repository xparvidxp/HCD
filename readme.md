<!-- Wat heb ik vandaag gedaan?
Hoeveel tijd heeft dat gekost?
Wat heb ik geleerd?
Wat ga ik morgen doen? -->

# Dag 1 30 Maart

Vandaag heb ik gewerkt aan mijn Chrome extension en vooral geprobeerd te snappen hoe `content.js` en `popup.js` samenwerken. Ik ben vooral bezig geweest met debuggen en ervoor zorgen dat ik focusveranderingen op een pagina kan detecteren. Dit heeft me ongeveer 3 uur gekost. Ik heb geleerd dat popup en content script echt gescheiden zijn en dat je messages moet gebruiken om ze met elkaar te laten praten. Morgen ga ik verder met het opslaan van het huidige focus-element wanneer je op de knop drukt, en daarna proberen om daar later weer automatisch naartoe te springen.

# Artikel Weekly Geek

De artikelen van Vasilis gaan over dat je niet moet ontwerpen voor “iedereen tegelijk”, maar juist voor één specifiek persoon of een kleine groep, bijvoorbeeld iemand met een beperking. Door zo gericht te werken, kom je op nieuwe ideeën die uiteindelijk voor meer mensen goed werken. In het tweede artikel zeggen ze dat je soms juist designregels moet omdraaien of breken om creatiever te worden en betere oplossingen te bedenken.

# User test 1 - Ihab

Ihab gebruikt geen google extensions, hij geeft aan dat een extension met de functionaliteiten van mijn concept niet altijd handig zijn,
maar wel handig kunnen zijn. Ik ga doorbouwen aan een nuttige extension voor hem

# Dag 2 31 Maart

Vandaag heb ik verder gewerkt aan mijn Chrome extension en me vooral gericht op het opslaan en terugzetten van focus. Ik heb geleerd hoe ik data kan opslaan met chrome.storage en hoe ik een element later weer kan terugvinden en focussen. Ook heb ik het zo gemaakt dat de focus automatisch wordt gezet bij het laden van de pagina. Dit heeft me ongeveer 3 uur gekost. Morgen wil ik het robuuster maken en verder testen.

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

# Dag 4 7 April

Testdag -> Positieve reactie, het ontwerp bevalt. Wel een aantal (mogelijke) toevoegingen:

- Geluidje bij focus
- Uitleg toevoegen in extension
- Optie om meerdere shortcuts toe te voegen
- Overzicht van de shortcuts die je al hebt gemaakt

# Dag 5 8 April

Vandaag heb ik mijn extension verbeterd op basis van feedback, 
zoals het toevoegen van geluid bij acties en het betrouwbaarder maken van het opslaan van de focus met chrome.storage.
Dit heeft me ongeveer 3 uur gekost.

# Dag 6 13 April

Niet aan opdracht gewerkt i.v.m. Smashing Conference

# Dag 7 14 April

Test met expert op Smashing Conference: Wojciech Blachut. Hij gaf aan geprobeerd te hebben de plugin te breken door de shortkeys tegelijk in te drukken enz.
De enige manier waarop het hem gelukt is, is door een hard refresh te doen op de browser waardoor de cache verwijderd wordt. Dan vergeet de extension de opgeslagen focus positie. Hij vond dat het goed werkte en zag de potentie erin.

# Dag 8 20 April 

Vandaag heb ik gewerkt aan mijn Chrome extension en een in-page menu gemaakt dat je met een shortcut kunt openen en sluiten. Ik heb ervoor gezorgd dat de focus wordt opgeslagen en weer teruggezet, en dat zowel de popup-knoppen als de geïnjecteerde knoppen werken. Dit kostte ongeveer 4 uur.
Ik heb geleerd dat je dynamisch toegevoegde elementen pas daarna kunt selecteren en dat fouten bovenaan je script alles kunnen breken. Ook begrijp ik nu beter hoe popup en content scripts samenwerken. Morgen ga ik werken aan betere selectors en de gebruikservaring voor screenreader-gebruikers verbeteren.