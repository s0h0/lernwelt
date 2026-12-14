const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const prefix = '../modules/vorschule/entdeckerreise/';
const load = (name) => import(prefix + name + '.mjs');
test('preschool progression, letter coverage and task models', async () => {
  const { chapters, lessons } = await load('path');
  const { route, bank, games, alphabet, symbols } = await load('bank');
  assert.equal(chapters.length, 6);
  assert.equal(lessons.length, 31);
  assert.equal(bank.size, route.length);
  assert.ok(route.length >= 290);
  assert.equal(new Set(route.map((q) => q.id)).size, route.length);
  for (const l of lessons) {
    const tasks = games.get(l.key);
    assert.ok(tasks.length >= 10);
    assert.deepEqual(new Set(tasks.map((q) => q.level)), new Set([1, 2, 3]));
    for (const q of tasks) {
      assert.equal(l.key, q.skill);
      assert.ok(q.answer && q.prompt);
      if (['pick', 'find', 'compare', 'empty'].includes(q.kind))
        assert.ok(q.options.includes(q.answer), q.id);
      if (q.kind === 'pick') assert.equal(new Set(q.options).size, q.options.length);
      if (q.pictures)
        assert.ok(
          q.options.every((o) => symbols[o]),
          q.id,
        );
      if (q.kind === 'split') assert.ok(q.left > 0 && q.n > q.left);
      if (q.skill === 'ice') assert.equal(Number(q.answer), q.n + (q.prompt.includes('weniger') ? -1 : 1));
      if (q.skill === 'train')
        assert.deepEqual(
          q.options.map(Number),
          q.options.map(Number).sort((a, b) => a - b),
        );
      if (q.sequence) {
        const nums = q.sequence.map((n) => Number(n === '?' ? q.answer : n));
        for (let i = 1; i < nums.length; i++)
          assert.equal(nums[i] - nums[i - 1], q.skill === 'rocket' ? -1 : 1);
      }
    }
  }
  for (const k of ['large', 'small'])
    assert.equal(
      games
        .get(k)
        .map((q) => q.answer)
        .join('')
        .toUpperCase(),
      alphabet,
    );
});
test('all spoken instructions, pictures and levels have bundled non-silent clips', async () => {
  const { default: clips } = await load('stimme');
  const { instruction, say } = await load('speech');
  const { route, symbols } = await load('bank');
  const audio = fs.readFileSync(require.resolve(prefix + 'stimme.ulaw'));
  for (const text of [...Object.keys(symbols), ...route.flatMap(instruction), ...Object.values(say)])
    assert.ok(clips[text], text);
  for (const [text, [offset, n]] of Object.entries(clips)) {
    assert.ok(n > 2400 && offset + n <= audio.length, text);
    assert.ok(
      audio.subarray(offset, offset + n).some((b) => (b & 127) < 64),
      text,
    );
  }
});
test('preschool starts gently, reviews missed tasks and awards one star per station', async () => {
  const { lessons } = await load('path');
  const { next, round, attempt, stars, level, rewards, openReviews } = await load('journey');
  const stats = { total: 0, correct: 0, xp: 0, seen: {}, wrong: {} };
  for (const [i, l] of lessons.entries()) {
    assert.equal(next(stats), l);
    const set = round(stats, l);
    assert.equal(set.length, 4);
    assert.equal(new Set(set).size, 4);
    assert.equal(level(stats, l.key), 1);
    attempt(stats, set[0], false);
    assert.equal(round(stats, l)[0], set[0]);
    assert.ok(openReviews(stats).includes(set[0]));
    for (const q of set) attempt(stats, q, true);
    assert.equal(level(stats, l.key), 2);
    assert.equal(stars(stats), i + 1);
    assert.equal(stars(JSON.parse(JSON.stringify(stats))), i + 1);
  }
  assert.equal(rewards(stats), 6);
  assert.deepEqual(openReviews(stats), []);
});

test('Lautdetektiv models each sound in two audible words outside the answer set', async () => {
  const { games } = await load('bank');
  const { instruction, say } = await load('speech');
  const { default: clips } = await load('stimme');
  const bytes = fs.readFileSync(require.resolve(prefix + 'stimme.ulaw'));
  const items = games.get('initial');
  assert.equal(items.length, 12);
  assert.deepEqual(new Set(items.map((q) => q.phoneme)), new Set('MNLFWH'));
  for (const q of items) {
    const key = 'Laut ' + q.phoneme;
    assert.deepEqual(instruction(q), [say.listen, key, q.prompt]);
    assert.equal(new Set(q.examples).size, 2);
    for (const word of q.examples) {
      assert.ok(word.startsWith(q.phoneme));
      assert.ok(!q.options.includes(word));
    }
    assert.deepEqual(
      q.options.filter((word) => word.startsWith(q.phoneme)),
      [q.answer],
    );
    // 16 kHz µ-law uses 255 for silence. Check both sides of a real pause.
    const [start, n] = clips[key];
    const clip = bytes.subarray(start, start + n);
    const pause = clip.indexOf(Buffer.alloc(4800, 255));
    assert.ok(pause > 0, key);
    for (const part of [clip.subarray(0, pause), clip.subarray(pause + 4800)])
      assert.ok(part.filter((b) => (b & 127) < 64).length > 600, key);
  }
});
