const test = require('node:test'),
  assert = require('node:assert/strict');
const engine = import('../core/learning/engine.mjs');
const sample = import('../templates/module/content.mjs').then((m) => [...m.default.index.values()]);
const fresh = () => ({ xp: 0, total: 0, correct: 0, best: 0, exams: [], wrong: {}, seen: {} });
test('schema and locale rules', async () => {
  const { bank, accepts } = await engine,
    [q] = await sample;
  assert.throws(() => bank([q, q]));
  assert.throws(() => bank([{ ...q, options: [q.answer, q.answer] }]));
  assert.ok(accepts(q, '30,00'));
  assert.ok(!accepts(q, '3e1'));
  assert.ok(!accepts({ ...q, answer: 'Fuß', kind: 'exact' }, 'Fuss'));
});
test('adaptive windows, review intervals and error reset', async () => {
  const { difficulty, record, review, bank } = await engine,
    [q] = await sample,
    s = fresh();
  const index = bank([q]);
  for (const days of [1, 3, 7, 14, 30, 30]) {
    record(s, q, true, 0);
    assert.equal(review(index, s, false, days * 86400000 - 1).length, 0);
    assert.equal(review(index, s, false, days * 86400000)[0].id, q.id);
  }
  assert.equal(difficulty(s, q.skill), 3);
  for (let i = 0; i < 4; i++) record(s, q, false, 100);
  assert.equal(difficulty(s, q.skill), 2);
  assert.equal(review(index, s, true).length, 1);
  record(s, q, true, 200);
  assert.equal(s.learning.reviews[q.id].step, 1);
  assert.equal(review(index, s, true).length, 0);
});
test('quiz saves once, exam commits only on last advance', async () => {
  const { session, answer, advance } = await engine,
    items = await sample;
  for (const exam of [false, true]) {
    const stats = fresh(),
      s = session(items, exam);
    for (let i = 0; i < 3; i++) {
      assert.ok(answer(s, 'example', true, stats));
      assert.equal(answer(s, 'duplicate', true, stats), false);
      assert.equal(stats.total, exam ? 0 : i + 1);
      assert.ok(advance(s, stats));
      assert.equal(advance(s, stats), false);
    }
    assert.equal(stats.exams.length, exam ? 1 : 0);
    assert.equal(stats.xp, 30);
    assert.ok(!JSON.stringify(stats).includes('example'));
  }
});
test('matching requires opposite sides and locks solved items', async () => {
  const { pairs, pickPair } = await engine,
    g = pairs(await sample);
  const id = g.left[0].id;
  pickPair(g, id, 0);
  pickPair(g, id, 0);
  assert.equal(g.tries, 0);
  assert.ok(pickPair(g, id, 1).ok);
  pickPair(g, id, 0);
  assert.equal(g.picked, null);
});
