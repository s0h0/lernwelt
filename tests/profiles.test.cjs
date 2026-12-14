const test = require('node:test'),
  assert = require('node:assert/strict'),
  vm = require('node:vm'),
  fs = require('node:fs'),
  path = require('node:path');
const src = fs.readFileSync(path.join(__dirname, '../core/profiles.js'), 'utf8');
function boot(data = new Map()) {
  const ctx = { localStorage: { getItem: (k) => data.get(k) ?? null, setItem: (k, v) => data.set(k, v) } };
  vm.runInNewContext(src, ctx);
  return ctx.Lernwelt;
}
test('legacy migration and repeat initialization', () => {
  const data = new Map([
    [
      'lernwelt-hsu-heimat-v1',
      JSON.stringify({
        'Spieler 1': { xp: 70, correct: 7, total: 9, best: 3, seen: { q1: 1 }, wrong: { q2: 1 }, exams: [] },
      }),
    ],
    ['lernwelt-hsu-heimat-profile', 'Spieler 1'],
  ]);
  const l = boot(data);
  assert.equal(l.active().name, 'Spieler 1');
  assert.equal(l.summary().xp, 70);
  assert.equal(boot(data).summary().xp, 70);
  assert.ok(data.has('lernwelt-hsu-heimat-v1'));
});
test('siblings, stable IDs, aggregate XP, rename and deletion', () => {
  const l = boot();
  l.edit(null, 'A', 4, '🦊');
  const a = l.active().id;
  let s = l.stats('m1', a);
  s.xp = 70;
  l.save('m1', a, s);
  s = l.stats('m2', a);
  s.xp = 200;
  l.save('m2', a, s);
  assert.equal(l.summary().level, 2);
  l.edit(null, 'B', 3, '🐼');
  const b = l.active().id;
  assert.equal(l.summary().xp, 0);
  l.setActive(a);
  l.edit(a, 'Renamed', 4, '🦁');
  assert.equal(l.summary().xp, 270);
  assert.equal(l.active().name, 'Renamed');
  l.remove(b);
  assert.equal(l.read().profiles.length, 2);
});
test('backup import roundtrip, reject invalid without replacing', () => {
  const l = boot();
  l.edit(null, 'A', 4, '🦊');
  const backup = l.backup();
  const other = boot();
  other.restore(backup);
  assert.equal(other.active().name, 'A');
  assert.throws(() => other.restore('{"version":99}'));
  assert.equal(other.active().name, 'A');
  other.reset('m1', other.active().id);
  assert.equal(other.summary().xp, 0);
});
test('optional scheduling survives backup and malformed metadata is atomic', () => {
  const lw = boot(),
    s = lw.stats('abc');
  s.learning = {
    version: 1,
    skills: { time: { level: 2, recent: [true, false] } },
    reviews: { q1: { step: 2, due: 123 } },
  };
  lw.save('abc', 'guest', s);
  const backup = lw.backup(),
    other = boot();
  other.restore(backup);
  assert.equal(other.backup(), backup);
  assert.throws(() => other.restore(backup.replace('"step": 2', '"step": 99')));
  assert.equal(other.backup(), backup);
});
test('failed storage retains in-memory backup, corrupt originals require explicit restore', () => {
  const full = boot({
    get: () => null,
    set: () => {
      throw Error('full');
    },
  });
  full.edit(null, 'Test', 4, '🦊');
  assert.ok(!full.status().persistent);
  const data = new Map([['lernwelt.platform.v1', '{']]);
  const broken = boot(data);
  broken.edit(null, 'Lokal', 4, '🦊');
  assert.equal(data.get('lernwelt.platform.v1'), '{');
  broken.restore(full.backup());
  assert.equal(boot(data).active().name, 'Test');
  assert.equal(broken.status().warning, '');
});
test('historical HSU records remain associated after shared practice and restore', async () => {
  const id = 'klasse-4.hsu.heimat-expedition',
    old = {
      xp: 70,
      correct: 7,
      total: 9,
      best: 3,
      seen: { q129: 2 },
      wrong: { q2: 1, 'm:by:regions:Oberbayern': 1 },
      exams: [{ date: '1.1.2025', correct: 17, total: 20 }],
    };
  const data = new Map([
    ['lernwelt-hsu-heimat-v1', JSON.stringify({ 'Spieler 2': old })],
    ['lernwelt-hsu-heimat-profile', 'Spieler 2'],
  ]);
  const lw = boot(data),
    s = lw.stats(id);
  const { record } = await import('../core/learning/engine.mjs');
  record(s, { id: 'q2', skill: 'by' }, true);
  lw.save(id, lw.active().id, s);
  const restored = boot();
  restored.restore(lw.backup());
  const out = restored.stats(id);
  assert.equal(out.seen.q129, 2);
  assert.equal(out.xp, 80);
  assert.equal(out.exams[0].correct, 17);
  assert.deepEqual(Object.keys(out.wrong), ['m:by:regions:Oberbayern']);
  assert.equal(JSON.parse(data.get('lernwelt-hsu-heimat-v1'))['Spieler 2'].xp, 70);
});
