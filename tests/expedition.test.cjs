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
