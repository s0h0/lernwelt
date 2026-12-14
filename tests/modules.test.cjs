const test = require('node:test'),
  assert = require('node:assert/strict');
const catalog = require('../core/catalog.json');
const fs = require('node:fs'),
  path = require('node:path');
for (const m of catalog.modules.filter((x) => x.type === 'learning')) {
  test(m.id + ' coverage, stable IDs and exams', async () => {
    const folder = path.resolve(__dirname, '..', path.dirname(m.path));
    for (const file of ['index.html', ...m.assets]) assert.ok(fs.existsSync(path.join(folder, file)));
    const { default: lesson } = await import(path.join(folder, 'content.mjs'));
    const { select, accepts } = await import('../core/learning/engine.mjs');
    assert.equal(lesson.id, m.id);
    assert.ok(lesson.topics.flatMap((t) => t.cards).length >= 24);
    const qs = [...lesson.index.values()];
    assert.ok(qs.length >= 60);
    assert.equal(new Set(qs.map((x) => x.prompt)).size, qs.length);
    for (const q of qs) assert.ok(accepts(q, q.answer));
    for (const t of lesson.topics) assert.equal(new Set(t.questions.map((q) => q.level)).size, 3);
    for (const [i, l] of [1, 3, 2].slice(0, lesson.exams.length).entries()) {
      const items = select(qs, 20, {}, l, i);
      assert.equal(new Set(items.map((x) => x.id)).size, 20);
      assert.equal(new Set(items.map((x) => x.skill)).size, lesson.topics.length);
    }
  });
}
test('Größenlabor exercises verified in base units', async () => {
  const { default: m } = await import('../modules/klasse-4/mathematik/groessenlabor/content.mjs');
  assert.equal(m.topics.flatMap((t) => t.cards).length, 35);
  const families = new Set();
  for (const q of m.index.values()) {
    if (!q.family) continue;
    families.add(q.family);
    const [topic, op] = q.family.split('.');
    const a = q.prompt.match(/\d+/g).map(Number);
    const factor = { geld: 100, laenge: 100, inhalt: 1000, masse: 1000 }[topic];
    const [x, y, z, w, v, u] = a;
    const expected = {
      hin: x * factor,
      zurueck: x / factor,
      gemischt: x * factor + y,
      rest: factor - x,
      teilen: x * factor * 0.25,
      mm: x * 10,
      weg: x * 1000 - y,
      komma: x * 100 + y,
      kasse: z * 100 - x * 100 - y,
      paket: x * y + z,
      krug: x * 1000 - 3 * y,
      sek: x * 60,
      stunden: x * 60 + y,
      dauer: (z - x) * 60 + w - y,
      beginn: (x - w) * 60 + y - z,
      ende: y + z - 60,
      schritt: (x * y) / 100,
      reihe: y / x,
      preis: x + z,
      plan: (v - x) * 60 + u - y,
      wanderung: (1000 * x + y) * 2,
      fest: (x * y) / 1000,
    }[op];
    assert.equal(Number(q.answer), expected, q.id);
  }
  assert.equal(families.size, 38);
});
test('published catalog entries match URLs, scripts and complete offline asset lists', () => {
  const ids = new Set();
  for (const m of catalog.modules.filter((x) => x.status === 'published')) {
    assert.ok(!ids.has(m.id));
    ids.add(m.id);
    assert.equal(m.path, 'modules/' + m.id.replaceAll('.', '/') + '/index.html');
    const folder = path.resolve(__dirname, '..', path.dirname(m.path));
    const html = fs.readFileSync(path.join(folder, 'index.html'), 'utf8');
    assert.ok(html.includes('data-module="' + m.id + '"'));
    const files = fs.readdirSync(folder).filter((x) => x !== 'index.html');
    assert.deepEqual([...m.assets].sort(), files.sort());
  }
  assert.ok(ids.has('klasse-4.hsu.heimat-expedition'));
});
