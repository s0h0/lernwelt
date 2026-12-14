const test = require('node:test');
const assert = require('node:assert/strict');
const load = (file) => import('../modules/klasse-4/hsu/heimat-expedition/' + file + '.mjs');
test('extended HSU bank retains all historic associations and both printable papers', async () => {
  const { Q } = await load('content');
  const { rounds, index, extra, groups, stations, units, pinSets } = await load('journey');
  assert.equal(index.size, Q.length + extra.length);
  for (const q of Q) assert.equal(index.get(q.id), q);
  for (const [k, paper] of Object.entries(rounds)) {
    assert.equal(paper.length, 20);
    assert.equal(new Set(paper.map((x) => x.id)).size, 20);
    if (k !== 'mix') assert.equal(paper.filter((q) => q.board?.type === 'map').length, 5);
  }
  assert.deepEqual(
    Object.values(groups)
      .map((a) => a.length)
      .sort((a, b) => a - b),
    [7, 9, 10, 16],
  );
  for (const q of extra) {
    assert.ok(units[q.c]);
    assert.match(q.id, /^reise\.[a-zA-Z]+\.[a-zA-Z0-9-]+$/);
    if (q.board?.type === 'map') {
      const pins = pinSets[q.board.area];
      assert.equal(pins.filter((p) => p[0] === q.a).length, 1);
      assert.equal(pins.length, q.options.length);
    }
  }
  assert.equal(Object.keys(stations).length, 10);
  for (const c in stations) assert.ok(extra.filter((x) => x.c === c).length >= 5);
  assert.deepEqual(
    rounds.probeBY.slice(0, 5).map((q) => q.a),
    ['A', 'G', 'F', 'D', 'C'],
  );
  assert.deepEqual(
    rounds.probeDE.slice(0, 5).map((q) => q.a),
    ['F', 'C', 'B', 'A', 'D'],
  );
});
test('the 16 searches contain three intact names, horizontally or vertically', async () => {
  const { extra } = await load('journey');
  const { puzzle } = await load('boards');
  const grids = extra.filter((q) => q.board?.type === 'grid');
  assert.equal(grids.length, 16);
  const directions = new Set();
  for (const q of grids) {
    const grid = puzzle(q);
    assert.deepEqual(puzzle(q), grid);
    for (const [i, path] of grid.paths.entries()) {
      const step = path[1] - path[0];
      assert.ok([1, grid.n].includes(step));
      directions.add(step === 1 ? 'row' : 'column');
      assert.equal(path.map((x) => grid.letters[x]).join(''), q.o[i].toUpperCase());
    }
  }
  assert.equal(directions.size, 2);
});
test('German and Bavarian stanzas, facts and time sequences have consistent solutions', async () => {
  const { songs } = await load('anthems');
  const { extra, secret } = await load('journey');
  for (const [key, s] of Object.entries(songs))
    for (const phrase of s.phrases) {
      const notes = phrase.split(' ').map((x) => x.split(':').map(Number));
      assert.ok(notes.every(([pitch, beats = 1]) => pitch >= 55 && pitch <= 74 && beats > 0));
      assert.equal(
        notes.reduce((sum, [, beats = 1]) => sum + beats, 0),
        key === 'by' ? 32 : 16,
      );
    }
  const facts = extra.filter((q) => q.board?.type === 'fact');
  assert.equal(facts.map((q) => q.board.letter).join(''), secret);
  assert.equal(new Set(facts.map((q) => q.q)).size, 12);
  for (const q of extra) {
    const b = q.board;
    if (b?.type === 'song') assert.ok(songs[b.song].text.toLowerCase().includes(q.a.toLowerCase()));
    if (b?.steps) assert.equal(q.a, b.steps.join(' → '));
  }
  assert.equal(
    extra.find((q) => q.id === 'reise.zeit.de').a,
    'Gründung der Bundesrepublik → Bau der Berliner Mauer → Öffnung der Mauer → Wiedervereinigung',
  );
});
test('map explanations, single song gaps and both detective steps match the answer keys', async () => {
  const { extra, pinSets } = await load('journey');
  const { answerText } = await load('boards');
  const { songs } = await load('anthems');
  for (const q of extra) {
    if (q.board?.type === 'map') {
      const name = pinSets[q.board.area].find(([key]) => key === q.a)[3];
      assert.equal(answerText(q, q.a), q.a + ' · ' + name);
      assert.ok(q.ex.includes(name), q.id);
    }
    if (q.board?.type === 'song') {
      assert.equal(q.q.match(/…/g)?.length, 1);
      assert.ok(songs[q.board.song].text.toLowerCase().includes(q.ex.toLowerCase()), q.id);
    }
    if (q.board?.type === 'fact') {
      assert.match(q.board.follow, /\?$/);
      assert.equal(q.options.length, 4);
      assert.ok(q.board.reasons.includes(q.a.split(' · ')[1]));
    }
  }
});
