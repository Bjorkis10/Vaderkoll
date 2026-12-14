# Väderkoll

[Öppna Väderkoll](https://bjorkis10.github.io/Vaderkoll/) för att jämföra prognoser från SMHI, Yr och DMI och hitta en bra tid för golf eller andra utomhusaktiviteter. Tjänsten är kostnadsfri, öppen för alla och icke-kommersiell.

## Kom igång

Tryck på platsnamnet för att söka efter en ort i Sverige, ange koordinater eller välja **Min plats**. Du kan spara favoriter. Första gången visas Ljungbyhed GK.

- **Planera** visar upp till sju dagar som ett scorekort. Välj aktivitet och anpassa tider och gränsvärden. Grönt betyder att tiden passar, gult att den är ett gränsfall och rött att den inte passar. En orange triangel visar oenighet om nederbörd. Prova **Kolla en starttid** för att bedöma en hel golfrunda.
- **Väder** visar prognosen för den aktuella timmen, ett diagram för de kommande 48 timmarna och en tabell per dag. Tryck på en tidsrad för att jämföra källorna. Läs mer under **Om prognosen**.

Du kan växla mellan ljust och mörkt läge. På enheter som stöder det kan du lägga till Väderkoll på hemskärmen eller installera appen via webbläsaren.

## Att tänka på

Värdena är prognoser. Omdömet för en aktivitet är en uppskattning. Golfklubben avgör om banan är öppen. Kontrollera källornas status och tider, särskilt vid dålig uppkoppling. Äldre data kan visas om en hämtning misslyckas.

Källorna täcker olika lång tid. DMI brukar räcka omkring 60 timmar. Längre fram fördelar Väderkoll nederbörd över längre intervall och uppskattar timvärden. Väder kan visa flera timmar i ett block medan Planera fortfarande visar enskilda timmar. Tolka då klockslagen som ungefärliga.

## Data och integritet

Inställningar och favoriter sparas i din webbläsare. Vid ortsökning skickas söktexten till [Open-Meteo](https://open-meteo.com/en/docs/geocoding-api), som använder ortsdata från [GeoNames](https://www.geonames.org/). När prognoser hämtas får vädertjänsterna den valda platsens koordinater. Vid direktkontakt kan tjänsterna även se din IP-adress. **Min plats** använder enhetens position på din begäran. Om du delar ett omdöme följer platsnamnet med och kan innehålla koordinater.

Prognosdata från [SMHI](https://www.smhi.se/data/om-smhis-data/villkor-for-anvandning), [MET Norway](https://api.met.no/doc/TermsOfService) och [DMI](https://www.dmi.dk/friedata/dokumentation/terms-of-use) används under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Väderkoll räknar om värden, jämför och kombinerar prognoser och gör egna aktivitetsbedömningar.

Ortsökningen använder [Open-Meteo](https://open-meteo.com/) med [ortsdata från GeoNames](https://www.geonames.org/). Väderkoll filtrerar sökningen till Sverige och visar träffar i Skåne först. Läs mer om [Open-Meteos licens](https://open-meteo.com/en/licence) och [villkor för tjänsten](https://open-meteo.com/en/terms).
