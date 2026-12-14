// The IDs are permanent. Array order defines the path, never the saved keys.
export const moduleId = 'vorschule.entdeckerreise';
export const worlds = { abc: 'Buchstaben', ear: 'Laute und Sprache', num: 'Zahlen', set: 'Mengen' };
export const chapters = [
  [
    'Startdorf',
    'Die ersten Schritte',
    '🏡',
    [
      ['words', 'ear', 'Sprechende Bilder', 'Bilder und Wörter verbinden', '🐘'],
      ['feed', 'set', 'Tiere füttern', 'Jedem Tier genau eine Karotte geben', '🐇'],
      ['noise', 'ear', 'Geräuschesafari', 'Geräusche unterscheiden', '🔔'],
      ['three', 'num', 'Meine ersten Zahlen', 'Eins, zwei und drei erkennen', '🐥'],
    ],
  ],
  [
    'Lautewald',
    'Hören und zählen',
    '🌳',
    [
      ['initial', 'ear', 'Lautdetektiv', 'Den ersten Laut hören', '🔍'],
      ['flash', 'set', 'Blitzblick', 'Kleine Mengen auf einen Blick erkennen', '⚡'],
      ['same', 'ear', 'Lautschatz', 'Gleiche Anfangslaute finden', '💎'],
      ['five', 'num', 'Zahlenangeln', 'Zahlen bis fünf erkennen', '🐠'],
      ['rhyme', 'ear', 'Reimpaare', 'Reimwörter verbinden', '🏠'],
      ['fingers', 'set', 'Fingerbilder', 'Mengen an Händen erkennen', '🖐️'],
    ],
  ],
  [
    'ABC-Insel',
    'Zeichen entdecken',
    '🏝️',
    [
      ['safari', 'abc', 'ABC-Safari', 'Buchstaben im Bild wiederfinden', '🦋'],
      ['dice', 'set', 'Würfelspaß', 'Würfelbilder verstehen', '🎲'],
      ['large', 'abc', 'Buchstabenballons', 'Großbuchstaben erkennen', '🎈'],
      ['apples', 'set', 'Apfelernte', 'Eine Zahl als Menge legen', '🍎'],
      ['sound', 'ear', 'Laut und Zeichen', 'Einen Anlaut mit einem Buchstaben verbinden', '👂'],
    ],
  ],
  [
    'Zahlenwiese',
    'Paare und Mengen',
    '🌼',
    [
      ['jump', 'num', 'Zahlenhüpfen', 'Zahlen bis zehn erkennen', '🐸'],
      ['small', 'abc', 'Buchstabensuppe', 'Kleinbuchstaben erkennen', '🥣'],
      ['compare', 'set', 'Honig für den Bären', 'Mehr und weniger unterscheiden', '🍯'],
      ['memory', 'abc', 'Buchstabenmemory', 'Große und kleine Buchstaben verbinden', '🃏'],
      ['zero', 'num', 'Die Null', 'Die leere Menge entdecken', '🪹'],
      ['flowers', 'set', 'Blumengarten', 'Gleich viele Blumen pflanzen', '🌷'],
    ],
  ],
  [
    'Zahlenbrücke',
    'Reihen und Formen',
    '🌉',
    [
      ['train', 'num', 'Zahlenzug', 'Zahlen in die richtige Reihenfolge bringen', '🚂'],
      ['wash', 'abc', 'Buchstabenwäsche', 'Ähnliche Buchstaben unterscheiden', '👕'],
      ['missing', 'num', 'Zahlenbaustelle', 'Fehlende Ziffern ergänzen', '🧱'],
      ['shapes', 'abc', 'Zauberstift und Puzzle', 'Buchstaben aus Linien und Bögen bilden', '✏️'],
      ['ice', 'set', 'Eisdiele', 'Eine Kugel mehr oder weniger legen', '🍦'],
    ],
  ],
  [
    'Schatzschloss',
    'Knifflige Schätze',
    '🏰',
    [
      ['drum', 'ear', 'Silbentrommel', 'Für jede Silbe einmal trommeln', '🥁'],
      ['rocket', 'num', 'Zahlenrakete', 'Nachbarzahlen im Countdown finden', '🚀'],
      ['special', 'abc', 'Besondere Buchstaben', 'Ä, Ö, Ü und ß kennenlernen', '🧩'],
      ['trace', 'num', 'Zahlenspur und Zahlensuche', 'Ziffern finden und nachfahren', '🖍️'],
      ['cookies', 'set', 'Keksverteilung', 'Eine Menge auf zwei Teller aufteilen', '🍪'],
    ],
  ],
].map(([title, subtitle, icon, rows], chapter) => ({
  title,
  subtitle,
  icon,
  lessons: rows.map(([key, world, name, goal, symbol]) => ({ key, world, name, goal, symbol, chapter })),
}));
export const lessons = chapters.flatMap((c) => c.lessons);
