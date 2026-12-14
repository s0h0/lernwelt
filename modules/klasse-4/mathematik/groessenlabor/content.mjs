import { defineModule, topic } from '../../../../core/learning/content.mjs';
import { shuffle } from '../../../../core/learning/engine.mjs';

const length = topic(
  'laenge',
  'Längen',
  'M3/4 3.1',
  `
Was zeigt ein Millimeter?|Der Abstand zwischen zwei kleinen Strichen auf dem Lineal ist meist 1 mm. Zehn davon ergeben 1 cm.
Wie legst du ein Lineal an?|Lege die Null an den Anfang des Gegenstands. Beginnt er bei 3 cm und endet bei 8 cm, ist er 5 cm lang.
Wie lang ist ein Meter?|100 cm ergeben 1 m. Miss mit einem Maßband die Höhe deines Tisches.
Wie liest du 1,05 m?|Das sind 1 m und 5 cm. Die Null hält die Stelle der Zehner bei den Zentimetern frei.
Wie weit ist ein Kilometer?|1 km sind 1 000 m. Vier Runden auf einer 250 m langen Bahn ergeben genau 1 km.`,
  `
lineal|1|Womit misst du die Länge eines Radiergummis?|Lineal|Messbecher|Stoppuhr|Ein Lineal hat eine Skala für kurze Längen.`,
);
const mass = topic(
  'masse',
  'Gewichte',
  'M3/4 3.1',
  `
Was bedeutet g?|Gramm. Ein kleines Gummibärchen wiegt ungefähr 2 g.
Wie rechnest du Kilogramm um?|1 kg = 1 000 g. Bei 2 kg sind es schon 2 000 g.
Was ist ein halbes Kilogramm?|Teile 1 000 g durch zwei. Das ergibt 500 g.
Wie wiegst du Mehl?|Stelle die leere Schüssel auf die Waage. Drücke die Nulltaste und fülle erst dann das Mehl ein.
Wie vergleichst du 950 g und 1 kg?|Wandle zuerst in dieselbe Einheit um. 950 g sind 50 g weniger als 1 000 g.`,
  `
waage|1|Welche Küchenhilfe misst das Gewicht von Äpfeln?|Waage|Uhr|Zollstock|Stelle die Waage vor dem Wiegen auf null.`,
);
const volume = topic(
  'inhalt',
  'Liter und Milliliter',
  'M3/4 3.1',
  `
Was misst du in Litern?|Zum Beispiel die Menge Wasser in einer Kanne. Die Abkürzung ist l.
Was ist ein Milliliter?|1 ml ist ein Tausendstel eines Liters. 1 000 ml füllen einen Liter.
Wie liest du den Messbecher ab?|Stelle ihn gerade hin und schaue auf Höhe der Wasseroberfläche auf die Skala.
Wie viel ist ein Viertelliter?|Ein Liter wird auf vier gleiche Becher verteilt. Jeder enthält 250 ml.
Wie viel sind drei Viertel?|Drei Viertelliter sind 3 mal 250 ml, also 750 ml. Bis zum Liter fehlen 250 ml.`,
  `
becher|1|Womit misst du 300 ml Saft ab?|Messbecher|Maßband|Stoppuhr|Die Skala zeigt die eingefüllte Menge.`,
);
const time = topic(
  'zeit',
  'Uhrzeit und Dauer',
  'M3/4 3.1',
  `
Wie lange dauert eine Minute?|60 Sekunden. Zähle mit einer Stoppuhr nach.
Wie viele Minuten hat eine Stunde?|60 min sind 1 h. Eine halbe Stunde dauert 30 min.
Was heißt Viertel nach?|15 Minuten nach der vollen Stunde. Viertel nach acht ist 8:15 Uhr.
Wie berechnest du die Dauer?|Von 9:50 Uhr bis 10:20 Uhr sind es erst 10 min bis zehn, dann 20 min. Zusammen 30 min.
Was passiert um Mitternacht?|Der neue Tag beginnt um 0:00 Uhr. Von 23:30 Uhr bis 0:15 Uhr vergehen 45 min.`,
  `
tag|1|Wie viele Stunden dauert ein ganzer Tag im Rechenbeispiel?|24|12|60|Das Zifferblatt mit zwölf Stunden wird zweimal durchlaufen.|number`,
);
const money = topic(
  'geld',
  'Euro und Cent',
  'M3/4 3.1',
  `
Wie viele Cent hat ein Euro?|1 € sind 100 ct. Zwei 50-Cent-Münzen ergeben einen Euro.
Was bedeutet 3,07 €?|Das sind 3 Euro und 7 Cent. 3,70 € wären dagegen 3 Euro und 70 Cent.
Wie addierst du Preise?|Rechne in Cent. 1,20 € und 95 ct sind 120 ct + 95 ct = 215 ct.
Wie prüfst du Wechselgeld?|Preis und Rückgeld müssen zusammen den gegebenen Betrag ergeben.
Wie vergleichst du Angebote?|Teile den Gesamtpreis durch die Anzahl gleicher Stücke. Vergleiche dann die Preise für ein Stück.`,
  `
cent|1|Welcher Betrag ist ein halber Euro?|50 ct|5 ct|25 ct|Teile 100 Cent in zwei gleich große Beträge.`,
);
const estimate = topic(
  'schaetzen',
  'Schätzen und vergleichen',
  'M3/4 3.2',
  `
Was ist eine Bezugsgröße?|Eine bekannte Größe zum Vergleichen. Ein voller 1-l-Karton enthält ungefähr 1 kg Flüssigkeit.
Wie schätzt du eine Strecke?|Miss die Länge eines großen Schritts. Zähle die Schritte und rechne die Strecke ungefähr aus.
Wie schätzt du das Gewicht?|Nimm eine Packung mit 1 kg Mehl als Vergleich. Ist dein Buch leichter oder schwerer?
Wie überprüfst du eine Schätzung?|Schätze zuerst, miss dann nach und bestimme den Unterschied. So lernst du für das nächste Mal.
Wann reicht ein Überschlag?|Für eine grobe Planung kannst du runden. Beim Bezahlen brauchst du den genauen Preis.`,
  `
tuer|1|Welche Höhe passt zu einer normalen Zimmertür?|2 m|2 cm|2 km|Eine Tür ist etwas höher als ein erwachsener Mensch.
glas|1|Wie viel Wasser passt etwa in ein Trinkglas?|200 ml|200 l|2 ml|Fünf solche Gläser füllen etwa einen Liter.
heft|1|Welche Breite passt zu einem DIN-A4-Heft?|21 cm|21 m|21 mm|Vergleiche mit deinem Lineal.
apfel|2|Welche Masse ist für einen Apfel plausibel?|150 g|15 kg|1 g|Mehrere Äpfel zusammen können etwa 1 kg wiegen.
pause|2|Welche Dauer passt zu einer großen Schulpause?|20 min|20 s|20 h|Für Essen und Spielen brauchst du einige Minuten.
schule|2|Wie lange brauchst du zu Fuß für 1 km ungefähr?|15 min|15 s|15 h|In einer Stunde schaffst du ungefähr vier Kilometer.
runde|3|Wann brauchst du einen genauen Betrag?|an der Kasse|beim Schätzen der Kosten|für einen groben Preisvergleich|An der Kasse zählt jeder Cent.
bus|3|Ein Kind geht in 10 Minuten 12 km. Was denkst du?|viel zu weit|gut möglich|zu kurz|Dann wären es 72 km in einer Stunde. So schnell geht niemand.
flasche|3|Ein Wasserkrug fasst 1 l. Welche Schätzung passt für vier gleich volle Gläser daraus?|je 250 ml|je 1 l|je 25 ml|Viermal 250 ml ergeben 1 000 ml.`,
);
const story = topic(
  'sachen',
  'Sachaufgaben und Tabellen',
  'M3/4 3.3',
  `
Wie startest du eine Sachaufgabe?|Lies die Frage zuerst. Markiere wichtige Zahlen und ihre Einheiten.
Wie hilft eine Tabelle?|Lies die Überschrift jeder Spalte. Achte darauf, ob Zahlen eine Uhrzeit, eine Dauer oder einen Preis bedeuten.
Wie hilft eine Skizze?|Zeichne für einen Weg eine Linie. Trage einzelne Teilstrecken ein und markiere den gesuchten Abschnitt.
Was ist ein Überschlag?|Vereinfache die Zahlen. 398 m + 605 m sind etwa 400 m + 600 m, also 1 km.
Wie prüfst du dein Ergebnis?|Passt die Einheit zur Frage? Ist die Zahl ungefähr so groß wie dein Überschlag? Schreibe einen Antwortsatz.`,
  `
liste|1|Preisliste: Apfel 40 ct, Birne 55 ct, Brot 90 ct. Was kostet am wenigsten?|Apfel|Birne|Brot|40 ist die kleinste Zahl in der Liste.`,
);

// Every key plus seed denotes a permanent, reproducible exercise.
function generate(t, key, level, build) {
  for (let seed = 1; seed <= 12; seed++) {
    const [prompt, value, explanation, step = 1] = build(seed);
    const family = t.id + '.' + key;
    const options = [value, value + step, value >= step ? value - step : value + 2 * step].map(String);
    t.questions.push({
      id: family + '.' + seed,
      family,
      skill: t.id,
      level,
      kind: 'number',
      prompt,
      answer: String(value),
      options,
      explanation,
      source: t.source,
      tag: t.tag,
    });
  }
}
for (const [t, big, small, factor] of [
  [length, 'm', 'cm', 100],
  [mass, 'kg', 'g', 1000],
  [volume, 'l', 'ml', 1000],
  [money, '€', 'ct', 100],
]) {
  generate(t, 'hin', 1, (n) => [
    `Wie viele ${small} sind ${n} ${big}?`,
    n * factor,
    `Rechne ${n} · ${factor}.`,
    factor,
  ]);
  generate(t, 'zurueck', 1, (n) => [
    `Wie viele ${big} sind ${n * factor} ${small}?`,
    n,
    `Teile durch ${factor}.`,
  ]);
  generate(t, 'gemischt', 2, (n) => [
    `${n} ${big} und ${n * 5} ${small}: Wie viele ${small} sind das?`,
    n * factor + n * 5,
    `Rechne ${n} · ${factor} + ${n * 5}.`,
    5,
  ]);
  generate(t, 'rest', 2, (n) => [
    `Wie viele ${small} fehlen von ${factor - n * 5} ${small} bis 1 ${big}?`,
    n * 5,
    `Ergänze auf ${factor} ${small}.`,
    5,
  ]);
  generate(t, 'teilen', 3, (n) => [
    `Du teilst ${n} ${big} in vier gleich große Teile. Wie viele ${small} hat ein Teil?`,
    (n * factor) / 4,
    `Rechne ${n} · ${factor} und teile durch 4.`,
    factor / 4,
  ]);
}
generate(length, 'mm', 1, (n) => [
  `Wie viele mm sind ${n + 1} cm?`,
  (n + 1) * 10,
  'Jeder Zentimeter hat zehn Millimeter.',
  10,
]);
generate(length, 'weg', 3, (n) => [
  `Von ${n} km sind 350 m geschafft. Wie viele m bleiben?`,
  1000 * n - 350,
  'Rechne zuerst in Meter um. Ziehe dann 350 ab.',
  100,
]);
generate(length, 'komma', 2, (n) => [
  `${n},05 m sind wie viele cm?`,
  100 * n + 5,
  'Nach dem Komma stehen hier fünf Zentimeter.',
  10,
]);
generate(money, 'komma', 2, (n) => [
  `Wie viele ct sind ${n},09 €?`,
  100 * n + 9,
  'Nach dem Komma stehen neun Cent.',
  10,
]);
generate(money, 'kasse', 3, (n) => [
  `Du bezahlst ${n},75 € mit 20 €. Wie viele ct bekommst du zurück?`,
  2000 - 100 * n - 75,
  'Ziehe den Preis in Cent von 2 000 ct ab.',
  100,
]);
generate(mass, 'paket', 3, (n) => [
  `${n} Beutel zu je 250 g und 50 g Verpackung: Wie viele g wiegt das Paket?`,
  250 * n + 50,
  'Multipliziere zuerst, dann addiere die Verpackung.',
  50,
]);
generate(volume, 'krug', 3, (n) => [
  `Aus ${n} l Saft schenkst du dreimal 200 ml aus. Wie viele ml bleiben?`,
  1000 * n - 600,
  'Ziehe 600 ml von der Menge in Millilitern ab.',
  200,
]);
generate(time, 'sek', 1, (n) => [
  `Wie viele Sekunden sind ${n} Minuten?`,
  n * 60,
  'Eine Minute hat 60 Sekunden.',
  60,
]);
generate(time, 'stunden', 2, (n) => [
  `Wie viele Minuten dauern ${n} h 25 min?`,
  60 * n + 25,
  'Multipliziere die Stunden mit 60 und addiere 25.',
  10,
]);
generate(time, 'dauer', 2, (n) => [
  `Wie viele Minuten vergehen von 8:45 Uhr bis 9:${10 + n} Uhr?`,
  25 + n,
  `Bis neun sind es 15 min. Addiere ${10 + n} min.`,
  10,
]);
generate(time, 'beginn', 3, (n) => [
  `Das Spiel endet um 16:10 Uhr und dauert ${15 + n} min. Wie viele Minuten nach 15 Uhr begann es?`,
  55 - n,
  'Gehe von 70 Minuten nach 15 Uhr rückwärts.',
  10,
]);
generate(time, 'ende', 3, (n) => [
  `Der Bus startet um 7:50 Uhr. Nach ${20 + n} Minuten kommt er an. Wie viele Minuten nach 8 Uhr ist das?`,
  10 + n,
  'Bis acht vergehen zehn Minuten. Ziehe sie ab.',
  10,
]);
generate(estimate, 'schritt', 2, (n) => [
  `Ein Schritt ist etwa 50 cm lang. Wie viele m sind dann ungefähr ${n * 10} Schritte?`,
  n * 5,
  'Zwei Schritte sind ungefähr ein Meter.',
  5,
]);
generate(estimate, 'reihe', 3, (n) => [
  `Ein Buch ist etwa 3 cm dick. Wie viele solcher Bücher passen ungefähr in ein ${n * 30} cm breites Fach?`,
  10 * n,
  'Teile die Breite durch die Dicke eines Buchs.',
  10,
]);
generate(story, 'preis', 1, (n) => [
  `Preise in ct: Brezel 80, Milch 65, Apfel ${30 + n}. Wie viele ct kosten Apfel und Brezel zusammen?`,
  110 + n,
  'Lass den Milchpreis weg und addiere die anderen Preise.',
  10,
]);
generate(story, 'plan', 2, (n) => [
  `Fahrplan: Markt 10:45, See 11:05, Wald 11:${15 + n}. Wie viele Minuten dauert die Fahrt vom Markt bis zum Wald?`,
  30 + n,
  'Rechne über 11 Uhr. Die Seezeit brauchst du nicht.',
  10,
]);
generate(story, 'wanderung', 3, (n) => [
  `Weg zum See: ${n} km Wald und 250 m Wiese. Wie viele m sind Hin- und Rückweg zusammen?`,
  2 * (1000 * n + 250),
  'Rechne alles in Meter um und verdopple den ganzen Weg.',
  250,
]);
generate(story, 'fest', 3, (n) => [
  `${n * 4} Kinder bekommen je 250 ml Wasser. Wie viele volle 1-l-Flaschen brauchst du?`,
  n,
  'Vier Becher ergeben einen Liter. Teile die Kinderzahl durch vier.',
]);
const topics = [length, mass, volume, time, money, estimate, story];
const lesson = defineModule('klasse-4.mathematik.groessenlabor', topics, [
  'Grundlagen',
  'Knobelprobe',
  'Alltagslabor',
]);
const sets = [
  ['25 cm', '1 m', '120 cm'],
  ['450 g', '1 kg', '1050 g'],
  ['50 ct', '1 €', '125 ct'],
  ['30 min', '1 h', '75 min'],
  ['100 ml', '1 l', '1250 ml'],
  ['9 mm', '1 cm', '12 mm'],
];
const ordering = sets.map(([a, b, c]) => ({
  id: 'ordnung.' + a,
  skill: 'schaetzen',
  order: [a, b, c],
  options: [a, b, c],
  answer: [a, b, c].join(' < '),
  prompt: 'Tippe von klein nach groß.',
  explanation: 'Vergleiche alle Angaben in der kleineren Einheit.',
  source: 'M3/4 3.2',
  tag: 'Lehrplanbezug',
}));
export default {
  ...lesson,
  ordering,
  sort: () => shuffle(ordering),
  title: 'Größenlabor',
  subject: 'Mathematik',
  intro: 'Wie weit, wie schwer, wie viel? Entdecke Größen mit Lineal, Uhr und Messbecher.',
};
