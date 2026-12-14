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
// Exercise browser hit testing, not just synthetic clicks on the answer buttons.
async function touch(page) {
  const stats = () => page.evaluate((id) => Lernwelt.stats(id), id);
  const before = await stats();
  const tap = (s) => page.locator(s).tap();
  const choose = (name) => page.getByRole('button', { name, exact: true }).tap();
  const open = async (key) => {
    await tap('[data-nav=tour]');
    await tap('[data-station=' + key + ']');
  };
  const point = async (x, y, letter) => {
    const svg = page.locator('.trip-map svg');
    await svg.evaluate((s) => s.scrollIntoView({ block: 'center' }));
    const pos = await svg.evaluate(
      (s, [x, y]) => {
        const p = new DOMPoint(x, y).matrixTransform(s.getScreenCTM());
        const target = document.elementFromPoint(p.x, p.y);
        return [
          p.x,
          p.y,
          target.closest('[data-target]')?.dataset.target,
          target.closest('.trip-pin') !== null,
        ];
      },
      [x, y],
    );
    assert.deepEqual(pos.slice(2), [letter, false], JSON.stringify({ x, y, pos }));
    await page.touchscreen.tap(pos[0], pos[1]);
    assert.equal(await page.locator('.trip-pin.picked').textContent(), letter);
    assert.equal(await page.locator('.trip-chart .trip-keys [aria-pressed=true]').textContent(), letter);
  };
  await open('natur');
  const mapTop = () => page.locator('.trip-map').evaluate((box) => box.getBoundingClientRect().top + scrollY);
  const initialTop = await mapTop();
  await page.locator('.trip-map svg').tap({ position: { x: 10, y: 215 } });
  assert.match(await page.locator('.trip-chart output').textContent(), /kein Ziel/);
  assert.ok(await page.locator('.trip-play .primary').isDisabled());
  await point(45, 70, 'A');
  assert.equal(await mapTop(), initialTop);
  assert.match(await page.locator('.trip-chart output').textContent(), /Nordsee/);
  await choose('Prüfen');
  assert.match(await page.locator('.feedback').textContent(), /Richtig!/);
  await point(267, 51, 'B');
  await point(250, 173, 'C');
  await point(295, 378, 'D');
  await point(376, 60, 'G');
  await page.locator('.trip-pin').first().press('Enter');
  assert.equal(await page.locator('.trip-pin.picked').textContent(), 'A');
  const next = async (n) => {
    for (let i = 0; i < n; i++) await choose('Weiter →');
  };
  await next(7);
  await point(348, 406, 'B');
  await point(48, 455, 'A');
  await next(7);
  await point(142, 105, 'A');
  await point(251, 285, 'B');
  await next(5);
  await point(114, 505, 'A');
  await open('bayern');
  await point(257, 343, 'E');
  await open('europa');
  await point(55, 414, 'F');
  await tap('[data-nav=tour]');
  await tap('[data-paper=probeDE]');
  await point(265, 439, 'E');
  assert.equal(await page.locator('.trip-chart output').textContent(), 'Gewählt: E');
  await choose('Prüfen');
  assert.equal(await page.locator('.feedback').textContent(), 'Antwort gespeichert.');
  assert.equal(
    await page
      .locator('.question')
      .getByText(/Bayern|Niedersachsen –/)
      .count(),
    0,
  );
  await open('detektiv');
  const second = page.locator('.trip-step').nth(1);
  assert.ok(await second.isHidden());
  await choose('Stimmt nicht');
  assert.ok(await second.isVisible());
  assert.ok(await page.locator('.trip-play .primary').isDisabled());
  await choose('Bremen');
  await choose('Prüfen');
  assert.match(await page.locator('.feedback').textContent(), /Richtig ist Bayern/);
  assert.doesNotMatch(await page.locator('.trip-preview .trip-code').textContent(), /K/);
  await choose('Noch einmal');
  await choose('Stimmt');
  await choose('Zurücksetzen');
  assert.ok(await second.isHidden());
  await choose('Stimmt nicht');
  await choose('Bayern');
  await choose('Prüfen');
  await choose('Weiter →');
  assert.match(await page.locator('.trip-preview .trip-code').textContent(), /K _/);
  await open('zeit');
  await choose('Bau der Berliner Mauer');
  await choose('Letzten Schritt zurück');
  assert.ok(await page.getByRole('button', { name: 'Bau der Berliner Mauer' }).isEnabled());
  await open('suche');
  await page.locator('.trip-stage input').fill('Stuttgart');
  await page.locator('.trip-stage input').press('Enter');
  assert.match(await page.locator('.feedback').textContent(), /Richtig!/);
  await tap('[data-nav=learn]');
  await tap('[data-cat=natur]');
  for (let i = 0; i < 8 && !(await page.locator('.trip-map').count()); i++) await tap('#next');
  await tap('.trip-pin[data-target=A]');
  await choose('Prüfen');
  await tap('.trip-pin[data-target=B]');
  assert.match(await page.locator('.trip-chart output').textContent(), /^B · /);
  assert.deepEqual(await stats(), before);
  console.log('HSU touch targets on seven maps, two-stage clues, flashcards, undo and free practice passed');
}
async function validation(page, audit) {
  const mobile = await page
    .context()
    .browser()
    .newPage({ hasTouch: true, viewport: { width: 375, height: 790 } });
  try {
    mobile.setDefaultTimeout(5000);
    await mobile.goto(page.url() + '#entdeckertour');
    await mobile.getByText('Ablehnen', { exact: true }).tap();
    await touch(mobile);
  } finally {
    await mobile.close();
  }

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
