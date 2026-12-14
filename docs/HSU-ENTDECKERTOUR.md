# Deutschland und Bayern · Heimat-Expedition

Öffne **Heimat-Expedition → Entdeckertour**. Der Link auf [die Tour](../modules/klasse-4/hsu/heimat-expedition/index.html#entdeckertour) führt an der Startseite des Moduls vorbei. Die bisherigen Wege über Lernen, Quiz, Karten, Paare, Probe und Fortschritt bleiben erhalten.

## So übt ihr

- Über **Was weißt du schon?** könnt ihr abwechselnd eigene Beispiele nennen. Tippt auf eine Themenkarte für Anregungen. Die App hat kein Mikrofon und sammelt keine eigenen Angaben dazu.
- Beim Öffnen einer Station übt ihr zuerst frei. Wählt eure Antwort, ändert sie bei Bedarf und tippt auf **Prüfen**. **Auflösen** zeigt die Lösung auch ohne Versuch. Beides gibt keine Punkte. **Mit Punkten ↓** führt zu den gewerteten Runden. Dort startet **5 passende Aufgaben** eine kurze Runde nach dem bisherigen Lernstand. **Alle Aufgaben starten** spielt die ganze Station durch.
- **Kurz üben** wiederholt 7 Regierungssitze, 16 Landeshauptstädte, 9 Nachbarländer mit Hauptstädten oder Bundesstadt und 10 Sehenswürdigkeiten.
- Unter **Probe** oder unten in der Tour gibt es drei feste Runden mit je 20 Aufgaben. In A und B kommen zuerst fünf Aufgaben auf einer stummen Karte. In C wechselt die Darstellung zwischen Spielen und Wissensfragen. Bei Kartenaufgaben zeigt die Probe nur den gewählten Buchstaben. Prüfe deine Wahl vor dem Abgeben. Erst nach der letzten Aufgabe erscheinen Lösungen und Punkte. Beim Verlassen der laufenden Probe verfällt der Versuch.
- [Probe A und B](../modules/klasse-4/hsu/heimat-expedition/HSU-Proben.pdf) zum Schreiben und [Lösungen](../modules/klasse-4/hsu/heimat-expedition/HSU-Loesungen.pdf) zum Vergleichen sind separat verfügbar. Die digitalen Proben bieten auch Auswahlantworten.
- **Fehler erneut üben** wiederholt offene Aufgaben im passenden Spiel. Unter **Fortschritt** findest du auch die später fälligen Wiederholungen. Die üblichen Profile und Sicherungen gelten weiter.

## Tipps für die Lernbegleitung

- Tippt auf den **Karten** auf eine markierte Fläche, ein Gewässer, ein Bergsymbol oder einen Buchstaben. Die Knöpfe mit den gleichen Buchstaben sind eine Alternative für kleine Ziele und für die Tastatur. Beim freien Erkunden erscheint der Name sofort. Auf der Lösungsseite könnt ihr andere Ziele vergleichen. Eine neue Wahl dort ändert die Wertung nicht. Die farbigen Landschaften sind eine grobe Orientierung, ihre Grenzen sind vereinfacht.
- Lest beim **Fakten-Detektiv** die Aussage laut vor. Stimmt sie? Erst nach der Entscheidung erscheint die zweite Frage. Ihr könnt eure erste Wahl noch ändern. Prüft beide Antworten zusammen. Nur wenn beide richtig sind, gibt es den Buchstaben. Das Lösungswort im freien Spiel gilt für diesen Stationsbesuch. Unten seht ihr getrennt die Buchstaben aus gewerteten Runden.
- Achtet bei **Zeitreise und Wappen** darauf, welcher Schritt gerade gefragt ist. Mit **Letzten Schritt zurück** könnt ihr einen einzelnen Baustein korrigieren.
- Bei spielerischen **Lernkarten** könnt ihr direkt auf der Vorderseite mitmachen. Wie bisher zählt erst **Gewusst!** für den Lernstand.

## Vom Lernstoff zum Spiel

| Station | Inhalt und Handlung |
|---|---|
| Bayern entdecken | Ordne sieben Bezirken Regierungssitze, Landschaften und Ziele zu. Unterscheide Ansbach und Nürnberg. Erkläre den Freistaat und seine Nachbarn. |
| Europa-Entdecker | Finde die neun Nachbarn auf der Karte. Verbinde die Länder mit ihren Hauptstädten. Bern ist die Bundesstadt der Schweiz. |
| Landschaftsreise | Finde Städte, Seen, Flüsse, Meere und Alpen. Vergleiche die Großlandschaften von Nord nach Süd. Für den Heimatort und weitere Städte nutze auch das Karten-Abenteuer. |
| Wappen-Werkstatt | Male Streifen und Bundesadler aus. Baue einen vereinfachten Schild. Deute Rechen, Panther, Löwen, Rauten und Volkskrone. Die Zeichnungen sind Lernsymbole. |
| Hymnenstudio | Starte oder stoppe eine einstimmige Melodie. Lies die erste Strophe der Bayernhymne oder die dritte Strophe des Liedes der Deutschen mit. Ergänze Lücken und ordne Text und Musik zu. |
| Sehenswürdigkeiten-Safari | Erkenne Bauwerke und das Wattenmeer anhand eigener Zeichnungen. Ordne sie Orten zu. |
| Berlin-Expedition | Besuche Brandenburger Tor, Reichstagsgebäude, Fernsehturm, Alexanderplatz und Museumsinsel. Unterscheide die politischen Ämter. |
| Zeitreise | Lege die Ereignisse der Reihe nach. Unterscheide Gründung, Bau und Öffnung der Mauer sowie Wiedervereinigung. |
| Fakten-Detektiv | Beurteile zwölf Aussagen und löse je eine Zusatzfrage. Richtige Spuren ergeben ein Lösungswort. Auch Kurioses über Brot, Gartenzwerge, Uhren und Fruchtgummi kommt vor. |
| Buchstaben-Safari | Markiere Anfang und Ende eines Städtenamens waagerecht oder senkrecht. Du kannst Pfeiltasten und Eingabetaste verwenden oder den Namen eingeben. |

## Prüfroutine bei Änderungen

Prüfe jede Station einmal frei und in der gewerteten Runde. Die Aufgabe soll vor der Bedienhilfe stehen. Teste eine richtige, eine falsche und eine korrigierte Wahl. Auf Karten auch neben den Buchstaben tippen. Prüfe bei Detektivfragen beide Teilantworten getrennt und bei Liedzeilen genau eine Lücke. Kontrolliere die gemischte Probe auf vorzeitig sichtbare Lösungen. Bei der Überarbeitung blieben die Aufgaben-IDs und die Buchstaben der Druckproben erhalten.

Die Tests in `tests/expedition.test.cjs` prüfen die Daten. `tests/validation-browser.cjs` spielt die Stationen und Proben mit den hinterlegten Lösungen durch und prüft zusätzlich echte Touch-Ereignisse an ausgewählten Kartenstellen. Diese Tests können weder die Verständlichkeit für einzelne Kinder noch die fachliche Richtigkeit der Lösungsschlüssel beurteilen.

## Fachlicher Rahmen

Der [LehrplanPLUS HSU 3/4, Abschnitt 5.1](https://www.lehrplanplus.bayern.de/fachlehrplan/grundschule/4/hsu) nennt Orientierung, Merkmale und Lesen von Karten sowie die Einordnung des Heimatorts in größere Räume. Die Kartenaufträge üben diese Kompetenzen. Einzelne Fakten, Lieder, Jahreszahlen und Listen sind Vertiefung oder Zusatzwissen zum behandelten Stoff. Die Übungsproben sind eigene Vorschläge. Welche Aufgaben in einer Schulprobe vorkommen, entscheidet die Lehrkraft.

Stand der Prüfung am 14. Dezember 2026

- [Bayerisches Landesportal](https://www.bayern.de/der-freistaat/) für Staatsform, Wappen, Flaggen, Hymne, Fläche und Größenordnung der Bevölkerung. Die Schweiz ist von Bayern über den Bodensee erreichbar. Zu ihr gibt es keine bayerische Landgrenze.
- [Bundesrat](https://www.bundesrat.de/DE/bundesrat/laender/laender-node.html), [Kanzlerwahl](https://www.bundestag.de/parlament/aufgaben/kanzlerwahl), [Bundeskanzler](https://www.bundeskanzler.de/bk-de), [Bundespräsident](https://www.bundespraesident.de/DE/startseite/startseite_node.html), [Ministerpräsident](https://www.bayern.de/staatsregierung/ministerpraesident/) und [Deutsche Einheit](https://www.bundesregierung.de/breg-de/themen/deutsche-einheit). Amtsnamen bei jedem Wechsel prüfen.
- [Statistisches Bundesamt](https://www.destatis.de/DE/Themen/Gesellschaft-Umwelt/Bevoelkerung/Bevoelkerungsstand/_inhalt.html) für rund 83,3 Millionen Einwohner in Deutschland am 30. Juni 2026. Abweichende ältere Werte werden in den beiden Heftproben nicht abgefragt.
- [Nationalhymne beim Bundestag](https://www.bundestag.de/parlament/symbole/hymne) und [Notenblatt der Bayernhymne](https://www.bayern.de/wp-content/uploads/2020/09/Bayernhymne_Noten-Textblatt-scaled.jpg). Zu den Karten siehe [Quellen und Rechte](../THIRD_PARTY_NOTICES.md).

Für den Betrieb ohne Internet einmal online öffnen und die vollständige Installation abwarten. Die Musik wird direkt im Browser erzeugt. Externe Quellen erfordern eine Netzverbindung.
