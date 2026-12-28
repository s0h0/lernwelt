const assert = require('node:assert/strict');
const mod = require('../core/catalog.json').modules.find((m) => m.id === 'vorschule.schachabenteuer');
async function offline(page, url) {
  await page.goto(url);
  const entry = page.locator('.preschool-link[href="' + mod.path + '"]');
  await entry.waitFor();
  await page.locator('#gradeFilter').selectOption('1');
  await entry.click();
  await page.locator('.world').first().waitFor();
  const stats = () => page.evaluate((id) => Lernwelt.stats(id), mod.id);
  const initial = await stats();
  assert.equal(await page.locator('.world').count(), 8);
  await page.evaluate(() => {
    const start = AudioBufferSourceNode.prototype.start;
    AudioBufferSourceNode.prototype.start = function (...args) {
      start.apply(this, args);
      if (this.buffer?.sampleRate === 16000 && this.buffer.duration > 0) window.chessVoice = true;
    };
  });
  await page.locator('nav button').nth(2).click();
  await page.getByText('🏰 Turm-Abenteuer · Proberunde').click();
  await page.waitForFunction(() => window.chessVoice === true);
  const go = () => page.locator('main .go').click();
  await go();
  await page.locator('.tile').first().press('Enter');
  await page.locator('.right').waitFor();
  await page.locator('.bar button').click();
  assert.deepEqual(await stats(), initial);
  await page.locator('nav button').first().click();
  await go();
  await go();

  assert.equal(await page.locator('#audio').isVisible(), false);
  const question = () => page.locator('.stage').getAttribute('data-task');
  const first = await question();
  assert.equal(await page.getByText(/Prüfen/).count(), 0);
  assert.equal(await page.getByRole('button', { name: 'Hilfe' }).innerText(), '💡');
  await page.locator('.tile[aria-label^="Turm"]').first().waitFor();
  await page.locator('.tile:not([aria-label^="Turm"])').first().press('Enter');
  await page.locator('.retry').waitFor();
  await page.locator('.tile[aria-label^="Turm"]').press('Enter');
  await page.locator('.right').waitFor();
  assert.equal((await stats()).total, initial.total + 1);
  await page.reload();
  await page.locator('nav button').nth(3).click();
  await go();
  assert.equal(await question(), first);
  await page.locator('.tile[aria-label^="Turm"]').press('Enter');
  await page.locator('.right').waitFor();
  assert.equal((await stats()).correct, initial.correct + 1);
  const saved = await stats();
  await page.evaluate(() => {
    const data = Lernwelt.backup();
    Lernwelt.restore(data);
  });
  assert.deepEqual(await stats(), saved);
  await page.reload();
  await page.locator('nav button').nth(2).click();
  await page.locator('.world').first().click();
  await page.locator('.station').filter({ hasText: 'Turm · Wege' }).click();
  await page.locator('.board button').first().press('ArrowRight');
  assert.equal(await page.evaluate(() => document.activeElement.dataset.k), '1');
  await page.getByText('Lösung', { exact: true }).click();
  assert.deepEqual(await stats(), saved);
  await page.reload();
  await page.locator('.world').nth(2).click();
  await page.locator('.station').filter({ hasText: 'Sichere Felder' }).click();
  await page.getByRole('button', { name: 'Hilfe' }).click();
  await page.locator('.board .hint').click();
  await page.locator('.right').waitFor();
  const helped = await stats();
  assert.equal(helped.chess.assisted, 1);
  assert.equal(helped.correct, saved.correct);
  assert.equal(helped.total, saved.total);
  assert.equal(helped.wrong['schach.sicher.1'], undefined);
  assert.equal(helped.learning.reviews['schach.sicher.1'].step, 0);
  await page.reload();
  await page.locator('.world').nth(4).click();
  await page.locator('.station').filter({ hasText: 'Der erste Zug' }).click();
  const pick = (x) => page.locator('.board [data-k="' + x + '"]').click();
  await pick(40);
  await page.getByText(/Ein Schritt ist erlaubt/).waitFor();
  await page.getByRole('button', { name: 'Neu starten' }).click();
  await pick(32);
  await page.locator('.right').waitFor();
  assert.equal((await stats()).correct, saved.correct);
  assert.equal((await stats()).total, helped.total + 1);
  await page.reload();
  await page.locator('.world').nth(4).click();
  await page
    .locator('.family')
    .getByText(/Bauernrennen/)
    .click();
  for (const x of [16, 11, 18, 8, 8, 3]) await pick(x);
  await page.locator('.arena.right').waitFor();
  assert.deepEqual((await stats()).chess.wins, ['race']);
  const tournament = await stats();
  await page.evaluate(() => Lernwelt.restore(Lernwelt.backup()));
  assert.deepEqual(await stats(), tournament);
  await page.reload();
  await page.locator('nav button').nth(2).click();
  await page.locator('.world').first().click();
  await page
    .locator('.family')
    .getByText(/Turm rettet/)
    .click();
  for (const x of [22, 2, 4]) await pick(x);
  await page.locator('.arena.right').waitFor();
  assert.deepEqual(await stats(), tournament);
  console.log('Offline chess: portal, demo, retry, review, restore, voice and free play passed');
}
async function validation(page, audit) {
  await page.locator('#sound').click();
  await page.locator('.world').first().click();
  await audit('Schlosskarte');
  await page.locator('.station').first().click();
  await page.locator('main .go').click();
  await audit('Schachkarte');
  const kinds = await page.evaluate(async () => {
    const { bank, intro } = await import('./bank.mjs');
    const { activity } = await import('./games.mjs');
    const { describe } = await import('./rules.mjs');
    const stage = document.querySelector('.stage');
    const rendered = new Set();
    for (const q of [...bank.values(), ...intro]) {
      const answers = [];
      const game = activity(
        stage,
        q,
        () => {},
        (ok) => answers.push(ok),
      );
      const click = (k) => {
        const b = stage.querySelector('[data-k="' + k + '"]');
        if (!b) throw Error('Missing button ' + q.id + ' ' + k);
        b.click();
      };
      if (q.kind === 'target' && stage.querySelectorAll('.prize,.badge').length !== q.markers.length)
        throw Error('Missing keys ' + q.id);
      if (
        q.kind === 'target' &&
        new Set([...stage.querySelectorAll('.prize,.badge')].map((e) => e.innerHTML)).size !== 1
      )
        throw Error('Inconsistent keys ' + q.id);
      game.hint();
      game.reset();
      if (q.search) {
        for (const p of q.answer) {
          const square = [...stage.querySelectorAll('.board button')].find((btn) =>
            btn.getAttribute('aria-label').includes(describe(p)),
          );
          if (!square) throw Error('Missing piece ' + q.id);
          square.click();
        }
      } else if (q.repair) {
        for (const code of q.answer) click(parseInt(code));
      } else if (q.counter) {
        click(q.answer[0]);
      } else if (q.copy) {
        const btn = stage.querySelector('.board .' + q.answer[0] + ':not(.mask)');
        btn.click();
      } else if (q.pickBoard) {
        click('light');
      } else if (q.twins) {
        click('pair');
        if (game.check()) throw Error('Incomplete pair ' + q.id);
        click(q.options.indexOf(q.answer[0]));
      } else if (q.trace) {
        let from = q.from;
        for (const x of q.answer) {
          click(from);
          click(x);
          if (q.kind === 'route') from = x;
        }
      } else if (q.kind === 'setup') {
        for (const code of q.answer) {
          click(code.slice(-1));
          click(parseInt(code));
        }
      } else if (q.kind === 'memory') {
        // Turn over pairs in order, then use the observed names to match them.
        const pairs = new Map();
        for (let i = 0; i < q.options.length; i++) {
          if (!q.faceUp) click(i);
          const name = stage
            .querySelector('[data-k="' + i + '"]')
            .getAttribute('aria-label')
            .split(',')[0];
          if (!pairs.has(name)) pairs.set(name, []);
          pairs.get(name).push(i);
        }
        for (const [x, y] of pairs.values()) {
          if (stage.querySelector('[data-k="' + x + '"]').getAttribute('aria-pressed') === 'true') continue;
          click(x);
          click(y);
        }
      } else if (q.kind === 'rotate') {
        click(q.rotation % 2 ? 'turn' : 'corner');
      } else if (q.kind === 'paint') click(q.answer[0] === 'dark' ? 1 : 0);
      else
        for (const a of q.preset ? q.answer.slice(1) : q.answer) click(q.options ? q.options.indexOf(a) : a);
      if (answers.length !== 1 || !answers[0])
        throw Error('Unexpected automatic checks ' + q.id + ' ' + answers);
      if (!game.ready() || !game.check()) throw Error('Could not solve ' + q.id);
      if (document.documentElement.scrollWidth > innerWidth) throw Error('Overflow ' + q.id);
      game.reveal();
      const variant = [
        'pieceBoards',
        'preset',
        'search',
        'repair',
        'counter',
        'copy',
        'pickBoard',
        'twins',
        'trace',
        'faceUp',
        'detail',
      ].find((k) => q[k]);
      rendered.add(variant || q.kind);
    }
    return [...rendered];
  });
  for (const kind of kinds) {
    await page.evaluate(async (kind) => {
      const { bank } = await import('./bank.mjs');
      const { activity } = await import('./games.mjs');
      activity(
        document.querySelector('.stage'),
        [...bank.values()].find(
          (q) => q.kind === kind || q[kind] === true || (kind === 'detail' && q.detail),
        ),
        () => {},
      );
    }, kind);
    await audit('Schach ' + kind);
  }
  await page.locator('.bar button').click();
  await page
    .locator('.family')
    .getByText(/Turm rettet/)
    .click();
  await audit('Schachrettung');
  await page.getByText('Zurück', { exact: true }).click();
  await page.locator('.bar button').first().click();
  await page.locator('.hero .plain').click();
  await audit('Mein Schloss');
  console.log('Chess: 448 variants and 13 demo tasks passed');
}
module.exports = { offline, validation };
