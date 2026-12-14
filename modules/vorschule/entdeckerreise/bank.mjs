import { lessons } from './path.mjs';

export const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZÄÖÜ';
export const numberWords = 'null eins zwei drei vier fünf sechs sieben acht neun zehn'.split(' ');
export const symbols = {
  Maus: '🐭',
  Mond: '🌙',
  Nase: '👃',
  Nuss: '🌰',
  Löwe: '🦁',
  Lampe: '💡',
  Fisch: '🐟',
  Feder: '🪶',
  Wolke: '☁️',
  Wurm: '🪱',
  Hase: '🐇',
  Haus: '🏠',
  Sonne: '☀️',
  Socke: '🧦',
  Rose: '🌹',
  Rakete: '🚀',
  Schaf: '🐑',
  Schuh: '👟',
  Vogel: '🐦',
  Wal: '🐋',
  Baum: '🌳',
  Traum: '💭',
  Katze: '🐱',
  Tatze: '🐾',
  Ball: '⚽',
  Fall: '🍂',
  Hund: '🐶',
  Mund: '👄',
  Hut: '🎩',
  Pferd: '🐴',
  Herd: '🍳',
  Schnecke: '🐌',
  Decke: '🛏️',
  Kuh: '🐄',
  Uhr: '🕐',
  Tür: '🚪',
  Biene: '🐝',
  Schiene: '🛤️',
  Eis: '🍦',
  Mais: '🌽',
  Brot: '🍞',
  Boot: '⛵',
  Stein: '🪨',
  Schwein: '🐷',
  Elefant: '🐘',
  Tomate: '🍅',
  Banane: '🍌',
  Ananas: '🍍',
  Apfel: '🍎',
  Käfer: '🐞',
  Auto: '🚗',
  Melone: '🍉',
  Blume: '🌷',
  Pinguin: '🐧',
  Krokodil: '🐊',
  Zebra: '🦓',
  Trommel: '🥁',
  Glocke: '🔔',
  Telefon: '☎️',
  Wecker: '⏰',
  Polizeiauto: '🚓',
  Regen: '🌧️',
};
const starters = [
  ['Maus', 'Mond', 'M'],
  ['Nase', 'Nuss', 'N'],
  ['Löwe', 'Lampe', 'L'],
  ['Fisch', 'Feder', 'F'],
  ['Wolke', 'Wurm', 'W'],
  ['Hase', 'Haus', 'H'],
  ['Sonne', 'Socke', 'S'],
  ['Rose', 'Rakete', 'R'],
  ['Schaf', 'Schuh', 'Sch'],
  ['Biene', 'Ball', 'B'],
];
const rhymes = [
  ['Maus', 'Haus'],
  ['Hund', 'Mund'],
  ['Katze', 'Tatze'],
  ['Schnecke', 'Decke'],
  ['Schuh', 'Kuh'],
  ['Biene', 'Schiene'],
  ['Stein', 'Schwein'],
  ['Brot', 'Boot'],
  ['Kuh', 'Schuh'],
  ['Baum', 'Traum'],
  ['Traum', 'Baum'],
  ['Haus', 'Maus'],
];
const syllables = [
  'Maus',
  'Fisch',
  'Haus',
  'Mond',
  'Ap-fel',
  'Na-se',
  'Blu-me',
  'Son-ne',
  'E-le-fant',
  'To-ma-te',
  'Ba-na-ne',
  'Me-lo-ne',
];
export const noises = ['Trommel', 'Glocke', 'Telefon', 'Wecker', 'Polizeiauto', 'Regen'];
const vocab = [
  'Maus',
  'Nase',
  'Fisch',
  'Haus',
  'Elefant',
  'Katze',
  'Kuh',
  'Hund',
  'Mund',
  'Trommel',
  'Eis',
  'Blume',
  'Sonne',
  'Wolke',
  'Banane',
  'Baum',
  'Ball',
  'Feder',
  'Biene',
  'Schuh',
  'Mond',
  'Hase',
  'Löwe',
  'Wurm',
];
const range = (n) => Array.from({ length: n }, (_, i) => String(i));
function choices(pool, right, i, level) {
  const other = pool.filter((x) => x !== right);
  const offset = (i * 7) % other.length;
  return [right, ...other.slice(offset).concat(other.slice(0, offset)).slice(0, level)];
}
const pictureKeys = ['words', 'initial', 'same', 'rhyme', 'noise'];
export const games = new Map();
export const bank = new Map();
const put = (key, count, make) => {
  const tasks = [];
  for (let i = 0; i < count; i++) {
    const level = 1 + Math.floor((i * 3) / count);
    const spec = make(i, level);
    const task = { id: key + '.' + i, skill: key, level, kind: 'pick', theme: key, options: [], ...spec };
    if (pictureKeys.includes(key)) task.pictures = true;
    tasks.push(task);
    bank.set(task.id, task);
  }
  games.set(key, tasks);
};
function pick(prompt, answer, pool, i, l, props = {}) {
  return { prompt, answer: String(answer), options: choices(pool, String(answer), i, l), ...props };
}
const digit = (prompt, n, i, l, props) => pick(prompt, n, range(Math.max(n + 1, 4 + l * 2)), i, l, props);

put('words', 24, (i, l) => pick('Finde das Bild.', vocab[i], vocab, i, l, { cue: vocab[i] }));
put('noise', 12, (i, l) =>
  pick('Was hörst du?', noises[i % 6], noises, i, l, { noise: noises[i % 6], repeat: i >= 6 }),
);
// The two cues share an onset but use different vowels. Neither is an answer.
const initialWords = {
  M: ['Mama', 'Musik'],
  N: ['Nadel', 'Nudel'],
  L: ['Lama', 'Licht'],
  F: ['Faden', 'Fuß'],
  W: ['Wasser', 'Wiese'],
  H: ['Hand', 'Hut'],
};
put('initial', 12, (i, l) => {
  const [word, , letter] = starters[i % 6];
  const target = starters[i % 6][i < 6 ? 0 : 1];
  const pool = starters
    .slice(0, 6)
    .filter(([a]) => a !== word)
    .map((x) => x[0]);
  return pick('Welches Wort fängt genauso an?', target, pool, i, l, {
    phoneme: letter,
    examples: initialWords[letter],
  });
});
put('same', 20, (i, l) => {
  const pair = starters[i % 10];
  const cue = pair[Number(i >= 10)],
    right = pair[Number(i < 10)];
  return pick(
    'Was klingt am Anfang genauso?',
    right,
    starters.filter((x) => x !== pair).map((x) => x[0]),
    i,
    l,
    { cue },
  );
});
put('rhyme', 12, (i, l) => {
  const [cue, right] = rhymes[i];
  return pick(
    'Was reimt sich auf dieses Wort?',
    right,
    ['Nase', 'Sonne', 'Wolke', 'Elefant', 'Blume'],
    i,
    l,
    { cue },
  );
});
put('drum', 12, (i) => {
  const parts = syllables[i].split('-');
  return {
    kind: 'count',
    prompt: 'Trommle für jede Silbe einmal.',
    answer: String(parts.length),
    cue: parts.join(''),
    parts,
  };
});
put('sound', 12, (i, l) => {
  const [a, b, letter] = starters[i % 6];
  return pick('Welcher Buchstabe passt zum ersten Laut?', letter, [...'MNLFWH'], i, l, {
    cue: i < 6 ? a : b,
  });
});
for (const key of ['large', 'small', 'safari', 'special']) {
  const chars = key === 'special' ? 'ÄÖÜßäöüẞÄÖÜß' : key === 'small' ? alphabet.toLowerCase() : alphabet;
  put(key, chars.length, (i, l) => {
    const target = chars[i];
    const pool = key === 'special' ? [...'ÄÖÜßäöüẞAOU'] : Array.from(chars);
    const options = choices(pool, target, i, l + 2);
    if (key !== 'safari') options.push(target);
    return {
      kind: 'find',
      prompt: key === 'safari' ? 'Finde das Zeichen im Wald.' : 'Tippe alle gleichen Buchstaben an.',
      answer: target,
      cue: target,
      options,
    };
  });
}
for (const key of ['memory', 'wash']) {
  const chars = key === 'wash' ? 'BDPQMNWUAÖÄÜ' : alphabet;
  put(key, chars.length, (i, l) => {
    const groups = key === 'wash' ? ['BDPQ', 'MNWU', 'AOÖÄÜU'].find((x) => x.includes(chars[i])) : chars;
    const targets = choices([...groups], chars[i], i, l === 3 ? 2 : 1);
    return {
      kind: 'pairs',
      prompt:
        key === 'wash'
          ? 'Hänge die kleinen Buchstaben zu den großen.'
          : 'Finde die großen und kleinen Paare.',
      targets,
      answer: targets.join(' '),
    };
  });
}
put('shapes', 24, (i, l) => {
  const letters = 'ILTVAXHMNEFK';
  const cue = letters[i % 12];
  return i % 2 === Math.floor(i / 12)
    ? { kind: 'trace', cue, answer: cue, prompt: 'Fahre die Spur entlang.' }
    : pick(
        'Welche Hälfte fehlt?',
        cue,
        [...letters].filter((x) => !('ELF'.includes(cue) && 'ELF'.includes(x) && x !== cue)),
        i,
        l,
        { theme: 'puzzle', cue },
      );
});

for (const [key, max] of [
  ['three', 3],
  ['five', 5],
  ['jump', 10],
]) {
  put(key, max === 3 ? 12 : max * 3, (i, l) => {
    const n = 1 + (i % max);
    return pick('Wo ist diese Zahl?', n, range(max + 1).slice(1), i, l, { cue: String(n), scene: i % 4 });
  });
}
put('zero', 12, (i, l) => ({
  kind: 'empty',
  prompt: 'Wo ist nichts mehr?',
  answer: '0',
  options: choices(range(11), '0', i, l),
  object: ['🍎', '🥕', '🍓', '🥚'][i % 4],
}));
put('train', 12, (i, l) => {
  const start = i % (8 - l);
  const options = range(3 + l).map((k) => String(Number(k) + start));
  return {
    kind: 'order',
    prompt: 'Ordne die Wagen von klein nach groß.',
    answer: options.join(' '),
    options,
  };
});
put('missing', 12, (i, l) => {
  const start = i % 8;
  const sequence = range(4).map((n) => String(Number(n) + start));
  const n = sequence.splice(1 + (i % 2), 1, '?')[0];
  return digit('Welche Zahl fehlt in der Reihe?', Number(n), i, l, { sequence });
});
put('rocket', 12, (i, l) => {
  const n = 1 + (i % 9);
  const sequence = i % 2 ? [n + 1, '?', n - 1] : [n + 1, n, '?'];
  return digit('Zähle rückwärts. Was fehlt?', i % 2 ? n : n - 1, i, l, { sequence });
});
put('trace', 22, (i, l) => {
  const cue = String(Math.floor(i / 2));
  return i % 2
    ? {
        kind: 'find',
        prompt: 'Wo hat sich die Zahl versteckt?',
        cue,
        answer: cue,
        options: choices(range(11), cue, i, l + 2),
      }
    : { kind: 'trace', prompt: 'Fahre die Spur entlang.', cue, answer: cue };
});

put('feed', 12, (i, l) => {
  const n = [1, 2, 3, 2, 3, 4, 5, 4, 5, 6, 7, 8][i];
  return { kind: 'feed', prompt: 'Gib jedem Hasen eine Karotte.', answer: String(n), n, scene: i % 3 };
});
for (const [key, max, prompt] of [
  ['flash', 5, 'Wie viele Punkte hast du gesehen?'],
  ['dice', 6, 'Wie viele Punkte zeigt der Würfel?'],
  ['fingers', 10, 'Wie viele Finger siehst du?'],
]) {
  put(key, max * 3, (i, l) =>
    digit(prompt, 1 + (i % max), i, l, { n: 1 + (i % max), scene: Math.floor(i / max) }),
  );
}
for (const [key, prompt] of [
  ['apples', 'Lege so viele Äpfel in den Korb.'],
  ['ladybug', 'Male so viele Punkte auf den Käfer.'],
  ['flowers', 'Pflanze genauso viele Blumen.'],
  ['ice', 'Lege eine Kugel mehr.'],
]) {
  put(key, 12, (i) => {
    const n = key === 'ice' ? 1 + Math.floor((i * 9) / 12) : 1 + Math.floor((i * 10) / 12);
    const minus = i % 2 === 1;
    return {
      kind: 'count',
      prompt: key === 'ice' && minus ? 'Lege eine Kugel weniger.' : prompt,
      n,
      scene: i % 3,
      answer: String(key === 'ice' ? n + (minus ? -1 : 1) : n),
    };
  });
}
put('compare', 12, (i, l) => {
  const a = 1 + (i % 5),
    b = a + 4 - l;
  return {
    kind: 'compare',
    prompt: i % 2 ? 'Wo ist weniger Honig?' : 'Wo ist mehr Honig?',
    options: [String(a), String(b)],
    answer: String(i % 2 ? a : b),
  };
});
put('cookies', 12, (i, l) => {
  const n = 3 + Math.floor((i * 8) / 12);
  const left = 1 + (i % (n - 1));
  return {
    kind: 'split',
    n,
    left,
    prompt: 'Verteile alle Kekse. Links siehst du, wie viele dort liegen sollen.',
    answer: left + ' + ' + (n - left),
  };
});

// Two ways of making a set share the same learning objective on the path.
games.set(
  'apples',
  games.get('apples').flatMap((q, i) => [q, games.get('ladybug')[i]]),
);
games.delete('ladybug');
for (const q of games.get('apples')) q.skill = 'apples';
export const route = lessons.flatMap((l) => games.get(l.key));
