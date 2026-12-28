# Mit Fini Schach lernen

[Zum Schachabenteuer](../modules/vorschule/schachabenteuer/index.html) · [Lernweg](../modules/vorschule/schachabenteuer/journey.mjs) · [Übungen](../modules/vorschule/schachabenteuer/bank.mjs) · [Minispiele](../modules/vorschule/schachabenteuer/arena.mjs)

Das freiwillige Zusatzangebot richtet sich an Kinder von fünf bis sieben Jahren. Die Karte ist im Portal bei jeder Klassenwahl sichtbar. Ein lokales Profil kann für alle Lernwelten genutzt werden. Die Fortschritte bleiben je Modul getrennt.

## Der erste Zug

**Mein Abenteuer starten** führt über vier Aufgaben ins Spiel. Das Kind erkennt einen Turm, zieht zur Truhe, findet den Weg vor einem eigenen Bauern und schlägt einen gegnerischen Bauern. Nach einer Lösung bleibt Zeit zum Anschauen. Erst **Weiter** zeigt die nächste Aufgabe.

Eine Auswahl wird sofort geprüft. Bei Paaren, beim Aufstellen und auf längeren Wegen zählen erst vollständige Lösungen. Die Figur selbst anzutippen ist noch kein Zug. Zum Drehen gibt es einen runden Pfeil. Stimmt die Lage bereits, genügt ein Tipp auf die rechte untere Ecke. Die Glühbirne gibt einen Tipp, der gebogene Pfeil setzt den Versuch zurück. **Lösung** erscheint im Lernweg nach einem Tipp oder zwei Fehlversuchen. Nach einem Erfolg zeigt **Erklärung** den Lösungsweg.

Auf dem Brett funktionieren Antippen, Tabulator und Eingabetaste. Mit Pfeiltasten wechselt das ausgewählte Feld. Zusätzliche Richtungstasten lassen sich bei großen Brettern über das Kreuzsymbol einblenden.

## Acht Welten

| Welt | Lektionen | Spielziel |
|---|---:|---|
| Das Turmschloss | 7 | Mit dem Turm zwei Schlüssel holen und Fini befreien |
| Der Zauberwald | 5 | Drei Kristalle auf Diagonalen sammeln |
| Das Königreich | 10 | Gefahren erkennen und einem Turmschach entkommen |
| Die Pferdeinsel | 7 | Über Hindernisse zu den Sternen springen |
| Das Bauerndorf | 7 | Mit zwei Bauern gegen Fini antreten |
| Die Ritterburg | 5 | Einen bedrohten Bauern decken und sicher schlagen |
| Das Schachschloss | 14 | Das Brett aufbauen und mit der Dame den kürzesten Weg finden |
| Das große Turnier | 1 | Eine kleine Partie gegen Fini gewinnen |

**Mein Schloss** zeigt für jede Welt einen Schatz, sobald die zugehörigen Spiele im Lernweg gewonnen wurden. Die Familienkarte in jeder Welt regt zum Nachspielen am echten Brett an.

**Frei spielen** bietet alle Welten, das freie Brett und die 13 Aufgaben des Turm-Abenteuers ohne Wertung. Im **Album** zeigt jede Figur ihre Merkmale und Zugmöglichkeiten. **Üben** bietet Fehler und fällige Wiederholungen an. Unter **Eltern** stehen die Ergebnisse je Lektion, die Zahl der mit Hilfe gelösten Aufgaben und die gewonnenen Spiele.

## Fortschritt und Urkunde

Jede Lektion hat acht Varianten und vier Plätze pro Runde. Pro Platz wird eine von zwei Varianten ausgewählt. Die [Rundenauswahl](../modules/vorschule/schachabenteuer/variety.mjs) berücksichtigt fällige Wiederholungen, bisherige Lösungen und Lernstufe.

- **Bronze** und ein Stern werden für drei verschiedene selbst gelöste Varianten vergeben.
- **Silber** setzt zusätzlich mindestens eine selbst gelöste Variante der Stufe „Ausprobieren“ voraus.
- **Gold** setzt außerdem mindestens eine selbst gelöste Variante der Stufe „Anwenden“ voraus.

Pro Aufgabe zählt die erste bewertete Antwort. Ein Neustart löscht einen Fehler innerhalb der Aufgabe nicht. Eine mit Tipp gelöste Aufgabe wird separat gezählt und erneut angeboten. Eine aufgedeckte oder übersprungene Aufgabe wird zur Wiederholung vorgemerkt. Im verdeckten Memory gehört das Aufdecken unbekannter Karten zum Spiel.

Für die Urkunde sind 40 Kernlektionen, Gold in neun ausgewählten Lektionen und Siege in neun Spielen vorgesehen. Weitere 16 Lektionen stehen unter **Mehr zum Üben** bereit. Die Reihenfolge ist eine Empfehlung. Alle Welten sind frei zugänglich. Die Urkunde lässt sich drucken und enthält den lokalen Profilnamen. Im Gastmodus bleibt Platz zum Eintragen.

## Spielregeln

Die Übungen orientieren sich an den [FIDE-Schachregeln, Artikel 1 bis 3](https://handbook.fide.com/chapter/E012023). Ein echtes Brett hat acht mal acht Felder. Auf den kleinen Übungsbrettern gelten je nach Aufgabe vereinfachte Ziele. In der Schatzjagd zieht dieselbe Figur mehrmals. Im Bauernrennen und im Turnier beginnen die weißen Figuren und Fini antwortet mit Schwarz. Der erste Bauer am gegenüberliegenden Rand gewinnt. Im Turnier gewinnt auch, wer den gegnerischen Turm schlägt. Wer in diesen beiden Minispielen nicht mehr ziehen kann, verliert. Dies sind eigene Spielregeln für die Übungen. Eine vollständige Partie mit Matt, Patt, Rochade, Umwandlung und en passant ist nicht enthalten.

## Redaktion und Technik

Die Modul-ID bleibt `vorschule.schachabenteuer`. Die 448 Aufgaben behalten ihre IDs, Lösungen, Kompetenzschlüssel und Stufen. Die Karte ordnet die Lektionen unabhängig von der ursprünglichen Reihenfolge an. Das optionale Feld `chess` der lokalen Statistik enthält den Einführungsstatus, die Anzahl unterstützter Lösungen und die gewonnenen Spielkennungen. Alte Sicherungen bleiben lesbar. Keine Spielstellungen oder Namen werden an einen Schachdienst gesendet.

Für den Offlinebetrieb einmal das Portal mit Internet öffnen und auf die Offline-Bereitschaft warten. Die Sprachbank enthält 322 Basiseinträge und 63 weitere Aufnahmen. Beide Dateien werden lokal zwischengespeichert. Jede Sprachbank hat einen Index mit Startposition und Länge pro Clip. Die [Piper-Umgebung](VORSCHULE.md) mit dem Modell de_DE-thorsten-medium erzeugt beide Teile getrennt.

```sh
python3 tools/vorschule-voice.py /pfad/de_DE-thorsten-medium.onnx --schach
python3 tools/vorschule-voice.py /pfad/de_DE-thorsten-medium.onnx --coach
```

Der zweite Lauf verwendet den Index des ersten. Beide Indizes und Audiodateien zusammen prüfen. Die [Testfolge](../README.md) prüft unter anderem die automatische Auswertung, erreichbare Spielziele, Tastaturbedienung, Offlinebetrieb und Sicherungen. Aussprache und Verständlichkeit zusätzlich mit Kindern am Zielgerät prüfen.

[ChessClue](https://www.chessclue.com/) gab die Anregung zu den drei Stufen, [ChessWorld](https://www.chessworld.io/) zu den Landschaften und Missionen. Alle Aufgaben und Schachgrafiken wurden für Lernwelt erstellt. Fini stammt aus der Entdeckerreise.
