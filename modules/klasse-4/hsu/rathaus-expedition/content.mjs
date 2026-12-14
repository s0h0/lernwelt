import { defineModule, topic } from '../../../../core/learning/content.mjs';
const topics = [
  topic(
    'gemeinde',
    'Unsere Gemeinde',
    'HSU3/4 1.1',
    `Was ist eine Gemeinde?|Ein Ort oder mehrere Ortsteile bilden eine Gemeinde. Sie regelt viele Angelegenheiten vor Ort selbst.
Was bedeutet Kommune?|Kommune ist ein Sammelbegriff für die örtliche Ebene. Auch Städte sind Gemeinden.
Was ist ein Rathaus?|Hier arbeiten Beschäftigte der Gemeindeverwaltung. Oft tagt hier auch der Gemeinderat.
Ist Lindenau echt?|Unsere Beispiele spielen in einer erfundenen Gemeinde. Vergleiche sie mit deinem Wohnort.`,
    `ort|1|Wer kümmert sich um viele gemeinsame Dinge vor Ort?|Gemeinde|Bundestag|Europäisches Parlament|Vieles lässt sich direkt am Wohnort regeln.
haus|1|Wo findest du meist die Gemeindeverwaltung?|im Rathaus|im Bahnhof|im Kino|Das Rathaus ist eine Anlaufstelle für die Bevölkerung.
stadt|1|Welche Aussage stimmt?|Auch eine Stadt ist eine Gemeinde.|Nur Dörfer sind Gemeinden.|Eine Stadt ist ein Bundesland.|Städte regeln ebenfalls örtliche Aufgaben.
teil|2|Lindenau besteht aus drei Dörfern. Können sie zu einer Gemeinde gehören?|ja|nur zwei davon|nein|Eine Gemeinde kann mehrere Ortsteile haben.
privat|2|Was ist eine private Entscheidung?|mein Pausenbrot|der Bau des Rathauses|der Standort des Dorfplatzes|Über dein Brot entscheidest du mit deiner Familie.
platz|2|Was ist ein öffentlicher Ort?|Gemeindeplatz|privates Bad|eigenes Kinderzimmer|Öffentliche Plätze sind für die Allgemeinheit da.
frage|2|Wo suchst du verlässliche Öffnungszeiten des Rathauses?|auf der Gemeindeseite|in einem alten Roman|im Wetterbericht|Die Gemeinde veröffentlicht ihre eigenen Zeiten.
grenze|3|Eine Gemeindegrenze verläuft durch ein Waldstück. Was trennt sie?|Zuständigkeitsgebiete|immer zwei Staaten|Tag und Nacht|Gemeindegrenzen zeigen, welches Gebiet zu welcher Gemeinde gehört.
partner|3|Zwei Dörfer teilen sich eine Bücherei. Was ist ein möglicher Vorteil?|geteilte Kosten|doppelte Bücherpflicht|keine Regeln mehr|Gemeinsame Angebote können Geld sparen.
vergleich|3|Was ist beim Vergleich zweier Rathäuser wichtig?|Aufgaben und Angebote vergleichen|nur die Dachfarbe prüfen|nur die Fenster zählen|Die Arbeit für die Menschen ist wichtiger als das Gebäude.`,
  ),
  topic(
    'dienste',
    'Dienste für alle',
    'HSU3/4 1.1',
    `Was bedeutet Versorgung?|Zum Beispiel sauberes Trinkwasser bereitstellen. Gemeinden arbeiten dabei oft mit anderen zusammen.
Was bedeutet Entsorgung?|Abwasser und Abfälle müssen sicher behandelt werden. Je nach Ort arbeiten Gemeinden, Landkreise und Betriebe zusammen.
Wozu gibt es einen Bauhof?|Seine Beschäftigten pflegen zum Beispiel Grünanlagen oder reparieren Bänke und Wege.
Wer hilft bei einem Brand?|Die Feuerwehr löscht Brände und leistet technische Hilfe. In Bayern arbeiten viele Feuerwehrleute freiwillig.`,
    `brand|1|Wer löscht einen brennenden Schuppen?|Feuerwehr|Bücherei|Standesamt|Brandschutz ist eine wichtige Gemeindeaufgabe.
buch|1|Wo kannst du Bücher ausleihen?|Gemeindebücherei|Kläranlage|Wasserwerk|Büchereien unterstützen Lesen und Lernen.
wasser|1|Was liefert ein Wasserwerk?|Trinkwasser|Bücher|Stromrechnungen|Das Wasser gelangt über Leitungen zu den Häusern.
abwasser|2|Wozu dient eine Kläranlage?|Abwasser reinigen|Straßen bauen|Bäume pflanzen|Das Schmutzwasser wird in mehreren Schritten gereinigt.
winter|2|Was gehört zum Winterdienst?|Wege räumen|Ausweise ausstellen|Bücher sortieren|Schnee und Eis können Wege gefährlich machen.
bank|2|Eine Bank im Gemeindepark ist kaputt. Wer kann sie vor Ort reparieren?|Bauhof|Schulklasse ohne Werkzeug|Wahlamt|Der Bauhof kümmert sich oft um öffentliche Einrichtungen.
kultur|2|Welches Angebot gehört zur Kultur?|Gemeindekonzert|Müllabholung|Schneeräumen|Musik gehört zum kulturellen Leben.
schule|3|Welche Aufgabe hat eine Gemeinde als Trägerin des Schulaufwands häufig?|Schulgebäude erhalten|Noten festlegen|Zeugnisse schreiben|Sie kümmert sich um die Räume. Lehrkräfte bewerten die Leistungen.
kreislauf|3|Was ist ein Beispiel für Entsorgung?|Abwasser ableiten|Trinkwasser liefern|Schulbücher kaufen|Entsorgung führt Gebrauchtes oder Verschmutztes ab.
verbund|3|Warum betreiben mehrere Gemeinden zusammen eine Kläranlage?|Sie teilen Aufwand und Kosten.|Abwasser braucht keine Reinigung.|Jede Gemeinde verliert ihre Aufgaben.|Ein großer Betrieb kann gemeinsam organisiert werden.`,
  ),
  topic(
    'amt',
    'Ämter im Rathaus',
    'HSU3/4 1.1',
    `Wer leitet die Verwaltung?|In einer bayerischen Gemeinde leitet die erste Bürgermeisterin oder der erste Bürgermeister die Gemeindeverwaltung.
Was ist der Gemeinderat?|Ein gewähltes Gremium. Gemeinsam beraten und entscheiden seine Mitglieder über wichtige örtliche Fragen.
Was macht die Verwaltung?|Sie bereitet Entscheidungen vor, bearbeitet Anträge und setzt Beschlüsse um.
Was ist ein Amt?|Das Wort kann eine öffentliche Aufgabe oder eine Stelle der Verwaltung meinen. Achte auf den Zusammenhang.`,
    `leitung|1|Wer leitet in Lindenau die Gemeindeverwaltung?|Bürgermeisterin|Hausmeister|Klassensprecher|In unserem Beispiel steht eine Bürgermeisterin an der Spitze.
rat|1|Wie heißt der Rat in einer Stadt meistens?|Stadtrat|Elternrat|Schülerrat|Der Stadtrat entspricht dort dem Gemeinderat.
antrag|1|Wer bearbeitet Anträge im Rathaus?|Verwaltung|Fußballteam|Schulchor|Beschäftigte prüfen die Unterlagen.
sitzung|2|Wer führt in Bayern normalerweise den Vorsitz im Gemeinderat?|erste Bürgermeisterin oder erster Bürgermeister|jüngstes Kind|Schulleitung|Der Vorsitz leitet die Sitzung.
wahl|2|Wer bestimmt die Mitglieder des Gemeinderats?|Wahlberechtigte|ein einzelner Betrieb|nur die Bürgermeisterin|Die Mitglieder werden gewählt.
ausweis|2|Wohin gehst du mit einem Elternteil für einen Personalausweis?|zuständige Ausweisbehörde|Bücherei|Turnhalle|Oft findest du die Ausweisbehörde im Bürgerbüro.
beschluss|2|Was ist ein Beschluss?|eine getroffene Entscheidung|eine unbestätigte Idee|ein Gebäude|Nach der Beratung kann der Rat eine Entscheidung treffen.
vertreten|3|Die Bürgermeisterin spricht offiziell für die Gemeinde. Was tut sie?|Sie vertritt die Gemeinde.|Sie ersetzt alle Wahlen.|Sie ändert das Grundgesetz.|Eine Gemeinde braucht auch nach außen eine Vertretung.
plan|3|Der Rat will vor einer Entscheidung Kosten kennen. Wer kann Zahlen vorbereiten?|die Verwaltung|nur die jüngste Person|niemand|Die Verwaltung beschafft Informationen für die Beratung.
grenzen|3|Darf eine Bürgermeisterin allein alle wichtigen Ratsentscheidungen ersetzen?|nein|ja, nach jeder Wahl|ja, im Rathaus|Die Aufgaben sind verteilt. Für viele Fragen ist der Rat zuständig.`,
  ),
  topic(
    'wahl',
    'Demokratisch wählen',
    'HSU3/4 1.1',
    `Was bedeutet frei wählen?|Du entscheidest ohne Zwang. Niemand darf dir vorschreiben, wem du deine Stimme geben musst.
Was bedeutet geheim wählen?|Du kannst unbeobachtet abstimmen. Niemand muss erfahren, wie du gewählt hast.
Was ist eine Kandidatur?|Wer gewählt werden möchte, stellt sich zur Wahl und erklärt seine Ziele.
Wozu werden Stimmen gezählt?|Die Stimmen bestimmen nach den Wahlregeln das Ergebnis. In unseren Rechenbeispielen üben wir mit einer vereinfachten Klassenwahl.`,
    `geheim|1|Wo kann man unbeobachtet wählen?|Wahlkabine|Schulbühne|offene Bühne|Eine Kabine schützt die geheime Wahl.
zettel|1|Worauf wird bei einer Papierwahl die Stimme markiert?|Stimmzettel|Fahrkarte|Kassenbon|Der Zettel enthält die Wahlmöglichkeiten.
urne|1|Wohin kommt der ausgefüllte Zettel im Wahllokal?|Wahlurne|Schaufenster|offenes Regal|In der Urne werden die Stimmen gesammelt.
frei|2|Jemand droht dir, damit du ihn wählst. Was verletzt das?|freie Wahl|Pausenregel|Öffnungszeit|Eine Entscheidung unter Zwang ist nicht frei.
kandidat|2|Wie nennt man eine Person, die zur Wahl antritt?|Kandidatin oder Kandidat|Publikum|Wahlurne|Sie möchte ein Amt oder einen Sitz übernehmen.
ziel|2|Was hilft beim Vergleichen vor einer Wahl?|Vorschläge prüfen|nur Lieblingsfarben vergleichen|Gerüchte erfinden|Frage nach Zielen und Gründen.
recht|2|Muss jemand verraten, wen er gewählt hat?|nein|immer|nur den Nachbarn|Die Wahl ist geheim.
klasse|3|Klassenwahl mit je einer Stimme: Ali 9, Mia 12. Wer hat mehr Stimmen?|Mia|Ali|beide gleich viele|12 ist größer als 9. Dies ist ein vereinfachtes Beispiel.|choice|Vertiefung
zaehlen|3|Eine Klasse gibt 21 gültige Stimmen ab. 8 sind für Leo, der Rest für Pia. Wie viele hat Pia?|13|12|14|Ziehe 8 von 21 ab.|number|Vertiefung
zugang|3|Eine Person im Rollstuhl erreicht die Kabine nicht. Was hilft?|barrierefreier Zugang|Stimme öffentlich ausrufen|Teilnahme verweigern|Alle Wahlberechtigten sollen selbstbestimmt teilnehmen können.`,
  ),
  topic(
    'rat',
    'Von der Idee zum Beschluss',
    'HSU3/4 1.1',
    `Wie beginnt eine Beratung?|Eine Idee wird vorgestellt. Dann werden Fragen, Vorteile und Nachteile gesammelt.
Was ist eine Tagesordnung?|Eine Liste der Themen, die in einer Sitzung besprochen werden sollen.
Was bedeutet Mehrheit?|Bei unserem einfachen Modell gewinnt die Seite mit mehr Stimmen. Für echte Entscheidungen gelten die jeweiligen Regeln.
Was passiert nach dem Beschluss?|Die Verwaltung plant die Umsetzung. Zum Beispiel beauftragt sie einen Betrieb und prüft das Ergebnis.`,
    `idee|1|Was kommt bei einer neuen Idee zuerst?|Vorschlag vorstellen|fertiges Werk eröffnen|Rechnung bezahlen|Zuerst muss die Idee bekannt sein.
liste|1|Wo stehen die Themen der Sitzung?|Tagesordnung|Speisekarte|Stundenplan|Die Tagesordnung hilft bei der Vorbereitung.
reden|1|Was gehört zu einer fairen Beratung?|ausreden lassen|andere anschreien|Ohren zuhalten|Zuhören hilft beim Verstehen.
zahlen|2|Welches Argument spricht für einen schattigen Spielplatz?|Schutz vor Sonne|Ich habe immer recht.|Alle anderen irren.|Ein Argument nennt einen nachvollziehbaren Grund.
protokoll|2|Wo können Ergebnisse einer Sitzung festgehalten werden?|Protokoll|Atlas|Wörterbuch|Ein Protokoll dokumentiert den Ablauf oder die Ergebnisse.
budget|2|Was sollte der Rat vor dem Bau prüfen?|Kosten und Standort|nur die Lieblingsfarbe|nur den Wochentag|Der Platz muss geeignet und die Idee bezahlbar sein.
auftrag|2|Was folgt auf einen Baubeschluss normalerweise?|Umsetzung planen|sofort die Eröffnung feiern|Wahlzettel zerreißen|Eine Entscheidung muss in konkrete Schritte übersetzt werden.
mehrheit|3|Modellabstimmung: 7 für A und 5 für B. Welche Seite hat die Mehrheit?|A|B|keine|Sieben Stimmen sind mehr als fünf.|choice|Vertiefung
gleich|3|Je sechs Stimmen für zwei Ideen. Was liegt vor?|Gleichstand|Mehrheit für A|Mehrheit für B|Keine Seite hat mehr Stimmen.|choice|Vertiefung
minderheit|3|Ein Antrag verliert. Wie geht man fair mit der Minderheit um?|Bedenken weiter ernst nehmen|Rederecht für immer entziehen|alle auslachen|Auch wer unterliegt, darf seine Meinung vertreten.`,
  ),
  topic(
    'mitreden',
    'Mitreden als Kind',
    'HSU3/4 1.1',
    `Wie kannst du mitreden?|Sammle Ideen in der Klasse. Fragt bei der Gemeinde nach, wie ihr eure Vorschläge vorstellen könnt.
Wie entsteht ein guter Vorschlag?|Beschreibe das Problem, nenne einen Ort und erkläre, wem deine Lösung hilft.
Was ist ein Kompromiss?|Beide Seiten gehen aufeinander zu. Zum Beispiel erhält der Hof eine Ruhezone und eine Spielfläche.
Was ist ein Kinderparlament?|Manche Orte bieten ein Gremium für Kinder an. Seine Aufgaben können von Ort zu Ort verschieden sein.`,
    `weg|1|Du möchtest einen sicheren Schulweg. Was hilft zuerst?|Problem genau beschreiben|nichts erklären|Gerüchte verbreiten|Nenne zum Beispiel die unübersichtliche Kreuzung.
hoeren|1|Eine Mitschülerin hat eine andere Idee. Was tust du?|zuhören|auslachen|unterbrechen|Verschiedene Ideen können einander ergänzen.
brief|1|Welcher Beginn ist höflich?|Guten Tag, wir haben eine Idee.|Ihr macht alles falsch!|Hört sofort auf!|Eine freundliche Anrede erleichtert das Gespräch.
ort|2|Wo kann die Klasse einen gemeinsamen Vorschlag besprechen?|im Klassenrat|nur im Supermarkt|nirgendwo|Der Klassenrat bietet Zeit zum Beraten.
beleg|2|Wie belegt ihr, dass Fahrradständer fehlen?|freie Plätze mehrmals zählen|eine Zahl erfinden|ein Gerücht wiederholen|Beobachtungen stützen euren Vorschlag.
kontakt|2|Wo erfahrt ihr, ob es einen Jugendrat gibt?|bei der Gemeinde|nur im Wörterbuch|im Fahrplan|Die Angebote unterscheiden sich je nach Ort.
regel|2|Welche Regel hilft einem Gespräch?|abwechselnd sprechen|nur die Lautesten sprechen|alle gleichzeitig sprechen|Jede Person soll zu Wort kommen.
kompromiss|3|Lesen und Ballspielen im Hof. Welcher Vorschlag verbindet beide Wünsche?|getrennte Bereiche|nur Ballspiele|nur Lesen|Zwei Bereiche berücksichtigen beide Interessen.
platz|3|Wessen Meinung ist beim Umbau eines Spielplatzes besonders hilfreich?|auch die der spielenden Kinder|nur die der Lieferfirma|nur die der Autofahrer|Kinder wissen aus Erfahrung, wie sie den Platz nutzen.
nachfrage|3|Die Gemeinde prüft euren Brief. Was ist ein sinnvoller nächster Schritt?|nach einiger Zeit höflich nachfragen|sofort eine Zusage erfinden|private Nachrichten veröffentlichen|Gebt der Gemeinde Zeit und erkundigt euch nach dem Stand.`,
  ),
];
export default {
  ...defineModule('klasse-4.hsu.rathaus-expedition', topics),
  title: 'Rathaus-Expedition',
  subject: 'HSU',
  intro: 'Willkommen in der erfundenen Gemeinde Lindenau. Wer entscheidet hier und wie kannst du mitreden?',
};
