const test = require('node:test'),
  assert = require('node:assert/strict');
const baseline = require('./heimat-baseline.json');
test('130 immutable HSU questions and 75 map IDs match 220ea3a', async () => {
  const { Q, notes } = await import('../modules/klasse-4/hsu/heimat-expedition/content.mjs');
  const { mapItems } = await import('../modules/klasse-4/hsu/heimat-expedition/geography.mjs');
  const maps = [];
  for (const area of ['by', 'de'])
    for (const kind of ['regions', 'cities', 'rivers']) {
      for (const name of mapItems(area, kind)) maps.push('m:' + area + ':' + kind + ':' + name);
    }
  assert.deepEqual(maps, baseline.maps);
  assert.deepEqual(notes, baseline.notes);
  assert.deepEqual(
    Q.map(({ id, c, q, a, o, ex, level }) => ({ id, c, q, a, o, ex, level })),
    baseline.Q,
  );
});
