# Mein erstes Schachabenteuer mit Fini

> [Zur umgesetzten Fassung](SCHACH.md) mit sechs Welten und einer auf 13 Aufgaben erweiterten Turm-Demo. Die folgende Planung dokumentiert den ursprünglichen Entwurf.

**Umsetzungsplan · Zusatzwissen · 5–7 Jahre · Stand der Planung**
[Roadmap](IMPLEMENTATION_PLAN.md) · [Vorschulprinzipien](VORSCHULE.md) · [Modulvertrag](module-authoring.md) · [Gestaltung](module-design.md) · [Architektur](architecture.md)

**Ziel für die erste Veröffentlichung** — Ein Kind kann an einem echten Brett die sechs Figuren in beiden Farben zeigen und benennen, das Brett ausrichten, die Startstellung legen und die ungefähren Werte vergleichen. Es erkennt außerdem auf kleinen Übungsflächen, wie jede Figur zieht und schlägt. Das Kind braucht weder Lesekenntnisse noch Schachnotation. Fini spricht kurze Aufträge. Benennen geschieht mündlich mit einer Begleitperson, ohne Mikrofon.

Die erste Veröffentlichung umfasst A und B. C folgt separat. Eine ganze Partie, Computergegner, Zeitmessung, Eröffnungstraining und Turnierregeln gehören nicht zum ersten Lernziel. Der Plan ändert noch keine ausgelieferte Funktion.

## 1. Erste spielbare Runde als Qualitätsprobe

**„Der Turm sucht seinen Stern“** ist der erste interne Prototyp. Er prüft die ganze Bedienung an einer Figur. Im fertigen Lernweg verteilen sich die ersten beiden Aufgaben auf das Kennenlernen und die letzten beiden auf die Zuglektion. So bleiben die Lernstände für Erkennen und Ziehen getrennt.

Fini steht am Schlosstor. Ein großer weißer Turm erscheint. Beim Antippen leuchten kurz seine Zinnen auf. „Das ist der Turm. Schau dir die Zinnen an!“ Ein schwarzer Turm tritt daneben. Beide verwandeln sich in klassische Brettfiguren. Vor Aufgabe 3 fährt ein Turm einmal waagerecht und einmal senkrecht. Das Kind kann jede Vorführung wiederholen oder überspringen.

| Schritt | Gesprochener Auftrag | Was das Kind tut | Reaktion auf einen typischen Irrtum |
|---|---|---|---|
| 1 | „Zeig mir den Turm.“ | Zwischen Turm und Springer wählen | „Das ist der Springer. Wo sind die Zinnen?“ |
| 2 | „Finde beide Türme.“ | Weißen und schwarzen Turm zwischen Bauer und Läufer markieren | Bei nur einem Treffer beide Farben nebeneinander zeigen. „Es gibt noch einen.“ |
| 3 | „Welchen Stern erreicht der Turm in einem Zug?“ | Auf dem linken Brett Turm und Ziel antippen | Bei schrägem Ziel eine gerade Spur ab dem Turm zeigen. „Der Turm fährt gerade.“ |
| 4 | „Auf welchem Brett schafft es der Turm in einem Zug?“ | Zwischen den beiden rechten Brettern wählen, danach den Zug selbst ausführen | Bei Wahl B erst gerade bis zum Knick fahren. „Hier müsstest du abbiegen. Das wären zwei Züge.“ |

```text
3 · Ziel finden        4 · Brett A          4 · Brett B
· · · · ★              · ★ · ·              · · · ★
· · · · ·              · · · ·              · · · ·
· · ♖ · ★              · · · ·              · · · ·
· · · · ·              · ♜ · ·              · ♜ · ·
· · · · ·
```

Lösungen für die Redaktion, von oben und links ab 1 gezählt — Schritt 3 rechts in Zeile 3, Schritt 4 Brett A und das obere Feld in Spalte 2. Brettwahl und Zug bilden **einen** Versuch. Auf dem Bildschirm haben die Bretter wechselnde Feldfarben. Die Skizze zeigt nur Figuren und Ziele.

**Entscheidung vor der Serienproduktion** — Können Kinder die Figur wiedererkennen, den schwarzen Turm wie den weißen bewegen und einen neuen geraden Weg ohne eingezeichnete Lösung finden? Bei Verwechslung von Ziel und Auswahl zuerst Symbole und Rückmeldung überarbeiten. Erst danach weitere Figuren vertonen und illustrieren.

## 2. Weg durchs Schachschloss

Vier große Einstiege führen zur Reise, zum Figurenalbum, zum freien Spiel und zum Diplom. „Weiter“ startet die empfohlene Runde. Bereits besuchte Orte bleiben erreichbar. Ein kurzer Elternbereich bietet Ton, Lernstand je Fähigkeit und einen konkreten Spielvorschlag mit echten Figuren. Das Album ist von Beginn an nutzbar. Erfolge ergänzen die Karten um Abzeichen.

**A · Figuren, Brett und Werte** — 26 Lektionen, 104 Aufgabenplätze bei einer Runde je Lektion.

| Ort | Lektionen | Inhalt in Lernreihenfolge | Sichtbarer Erfolg |
|---|---:|---|---|
| 1 Schlosstor | 6 | Je eine Begegnung mit Turm, Springer, Bauer, Läufer, König und Dame | Nach dem Hören das richtige Bild antippen |
| 2 Figurendetektiv | 4 + 2 | Silhouette, Detail, König/Dame, Illustration zur Holzform, Farbpaare, alle einer Art | Auch in anderer Farbe und Darstellungsform sicher zuordnen |
| 3 Brettplatz | 3 | Farbmuster reparieren, Brett drehen, gerade und schräge Wege nachfahren | Helles Feld aus eigener Sicht rechts unten |
| 4 Aufbau | 5 | Türme, Springer und Läufer von außen nach innen, Mitte mit Dame auf eigener Farbe, Bauern davor, Gegenseite, gesamter Aufbau | Beide Seiten aus leerer Stellung legen |
| 12 Schatzkammer | 4 | Mengen legen, mehr/weniger, gleich viel, Gruppen vergleichen | Den Wert mit Steinen darstellen und Gleichstand erkennen |
| Rückweg A | 2 | Figuren in fremdem Figurensatz finden, Aufbaufehler entdecken | Transfer an ein echtes Brett |

Die Ortsnummern entsprechen dem Gesamtkonzept. Die Schatzkammer ist nach dem Kennenlernen als Abzweigung offen. Die Reise empfiehlt sie nach dem Aufbau und greift die Werte nach den Zügen erneut auf. Ein Kind kann direkt mit den Wegen weitermachen.

**B · Ziehen und Schlagen** — 30 Lektionen, weitere 120 Aufgabenplätze.

| Ort | Lektionen | Aufgabenfolge |
|---|---:|---|
| 5 Turm | 3 | Gerade Spur legen, Stern erreichen, Abbiegen erkennen |
| 6 Läufer | 3 | Diagonale nachfahren, Stern erreichen, unerreichbare Feldfarbe finden |
| 7 Dame | 3 | Gerade und schräge Wege kombinieren, Ziel wählen, Knick ausschließen |
| 8 König | 3 | Nachbarfelder, zu weite Schritte, markierte Gefahren meiden |
| 9 Springer | 5 | Zwei plus eins mit Punkten, L drehen, Rand und Ecke, Hindernis überspringen, alle Ziele finden |
| 10 Bauer | 5 | Vorwärtsrichtung, Startdoppelschritt, blockierter Weg, schräg schlagen, schwarze Bauern |
| 11 Freunde und Gegner | 5 | Eigene Figur im Weg, Gegner schlagen, dahinter gesperrt, Springer-Ausnahme, Weiß beginnt und Zugwechsel |
| Rückweg B | 3 | Zug vorhersagen, Brett auswählen, passende Figur wählen |

**C · König schützen** — Ort 13 beginnt mit Angriffswegen auf vollständigen Brettern. Danach folgen Flucht, Schlagen der angreifenden Figur, Dazwischenziehen und einfache Mattbilder. Ort 14 bündelt vier kurze gemischte Aufgaben als wiederholbares Diplom. Nach A und B gibt es bereits ein Grundlagenabzeichen. Bauernumwandlung, Patt, Rochade und en passant als spätere eigene Lektionen planen.

**Umfang der Aufgabenbank** — 56 Lektionen × 4 Plätze ergeben 224 Begegnungen pro erstem Durchgang. Für echte Abwechslung je Lektion mindestens vier einfache, zwei mittlere und zwei Transferaufgaben vorsehen, also mindestens 448 geprüfte Varianten. Diese Planungsgröße umfasst auch regelbasiert erzeugte Stellungen. Nur geänderte Auswahlreihenfolgen zählen nicht als neue Variante. Im ersten Durchlauf vier verschiedene Aufgaben, danach bevorzugt eine fällige Wiederholung und ungesehene Varianten passend zum Lernstand.

## 3. Werkzeuge und Aufgabenvielfalt

| Werkzeug | Erste Handlung | Aufbau und Transfer |
|---|---|---|
| Figurenbühne | Eine von zwei Figuren antippen | Bis sechs Optionen, mehrere Treffer, Schatten, Detailzoom, andere Figurensätze |
| Paartisch | Weißes und schwarzes Gegenstück verbinden | Offene Paare, dann verdecktes Memory mit höchstens drei Paaren zum Einstieg |
| Brettwerkstatt | Zwischen zwei Brettern wählen, Vierteldrehung ausprobieren | Fehlende Farbe ergänzen, Reihe nachlegen, verdrehte Stellung reparieren |
| Figurenablage | Auf einen Schatten setzen | Lücken schließen, zwei Figuren tauschen, ohne Schatten aufbauen |
| Sternensuche | Figur antippen, ein Ziel wählen | Mehrere Sterne, alle Zielfelder markieren, aus zwei Brettern wählen, passenden Zug vorführen |
| Zugkino | Bewegung anhalten und wiederholen | Zug erlaubt oder nicht, falschen Zug selbst verbessern, Ursache im Bild sehen |
| Schatzwaage | Steine einzeln auflegen | Vergleichen, Gleichstand herstellen, sortieren, zwei Gruppen abwägen |

**Konkrete Produktionsaufträge für zwei Mitmachstationen** — Jede Zeile ist frei veränderbar und auch als prüfbare Aufgabe verfügbar. Beim freien Spiel entfallen Wertung und Eintrag im Lernstand.

| Stufe | Figurenablage | Sternensuche |
|---|---|---|
| 1 | Zwei weiße Türme auf die Eckschatten legen | Turm auf 3×3 mittig, Ziel direkt rechts |
| 2 | Springer neben diese Türme stellen | Läufer auf 3×3 mittig, Ziel oben links |
| 3 | In der weißen Grundreihe König und Dame richtig ergänzen | Auf 5×5 die beiden geraden von drei Sternen markieren |
| 4 | Vertauschte schwarze Dame und schwarzen König korrigieren | Von zwei Turmwegen den ohne eigenen Bauern wählen und ausführen |
| 5 | Ohne Vorlage beide Grundreihen und Bauern aufbauen | Einen Springer über einen eigenen Stein zu einem freien L-Ziel bewegen |

**Stellungsaufbau** — Auf dem echten 8×8 aus weißer Sicht oben Schwarz, unten Weiß. Von links Turm, Springer, Läufer, Dame, König, Läufer, Springer, Turm. Weiße Dame auf d1, schwarze auf d8. Die acht Bauern jeder Seite stehen davor. Identische Figuren derselben Farbe sind austauschbar. Beim Drehen eines leeren Bretts sind beide Orientierungen mit hellem Feld rechts unten gültig. Steht bereits eine Armee, zählt zusätzlich die vorgegebene Perspektive.

**Schatzwaage** — Bauer 1, Springer und Läufer je 3, Turm 5, Dame 9. Steine in Fünfergruppen zeigen und einzeln hörbar zählen lassen. „Lege so viele Bauern wie ein Springer wert ist.“ „Wie viele Steine fehlen dem Läufer bis zum Turm?“ Bei 3 gegen 3 bleibt die Waage gerade. Den König als unersetzlich separat zeigen und aus Zahlenvergleichen ausschließen. Richtwerte erklären Material, eine konkrete Tauschentscheidung hängt auch von der Stellung ab.

**Rückmeldung** — Auswahl bleibt bis zum Haken änderbar. Erst ein kurzes Geräusch oder sichtbares Zeichen für die Auswahl, dann eine Erklärung am Objekt nach dem Prüfen. Bei einem Fehler den ersten abweichenden Schritt zeigen und direkt korrigieren lassen. Beispiel „Da steht dein Bauer. Dein Turm kann nur bis hierher.“ Hilfen stufenweise anbieten, vom erneuten Vorsprechen über den Blick auf ein Merkmal bis zur gemeinsamen Lösung. Sobald die Lösung gezeigt wird, bleibt nur noch ungewertetes Nachspielen. Kein Zeitdruck, keine Abzüge.

## 4. Bild, Ton und Bedienung

- Eigene lokale SVGs für sechs Silhouetten in beiden Farben. Für jede Figur eine freundliche Albumansicht und eine klare Brettansicht mit demselben Umriss. Zinnen, Pferdekopf, Schlitz, Kugel, Kreuz und Kronenspitzen auch klein prüfen. Holzoptik als dritte Darstellung für Transferaufgaben. Quellen und Nutzungsrechte dokumentieren.
- Schlosskarte mit Fini und sichtbarem nächstem Ort. Während der Aufgabe ruhiger Hintergrund, oben Rückweg und Profil, mittig ein Auftrag und die Spielfläche, darunter vier Fortschrittspunkte und eine feste Bedienleiste. Lautsprecher, Hilfe, Neustart, Haken und Weiter mit Bild und zugänglichem Namen. Rückmeldung nahe der Handlung, ohne das Brett zu verschieben.
- Figur antippen, Ziel antippen, prüfen. Ziehen optional. Auswahl mit Ring, freies Ziel mit Punkt, Schlagziel mit Ecken, gesperrter Weg mit Stoppsymbol. Farbe immer durch Form ergänzen. Bewegungen zeigen die Regel, etwa eine unterbrochene Spur am Hindernis und einen Bogen beim Springer. Bei reduzierter Bewegung Anfang und Ende statisch markieren.
- Große Auswahlflächen ab 48 CSS-Pixel anstreben. Auf 320 px zwei Miniaturen untereinander. Für enge 8×8-Felder zusätzlich vergrößerte Reihe oder Auswahl über große Richtungstasten mit Bestätigung und Brettübersicht. Pfeiltasten bewegen den Fokus, Eingabe wählt, Escape hebt die Auswahl auf. Feld, Inhalt und Änderung ansagen. Die Bedienung darf keine Koordinatenkenntnisse voraussetzen.
- Je Auftrag einen kurzen deutschen Satz, eigenes Tonzeichen für Erfolg, keine überlappenden Stimmen. Lokale Sprachbank nach [Vorschulvorbild](VORSCHULE.md) mit getrenntem Index erzeugen. Vorhandenes Werkzeug für den neuen Textbestand parametrieren, alte Clips unverändert lassen. Nach Bediengeste starten, beim Wechsel stoppen, Wiederholung anbieten. Bei fehlendem Ton zeigt eine stumme Beispieldemonstration die Bedienung. Reine Höraufträge durch Bildzuordnung ersetzen und unter eigener ID werten.

## 5. Einbau im Repository

**Vorschlag für die Architektur** — Der Schachkurs bekommt eine eigene Modul-ID, folgt didaktisch dem Vorschulmodell und benutzt dieselben Plattformfunktionen. Der bestehende Vorschulpfad behält seine 31 Lektionen. Das erhält auch den bisherigen Sternestand. Die Trennung als eigenes Zusatzangebot in der Autorenanleitung festhalten.

| Stelle | Geplante Änderung und Prüfpunkt |
|---|---|
| [Katalog](../core/catalog.json) | Ein Eintrag vom Typ `preschool`, ID `vorschule.schachabenteuer`, Pfad `modules/vorschule/schachabenteuer/index.html`. Zunächst `draft`, erst nach Abnahme `published`. Alterszeile und Titelbild aus Katalogdaten mit Rückfall auf die bisherigen Werte. |
| [Portal](../core/portal.js) | Die bisherige Suche nach dem ersten Vorschulmodul durch eine Liste veröffentlichter Angebote ersetzen. Eigene Karte „Schach · 5–7 Jahre“ im Vorschulbereich, weiterhin sichtbar bei Klasse 1. Keine zweite Kopie im Fachraster. Stabiler Rückweg zu `#vorschule`. |
| Neuer Modulordner | `index.html`, `start.mjs`, `journey.css` für Navigation, Profil, Eltern und Rückmeldung. `path.mjs` für Orte und Lernziele, `bank.mjs` für Aufgaben, `rules.mjs` für reine Schachfunktionen, `board.mjs` und `games.mjs` für die Bedienung, lokale Bild- und Audiodateien. |
| [Runden](../modules/vorschule/entdeckerreise/journey.mjs) und [Lernlogik](../core/learning/engine.mjs) | Das bestehende Vorschulmodul importiert seinen eigenen Aufgabenbestand. Gemeinsame Rundenauswahl, Stern- und Wiederholungslogik nur mit explizit übergebenem Aufgabenbestand teilen. Beide Module gegen getrennte Testdaten prüfen. |
| [Profile](../core/profiles.js) | `Lernwelt.active()`, `stats` und `save` pro Profil und Modul. Bestehende Sicherungen beibehalten. Nur bewertete Ergebnisse speichern. Auswahl, Stellung, Tonzustand und Animation bleiben im Arbeitsspeicher. |
| [Offlinebetrieb](../sw.js) | Sämtliche lokalen Abhängigkeiten relativ zur Einstiegsseite unter `assets` anmelden. Bei Veröffentlichung Cacheversion erhöhen. Vorher und nachher Downloadgröße messen, da die Sprachbank beim ersten Portalbesuch mitgeladen wird. |
| [Datenschutz](analytics.md) | Keine neuen Datenfelder oder Tracker. Höchstens vorhandenes Abschlussereignis über den Einwilligungsadapter. Keine Züge, Aufgaben-IDs, Sprachdaten oder Profile übertragen. |

**Aufgabenvertrag** — Feste Schlüssel für Lektion, Variante und Vorgabe. Beispiel `schach.turm.stern.rechts01` mit Lernziel `turm.gerade`, Stufe 1, 5×5, Start (3,3), Sterne (1,5) und (3,5), Lösung (3,5). Ergänzen um Auftrag, Tonreferenz, Hilfe, erklärende Antwort, Quelle und Kennzeichnung `Zusatzwissen`. Modelle und Lösungsschlüssel von der Darstellung trennen. Mehrfachauswahl als sortierte Menge, Aufbau als Belegung nach Farbe und Art vergleichen. Kein Speichern von Bildschirmpositionen. Neue Stellungen bekommen neue IDs. Dieselbe Aufgabe öffnet bei Wiederholung dieselbe Stellung.

**Wertung** — Stufe 1 zum Einstieg. Erstes Prüfen oder Überspringen einmalig über die gemeinsame Lernlogik verbuchen, Doppeltippen sperren. Überspringen als offen zur Wiederholung vormerken. Ein Stern pro Lektion nach drei verschiedenen beim ersten Prüfen gelösten Aufgaben, auch über Runden hinweg. Korrektur nach einem Fehler, Lösungsvorführung, Album, freies Spiel und Zurücksetzen erzeugen keine weiteren Punkte. Im Elternbereich „3 von 4 Aufgaben selbst gelöst“ nur für entsprechende Ergebnisse anzeigen. Ein einzelner Stern belegt keine dauerhafte Beherrschung.

## 6. Fachliche Prüffälle

Die Redaktion prüft die [FIDE-Schachregeln, Artikel 1–5](https://handbook.fide.com/chapter/E012023) vor Freigabe und dokumentiert den Stand. Kleine Bretter sind Ausschnitte zum Üben. Dort fragt Fini nach Wegen. Bei Fragen nach legalen Zügen in einer Partie ab C nur vollständige, geprüfte Stellungen mit beiden Königen verwenden. Vor C bei Königsaufgaben alle Gefahren vorgeben und nur Nachbarfelder außerhalb dieser Markierungen verlangen.

| Unabhängige Teststellung | Erwartung |
|---|---|
| Freies 5×5, Figur mittig | Turm 8, Läufer 8, Dame 16, Springer 8, König 8 geometrische Ziele. Springer in der Ecke 2. |
| Turm, freies Feld, eigene Figur, Stern in einer Reihe | Nur das erste Feld erreichbar. Mit gegnerischer Figur auch deren Feld, nie der Stern dahinter. Ebenso diagonal mit Läufer prüfen. |
| Springer mit besetzten Nachbarfeldern | Sprung erlaubt, eigenes Ziel gesperrt, gegnerisches Ziel schlagbar. |
| Weißer Bauer e2, schwarzer Bauer d3, e3 besetzt | Nur Schlag nach d3, kein Doppelschritt. Bei freiem e3 und besetztem e4 nur e3 und d3. Gespiegelt für Schwarz prüfen. |
| Weißer Bauer auf e4, freier Weg | Nur e5 vorwärts, keine zwei Schritte. Keine leeren Diagonalziele in diesen Übungen. |
| König in vollständiger Stellung | Nach dem Zug Angriffe neu berechnen. Auch Bauernangriffe auf leere Felder, benachbarten König und freigelegte Linien beachten. Könige werden nie geschlagen. |
| Auswahl zwischen Dame und Läufer für ein diagonales Ziel | Beide können es erreichen. Einzelwahl beim Erzeugen verwerfen oder explizit alle Lösungen verlangen. |

## 7. Arbeitspakete und Abnahme

Jedes Paket erhält einen überprüfbaren Zwischenstand im [Statusprotokoll](IMPLEMENTATION_STATUS.md). Die Kästchen betreffen die künftige Umsetzung.

- [ ] **P1 · Turmrunde.** Prototyp aus Abschnitt 1 im Entwurfsmodul mit echten SVGs und vier gesprochenen Aufträgen. Fehlversuch, Korrektur, Tastatur und stumme Variante vorführen. Auf Telefon und Tablet prüfen.
- [ ] **P2 · Plattform nach P1.** Modulkarte, getrennter Lernstand, Wiederholen und freies Spiel. Den ursprünglichen Vorschuleinstieg bei mehreren Karten über seine ID oder URL testen. Auch mit vertauschter Katalogreihenfolge und ausgeblendetem Entwurf prüfen.
- [ ] **P3 · Inhalt A nach P2.** Sechs Albumkarten, 26 Lektionen, Brettwerkstatt, Paare, Ablage und Waage. Mindestens 208 Varianten. Eine Begleitperson prüft, ob die Erkennung auf echte Figuren übertragbar ist.
- [ ] **P4 · Inhalt B nach P3.** 30 Lektionen, mindestens 240 Varianten, Sternensuche, Zugkino und freie Wege. Alle Prüffälle für A/B unabhängig lösen. Pro Figur auch Rand, Ecke und andere Farbe berücksichtigen.
- [ ] **P5 · Freigabe A+B.** Hörprobe aller neuen Texte, Lizenzprüfung, Testmatrix, private Vorschau und Praxistest. Erst danach Veröffentlichung vorschlagen. Merge durch die Projektverantwortlichen.
- [ ] **P6 · C separat.** Vollständige Zuglegalität fachlich absichern. Erst dann Königsschutz, Mattbilder und Diplom freigeben.

### Testmatrix für P1–P5

1. **Inhalte** — In `tests/schach.test.cjs` sämtliche Varianten auf stabile eindeutige IDs, lösbare Modelle, genaue Treffermengen, vorhandene Sprachclips und passende Stufe prüfen. Erwartete Ergebnisse aus unabhängigen Beispielen ableiten. Alle vier Orientierungen und 32 Figuren des Aufbaus prüfen.
2. **Bedienung** — `tests/schach-browser.cjs` aus [learning-browser](../tests/learning-browser.cjs) und [validation-browser](../tests/validation-browser.cjs) aufrufen. Nach Modul-ID unterscheiden, damit die bisherige Vorschulprüfung nur die Entdeckerreise bedient. Alle Varianten rendern, Hilfe und Lösung ausprobieren, je Werkzeug auch Fehler und Tastaturweg. Bei 320, 375, 768 und 1100 px Fokus, Kontrast, Touch-Treffer, kein seitliches Scrollen und reduzierte Bewegung kontrollieren.
3. **Lernstand** — Gast und zwei synthetische Profile. Falsche Antwort, Korrektur, Doppeltipp, Abbruch, Neustart, fällige Wiederholung, Stern und Sicherungsrückspiel prüfen. Vor und nach freiem Spiel gleiche Statistik. Bisherige Vorschulsterne bleiben erhalten.
4. **Betrieb** — Unter `/lernwelt/` nach bestätigter Offlinebereitschaft Netz trennen. Portal, beide Vorschulangebote, Brett, Bilder, Tonwiederholung und Fehlerwiederholung neu laden. Cachewechsel prüfen. Bestehende [Testfolge](../README.md) mit abgefangener Statistik und Offlineprüfungen in Chromium, Firefox und WebKit ausführen.
5. **Kinderprobe mit Begleitperson** — Mit Einverständnis je eine kurze Runde mit Fünf-, Sechs- und Siebenjährigen ausprobieren. Ohne Vorlesen durch Erwachsene starten lassen. Danach echten Turm suchen, Brett drehen und einen neuen Weg zeigen lassen. Beobachten, ob das Kind die Regel oder nur die Bedienung verfehlt. Bei wiederholter Verwechslung die Darstellung überarbeiten und erneut testen. Nur zusammengefasste Gestaltungsbefunde dokumentieren, keine Kinderdaten oder Aufnahmen.

**Nächster konkreter Schritt** — P1 mit der Turm-Silhouette, den beiden Brettansichten und den vier gesprochenen Aufträgen bauen. Die erste Sichtprüfung entscheidet über Größe, Hilfen und Verständlichkeit, bevor alle sechs Figurensätze produziert werden.
