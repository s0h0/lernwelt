import { defineModule, topic } from '../../../../core/learning/content.mjs';
const topics = [
  topic(
    'wege',
    'Wege und Ansichten',
    'M3/4 2.1',
    `Wie beschreibst du einen Weg?|Nenne Start, Blickrichtung und jeden Schritt. Lass jemand anderen deinen Weg nachgehen.
Was ist die Draufsicht?|Du schaust senkrecht von oben auf einen Gegenstand. Zeichne einen Becher von oben und von der Seite.
Was zeigt ein Bauplan?|In einem Feld steht, wie viele Würfel dort übereinanderliegen. Eine 0 bedeutet ein leeres Feld.
Was bewirkt eine Vierteldrehung?|Du blickst in eine Richtung quer zur alten. Vier gleiche Vierteldrehungen führen zurück.`,
    `ost|1|Du schaust nach Norden und drehst dich nach rechts. Wohin blickst du?|Osten|Westen|Süden|Auf der Windrose liegt Osten rechts von Norden.
oben|1|Ein runder Becher steht aufrecht. Welche Form hat sein Rand von oben?|Kreis|Dreieck|Quadrat|Der Rand verläuft rund um die Öffnung.
links|1|Auf dem Blatt zeigt ein Pfeil nach oben. Du drehst ihn eine Vierteldrehung nach links.|←|→|↓|Die Spitze wandert von oben nach links.
gegen|2|Du blickst nach Süden. Wo liegt dann Osten?|links|rechts|hinter dir|Drehe die Windrose so, dass Süden oben liegt.
karo|2|Gehe fünf Kästchen nach rechts und zwei zurück. Wie viele bist du rechts vom Start?|3|2|7|Rechne 5 minus 2.|number
plan|2|Bauplan in einer Reihe: 2, 0, 3. Wie viele Felder sind belegt?|2|3|5|Nur auf Feldern mit einer Zahl größer als null liegen Würfel.|number
blick|2|Ein Turm aus vier Würfeln. Wie viele Quadrate siehst du genau von oben?|1|4|5|Der oberste Würfel verdeckt alle anderen.|number
rund|3|Start nach Westen, zweimal rechts und einmal links abbiegen. Endrichtung?|Norden|Süden|Osten|Eine Rechts- und eine Linksdrehung heben sich auf.
reihe|3|Drei Türme stehen direkt hintereinander. Höhen von vorn: 2, 5, 3. Wie viele Würfel hoch ist die Vorderansicht?|5|10|2|Der höchste Turm bestimmt die gesamte Höhe.|number
rueck|3|Gehe zwei Schritte vor und drei nach rechts. Wie kommst du ohne Drehung zurück?|3 links, 2 zurück|3 rechts, 2 zurück|2 links, 3 vor|Kehre die Schritte in umgekehrter Reihenfolge um.`,
  ),
  topic(
    'flaechen',
    'Ebene Figuren',
    'M3/4 2.2',
    `Was sind parallele Geraden?|Sie haben überall denselben Abstand. Zeichne zwei Linien mit dem Geodreieck.
Wie erkennst du einen rechten Winkel?|Lege die Ecke eines rechteckigen Blatts an beide Schenkel. Sie sollen genau passen.
Was macht ein Quadrat besonders?|Alle vier Seiten sind gleich lang und alle vier Winkel sind rechte Winkel. Es ist auch ein Rechteck.
Wie zeichnest du einen Kreis?|Setze die Zirkelspitze auf den Mittelpunkt. Behalte beim Drehen die Öffnung bei.`,
    `ecken|1|Wie viele Ecken hat ein Dreieck?|3|4|2|Drei Strecken schließen die Figur.|number
kreis|1|Welche Figur hat keine Ecke?|Kreis|Quadrat|Sechseck|Die Kreislinie hat keinen Knick.
seiten|1|Wie viele Seiten hat ein Fünfeck?|5|4|6|Jede Ecke beginnt eine neue Seite.|number
parallel|2|Welche Geraden haben überall denselben Abstand?|parallele|senkrechte|sich kreuzende|Verlängere sie in Gedanken in beide Richtungen.
senk|2|Zwei Geraden kreuzen sich im rechten Winkel. Wie liegen sie zueinander?|senkrecht|parallel|deckungsgleich|Vier rechte Winkel entstehen.
rechteck|2|Was stimmt für jedes Rechteck?|vier rechte Winkel|vier gleich lange Seiten|keine parallelen Seiten|Gegenüberliegende Seiten sind parallel und gleich lang.
zirkel|2|Welches Werkzeug hält beim Kreiszeichnen den Abstand zum Mittelpunkt fest?|Zirkel|Winkelmesser|Schere|Die Öffnung des Zirkels bestimmt den Abstand.
quadrat|3|Welche Aussage stimmt immer?|Jedes Quadrat ist ein Rechteck.|Jedes Rechteck ist ein Quadrat.|Kein Quadrat ist ein Rechteck.|Ein Quadrat erfüllt alle Bedingungen eines Rechtecks.
raute|3|Vier gleiche Seiten, aber kein rechter Winkel. Welche Figur passt?|Raute|Quadrat|Rechteck|Eine Raute darf auch schiefe Winkel haben.
diagonal|3|Du schneidest ein Quadrat entlang einer Diagonalen. Welche Teile entstehen?|zwei gleich große Dreiecke|zwei Quadrate|zwei Kreise|Verbinde zwei gegenüberliegende Ecken.`,
  ),
  topic(
    'koerper',
    'Körper und Netze',
    'M3/4 2.2',
    `Was ist eine Kante?|An der Kante eines Würfels treffen zwei seiner Flächen zusammen. Fahre mit dem Finger eine Kante entlang.
Was ist ein Körpernetz?|Schneide eine leere Schachtel vorsichtig an einigen Kanten auf. Lege sie flach hin und falte sie wieder zurück.
Wie unterscheidest du Würfel und Quader?|Ein Würfel ist ein besonderer Quader mit sechs gleich großen quadratischen Flächen.
Was kann rollen?|Kugel, Zylinder und Kegel haben gekrümmte Flächen. Probiere mit Ball und Dose verschiedene Lagen aus.`,
    `ball|1|Welche Form hat ein Fußball ungefähr?|Kugel|Würfel|Quader|Eine Kugel rollt in jede Richtung.
dose|1|Welche Form hat eine gerade runde Konservendose?|Zylinder|Kegel|Pyramide|Oben und unten siehst du gleich große Kreise.
spitze|1|Welcher Körper hat eine kreisförmige Grundfläche und eine Spitze?|Kegel|Kugel|Würfel|Denke an eine Eistüte.
wuerfel|2|Wie viele Flächen hat ein Würfel?|6|8|12|Drei Paare liegen sich gegenüber.|number
eck|2|Wie viele Ecken hat ein Quader?|8|6|12|Oben und unten sind es je vier.|number
kante|2|Wie viele Kanten hat ein Würfel?|12|8|6|Je vier oben, unten und dazwischen.|number
haut|2|Welche Flächen braucht ein Würfelnetz?|sechs gleiche Quadrate|sechs Dreiecke|acht Quadrate|Jede Fläche wird genau einmal aufgeklappt.
pyramide|3|Wie viele Flächen hat eine Pyramide mit quadratischer Grundfläche?|5|4|6|Zähle vier Dreiecke und das Quadrat.|number
netz|3|Sechs Quadrate in einer geraden Reihe. Kannst du daraus einen Würfel falten?|nein|ja, immer|nur bei kleinen Quadraten|Nach vier Seiten überlappen Flächen. Deckel und Boden fehlen.
kleben|3|Zwei Würfel kleben mit einer ganzen Fläche zusammen. Wie viele kleine Quadratflächen sind noch außen?|10|11|12|Zwei der zwölf Flächen verschwinden innen.|number`,
  ),
  topic(
    'spiegel',
    'Spiegeln und drehen',
    'M3/4 2.3',
    `Wie prüfst du eine Spiegelachse?|Falte das Papier entlang der Linie. Beide Hälften müssen genau aufeinanderpassen.
Wie spiegelst du einen Punkt?|Zähle im rechten Winkel zur Achse die Kästchen. Markiere auf der anderen Seite denselben Abstand.
Was bleibt bei einer Spiegelung gleich?|Strecken behalten ihre Länge. Die Seiten werden vertauscht.
Wie verschiebst du eine Figur?|Bewege jeden Eckpunkt gleich weit in dieselbe Richtung. Verbinde die neuen Punkte.`,
    `herz|1|Ein symmetrisches Herz mit Spitze unten. Wie verläuft die Spiegelachse?|senkrecht|waagerecht|schräg|Die linke Hälfte passt auf die rechte.
pfeil|1|Spiegle → an einer senkrechten Linie.|←|↑|↓|Rechts und links tauschen die Seiten.
fix|1|Ein Punkt liegt auf der Spiegelachse. Wohin wandert er?|Er bleibt dort.|nach links|nach rechts|Sein Abstand zur Achse ist null.
abstand|2|Ein Punkt liegt vier Kästchen links der Achse. Wo liegt sein Spiegelpunkt?|4 rechts|2 rechts|8 rechts|Der Abstand bleibt gleich.
achsen|2|Wie viele Spiegelachsen hat ein Quadrat?|4|2|8|Zwei Mittellinien und zwei Diagonalen.|number
dreh|2|Ein Pfeil zeigt nach links. Wohin zeigt er nach einer halben Drehung?|rechts|oben|unten|Eine halbe Drehung kehrt die Richtung um.
schub|2|Was ändert sich bei einer reinen Verschiebung um drei Kästchen?|die Lage|die Größe|die Form|Jeder Punkt wandert gleich weit.
paar|3|Punkt und Spiegelpunkt sind zehn Kästchen voneinander entfernt. Wie viele Kästchen ist jeder von der Achse entfernt?|5|10|20|Die Achse halbiert die Verbindungsstrecke.|number
lang|3|Wie viele Spiegelachsen hat ein Rechteck mit Seiten 3 cm und 7 cm?|2|4|1|Nur die beiden Mittellinien passen beim Falten.|number
zweimal|3|Was passiert bei zweimaligem Spiegeln an derselben Achse?|Ausgangslage|halbe Drehung|Vergrößerung|Jeder Punkt kommt an seinen alten Platz.`,
  ),
  topic(
    'muster',
    'Muster legen',
    'M3/4 2.4',
    `Was ist ein Grundmuster?|Die kürzeste Gruppe, die sich immer wiederholt, heißt auch Baustein des Musters.
Wie legst du ein Bandmuster?|Lege ein Dreieck und zwei Quadrate. Wiederhole die ganze Gruppe ohne Lücke.
Was ist eine Parkettierung?|Bedecke eine Fläche mit Formen. Keine Form darf eine andere überlappen und keine Lücke darf bleiben.
Wie findest du einen Fehler?|Trenne die Wiederholungen mit einem Strich und vergleiche jede Stelle mit dem ersten Baustein.`,
    `ab|1|Immer abwechselnd: Kreis, Quadrat, Kreis, …|Quadrat|Kreis|Dreieck|Der zweite Baustein beginnt wieder mit einem Kreis.
farbe|1|Rot, Blau, Blau wiederholt sich. Was folgt auf den ersten Dreierblock?|Rot|Blau|Grün|Die Gruppe beginnt von vorn.
fliesse|1|Welche Form füllt den Boden allein ohne Lücken?|Quadrat|Kreis|Oval|Vier Quadrate treffen sich an einer Ecke.
abc|2|Dreieck, Stern, Kreis wiederholt sich. Welche Form steht an Stelle 6?|Kreis|Stern|Dreieck|Die sechste Stelle beendet den zweiten Block.
schritt|2|Ein Pfeil dreht sich immer um eine Vierteldrehung nach rechts: ↑ → ↓ …|←|↑|→|Von unten dreht sich die Spitze nach links.
block|2|Kürzester Baustein von A B B A B B A B B?|A B B|A B|A A B|Nach jeweils drei Zeichen beginnt dieselbe Folge.
anzahl|2|Vier Wiederholungen aus je einem Stern und zwei Kreisen. Wie viele Kreise sind das?|8|4|12|Jeder Block enthält zwei Kreise.|number
platz|3|Das Band A B C D wiederholt sich. Was steht an Stelle 19?|C|D|A|Nach 16 Zeichen bleiben drei Schritte.
fehler|3|Im Band AB AB AA AB stimmt ein Zeichen nicht. Welche Stelle ist falsch?|6|5|7|Auf jeder geraden Stelle muss B stehen.|number
ende|3|Das Muster Rot, Blau, Gelb wiederholt sich. Wie viele rote Steine gibt es unter den ersten 20?|7|6|8|Sechs volle Gruppen und zwei weitere Steine enthalten sieben rote.|number`,
  ),
  topic(
    'volumen',
    'Würfelgebäude',
    'M3/4 2.5',
    `Wie vergleichst du Rauminhalte?|Fülle beide Körper lückenlos mit gleich großen Würfeln. Vergleiche die Anzahlen.
Wie zählst du verdeckte Würfel?|Denke in Schichten. In einer vollständig gefüllten Schicht fehlen keine Würfel.
Wie hilft dir ein Bauplan?|Addiere die Höhen aller Türme. Ein Turm der Höhe 3 enthält drei Würfel.
Wie baust du um?|Verschiebe die Würfel eines Turms zu einer Mauer. Die Form ändert sich, die Anzahl bleibt gleich.`,
    `drei|1|Zwei Würfel unten, einer darauf. Wie viele sind es zusammen?|3|2|4|Zähle beide Schichten.|number
bau|1|Bauplan: 1, 2, 1. Wie viele Würfel brauchst du?|4|3|5|Addiere alle Turmhöhen.|number
weg|1|Von sechs Würfeln nimmst du zwei weg. Wie viele bleiben?|4|3|8|Rechne sechs minus zwei.|number
schicht|2|Eine volle Schicht hat drei Reihen mit je vier Würfeln. Wie viele sind das?|12|7|9|Rechne drei mal vier.|number
lagen|2|Zwei gleiche Schichten mit je neun Würfeln. Wie viele sind es insgesamt?|18|11|27|Verdopple neun.|number
klein|2|Ein Würfel ist zwei kleine Würfel breit, tief und hoch. Wie viele kleine Würfel enthält er?|8|6|4|Zwei Schichten zu je vier.|number
tuerme|2|Bauplan: 3, 0, 2, 4. Wie viele Würfel brauchst du?|9|10|8|Das leere Feld zählt nichts.|number
luecke|3|Ein voller Block hätte drei Schichten mit je acht Würfeln. Oben fehlen fünf. Wie viele Würfel sind da?|19|24|21|Rechne 3 mal 8 und ziehe 5 ab.|number
gross|3|Ein 3 mal 3 mal 3 großer Vollwürfel wird aus kleinen Würfeln gebaut. Wie viele sind es?|27|9|18|Jede der drei Schichten hat neun Würfel.|number
fehlt|3|Ein Quader hat vier gleiche Schichten. Zusammen sind es 36 Würfel. Wie viele stecken in einer Schicht?|9|8|12|Teile 36 durch 4.|number`,
  ),
];
export default {
  ...defineModule('klasse-4.mathematik.geometrie-werkstatt', topics),
  title: 'Geometrie-Werkstatt',
  subject: 'Mathematik',
  intro: 'Drehe Figuren, entdecke Spiegelbilder und baue mit Würfeln.',
};
