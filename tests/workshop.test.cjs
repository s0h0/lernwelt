const test = require('node:test');
const assert = require('node:assert/strict');
const { modules } = require('../core/catalog.json');

for (const m of modules.filter((m) => m.type === 'learning')) {
  test(m.title + ' has distinct interactive stations with recoverable practice tasks', async () => {
    const { registerStations } = await import('../core/learning/workshop.mjs');
    const { review, session, answer } = await import('../core/learning/engine.mjs');
    const root = '../' + m.path.replace('index.html', '');
    const { default: content } = await import(root + 'content.mjs');
    const { default: stations } = await import(root + 'activities.mjs');
    assert.ok(m.assets.includes('activities.mjs'));
    const lesson = { ...content, stations };
    const index = new Map(content.index);
    assert.ok(registerStations(lesson, index).size >= 2);
    assert.equal(new Set(stations.map((s) => s.render)).size, stations.length);
    for (const s of stations) {
      assert.ok(s.tasks.length >= 5);
      assert.deepEqual(new Set(s.tasks.map((t) => t.level)), new Set([1, 2, 3]));
      for (const t of s.tasks) {
        const task = index.get(t.id);
        assert.ok(task.source && task.kind === 'interactive');
        assert.ok(!content.index.has(t.id));
        const stats = { total: 0, correct: 0, xp: 0, best: 0, wrong: {}, seen: {} };
        answer(session([task]), 'unrecorded input', false, stats);
        assert.equal(JSON.stringify(stats).includes('unrecorded input'), false);
        const retry = review(index, JSON.parse(JSON.stringify(stats)), true);
        assert.deepEqual(retry, [task]);
        const run = session(retry);
        assert.ok(answer(run, task.answer, true, stats));
        assert.equal(answer(run, task.answer, true, stats), false);
        assert.equal(stats.xp, 10);
        const due = stats.learning.reviews[task.id].due;
        assert.deepEqual(review(index, stats, false, due - 1), []);
        assert.deepEqual(review(index, stats, false, due), [task]);
      }
    }
    assert.throws(() => registerStations(lesson, index), /Mitmachaufgabe/);
  });
}

test('invalid interactive activities fail at registration', async () => {
  const { station, registerStations } = await import('../core/learning/workshop.mjs');
  const topic = { id: 'plus', source: 'M3/4 1.2' };
  const s = station('test', 'Beispiel', 'plus', 'Lege Kugeln.', () => {}, [
    ['fuenf', '3 + 2', '5', 'Zähle zwei weiter.'],
  ]);
  const register = (stations, topics = [topic]) => registerStations({ topics, stations }, new Map());
  assert.throws(() => register([]), /fehlen/);
  assert.throws(() => register([s, s]), /Station prüfen/);
  assert.throws(() => register([s], []), /Mitmachaufgabe/);
});
