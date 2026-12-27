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
  assert.equal(await page.locator('.world').count(), 6);
  await page.evaluate(() => {
    const start = AudioBufferSourceNode.prototype.start;
    AudioBufferSourceNode.prototype.start = function (...args) {
      start.apply(this, args);
      if (this.buffer?.sampleRate === 16000 && this.buffer.duration > 0) window.chessVoice = true;
    };
  });
  await page.locator('.hero .plain').click();
  await page.waitForFunction(() => window.chessVoice === true);
  const go = () => page.locator('main .go').click();
  await go();
  await page.locator('.tile').first().press('Enter');
  await go();
  await page.locator('.right').waitFor();
  await page.locator('.bar button').click();
  assert.deepEqual(await stats(), initial);
  await go();
  await go();

  assert.equal(await page.locator('#audio').isVisible(), false);
  const question = () => page.locator('.stage').getAttribute('data-task');
  const first = await question();
  await page.locator('.tile[aria-label^="Turm"]').first().waitFor();
  await page.locator('.tile:not([aria-label^="Turm"])').first().press('Enter');
  await go();
  await page.locator('.retry').waitFor();
  await page.locator('.tile[aria-label^="Turm"]').press('Enter');
  await go();
  await page.locator('.right').waitFor();
  assert.equal((await stats()).total, initial.total + 1);
  await page.reload();
  await page.locator('nav button').nth(3).click();
  await go();
  assert.equal(await question(), first);
  await page.locator('.tile[aria-label^="Turm"]').press('Enter');
  await go();
  assert.equal((await stats()).correct, initial.correct + 1);
  const saved = await stats();
  await page.evaluate(() => {
    const data = Lernwelt.backup();
    Lernwelt.restore(data);
  });
  assert.deepEqual(await stats(), saved);
  await page.reload();
  await page.locator('nav button').nth(2).click();
  await page.locator('.world').nth(4).click();
  await page.locator('.station').first().click();
  await page.locator('.board button').first().press('ArrowRight');
  assert.equal(await page.evaluate(() => document.activeElement.dataset.k), '1');
  await page.getByText('Lösung', { exact: true }).click();
  assert.deepEqual(await stats(), saved);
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
    const stage = document.querySelector('.stage');
    const rendered = new Set();
    for (const q of [...bank.values(), ...intro]) {
      const game = activity(stage, q, () => {});
      const click = (k) => {
        const b = stage.querySelector('[data-k="' + k + '"]');
        if (!b) throw Error('Missing button ' + q.id + ' ' + k);
        b.click();
      };
      game.hint();
      game.reset();
      if (q.kind === 'setup') {
        for (const code of q.answer) {
          click(code.slice(-1));
          click(parseInt(code));
        }
      } else if (q.kind === 'memory') {
        // Turn over pairs in order, then use the observed names to match them.
        const pairs = new Map();
        for (let i = 0; i < q.options.length; i++) {
          click(i);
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
        if (q.rotation % 2) click('turn');
      } else if (q.kind === 'paint') click(q.answer[0] === 'dark' ? 1 : 0);
      else for (const a of q.answer) click(q.options ? q.options.indexOf(a) : a);
      if (!game.check()) throw Error('Could not solve ' + q.id);
      if (document.documentElement.scrollWidth > innerWidth) throw Error('Overflow ' + q.id);
      game.reveal();
      rendered.add(q.kind);
    }
    return [...rendered];
  });
  for (const kind of kinds) {
    await page.evaluate(async (kind) => {
      const { bank } = await import('./bank.mjs');
      const { activity } = await import('./games.mjs');
      activity(
        document.querySelector('.stage'),
        [...bank.values()].find((q) => q.kind === kind),
        () => {},
      );
    }, kind);
    await audit('Schach ' + kind);
  }
  console.log('Chess: 448 variants and 13 demo tasks passed');
}
module.exports = { offline, validation };
