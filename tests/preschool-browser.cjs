const assert = require('node:assert/strict');
const preschool = require('../core/catalog.json').modules.find((m) => m.id === 'vorschule.entdeckerreise');

async function offline(page, url) {
  await page.goto(url);
  // The select exists in the initial HTML. Its options arrive with the asynchronous catalog.
  await page.locator(`.preschool-link[href="${preschool.path}"]`).waitFor();
  const grade = await page.locator('#gradeFilter').inputValue();
  assert.match(grade, /^[1-4]$/);
  assert.equal(grade, await page.evaluate(() => String(Lernwelt.active().grade)));
  await page.locator(`.preschool-link[href="${preschool.path}"]`).click();
  await page.locator('.journey-map').waitFor();
  assert.equal(await page.locator('.place').count(), 6);
  assert.equal(await page.evaluate(() => String(Lernwelt.active().grade)), grade);
  const stats = () => page.evaluate((id) => Lernwelt.stats(id), preschool.id);
  const nav = (i) => page.locator('nav button').nth(i).click();
  const go = () => page.locator('.go').click();
  await page.getByText('Frei spielen', { exact: false }).click();
  await page.locator('.lesson').first().click();
  await page.locator('.skip').click();
  assert.equal((await stats()).total, 0);
  await nav(0);
  await go();
  await page.locator('.skip').click();
  assert.equal((await stats()).total, 1);
  await page.reload();
  await nav(2);
  await page.locator('.go').click();
  const target = await page.locator('.cue').textContent();
  await page.locator('.option').filter({ hasText: target }).press('Enter');
  await go();
  await page.locator('.success').waitFor();
  assert.equal((await stats()).xp, 10);
  assert.deepEqual((await stats()).wrong, {});
  await go();
  await nav(0);
  await go();
  for (let i = 0; i < 4; i++) {
    const cue = await page.locator('.cue').textContent();
    await page.locator('.option').filter({ hasText: cue }).click();
    await go();
    await page.locator('.success').waitFor();
    await go();
  }
  assert.match(await page.locator('main h1').innerText(), /Stern/);
  await page.reload();
  assert.match(await page.locator('#player').innerText(), /⭐ 1/);
  await go();
  await page.locator('.feed').waitFor();
  await nav(3);
  await page.getByText('Stimme an', { exact: true }).click();
  await page.getByText('Stimme aus', { exact: true }).click();
  await nav(0);
  await page.locator('.ear').click();
  assert.equal(
    await page.evaluate(async () => {
      const response = await fetch('stimme.ulaw');
      return response.ok && (await response.arrayBuffer()).byteLength > 100000;
    }),
    true,
  );
  assert.equal(await page.locator('#audio-note').isVisible(), false);
  await nav(2);
  await page.locator('.lesson').filter({ hasText: 'Lautdetektiv' }).click();
  const cue = page.locator('.word-pair');
  await cue.waitFor();
  const words = await cue.locator('span:not([aria-hidden])').allTextContents();
  assert.equal(words.length, 2);
  assert.equal(words[0][0], words[1][0]);
  const before = await stats();
  await cue.press('Enter');
  assert.deepEqual(await stats(), before);
  assert.equal(await page.locator('#audio-note').isVisible(), false);
  const pictures = await page.locator('.option').all();
  const names = await Promise.all(pictures.map((picture) => picture.getAttribute('aria-label')));
  const correct = names.findIndex((name) => name.startsWith(words[0][0]));
  assert.notEqual(correct, -1);
  await pictures[correct].click();
  await go();
  await page.locator('.success').waitFor();
  assert.equal((await stats()).xp, before.xp + 10);
  console.log('Preschool offline, free play, guided path, keyboard retry, star and voice bank passed');
}

async function allTasks(page, audit) {
  await page.locator('.journey-map').waitFor();
  await page.locator('.go').click();
  await audit('Preschool first task');
  await page.locator('nav button').nth(3).click();
  await audit('Preschool family');
  await page.locator('nav button').nth(1).click();
  await audit('Preschool collection');
  await page.locator('nav button').nth(2).click();
  await audit('Preschool practice');
  await page.locator('.lesson').filter({ hasText: 'Lautdetektiv' }).click();
  await audit('Lautdetektiv word pair');
  const total = await page.evaluate(async () => {
    const { game } = await import('./games.mjs');
    const { route } = await import('./bank.mjs');
    const { prefs } = await import('./audio.mjs');
    prefs.effects = false;
    prefs.voice = false;
    const root = document.querySelector('main');
    for (const q of route) {
      let result = '';
      const { stage, hint } = game(q, (v) => (result = v));
      root.replaceChildren(stage);
      if (q.theme === 'flash') stage.querySelector('button').click();
      const get = (s) => stage.querySelector(s),
        all = (s) => [...stage.querySelectorAll(s)];
      if (document.documentElement.scrollWidth > innerWidth) throw Error(q.id + ' overflow');
      const click = (selector, count = 1) => {
        for (let i = 0; i < count; i++) get(selector).click();
      };
      switch (q.kind) {
        case 'count':
          click('.plus', +q.answer);
          break;
        case 'feed':
          all('.options button').forEach((b) => b.click());
          break;
        case 'pairs':
          for (const v of q.targets)
            for (const x of [v, v.toLowerCase()])
              all('.pairs button')
                .find((b) => b.dataset.value === x)
                .click();
          break;
        case 'order':
          for (const x of q.options)
            all('.options button')
              .find((b) => b.textContent === x)
              .click();
          break;
        case 'split':
          click('.plates button:first-child', q.left);
          click('.plates button:last-child', q.n - q.left);
          break;
        case 'trace':
          for (let i = 0; i < 32 && !get('.trace-star').hidden; i++) click('.trace-star');
          break;
        default:
          all('.option')
            .filter((b) => b.dataset.value === q.answer)
            .forEach((b) => b.click());
      }
      if (result !== q.answer) throw Error(q.id + ' returned ' + result + ' expected ' + q.answer);
      const reset = game(q, () => {});
      root.replaceChildren(reset.stage);
      reset.hint();
    }
    return route.length;
  });
  assert.ok(total >= 290);
  console.log(total, 'preschool interactions and hints passed');
}
module.exports = { offline, allTasks };
