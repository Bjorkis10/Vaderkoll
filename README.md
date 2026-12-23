# Väderkoll

[Öppna Väderkoll](https://bjorkis10.github.io/Vaderkoll/) för att jämföra prognoser från SMHI, Yr och DMI och hitta en bra tid för golf eller andra utomhusaktiviteter. Tjänsten är kostnadsfri, öppen för alla och icke-kommersiell.

## Kom igång

Välj en plats första gången du öppnar Väderkoll. Sök efter en ort i Sverige, ange koordinater eller välj **Min plats**. Tryck på platsnamnet för att byta plats eller spara en favorit.

- **Planera** visar upp till sju dagar som ett scorekort. Välj aktivitet och anpassa tider och gränsvärden. Grönt betyder att tiden passar, gult att den är ett gränsfall och rött att den inte passar. Blekare färger med streckad kant är ungefärliga och ger inga exakta starttider. En orange triangel visar oenighet om nederbörd. Prova **Kolla en starttid** för att bedöma en hel golfrunda.
- **Översikt** visar nästa prognostimmar, utetid idag och vädret de kommande dagarna.
- **Timprognos** visar aktuell eller nästa tillgängliga prognos, ett diagram för upp till 48 timmar och en tabell per dag. Tryck på en tidsrad för att jämföra källorna. Läs mer under **Om prognosen**.
- **Jämför** visar hur prognoserna skiljer sig åt för en vald timme. Välj till exempel nederbörd eller vind. Uppskattade värden markeras separat och ingår inte i diagrammets linjer.

Du kan växla mellan ljust och mörkt läge. På enheter som stöder det kan du lägga till Väderkoll på hemskärmen eller installera appen via webbläsaren.

## Att tänka på

Värdena är prognoser. Omdömet för en aktivitet är en uppskattning. Golfklubben avgör om banan är öppen. Kontrollera källornas status och tider, särskilt vid dålig uppkoppling. Äldre data kan visas om en hämtning misslyckas.

Källorna täcker olika lång tid. DMI brukar räcka omkring 60 timmar. Längre fram fördelar Väderkoll nederbörd över längre intervall och uppskattar timvärden. Timprognos kan visa flera timmar i ett block medan Planera fortfarande visar enskilda timmar. Tolka då klockslagen som ungefärliga. För ett tidsförslag krävs aktuella timvärden för de valda gränserna under hela perioden. Streck betyder att underlag saknas.

Om du nyligen hämtat vädret i en äldre version kan du behöva vänta innan en ny prognos får hämtas. Se tidigaste uppdateringstid för varje källa längst ned på sidan.

## Data och integritet

Inställningar, prognoser och favoriter sparas i din webbläsare. Vid ortsökning skickas söktexten till [Open-Meteo](https://open-meteo.com/en/docs/geocoding-api), som använder ortsdata från [GeoNames](https://www.geonames.org/). När prognoser hämtas får vädertjänsterna den valda platsens koordinater. MET Norway loggar IP-adressen och koordinaterna i Oslo. Även andra tjänster kan logga din IP-adress. **Min plats** använder enhetens position på din begäran. Delning tar med omdömet och sidans adress. För en position eller ett platsnamn med siffror visas ”vald plats” i delningstexten.

Prognosdata från [SMHI](https://www.smhi.se/data/om-smhis-data/villkor-for-anvandning), [MET Norway](https://api.met.no/doc/TermsOfService) och [DMI](https://www.dmi.dk/friedata/dokumentation/terms-of-use) används under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Väderkoll räknar om värden, jämför och kombinerar prognoser och gör egna aktivitetsbedömningar.

Ortsökningen använder [Open-Meteo](https://open-meteo.com/) med [ortsdata från GeoNames](https://www.geonames.org/). Väderkoll filtrerar sökningen till Sverige och visar träffar i Skåne först. Läs mer om [Open-Meteos licens](https://open-meteo.com/en/licence) och [villkor för tjänsten](https://open-meteo.com/en/terms).
