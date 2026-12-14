# Vorschule · Meine erste Entdeckerreise

Die Vorschule ist ein eigener Einstieg für fünf- bis sechsjährige Kinder. Es ist kein Lesen erforderlich. Der Weg wechselt zwischen Sprache und Mathematik. Ein Kind kann jederzeit eine Station erneut besuchen.

## Themen vor der Spielgestaltung

| Bereich | Lernziele in der Reihenfolge des Wegs |
|---|---|
| Sprache und Laute | Bilder benennen, Geräusche unterscheiden, Anlaute hören, gleiche Anlaute finden, Reime erkennen, Laute mit Schrift verbinden, Silben hören |
| Buchstaben | Zeichen entdecken, Groß- und Kleinbuchstaben erkennen, Paare bilden, ähnliche Zeichen unterscheiden, Linien und Bögen erproben, Sonderzeichen kennenlernen |
| Zahlen | 1–3, bis 5, bis 10, Null, Reihenfolge, Lücken, Nachbarzahlen und Ziffernformen |
| Mengen | Eins zu eins zuordnen, kleine Mengen erfassen, Fingerbilder, Würfelbilder, Anzahl herstellen, vergleichen, angleichen, eins mehr oder weniger, aufteilen |

Der [Themenkatalog](../modules/vorschule/entdeckerreise/path.mjs) benennt alle 31 Lektionen mit Lernziel, Themenbereich und Wegabschnitt. Die Zahlenauswahl nach Gehör zieht sich durch mehrere Stationen.

## Einordnung

[AVBayKiBiG § 5 Abs. 1](https://www.gesetze-bayern.de/Content/Document/BayAVKiBiG-5) nennt unter anderem Wortschatz, Begriffs- und Lautbildung. [§ 6](https://www.gesetze-bayern.de/Content/Document/BayAVKiBiG-6) nennt das altersgerechte Erkennen und Benennen von Zahlen und Mengen. Geprüft am 14.12.2026. Lernwelt greift ausgewählte Ziele auf. Buchstabenkurs, Ziffernschreiben, Zahlenraum, Reihenfolge und Belohnungen sind eigene ergänzende Anregungen. Die Spiele sind weder Sprachstandserhebung noch Schulfähigkeitstest.

## Übungsbank und Stimme

Vier Aufgaben bilden eine Runde. Zu Beginn gelten die leichtesten Aufgaben als Ziel. Die vorhandene Lernplanung steuert danach Schwierigkeit und Wiedervorlage. Drei verschiedene selbst gelöste Aufgaben ergeben einen Stern. Katalog und Weg verwenden stabile Schlüssel. Neue Varianten am Ende ergänzen und bestehende IDs unverändert lassen.

Die Sprachbank wird ausschließlich aus redaktionellen Texten erzeugt. Die Audiodatei enthält kurze deutsche Clips als 16-kHz-µ-Law-Daten. Der Index enthält Byteposition und Länge pro Clip. Zum Erneuern mit Python 3.12 und piper-tts 1.3.0 das Modell und die zugehörige .onnx.json in dasselbe Verzeichnis laden und `python3 tools/vorschule-voice.py /pfad/de_DE-thorsten-medium.onnx` aufrufen. Der Cache neben dem Modell kann bei Modellwechsel durch ein neues Arbeitsverzeichnis umgangen werden. Nach jeder Änderung Kürzel, Eigennamen und Anlautpaare anhören. Automatische Abdeckungstests ersetzen diese Hörprobe nicht.

Im **Lautdetektiv** hören Kinder zwei langsam gesprochene Wörter mit demselben Anlaut und verschiedenen Folgevokalen, etwa „Hand … Hut“. Dann wählen sie ein Bild, dessen Name genauso anfängt. Keines der beiden Beispiele gehört zur Bildauswahl. Die Ohr-Taste wiederholt das Wortpaar, der Lautsprecher die ganze Aufgabe.

## So spielt ihr

1. Im Portal auf **Vorschule** tippen. Mit dem großen grünen Pfeil beginnt die empfohlene Runde. Zum Wiederholen einer Aufgabe auf den Lautsprecher tippen.
2. Eine Antwort ausprobieren und mit dem grünen Haken prüfen. Die Glühbirne markiert einen möglichen nächsten Schritt. Der runde Pfeil setzt den Versuch zurück. Es gibt keine Zeitwertung. Beim Blitzblick erscheint die Menge nach dem Tippen auf das Auge und lässt sich beliebig oft wiederholen.
3. Ein Stern entsteht nach drei verschiedenen beim ersten Prüfen gelösten Aufgaben derselben Lektion. Bei einem Fehler darf das Kind die Lösung gleich ausprobieren. Die Aufgabe bleibt für eine spätere selbstständige Wiederholung vorgemerkt. Das Entdeckerbuch zeigt Sterne, Garten und Tiere.
4. Über **Frei spielen** gelingt der Einstieg ohne Wertung. Im Elternbereich lassen sich Stimme, Musik und Spieleffekte getrennt schalten. Für Lautspiele ist Ton wichtig. Das Mikrofon wird nie verwendet.

| Ort | Spiele |
|---|---|
| Startdorf | Sprechende Bilder, Hasen füttern, Geräuschesafari, erste Zahlen |
| Lautewald | Lautdetektiv, Blitzblick, Lautschatz, Zahlenangeln, Reime, Fingerbilder |
| ABC-Insel | ABC-Safari, Würfelbilder, Ballons, Apfelernte und Marienkäfer, Laut und Zeichen |
| Zahlenwiese | Froschsprünge, Buchstabensuppe, Honig vergleichen, Memory, Null, Blumengarten |
| Zahlenbrücke | Zug, Wäscheleine, Lücken füllen, Zauberstift und Buchstabenpuzzle, Eisdiele |
| Schatzschloss | Silbentrommel, Countdown, Sonderzeichen, Nachfahren und Zahlensuche, Kekse verteilen |

Für die Nutzung ohne Netz das Portal zunächst mit Internet öffnen und die Bestätigung der Offline-Bereitschaft abwarten. Bei fehlendem Ton die Lautstärke prüfen und den Lautsprecher antippen. Die synthetische Aussprache und die Verständlichkeit der Geräusche sollten vor dem Einsatz in einer Gruppe von einer erwachsenen Person geprüft werden.
