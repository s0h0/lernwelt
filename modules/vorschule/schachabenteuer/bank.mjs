import { variety } from './variety.mjs';
import { pieces, types, type, white, label, value, initial, range, moves, step } from './rules.mjs';
export const id = 'vorschule.schachabenteuer';
export const worlds = [
  ['Schachschloss', 'Lerne die Figuren kennen', 'Zeige alle sechs Figuren auf einem echten Brett.'],
  [
    'Zauberwald',
    'Drehe das Brett und finde Wege',
    'Drehe das Brett so, dass rechts unten ein helles Feld ist.',
  ],
  [
    'Burgenstadt',
    'Baue die Startstellung auf',
    'Stellt die Figuren zusammen auf. Tauscht zwei aus. Wer findet den Fehler?',
  ],
  ['Schatzinsel', 'Vergleiche die Figurenwerte', 'Lege so viele Bauern neben den Turm, wie er wert ist.'],
  [
    'Tal der Figuren',
    'Probiere die Züge aus',
    'Zeige jemandem mit einem Turm und einem Läufer, wie sie ziehen.',
  ],
  [
    'Königsfestung',
    'Finde freie Wege und schlage',
    'Stelle dem Turm einen Bauern in den Weg. Wo muss der Turm anhalten?',
  ],
];
export const lessons = [],
  bank = new Map();
function lesson(world, key, title, p, make) {
  const tasks = range(8).map((i) => {
    const q = {
      id: 'schach.' + key + '.' + (i + 1),
      skill: key,
      level: i < 4 ? 1 : i < 6 ? 2 : 3,
      world,
      p,
      tag: 'Zusatzwissen',
      ...make(i),
    };
    Object.assign(q, variety(q, i));
    // Every capture comparison shows two occupied targets. Only one can be reached.
    if (q.kind === 'compare' && q.cells[q.answer[0]]) {
      const other = q.options.find((x) => x !== q.answer[0]);
      q.cells[other] = q.cells[q.answer[0]];
    }
    bank.set(q.id, q);
    return q;
  });
  lessons.push({ world, key, title, p, tasks });
}
const color = (p, i) => (i % 2 ? p.toLowerCase() : p);
const other = (p, i) => types.filter((t) => t !== type(p))[i % 5];
const turn = (a, k) => a.slice(k % a.length).concat(a.slice(0, k % a.length));
function choice(prompt, hint, options, answer, i, extra = {}) {
  return { kind: 'choice', prompt, hint, options: turn(options, i), answer, ...extra };
}
const look = (p) => pieces[type(p)][2],
  rule = (p) => pieces[type(p)][3];
function find(p, i, style = 'normal') {
  const t = color(p, i),
    count = i < 2 ? 1 : i < 5 ? 2 : 3;
  const options = [t, ...range(count).map((j) => color(other(p, i + j), j + i))];
  return choice('Wo ist die Figur mit dem Namen ' + label(p) + '?', look(p), options, [t], i, {
    style,
    example: p,
  });
}
for (const p of types)
  lesson(0, 'bild.' + p, label(p) + ' entdecken', p, (i) => find(p, i, i >= 6 ? 'wood' : 'normal'));
lesson(0, 'schatten', 'Schattenraten', 'N', (i) => find(types[i % 6], i, 'shadow'));
lesson(0, 'detail', 'Kleine Merkmale', 'B', (i) => {
  const p = color(types[(i + 2) % 6], i);
  return choice('Zu welcher Figur gehört dieses Stück?', look(p), [p, other(p, i), other(p, i + 2)], [p], i, {
    detail: p,
  });
});
lesson(0, 'krone', 'Krone oder Kreuz?', 'K', (i) => {
  const p = i % 4 < 2 ? 'Q' : 'K',
    target = color(p, i);
  return choice(
    p === 'Q' ? 'Wer trägt die Krone mit Spitzen?' : 'Wer trägt ein Kreuz?',
    look(p),
    [target, color(p === 'Q' ? 'K' : 'Q', i), color(other('Q', i % 4), i + 1)],
    [target],
    i,
    { style: i >= 4 ? 'shadow' : 'normal' },
  );
});
lesson(0, 'holz', 'Figuren aus Holz', 'P', (i) => ({
  ...find(types[(i + 3) % 6], i, 'wood'),
  sample: types[(i + 3) % 6],
  prompt: 'Welche Holzfigur passt dazu?',
}));
function pair(p, i) {
  const target = color(p, i + 1);
  return choice(
    'Finde die gleiche Figur in der anderen Farbe.',
    look(p),
    [target, color(other(p, i), i + 1), color(other(p, i + 1), i + 1)],
    [target],
    i,
    { sample: color(p, i) },
  );
}
lesson(0, 'paar', 'Schwarz und Weiß', 'R', (i) => pair(types[i % 6], i));
function both(p, i) {
  const options = [p, p.toLowerCase(), other(p, i), other(p, i + 2).toLowerCase()];
  if (i >= 4) options.push(other(p, i + 3), other(p, i + 4).toLowerCase());
  return choice(
    'Finde beide Figuren mit dem Namen ' + label(p) + '.',
    look(p),
    options,
    options.slice(0, 2),
    i,
    { example: p },
  );
}
lesson(0, 'alle', 'Finde beide!', 'Q', (i) => both(types[(i + 1) % 6], i));
const orient = 'Von deinem Platz aus ist rechts unten ein helles Feld.';
const line = 'Gerade Wege führen nach oben, unten oder zur Seite. Schräge Wege gehen von Ecke zu Ecke.';
lesson(1, 'muster', 'Felder färben', 'B', (i) => {
  const n = i < 4 ? 4 : 6,
    hole = [1, 5, 8, 11, 7, 9, 16, 19][i];
  return {
    kind: 'paint',
    n,
    hole,
    prompt: 'Welche Farbe fehlt?',
    hint: 'Hell und dunkel wechseln sich immer ab.',
    answer: [((hole % n) + Math.floor(hole / n)) % 2 ? 'dark' : 'light'],
  };
});
lesson(1, 'drehen', 'Brett drehen', 'K', (i) => ({
  kind: 'rotate',
  n: 8,
  rotation: [1, 0, 3, 2, 1, 3, 2, 0][i],
  mark: i,
  answer: ['light'],
  prompt: 'Drehe das Brett so, dass rechts unten ein helles Feld ist.',
  hint: orient,
}));
lesson(1, 'wege', 'Gerade oder schräg?', 'B', (i) => {
  const p = i % 2 ? 'B' : 'R',
    from = [0, 2, 8, 10, 12, 16, 20, 24][i];
  return targets(
    { n: 5, cells: { [from]: p }, from },
    i,
    p === 'R' ? 'Welcher Schlüssel liegt auf einem geraden Weg?' : 'Welcher Schlüssel liegt schräg?',
    line,
  );
});
const corners = [0, 7, 56, 63],
  knights = [1, 6, 57, 62],
  bishops = [2, 5, 58, 61],
  middle = [3, 4, 59, 60],
  pawns = [...range(8).map((x) => x + 8), ...range(8).map((x) => x + 48)];
const army = [...corners, ...knights, ...bishops, ...middle, ...pawns];
const setupHint =
  'Türme außen, dann Springer und Läufer. Die Dame steht auf ihrer Farbe. Bauern stehen davor.';
function setup(slots, hint = setupHint) {
  const cells = {};
  for (const pos of army) if (!slots.includes(pos)) cells[pos] = initial[pos];
  return {
    kind: 'setup',
    prompt: 'Stelle die fehlenden Figuren auf ihre Startfelder.',
    hint,
    n: 8,
    slots,
    cells,
    answer: slots.map((pos) => pos + initial[pos]),
  };
}
function gaps(list, i) {
  const a = turn(list, i);
  return a.slice(0, i < 4 ? 1 : i < 6 ? 2 : 3);
}
lesson(2, 'ecken', 'Türme und Springer', 'R', (i) =>
  setup(gaps([...corners, ...knights], i), 'Türme an die Ecken. Direkt daneben stehen die Springer.'),
);
lesson(2, 'mitte', 'Die königliche Mitte', 'Q', (i) =>
  setup(
    gaps([...middle, ...bishops], i),
    'Die Dame steht auf ihrer Farbe. Daneben der König. Links und rechts außen davon stehen die Läufer.',
  ),
);
lesson(2, 'wache', 'Bauernwache', 'P', (i) =>
  setup(
    turn(pawns, 2 * i).slice(0, i < 4 ? 2 : 4),
    'Die Bauern stehen in der Reihe vor den anderen Figuren.',
  ),
);
lesson(2, 'gegenseite', 'Auf beiden Seiten', 'N', (i) =>
  setup([i, 56 + i, ...(i >= 4 ? [i + 8, i + 48] : [])]),
);
lesson(2, 'aufbauen', 'Baue das Brett auf', 'K', (i) =>
  setup(
    [
      corners,
      knights,
      bishops,
      middle,
      army.slice(0, 16).filter((x) => x < 8),
      army.slice(0, 16).filter((x) => x > 55),
      pawns,
      army,
    ][i],
  ),
);
const worth =
  'Ein Bauer zählt einen Stein. Springer und Läufer zählen je drei, ein Turm fünf und die Dame neun.';
const prices = ['P', 'N', 'B', 'R', 'Q'];
lesson(3, 'wert', 'Schätze zählen', 'P', (i) => {
  const p = color(prices[i % 5], i);
  return choice('Wie viele Edelsteine zählt diese Figur?', worth, turn([1, 3, 5, 9], i), [value(p)], i, {
    sample: p,
    style: 'gems',
  });
});
lesson(3, 'mehr', 'Die Schatzwaage', 'R', (i) => {
  const options = ['PR', 'NQ', 'BP', 'QR', 'rn', 'pb', 'bq', 'rp'][i].split('');
  return choice(
    'Welche Figur ist mehr wert?',
    worth,
    options,
    [options.reduce((a, b) => (value(a) > value(b) ? a : b))],
    i,
    { scale: true },
  );
});
lesson(3, 'gleich', 'Gleich viel wert', 'N', (i) => {
  const options = [color('N', i), color('B', i >> 1), color(['Q', 'P', 'R'][i % 3], i)];
  return choice('Welche zwei Figuren sind gleich viel wert?', worth, options, options.slice(0, 2), i, {
    scale: true,
  });
});
lesson(3, 'laden', 'Figurenladen', 'Q', (i) => {
  if (i >= 6)
    return {
      kind: 'sort',
      options: i === 6 ? ['R', 'P', 'Q', 'B'] : ['q', 'n', 'p', 'r'],
      answer: ['P', i === 6 ? 'B' : 'N', 'R', 'Q'].map((p) => color(p, i)),
      prompt: 'Tippe die Figuren der Reihe nach an. Beginne mit der kleinsten Zahl.',
      hint: worth,
    };
  const amount = [2, 3, 4, 5, 6, 9][i];
  return {
    kind: 'shop',
    amount,
    options: prices,
    answer: Array(amount).fill('P'),
    prompt: 'Lege Figuren für genau ' + amount + ' Edelsteine auf die Waage.',
    hint: worth,
  };
});
lesson(3, 'memory', 'Paare im Schloss', 'N', (i) => {
  const faces = turn(types, i).slice(0, i < 4 ? 2 : 3);
  return {
    kind: 'memory',
    options: [...faces, ...faces.map((p) => p.toLowerCase())],
    answer: faces,
    prompt: 'Decke alle Paare auf.',
    hint: 'Finde zu jeder hellen Figur die gleiche dunkle Figur.',
  };
});
lesson(3, 'fehler', 'Was fehlt am Brett?', 'K', (i) => setup([i, 7 - i, 56 + ((i + 2) % 8)]));
// The same initial position is reused on retry. Candidate markers are not blockers.
function targets(
  board,
  i,
  prompt = 'Welchen Schlüssel erreichst du in einem Zug?',
  hint = rule(board.cells[board.from]),
  all = false,
) {
  const good = moves(board),
    bad = range(board.n ** 2).filter(
      (x) => x !== board.from && !good.includes(x) && !board.cells[x] && !board.danger?.includes(x),
    );
  const answer = turn(good, i).slice(0, all ? 2 : 1);
  return {
    ...board,
    kind: 'target',
    prompt,
    hint,
    answer,
    markers: turn([...answer, ...turn(bad, i).slice(0, i >= 5 ? 2 : 1)], i),
  };
}
function empty(p, i, n = 5) {
  const from = n === 3 ? 0 : [12, 10, 22, 6, 4, 19, 0, 23][i];
  return { n, cells: { [from]: color(p, i) }, from };
}
function route(board, answer, prompt, hint = rule(board.cells[board.from])) {
  return { ...board, kind: 'route', prompt, hint, answer };
}
function hunt(p, i, maze = false) {
  const b = empty(p, i),
    n = maze ? 3 : i < 3 ? 1 : i < 6 ? 2 : 3;
  if (maze) {
    for (const x of [1, 3, 7, 11, 13, 16, 21]) {
      if (x !== b.from) b.cells[x] = color('P', i);
    }
  }
  function walk(now, seen) {
    if (seen.length === n) return seen;
    for (const x of turn(moves(now), i + seen.length)) {
      if (seen.includes(x) || x === b.from) continue;
      const result = walk(step(now, x), [...seen, x]);
      if (result) return result;
    }
  }
  const path = walk(b, []);
  if (!path) throw Error('Keine Route für ' + p + i);
  return route(
    b,
    path,
    [
      '',
      'Ziehe zur Truhe.',
      'Hole den Schlüssel und dann die Truhe.',
      'Hole beide Schlüssel nacheinander. Öffne dann die Truhe.',
    ][n],
  );
}
function compare(p, i, mixed = false) {
  const b = empty(p, i, mixed ? (i % 2 ? 7 : 6) : i === 0 ? 3 : 5),
    { markers } = targets(b, i),
    good = moves(b),
    a = markers.find((x) => good.includes(x)),
    bad = markers.find((x) => !good.includes(x));
  return {
    ...b,
    kind: 'compare',
    options: i % 2 ? [a, bad] : [bad, a],
    answer: [a],
    prompt: 'Auf welchem Brett geht es in einem Zug zur Truhe?',
    hint: rule(p),
  };
}
for (const p of ['R', 'B', 'Q', 'K', 'N']) {
  lesson(4, 'ziel.' + p, label(p) + ' · Wege', p, (i) => targets(empty(p, i), i));
  lesson(4, 'wahl.' + p, label(p) + ' · Brettwahl', p, (i) => compare(p, i));
  lesson(4, 'reise.' + p, label(p) + ' · Schatzjagd', p, (i) => hunt(p, i));
  if (p === 'N') {
    lesson(4, 'sprung', 'Spring über den Zaun', 'N', (i) => {
      const b = empty('N', i);
      for (const x of moves({ ...b, cells: { [b.from]: 'K' } })) b.cells[x] = color('P', i);
      return targets(b, i);
    });
    lesson(4, 'doppel', 'Zwei Sprungziele', 'N', (i) =>
      targets(
        empty('N', i),
        i,
        'Welche zwei Schlüssel erreichst du jeweils in einem Sprung?',
        rule('N'),
        true,
      ),
    );
  }
}
function pawn(i, mode) {
  const black = mode === 4,
    dir = black ? 8 : -8,
    from = (black ? 8 : 48) + i;
  const start = mode === 0 ? from + dir : from;
  const cells = { [start]: black ? 'p' : 'P' },
    side = i < 4 ? 1 : -1;
  if (mode === 2) cells[start + dir] = 'P';
  if (mode >= 2) cells[start + dir + side] = black ? 'N' : 'n';
  const b = { n: 8, from: start, cells };
  if (mode === 2 || mode === 3 || mode === 4)
    return route(
      b,
      [start + dir + side],
      'Schlage den gegnerischen Springer.',
      black
        ? 'Schwarz schlägt schräg nach unten.'
        : 'Weiß schlägt schräg nach oben. Gerade darfst du nur auf freie Felder ziehen.',
    );
  if (mode === 1)
    return route(
      b,
      [start + 2 * dir],
      'Gehe vom Start aus zwei Schritte vor.',
      'Vom Startfeld darf der Bauer zwei Felder vor, wenn beide frei sind.',
    );
  return targets(b, i, 'Welchen Schlüssel erreicht der weiße Bauer?', 'Weiß geht ein Feld nach oben.');
}
['Vorwärts', 'Der erste Zug', 'Weg versperrt', 'Schräg schlagen', 'Schwarze Bauern'].forEach((title, j) =>
  lesson(4, 'bauer.' + j, title, 'P', (i) => pawn(i, j)),
);
function blocked(i, capture = false) {
  const from = [0, 4, 5, 9, 10, 14, 15, 19][i],
    dir = i % 2 ? -1 : 1,
    to = from + 2 * dir;
  const b = { n: 5, from, cells: { [from]: 'R', [to]: capture ? 'p' : 'P' } };
  return capture
    ? route(b, [to], 'Schlage den schwarzen Bauern.', 'Ziehe auf das Feld des gegnerischen Bauern.')
    : {
        ...targets(b, i, 'Welchen Schlüssel erreichst du?', 'Der Turm hält vor dem eigenen Bauern an.'),
        answer: [from + dir],
        markers: [from + dir, from + 3 * dir],
      };
}
lesson(5, 'stopp', 'Eigene Figuren', 'R', (i) => blocked(i));
lesson(5, 'schlag', 'Gegner schlagen', 'R', (i) => blocked(i, true));
lesson(5, 'dahinter', 'Hinter dem Bauern', 'R', (i) => {
  const b = blocked(i, true),
    x = b.answer[0];
  return {
    ...b,
    kind: 'target',
    markers: [x, x + (i % 2 ? -1 : 1)],
    prompt: 'Welchen Schlüssel kannst du in einem Zug holen?',
    hint: 'Der Turm darf den Bauern schlagen. Er kann nicht über ihn springen.',
  };
});
lesson(5, 'zaun', 'Über die Mauer', 'N', (i) => {
  const b = empty('N', 7 - i);
  b.cells[b.from + (b.from % 5 === 4 ? -1 : 1)] = color('R', 7 - i);
  return route(b, [moves(b).at(-1)], 'Springe zur Truhe.', rule('N'));
});
lesson(5, 'wechsel', 'Wer ist dran?', 'P', (i) => {
  const p = types[[0, 1, 2, 3, 4, 5, 1, 2][i]],
    next = i === 0 || i % 2 === 0 ? p : p.toLowerCase();
  return choice(
    !i
      ? 'Wer beginnt die Partie?'
      : i % 2
        ? 'Weiß hat gezogen. Wer ist dran?'
        : 'Schwarz hat gezogen. Wer ist dran?',
    'Weiß beginnt. Danach ziehen beide Seiten abwechselnd.',
    [p, p.toLowerCase()],
    [next],
    Math.floor(i / 2),
  );
});
lesson(5, 'sicher', 'Sichere Felder', 'K', (i) => {
  const b = empty('K', i),
    goals = moves(b);
  b.danger = turn(goals, i).slice(1);
  return route(
    b,
    [turn(goals, i)[0]],
    'Gehe einen Schritt auf das einzige sichere Feld.',
    'Die Kreuze zeigen Gefahr. Bleibe ein Feld neben deinem Start.',
  );
});
lesson(5, 'mix', 'Brettgeheimnisse', 'B', (i) => {
  if (i >= 4) return compare(['B', 'Q', 'N', 'K'][i - 4], 7 - i, true);
  const target = [2, 4, 19, 0][i],
    start = 12;
  const options = ['NBR', 'BRK', 'QNR', 'KRB'][i].split('');
  const answer = options.filter((p) => moves({ n: 5, cells: { [start]: p }, from: start }).includes(target));
  return choice(
    'Welche Figur kommt vom Fragezeichen in einem Zug zur Truhe?',
    rule(answer[0]),
    options,
    answer,
    i,
    { puzzle: { n: 5, cells: {}, start, target } },
  );
});
lesson(5, 'finale', 'Die letzte Truhe', 'Q', (i) =>
  hunt(['Q', 'N', 'B', 'R', 'N', 'K', 'B', 'Q'][i], (i + 4) % 8, true),
);
export const intro = [
  lessons[0].tasks[0],
  pair('R', 1),
  both('R', 2),
  { ...find('R', 4, 'shadow'), search: true, prompt: 'Wo ist der Schatten des Turms auf dem Brett?' },
  ...lessons.find((l) => l.key === 'wahl.R').tasks.slice(0, 4),
  ...lessons.find((l) => l.key === 'ziel.R').tasks.slice(0, 4),
  route({ n: 5, from: 10, cells: { 10: 'R' } }, [14, 4], 'Hole den Schlüssel und dann die Truhe.'),
];
