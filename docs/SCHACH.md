# Mit Fini Schach lernen

[Zum Schachabenteuer](../modules/vorschule/schachabenteuer/index.html) · [Lernziele und Aufgaben](../modules/vorschule/schachabenteuer/bank.mjs) · [Entwurf](SCHACH-PLAN.md)

Das Schachabenteuer ist freiwilliges Zusatzwissen für Kinder von fünf bis sieben Jahren. Die Karte steht im Portal neben der Entdeckerreise, unabhängig von der Klassenwahl. Beide Angebote nutzen dasselbe lokale Profil und haben getrennte Sterne.

## Zum Ausprobieren

- **Los geht’s** beginnt mit dem Turm. Fini benennt die Figur und zeigt ihre Zinnen. Die Reise empfiehlt danach jeweils die erste Lektion ohne Stern.
- **Turm-Abenteuer** ist eine eigene Proberunde ohne Wertung. Nach vier Bilderrätseln wechseln sich Brettvergleiche und Schlüsselaufgaben ab. Mit dem Turm nach rechts zum Schlüssel ziehen, dann nach oben zur Truhe.
- **Album** zeigt alle sechs Figuren in beiden Farben. Ein Tipp auf eine Figur spielt ihre Erklärung ab. Auf dem kleinen Brett darunter lässt sich die Figur von Punkt zu Punkt bewegen. Erneutes Antippen oben setzt die Figur zurück.
- **Frei spielen** öffnet die Aufgaben ohne Punkte. In jeder Welt gibt es auch eine Familienkarte zum Nachspielen am echten Brett.
- **Üben** bietet Fehler und fällige Wiederholungen an. Unter **Eltern** stehen die pro Lektion gelösten Varianten und Vorschläge für zu Hause.

## Sechs Welten

| Welt | Lektionen | Was das Kind tut |
|---|---:|---|
| Schachschloss | 12 | Figuren hören, erkennen, als Paar, Schatten oder Detail wiederfinden |
| Zauberwald | 3 | Farben ergänzen, das Brett ausrichten, Wege erkennen |
| Burgenstadt | 5 | Freie Plätze besetzen und falsch aufgestellte Figuren aufspüren |
| Schatzinsel | 6 | Werte vergleichen, passend einkaufen, sortieren, Paare und fehlende Figuren finden |
| Tal der Figuren | 22 | Ziele auswählen, Bretter vergleichen, Schätze holen und Bauern beider Farben bewegen |
| Königsfestung | 8 | Blockaden, Schlagen, Zugwechsel, markierte Gefahren und kleine Hinderniswege lösen |

## So wechselt die Aufgabe

In „Turm entdecken“ zeigt das Kind zuerst auf den Turm neben einer anderen Figur. Dann sucht es den schwarzen Turm auf einem kleinen Brett. Im dritten Bild sieht es nur die Zinnen und sucht die passende Holzfigur. Zum Schluss tippt es auf den hellen Holzturm und sein schwarzes Gegenstück. Die anderen fünf Figuren haben eigene Merkmale. Beim Springer hilft der Pferdekopf, beim König das Kreuz.

![Die vier Karten zeigen die Figurenwahl, ein kleines Brett, die Zinnen über drei Holzfiguren und ein Paar aus hellem und dunklem Turm.](turm-entdecken.png)

Auch beim Üben der Regeln wechselt die Handlung. Das Kind dreht ein Brett selbst und vergleicht anschließend zwei Bretter. Es wählt einen Schatz aus oder zählt Edelsteine mit den Tasten + und −. Es setzt fehlende Figuren ein oder findet falsche. Bei den Zügen sucht es einen Schlüssel, vergleicht Wege auf kleinen Brettern oder zieht selbst zum Schatz.

Jede Lektion umfasst vier Aufgaben zum Verstehen, zwei zum Ausprobieren und zwei zum Anwenden. Die [Rundenauswahl](../modules/vorschule/schachabenteuer/variety.mjs) nimmt für jeden der vier Plätze eine von zwei Varianten. Die erste Runde beginnt mit den vier leichten Aufgaben. In weiteren Runden hat eine fällige Wiederholung Vorrang. Danach kommen zuerst die seltener gelösten Aufgaben und bei Gleichstand die zur Lernstufe passenden. Die vier Aufträge einer Lektionsrunde sind verschieden. Beim Korrigieren einer Antwort bleiben die Auswahlbilder an ihrem Platz.

Das erste Prüfen zählt einmal, auch wenn das Kind anschließend korrigiert. Bei den Zugfolgen erkennt das Brett einen falschen Schritt sofort. Die Lösung aufzudecken oder zu überspringen merkt die Aufgabe zur Wiederholung vor. Drei verschiedene selbst gelöste Varianten einer Lektion ergeben einen Stern. Nach der Runde lassen sich weitere Aufgaben zum selben Thema wählen.

**Bedienung.** Antippen oder mit Tab und Eingabe auswählen. Die Pfeiltasten bewegen den Fokus auf Aufgabenbrettern. Beim großen Brett gibt es zusätzliche Richtungstasten unter dem Brett. Die Glühbirne erklärt eine Regel. Der runde Pfeil setzt den Versuch zurück. Der Haken prüft. Nach dem Lösen öffnet „Erklärung“ die Rückseite der Karte.

**Spielregeln.** Die Übungen orientieren sich an den [FIDE-Schachregeln, Artikel 1 bis 3](https://www.schachbund.de/files/dsb/srk/fide-regeln/FIDE-Regeln_2023_ger_20230304.pdf). Das echte Brett hat acht mal acht Felder. Kleine Bretter sind Übungsflächen. Die Schatzjagd erlaubt mehrere Schritte derselben Figur, in der Partie ziehen beide Seiten abwechselnd. Die Werte 1, 3, 3, 5 und 9 helfen beim Vergleich. Der König ist unersetzlich. Die Königsübungen geben Gefahren vor. Die App prüft keine ganzen Partien. Schach, Matt, Patt, Umwandlung, Rochade und en passant bleiben spätere Themen.

## Redaktion und Technik

Das Modul hat die ID `vorschule.schachabenteuer`. Die Aufgaben-IDs bestehen aus `schach.`, einem festen Lektionsschlüssel und der Variantennummer. Neue Varianten anhängen. Vorhandene Stellungen und ihre Schlüssel zusammen erhalten. Auswahl, Wege und Animationen bleiben im Arbeitsspeicher. Nur bewertete Ergebnisse gehen in die gemeinsamen lokalen Profildaten ein. Die App benötigt kein Konto und kein Mikrofon.

Die Aufgabe steht auf der Vorderseite, die erklärte Lösung auf der Rückseite. [ChessClue](https://www.chessclue.com/) gab die Anregung zu den drei Stufen, [ChessWorld](https://www.chessworld.io/) zu den Landschaften und Missionen. Alle Aufgaben und Schachgrafiken wurden für Lernwelt erstellt. Fini stammt aus der Entdeckerreise.

Für den Offlinebetrieb einmal das Portal mit Internet öffnen und auf die Offline-Bereitschaft warten. Die deutsche Sprachbank umfasst 322 Clips (etwa 10 MiB). Das Lautsprechersymbol im Kopf schaltet die Stimme, der Lautsprecher in einer Aufgabe wiederholt den Auftrag. Ist kein Ton verfügbar, unterstützen zusätzliche Beispielbilder die Figurenwahl.

Zum Aktualisieren der Clips mit derselben [Piper-Umgebung wie in der Vorschule](VORSCHULE.md) den Befehl `python3 tools/vorschule-voice.py /pfad/de_DE-thorsten-medium.onnx --schach` ausführen. Die Texte kommen aus [schach-voice.mjs](../tools/schach-voice.mjs). Ohne die Option wird wie bisher die Entdeckerreise erzeugt. Nach Änderungen Sprachbank und Index gemeinsam prüfen und auf einem Zielgerät anhören.

Die [Testfolge](../README.md) umfasst die Regelprüfung, alle 448 Varianten und 13 Demoaufgaben, Sprachstart, Wiederholung, Sicherungsrückspiel und Bedienung ohne Netz. Vor der Freigabe mit Kindern erproben, ob sie beim Wechsel von Weiß zu Schwarz und vom Bildschirm zum echten Brett die Figuren und Wege wiedererkennen.
