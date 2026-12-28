const assert = require('node:assert/strict');
const test = require('node:test');
const fs = require('node:fs');
const folder = '../modules/vorschule/schachabenteuer/';
const models = import(folder + 'bank.mjs');
const rules = import(folder + 'rules.mjs');
// Separate geometry oracle. Check endpoint occupancy first, then intermediate squares.
function reachable({ n, cells, from, danger = [] }, to) {
  const p = cells[from],
    t = p.toUpperCase(),
    light = p === t;
  const dx = (to % n) - (from % n),
    dy = Math.floor(to / n) - Math.floor(from / n);
  if (to < 0 || to >= n * n || from === to || danger.includes(to)) return false;
  if (cells[to] && light === (cells[to] === cells[to].toUpperCase())) return false;
  const a = Math.abs(dx),
    b = Math.abs(dy),
    d = Math.max(a, b);
  if (t === 'N') return a * b === 2;
  if (t === 'K') return d === 1;
  if (t === 'P') {
    if (light ? dy >= 0 : dy <= 0) return false;
    if (cells[to]) return a === 1 && b === 1;
    if (a !== 0) return false;
    if (b === 1) return true;
    return b === 2 && Math.floor(from / n) === (light ? n - 2 : 1) && !cells[(to + from) / 2];
  }
  if ((t === 'B' && a !== b) || (t === 'R' && a * b !== 0) || (a * b !== 0 && a !== b)) return false;
  for (let k = 1; k < d; k++) if (cells[from + ((to - from) * k) / d]) return false;
  return true;
}
test('Schach: every movement, waypoint and board choice has an independent solution', async () => {
  const { bank, intro } = await models;
  const { range, moves, step, valid } = await rules;
  for (const q of [...bank.values(), ...intro]) {
    assert.ok(valid(q, q.answer), q.id);
    if (q.puzzle)
      assert.deepEqual(
        q.options.filter((p) => reachable({ n: 5, cells: { 12: p }, from: 12 }, q.puzzle.target)),
        q.answer,
      );
    if (q.from == null) continue;
    let b = q;
    for (const x of q.answer) {
      const expected = range(b.n * b.n).filter((t) => reachable(b, t));
      assert.deepEqual(
        moves(b).sort((a, b) => a - b),
        expected,
        q.id,
      );
      assert.ok(expected.includes(x), q.id);
      if (q.kind === 'route') b = step(b, x);
    }
    const candidates = q.markers || q.options;
    if (candidates) {
      assert.equal(new Set(candidates).size, candidates.length);
      assert.deepEqual(new Set(candidates.filter((t) => reachable(q, t))), new Set(q.answer), q.id);
      assert.ok(candidates.length > q.answer.length);
    }
  }
});
test('Schach: all eight variants per lesson, offline narration, setup and values', async () => {
  const { lessons, bank } = await models;
  const { initial, valid } = await rules;
  assert.equal(lessons.length, 56);
  assert.equal(bank.size, 448);
  const distinct = new Set();
  const clips = (await import(folder + 'stimme.mjs')).default;
  const audio = fs.readFileSync(require.resolve(folder + 'stimme.ulaw'));
  for (const [offset, len] of Object.values(clips)) assert.ok(len > 500 && offset + len <= audio.length);
  for (const l of lessons) {
    assert.deepEqual(
      l.tasks.map((q) => q.level),
      [1, 1, 1, 1, 2, 2, 3, 3],
    );
    for (const { id, p, skill, world, level, tag, ...q } of l.tasks) {
      assert.ok(clips[q.prompt] && clips[q.hint] && clips[l.title], id);
      assert.equal(skill, l.key);
      assert.equal(tag, 'Zusatzwissen');
      const key = JSON.stringify({
        ...q,
        options: q.options?.slice().sort(),
        markers: q.markers?.slice().sort(),
      });
      assert.ok(!distinct.has(key), id);
      distinct.add(key);
      assert.ok(!valid(q, []), id);
      if (q.kind === 'setup') {
        const full = { ...q.cells };
        for (const code of q.answer) full[parseInt(code)] = code.slice(-1);
        assert.equal(
          Array.from({ length: 64 }, (_, i) => full[i] || '.').join(''),
          'rnbqkbnrpppppppp' + '.'.repeat(32) + 'PPPPPPPPRNBQKBNR',
        );
      }
      if (q.kind === 'paint')
        assert.equal(q.answer[0], (Math.floor(q.hole / q.n) + (q.hole % q.n)) % 2 ? 'dark' : 'light');
      if (q.kind === 'choice' || q.kind === 'sort')
        for (const a of q.answer) assert.ok(q.options.includes(a));
      if (q.kind === 'shop') assert.ok(valid(q, Array(q.amount).fill('P')));
    }
  }
  assert.equal(initial[3], 'q');
  assert.equal(initial[59], 'Q');
});
test('Schach: blockers, corners, pawn start squares and material', async () => {
  const { moves, value } = await rules;
  for (const [p, n] of Object.entries({ R: 8, B: 8, K: 8, Q: 16, N: 8 }))
    assert.equal(moves({ n: 5, cells: { 12: p }, from: 12 }).length, n);
  assert.equal(moves({ n: 5, cells: { 0: 'N' }, from: 0 }).length, 2);
  for (const [p, x, dir, enemy] of [
    ['P', 52, -8, 'p'],
    ['p', 12, 8, 'P'],
  ]) {
    const cells = { [x]: p, [x + dir + 1]: enemy },
      b = { n: 8, cells, from: x };
    assert.equal(moves(b).length, 3);
    cells[x + dir * 2] = enemy;
    assert.equal(moves(b).length, 2);
    cells[x + dir] = p;
    assert.deepEqual(moves(b), [x + dir + 1]);
  }
  assert.deepEqual([...'PNBRQK'].map(value), [1, 3, 3, 5, 9, null]);
});

test('Schach: varied first, repeat, adaptive and free rounds, including cards due for review', async () => {
  const { lessons, intro } = await models;
  const { round, mixed } = await import(folder + 'variety.mjs');
  const clips = (await import(folder + 'stimme.mjs')).default;
  assert.equal(new Set(intro.map((q) => q.prompt)).size, 13);
  const reviews = mixed(lessons[0].tasks.slice().sort((a, b) => a.slot - b.slot));
  assert.equal(reviews[0], lessons[0].tasks[0]);
  assert.equal(new Set(reviews.map((q) => q.slot)).size, 4);
  assert.deepEqual(mixed([reviews[1]]), [reviews[1]]);
  for (const l of lessons) {
    const initial = round(l.tasks, { seen: {} }, null);
    assert.deepEqual(initial, l.tasks.slice(0, 4));
    if (l.key.startsWith('bild.')) {
      const [icon, board, detail, pair] = initial;
      assert.equal(icon.style, 'friend');
      assert.ok(board.search && detail.detail && pair.twins);
      assert.equal(new Set(initial.map((q) => q.style)).size, 4);
      assert.ok(initial.every((q) => q.answer[0].toUpperCase() === l.p));
    }
    for (const level of [1, 2, 3]) {
      const stats = {
        seen: Object.fromEntries(initial.map((q) => [q.id, 1])),
        learning: { skills: { [l.key]: { level } } },
      };
      for (const due of [null, ...l.tasks]) {
        const row = round(l.tasks, stats, due);
        if (due) assert.equal(row[0], due);
        else assert.ok(row.every((q) => q.level > 1));
        assert.equal(new Set(row.map((q) => q.slot)).size, 4);
      }
    }
    // Test all sixteen mixed combinations, independent of shuffling or past progress.
    for (let mask = 0; mask < 16; mask++) {
      const row = initial.map((q, i) => (mask & (1 << i) ? l.tasks[i + 4] : q));
      assert.equal(new Set(row.map((q) => clips[q.prompt][0])).size, 4, l.key);
      assert.ok(
        new Set(
          row.map((q) =>
            [
              q.kind,
              !!q.search,
              !!q.copy,
              !!q.pickBoard,
              !!q.faceUp,
              !!q.trace,
              !!q.repair,
              !!q.counter,
              !!q.preset,
              !!q.pieceBoards,
              !!q.twins,
            ].join(':'),
          ),
        ).size > 1,
        l.key,
      );
    }
    const free = round(l.tasks, { seen: {} }, null, true);
    assert.equal(new Set(free.map((q) => q.prompt)).size, 4);
    assert.deepEqual(
      free.map((q) => q.slot),
      [0, 1, 2, 3],
    );
  }
});

test('Chess itinerary covers all original IDs and requires transfer plus tournament wins', async () => {
  const { chapters, opening, nextStep, medal } = await import(folder + 'journey.mjs');
  const { lessons, bank } = await models;
  assert.equal(chapters.length, 8);
  assert.deepEqual(new Set(chapters.flatMap((c) => c.lessons)), new Set(lessons));
  assert.deepEqual(
    opening.map((q) => q.skill),
    ['bild.R', 'reise.R', 'stopp', 'schlag'],
  );
  const data = { seen: {}, total: 0, chess: { started: false, wins: [] } };
  assert.ok(nextStep(data).opening);
  data.chess.started = true;
  for (const q of bank.values()) if (q.level === 1) data.seen[q.id] = 1;
  assert.ok(lessons.every((l) => medal(l, data) === 1));
  assert.equal(nextStep(data).challenge, true);
  for (const q of bank.values()) if (q.level === 2) data.seen[q.id] = 1;
  assert.ok(lessons.every((l) => medal(l, data) === 2));
  for (const q of bank.values()) data.seen[q.id] = 1;
  assert.ok(lessons.every((l) => medal(l, data) === 3));
  assert.equal(nextStep(data).game, 'rescue');
  data.chess.wins = chapters.flatMap((c) => c.games);
  assert.equal(nextStep(data), null);
});
test('Chess coach: voice offsets, decoys and realistic threats', async () => {
  const { attackers, explain } = await rules;
  const { bank } = await models;
  const { games, guardBoards, allowed, guardLines } = await import(folder + 'arena.mjs');
  const { chapters } = await import(folder + 'journey.mjs');
  const sound = (await import(folder + 'coach.mjs')).default;
  const clips = (await import(folder + 'stimme.mjs')).default;
  const bytes = fs.readFileSync(require.resolve(folder + 'coach.ulaw')).length;
  for (const [offset, len] of Object.values(sound)) assert.ok(len > 500 && offset + len <= bytes);
  for (const line of [
    ...chapters.flatMap((c) => [c.name, c.desc, c.family]),
    ...guardLines,
    ...Object.values(games).map((g) => g[1]),
  ])
    assert.ok(sound[line] || clips[line], line);
  assert.match(explain(bank.get('schach.bauer.1.1'), 40, 32), /erlaubt/);
  for (const q of bank.values())
    if (q.kind === 'compare' && q.cells[q.answer[0]]) assert.ok(q.options.every((x) => q.cells[x]));
  const b = { n: 5, cells: { 12: 'p', 16: 'P', 7: 'r' } };
  assert.deepEqual(attackers(b, 16, false), [12]);
  assert.deepEqual(attackers(b, 17, false), []);
  assert.deepEqual(attackers(b, 18, false), [12]);
  const king = { n: 5, cells: guardBoards[2], from: 22 };
  assert.ok(!allowed('guard', king, 17));
  assert.ok(allowed('guard', king, 21));
  assert.ok(!allowed('duel', { n: 5, cells: games.duel[2], from: 20 }, 22));
  assert.ok(allowed('duel', { n: 5, cells: games.duel[2], from: 20 }, 10));
});
test('All nine chess mini-games can be won under the shipped rules', async () => {
  const { games, reply, allowed, winner, distance, guardBoards } = await import(folder + 'arena.mjs');
  const { step } = await rules;
  const plans = {
    rescue: [22, 2, 4],
    crystal: [12, 4, 16],
    guard: [15, 21, 21],
    jump: [11, 2, 13],
    defend: [15],
    duel: [10],
    maze: [21, 9, 4],
  };
  assert.equal(Object.keys(games).length, 9);
  for (const [key, path] of Object.entries(plans)) {
    let b = { n: 5, cells: games[key][2], from: games[key][3] };
    if (key === 'maze') assert.equal(distance(b, 4), path.length);
    for (const [i, x] of path.entries()) {
      if (key === 'guard') b = { n: 5, cells: guardBoards[i], from: i === 0 ? 20 : 22 };
      assert.ok(allowed(key, b, x), key + ' ' + x);
      b = step(b, x);
    }
    if (games[key][4]) assert.equal(b.from, games[key][4].at(-1));
  }
  for (const [key, plan] of Object.entries({
    race: [
      [16, 11],
      [18, 8],
      [8, 3],
    ],
    match: [
      [18, 8],
      [8, 4],
    ],
  })) {
    let b = { n: 5, cells: games[key][2] };
    for (const [i, [from, to]] of plan.entries()) {
      assert.ok(reachable({ ...b, from }, to));
      b = step({ ...b, from }, to);
      assert.equal(winner(b, true, key), i === plan.length - 1);
      if (i === plan.length - 1) break;
      const ai = reply(b, key);
      assert.ok(reachable({ ...b, from: ai.from }, ai.to));
      b = step({ ...b, from: ai.from }, ai.to);
      assert.ok(!winner(b, false, key));
    }
  }
});
