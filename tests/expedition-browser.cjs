const assert = require('node:assert/strict');
const id = 'klasse-4.hsu.heimat-expedition';
const path = 'modules/klasse-4/hsu/heimat-expedition/index.html';
async function offline(page, url) {
  await page.goto(url + path);
  const stats = () => page.evaluate((id) => Lernwelt.stats(id), id);
  const before = await stats();
  assert.ok(
    await page.evaluate(async () => {
      for (const file of ['HSU-Proben.pdf', 'HSU-Loesungen.pdf']) {
        const response = await fetch(file);
        if (!response.ok || !((await response.blob()).size > 30000)) return false;
      }
      return true;
    }),
  );
  const tour = () => page.locator('[data-nav=tour]').click();
  await tour();
  assert.equal(await page.locator('[data-station]').count(), 10);
  await page.locator('[data-station=musik]').click();
  const sound = page.locator('.trip-stage').getByRole('button', { name: /anhören/ });
  await sound.click();
  await page.getByText('■ Musik stoppen').waitFor();
  await page.getByText('■ Musik stoppen').click();
  await page.getByText('Auflösen', { exact: true }).click();
  assert.deepEqual(await stats(), before);
  await tour();
  await page.locator('[data-paper=probeBY]').click();
  await page.locator('#board .trip-keys button').first().press('Enter');
  await page.locator('#board .primary').click();
  assert.equal(await page.locator('.feedback').textContent(), 'Antwort gespeichert.');
  await page.reload();
  assert.deepEqual(await stats(), before);
  await tour();
  await page.locator('[data-station=farben]').click();
  await page.locator('[data-guided=farben]').click();
  await page.locator('#skip').click();
  assert.equal((await stats()).wrong['reise.farben.de'], 1);
  await page.reload();
  await page.locator('[data-nav=progress]').click();
  await page.locator('#errorQuiz').click();
  // Other errors from the legacy regression stay visible and can be skipped.
  for (let i = 0; i <= Object.keys(before.wrong).length; i++) {
    if (await page.locator('#board .trip-build').count()) break;
    await page.locator('#skip').click();
    await page.locator('#nextQ').click();
  }
  const xp = (await stats()).xp;
  for (const name of ['Schwarz', 'Rot', 'Gold'])
    await page.locator('#board').getByRole('button', { name, exact: true }).press('Enter');
  await page.locator('#board .primary').click();
  await page.locator('#nextQ').waitFor();
  assert.equal((await stats()).xp, xp + 10);
  assert.equal((await stats()).wrong['reise.farben.de'], undefined);
  console.log('HSU tour, local music, interrupted exam and keyboard correction offline passed');
}
async function validation(page, audit) {
  const nav = () => page.locator('[data-nav=tour]').click();
  await nav();
  await audit('Tour');
  await page.evaluate(async () => {
    const { pinSets } = await import('./journey.mjs');
    const { chart } = await import('./boards.mjs');
    const { shapesDE: de, shapesBY: by } = await import('./geography.mjs');
    const { default: eu } = await import('./europe.mjs');
    for (const [key, pins] of Object.entries(pinSets)) {
      const box = chart(key);
      document.querySelector('main').append(box);
      const svg = box.querySelector('svg'),
        paths = svg.querySelectorAll('path');
      const shape = { de, by, eu }[key];
      for (const [i, [letter, x, y, name]] of pins.entries()) {
        const point = new DOMPoint(x, y);
        if (shape && !paths[Object.keys(shape).indexOf(name)].isPointInFill(point))
          throw Error(name + ' outside map');
        const screen = point.matrixTransform(svg.getScreenCTM());
        const rect = box.children[i + 1].getBoundingClientRect();
        if (Math.hypot(rect.left + rect.width / 2 - screen.x, rect.top + rect.height / 2 - screen.y) > 2)
          throw Error(key + letter + ' shifted');
      }
      box.remove();
    }
  });
  for (const button of await page.locator('[data-station]').all()) {
    // The whole view is replaced when a station opens.
    const key = await button.getAttribute('data-station');
    await button.click();
    await audit('Station ' + key);
    await nav();
  }
  const count = await page.evaluate(async (id) => {
    const { rounds, stations, extra, secret } = await import('./journey.mjs');
    const { puzzle } = await import('./boards.mjs');
    const stats = () => Lernwelt.stats(id),
      el = (s) => document.querySelector(s);
    const click = (s) => {
      const b = el(s);
      if (!b || b.disabled) throw Error('Missing ' + s + ' ' + el('main').innerText.slice(0, 200));
      b.click();
    };
    const text = (s, v) => {
      const b = [...document.querySelectorAll(s)].find((b) => b.textContent === v);
      if (!b || b.disabled) throw Error('Missing choice ' + v);
      b.click();
    };
    const check = (v, q) => {
      if (!v) throw Error(q.id + ' ' + el('main').innerText.slice(0, 200));
    };
    const solve = (q, exam) => {
      check(el('.question h2').textContent === q.q, q);
      check(document.documentElement.scrollWidth <= innerWidth, q);
      if (!q.board) text('[data-answer] span:last-child', q.a);
      else {
        click('#board .secondary');
        const b = q.board;
        if (b.steps) for (const step of b.steps) text('#board .trip-keys button', step);
        else if (b.type === 'grid') {
          const { paths } = puzzle(q);
          const cells = el('#board .trip-letters').children;
          cells[paths[0][0]].click();
          cells[paths[0].at(-1)].click();
        } else if (b.type === 'fact') for (const v of q.a.split(' · ')) text('#board .trip-keys button', v);
        else if (b.type === 'map') text('#board .trip-pin', q.a);
        else text('#board .trip-keys button', q.a);
        click('#board .primary');
      }
      check(
        exam
          ? el('.feedback').textContent === 'Antwort gespeichert.'
          : el('.feedback').textContent.includes('Richtig!'),
        q,
      );
      check(document.documentElement.scrollWidth <= innerWidth, q);
      click('#nextQ');
    };
    for (const key of Object.keys(stations)) {
      const tasks = extra.filter((q) => q.c === key).sort((a, b) => Number(!!b.board) - Number(!!a.board));
      click('[data-nav=tour]');
      click('[data-station=' + key + ']');
      click('[data-guided=' + key + ']');
      for (const q of tasks) solve(q, false);
      if (key === 'detektiv' && !el('.trip-code').textContent.replaceAll(' ', '').endsWith(secret))
        throw Error('secret');
    }
    for (const [k, paper] of Object.entries(rounds)) {
      const before = stats();
      click('[data-nav=exam]');
      click('[data-paper=' + k + ']');
      for (const q of paper) {
        if (stats().total !== before.total) throw Error('premature grading');
        solve(q, true);
      }
      if (stats().total !== before.total + 20 || stats().exams.at(-1).correct !== 20)
        throw Error('exam score');
    }
    const snapshot = Lernwelt.backup();
    const previous = stats();
    Lernwelt.restore(snapshot);
    if (JSON.stringify(previous) !== JSON.stringify(stats())) throw Error('backup round trip');
    return extra.length;
  }, id);
  assert.ok(count >= 222);
  console.log(count, 'HSU tasks and all three dedicated papers solved at 320px');
}
module.exports = { offline, validation };
