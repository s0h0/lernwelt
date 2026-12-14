# Gestaltungsstandard für Lernwelt-Module

Die Heimat-Expedition dient als Vorbild. Kinder sollen sich in einem neuen Fach sofort zurechtfinden und dort etwas ausprobieren können, das zum Lernziel passt.

## Der gemeinsame Aufbau

1. Oben stehen der Rückweg zur Lernwelt, das aktive Profil und die XP. Der aktuelle Bereich ist in der Navigation markiert.
2. Das Startbild zeigt das Thema. Ein kurzer Satz spricht das Kind direkt an. Ein großer Knopf startet eine Übung.
3. Darunter folgen die drei Kennzahlen XP, Anteil richtiger Antworten und Anzahl verschiedener gelöster Aufgaben. Vor dem ersten Versuch steht für die Quote ein Strich.
4. Unter **Wähle deine Mission** stehen sechs illustrierte Karten in fester Reihenfolge. Jede zeigt ein wiedererkennbares Motiv, einen Titel und eine kurze Erklärung. Die Karte ist als Ganzes bedienbar.
5. Jede Unterseite hat eine klare Überschrift. Die gemeinsamen Module zeigen daneben das Motiv der Mission oder der Station. Der Aufgabenbildschirm nennt den Auftrag, zeigt den Fortschritt und hält die Rückmeldung direkt bei der Handlung.

| Funktion | Neue Module | Heimat-Expedition | Motiv |
|---|---|---|---|
| Wissen aufbauen | Lernkarten | Entdeckerbuch | Buch |
| Selbst ausprobieren | Entdecken | Karten-Abenteuer | Karte |
| Üben | Training | Quiz-Arena | Zielscheibe |
| Spielen | Spiele | Paare finden | Controller |
| Probe schreiben | Generalprobe | Generalprobe | Klemmbrett |
| Fehler und Erfolge ansehen | Wiederholen | Schatzkammer | Pokal |

Bestehende Namen und Wege bleiben in der Heimat-Expedition verfügbar. Nutze `dashboard`, `tile` und `picture` aus [missions.mjs](../core/learning/missions.mjs) und die gemeinsamen [Stile](../assets/missions.css). Eigene Illustrationen werden lokal gebündelt. Text, Zustände und Beschriftungen müssen auch ohne das Bild verständlich sein.

## Was eine Mitmachstation leisten soll

Für neue vollständige Module gehören mindestens zwei verschiedene Tätigkeiten mit jeweils mindestens fünf Aufträgen dazu. Die ersten beiden Aufträge führen ein, die nächsten zwei verbinden Schritte, die weiteren verlangen Transfer. Kinder verändern etwas am Lerngegenstand und sehen die Folge unmittelbar. Eine reine Auswahl aus vorgegebenen Antworten reicht dafür nicht aus.

| Modul | Handlung | Weitere Handlung |
|---|---|---|
| Heimat-Expedition | Gebiete, Städte und Flüsse auf Karten erkunden und finden | Länder und Hauptstädte verbinden |
| Größenlabor | Eine analoge Uhr einstellen | Mit Münzen bezahlen und Wechselgeld legen |
| Zahlenmeister | Zahlen am Rechenrahmen bündeln | Auf einem Zahlenstrahl springen |
| Geometrie-Werkstatt | Ein Muster an einer Achse spiegeln | Würfeltürme nach Bauplan errichten |
| Rechtschreibdetektive | Wortteile im Satz korrigieren | Silbengrenzen setzen |
| Grammatik-Abenteuer | Wörter und Satzglieder markieren | Sätze aus Bausteinen zusammensetzen |
| Rathaus-Expedition | Einrichtungen im Ortsplan von Lindenau finden | Eine Abstimmung im Ratssaal nachstellen |

- **Entdecken** öffnet eine Station mit einer Probieridee. Kinder dürfen sie wechseln, Eingaben ändern oder alles zurücksetzen. Es gibt keine Punkte und keinen Eintrag im Lernstand.
- **Aufträge starten** beginnt eine angeleitete Runde. Erst **Prüfen** oder **Ich weiß es noch nicht** wertet den Versuch. Lösungen erklären den Denkweg. Wiederholen öffnet dasselbe Werkzeug und dieselbe Aufgabe.
- Die Stationen sind zusätzlich über **Training** und **Spiele** erreichbar. Die Generalprobe bleibt getrennt und gibt Hinweise auf Lösungen erst nach Abschluss.
- Für jedes Lernziel die Quelle am Thema prüfen. Eigene Modellannahmen und Erweiterungen kennzeichnen. Im Ratssaal stimmen zum Beispiel vereinfacht neun Personen jeweils mit Ja oder Nein.

## Abnahme vor der Veröffentlichung

- [ ] Startseite und Unterseiten neben der Heimat-Expedition prüfen. Bei 320 px und am großen Bildschirm bleiben Texte, Aufgaben und Schaltflächen lesbar. Keine horizontale Verschiebung der Seite.
- [ ] Mit Touch, Maus und Tastatur lassen sich dieselben Lösungen erreichen. Große Ziele anstreben, für enge Markierungen zusätzliche Tasten vorsehen. Keine Pflicht zum Ziehen. Fokus sichtbar halten und dynamische Änderungen in Text ausgeben.
- [ ] Freies Ausprobieren, Korrektur, Zurücksetzen und richtige sowie falsche Lösung prüfen. Auch nach Neuladen und ohne Netz muss das Kind seine Fehler mit dem ursprünglichen Werkzeug üben können.
- [ ] Keine Profile, Eingaben oder Lösungswege übertragen. Nur die gemeinsamen lokalen Fortschrittsfunktionen nutzen. Neue Bilder und Skripte müssen im Offlineumfang enthalten sein.
- [ ] [Anleitung](module-authoring.md) befolgen. Lösungswege für alle Aufträge in `tests/station-solutions.cjs` ergänzen und die Tastaturprüfung in `tests/workshop-browser.cjs` erweitern. Die [Testfolge](../README.md) ausführen. Automatische Prüfungen durch Sichtkontrolle und Bedienproben ergänzen.

## Vorschule

Der eigene Einstieg [Meine erste Entdeckerreise](VORSCHULE.md) nutzt eine Karte mit sechs Orten. Für Kinder ohne Lesekenntnisse haben hörbare Hinweise, Bilder und klar erkennbare Handlungen Vorrang. Jede Aufgabe hat einen Lautsprecher, eine Hilfe, einen Neustart und eine Möglichkeit zum Weitergehen. Nachfahren ist auch durch Antippen des Sterns möglich. Der kurze Lernpfad ersetzt in der Vorschule die schulische Generalprobe. Die gemeinsamen Navigationsfarben, Profilanzeige und lokale Lernplanung bleiben erhalten.
