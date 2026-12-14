import { defineModule, topic } from '../../../../core/learning/content.mjs';

const fmt = (n) => n.toLocaleString('de-DE', { useGrouping: true }).replaceAll('.', ' ');
// Four reproducible examples per task and level.
function series(id, title, part, cards, builders) {
  const rows = [];
  for (const [key, [level, build]] of Object.entries(builders)) {
    for (const n of [2, 3, 5, 7]) {
      const [prompt, value, why, step = 1] = build(n);
      rows.push(
        [
          key + n,
          level,
          prompt,
          value,
          value + step,
          value >= step ? value - step : value + 2 * step,
          why,
          'number',
        ].join('|'),
      );
    }
  }
  return topic(id, title, 'M3/4 1.' + part, cards, rows.join('\n'));
}
const place = series(
  'stellen',
  'Stellenwerte',
  1,
  `
Wie liest du 405 026?|Sprich zuerst die Tausendergruppe: vierhundertfünftausend. Dann folgt sechsundzwanzig.
Was bedeutet eine Null?|Sie hält eine Stelle frei. 507 hat fünf Hunderter, keine Zehner und sieben Einer.
Wie bündelst du?|Zehn Einer sind ein Zehner. Zehn Zehner ergeben einen Hunderter. So geht es immer weiter.
Was kommt nach 999 999?|Eine Million. Bündele zehn Hunderttausender zu 1 000 000.`,
  {
    wert: [
      1,
      (n) => [
        `Welchen Wert hat die Ziffer ${n} in ${n}48?`,
        100 * n,
        'Die Ziffer steht auf der Hunderterstelle.',
        10,
      ],
    ],
    tafel: [
      2,
      (n) => [
        `${n} Zehntausender, 4 Hunderter und 2 Einer: Wie heißt die Zahl?`,
        n * 10000 + 402,
        'Fülle die freien Stellen mit Nullen.',
        100,
      ],
    ],
    tausch: [
      3,
      (n) => [
        `Vertausche in ${n}10 084 die erste und die letzte Ziffer. Welche Zahl entsteht?`,
        410080 + n,
        'Die 4 steht nun ganz links. Die Einerstelle bekommt die frühere erste Ziffer.',
        10000,
      ],
    ],
  },
);
const line = series(
  'strahl',
  'Zahlenstrahl und Runden',
  1,
  `
Wie findest du einen Vorgänger?|Gehe auf dem Zahlenstrahl einen Schritt von 1 zurück. Vor 10 000 liegt 9 999.
Wie bestimmst du die Schrittweite?|Teile den Unterschied zweier Zahlen durch die Anzahl gleich großer Zwischenräume.
Wie rundest du auf Tausender?|Prüfe die Hunderterstelle. Bei 0 bis 4 rundest du ab, bei 5 bis 9 auf.
Wie vergleichst du große Zahlen?|Vergleiche bei gleich langen Zahlen von links nach rechts. Die erste unterschiedliche Ziffer entscheidet.`,
  {
    vor: [1, (n) => [`Wie heißt der Vorgänger von ${n} 000?`, 1000 * n - 1, 'Ziehe eins ab.']],
    runden: [
      2,
      (n) => [
        `Runde ${n}4 678 auf Tausender.`,
        n * 10000 + 5000,
        'Die 6 an der Hunderterstelle sagt: aufrunden.',
        1000,
      ],
    ],
    mitte: [
      3,
      (n) => [
        `Welche Zahl liegt genau zwischen ${n}00 000 und ${n}25 000?`,
        n * 100000 + 12500,
        'Halbiere den Abstand von 25 000 und addiere die Hälfte zur kleineren Zahl.',
        500,
      ],
    ],
  },
);
const plus = series(
  'summe',
  'Plus und minus',
  2,
  `
Wie funktioniert der Übertrag?|12 Einer sind 1 Zehner und 2 Einer. Schreibe 2 und rechne den Zehner in der nächsten Spalte mit.
Was bedeutet Ergänzen?|Bei 83 − 58 kannst du von 58 über 60 und 80 bis 83 zählen. Die Schritte ergeben 25.
Wie nutzt du eine Hilfsaufgabe?|Rechne beim Addieren von 99 erst plus 100 und dann minus 1.
Wie prüfst du eine Differenz?|Addiere den abgezogenen Wert zum Ergebnis. Du solltest die Ausgangszahl erhalten.`,
  {
    leicht: [1, (n) => [`${n}50 + 90 = ?`, n * 100 + 140, 'Addiere zuerst 100 und ziehe dann 10 ab.', 10]],
    minus: [2, (n) => [`${n} 020 − 875 = ?`, n * 1000 - 855, 'Ziehe 900 ab und gib 25 zurück.', 100]],
    luecke: [
      3,
      (n) => [
        `Welche Zahl fehlt? 18 975 + □ = ${n}5 010`,
        n * 10000 + 5010 - 18975,
        'Ergänze zunächst bis 19 000 und dann bis zur Zielzahl.',
        1000,
      ],
    ],
  },
);
const times = series(
  'produkt',
  'Mal und geteilt',
  2,
  `
Was ist ein Produkt?|Das Ergebnis einer Malaufgabe. 6 · 8 bedeutet sechs Gruppen mit je acht Dingen.
Wie zerlegst du 24 · 6?|Rechne 20 · 6 und 4 · 6. Zusammen sind das 144.
Wie prüfst du eine Division?|Multipliziere das Ergebnis mit dem Teiler und addiere einen möglichen Rest.
Was gilt für einen Rest?|Er ist kleiner als der Teiler. 23 : 5 ergibt 4 Rest 3.`,
  {
    mal: [1, (n) => [`${n} · 80 = ?`, 80 * n, 'Rechne erst mal 8 und dann mal 10.', 80]],
    teile: [2, (n) => [`${fmt(480 * n)} : 6 = ?`, 80 * n, 'Zerlege die Zahl in Vielfache von 6.', 10]],
    schrift: [
      3,
      (n) => [
        `${n}24 · 23 = ?`,
        (100 * n + 24) * 23,
        'Rechne mal 20 und mal 3. Addiere die beiden Teilprodukte.',
        100,
      ],
    ],
  },
);
const sequence = series(
  'muster',
  'Muster und Rechentricks',
  2,
  `
Wie setzt du eine Zahlenfolge fort?|Vergleiche mehrere benachbarte Zahlen. Prüfe, ob deine Regel zu jedem Schritt passt.
Was ist eine Tauschaufgabe?|Bei plus und mal darfst du die beiden Zahlen vertauschen. 4 · 7 ergibt dasselbe wie 7 · 4.
Was bleibt beim Ausgleichen gleich?|Erhöhe einen Summanden um 2 und verkleinere den anderen um 2. Die Summe bleibt gleich.
Wann helfen dir Klammern?|Rechne zuerst in der Klammer. Bei 3 · (10 + 2) wird zuerst 10 + 2 berechnet.`,
  {
    weiter: [
      1,
      (n) => [
        `Immer derselbe Abstand: ${n * 10}, ${n * 20}, ${n * 30}, … Welche Zahl folgt?`,
        n * 40,
        'Addiere den Abstand noch einmal.',
        10,
      ],
    ],
    klammer: [2, (n) => [`${n} · (125 + 75) = ?`, n * 200, 'In der Klammer stehen zusammen 200.', 100]],
    doppelt: [
      3,
      (n) => [
        `Verdopple immer weiter: ${n * 125}, ${n * 250}, ${n * 500}. Welche Zahl steht zwei Schritte später?`,
        n * 2000,
        'Verdopple die letzte Zahl zweimal.',
        1000,
      ],
    ],
  },
);
const story = series(
  'alltag',
  'Rechengeschichten',
  3,
  `
Welche Angaben brauchst du?|Lies die Frage und prüfe jede Zahl. Streiche Unwichtiges gedanklich durch.
Wie zeichnest du Gruppen?|Zeichne für jede Kiste ein Rechteck. Schreibe die Anzahl der Dinge hinein.
Was machst du mit einem Rest?|Bei einer Busfahrt braucht auch ein einziges übrig gebliebenes Kind noch einen Sitzplatz.
Wie formulierst du die Antwort?|Verwende die Einheit der Frage und prüfe, ob deine Zahl sinnvoll ist.`,
  {
    hefte: [
      1,
      (n) => [
        `${n} Klassen erhalten je 24 Hefte. Wie viele Hefte sind das?`,
        n * 24,
        'Jede Klasse bekommt dieselbe Anzahl.',
        24,
      ],
    ],
    bus: [
      2,
      (n) => [
        `In ein Boot passen 8 Gäste. Wie viele Boote brauchen mindestens ${8 * n + 3} Gäste?`,
        n + 1,
        'Für die drei übrigen Gäste brauchst du noch ein Boot.',
      ],
    ],
    kino: [
      3,
      (n) => [
        `Ein Kino hat ${n + 5} Reihen mit je 18 Plätzen. 27 Plätze sind frei. Wie viele sind besetzt?`,
        (n + 5) * 18 - 27,
        'Berechne zuerst alle Plätze. Ziehe die freien Plätze ab.',
        18,
      ],
    ],
  },
);
export default {
  ...defineModule('klasse-4.mathematik.zahlenmeister', [place, line, plus, times, sequence, story]),
  title: 'Zahlenmeister',
  subject: 'Mathematik',
  intro: 'Springe über Tausender, finde Muster und rechne bis zur Million.',
};
