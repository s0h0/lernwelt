import { bank, lessons } from './bank.mjs';

// The map is a view over the original IDs. A backup can outlive a change of itinerary.
const route = [
  [
    'Das Turmschloss',
    'Ziehe gerade und rette Fini!',
    'Stelle dem Turm einen Bauern in den Weg. Wo muss der Turm anhalten?',
    0,
    'bild.R ziel.R reise.R stopp schlag dahinter wahl.R',
    'rescue',
    'Turm',
    '🏰',
  ],
  [
    'Der Zauberwald',
    'Sammle mit dem Läufer Kristalle.',
    'Zeige jemandem mit einem Turm und einem Läufer, wie sie ziehen.',
    1,
    'bild.B ziel.B reise.B wege wahl.B',
    'crystal',
    'Zauberbrücke',
    '🌉',
  ],
  [
    'Das Königreich',
    'Hilf der Dame und beschütze den König.',
    'Stelle einen schwarzen Turm auf. Welche Felder sind für den weißen König gefährlich?',
    5,
    'bild.Q ziel.Q reise.Q bild.K ziel.K sicher reise.K krone wahl.Q wahl.K',
    'guard',
    'Königsschild',
    '🛡️',
  ],
  [
    'Die Pferdeinsel',
    'Springe mit dem Pferd über Hindernisse.',
    'Lass den Springer über zwei Bauern springen. Wo landet er?',
    3,
    'bild.N ziel.N reise.N sprung zaun doppel wahl.N',
    'jump',
    'Pferd',
    '🐴',
  ],
  [
    'Das Bauerndorf',
    'Ziehe gerade und schlage schräg.',
    'Spielt mit je zwei Bauern. Wer erreicht zuerst die andere Seite?',
    2,
    'bild.P bauer.0 bauer.1 bauer.2 bauer.3 bauer.4 wechsel',
    'race',
    'Dorftor',
    '🚩',
  ],
  [
    'Die Ritterburg',
    'Schlage und verteidige deine Figuren.',
    'Lege so viele Bauern neben den Turm, wie er wert ist.',
    6,
    'wert mehr gleich laden mix',
    'defend duel',
    'Ritterhelm',
    '🪖',
  ],
  [
    'Das Schachschloss',
    'Baue das Brett für deine erste Partie auf.',
    'Stellt die Figuren zusammen auf. Tauscht zwei aus. Wer findet den Fehler?',
    0,
    'muster drehen ecken mitte wache gegenseite aufbauen fehler schatten detail holz paar alle memory',
    'maze',
    'Schachbrett',
    '♟️',
  ],
  [
    'Das große Turnier',
    'Spiele gegen Fini und gewinne die Krone.',
    'Spielt mit einem Turm und zwei Bauern pro Seite. Wer schlägt den anderen Turm?',
    7,
    'finale',
    'match',
    'Schachkrone',
    '👑',
  ],
];
export const chapters = route.map(([name, desc, family, art, keys, games, reward, icon], i) => ({
  name,
  desc,
  family,
  art,
  reward,
  icon,
  i,
  games: games.split(' '),
  lessons: keys.split(' ').map((key) => lessons.find((l) => l.key === key)),
}));
export const chapterOf = (l) => chapters.find((c) => c.lessons.includes(l));
export const opening = ['bild.R.1', 'reise.R.1', 'stopp.1', 'schlag.1'].map((key) =>
  bank.get('schach.' + key),
);
export const training = [
  'wahl.R',
  'wahl.B',
  'wahl.Q',
  'wahl.K',
  'wahl.N',
  'krone',
  'schatten',
  'detail',
  'holz',
  'paar',
  'alle',
  'memory',
  'wert',
  'mehr',
  'gleich',
  'laden',
];
export const count = (l, stats) => l.tasks.filter((q) => stats.seen[q.id]).length;
export function medal(l, stats) {
  if (count(l, stats) < 3) return 0;
  const has = (level) => l.tasks.some((q) => q.level === level && stats.seen[q.id]);
  return has(2) ? (has(3) ? 3 : 2) : 1;
}
export function nextStep(stats) {
  if (!stats.chess?.started && !stats.total) return { opening: true };
  for (const chapter of chapters) {
    const lesson = chapter.lessons.find((l) => !training.includes(l.key) && !medal(l, stats));
    if (lesson) return { lesson, chapter };
    // Require transfer before the championship. All supplementary lessons stay available.
    const challenge = chapter.lessons.find(
      (l) => /^(reise\.|bauer\.3|mix$|aufbauen$|finale$)/.test(l.key) && medal(l, stats) < 3,
    );
    if (challenge) return { chapter, lesson: challenge, challenge: true };
    const game = chapter.games.find((k) => !stats.chess?.wins.includes(k));
    if (game) return { chapter, game };
  }
  return null;
}
