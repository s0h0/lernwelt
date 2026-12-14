const assert = require('node:assert/strict');
const modules = require('../core/catalog.json').modules.filter((m) => m.type === 'learning');
module.exports = async function checkModules(page, url, selected = modules) {
  const button = (name) => page.getByRole('button', { name, exact: true }).click();
  const nav = (name) => page.locator('nav').getByText(name, { exact: true }).click();
  for (const m of selected) {
    await page.goto(url + m.path);
    await page.getByRole('heading', { name: m.title, exact: true }).waitFor();
    const stats = () => page.evaluate((id) => Lernwelt.stats(id), m.id);
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
    await nav('Lernkarten');
    await button('Aufdecken');
    await nav('Training');
    await button('Los geht’s');
    await button('Ich weiß es noch nicht');
    assert.equal((await stats()).total, 1);
    await nav('Wiederholen');
    await button('Fehler üben (1)');
    const prompt = await page.locator('main h2').innerText();
    const { default: content } = await import('../' + m.path.replace('index.html', 'content.mjs'));
    const q = [...content.index.values()].find((x) => x.prompt === prompt);
    assert.ok(q && (await stats()).wrong[q.id]);
    await page.locator('main summary').click();
    if (await page.locator('main input').count()) {
      await page.locator('main input').fill(q.answer);
      await page.locator('main input').press('Enter');
    } else await button(q.answer);
    await page.getByText('Richtig! +10 XP', { exact: false }).waitFor();
    assert.equal((await stats()).xp, 10);
    assert.deepEqual((await stats()).wrong, {});
    await button('Ergebnis ansehen');
    await require('./workshop-browser.cjs')(page, m, stats, nav, button);
    await nav('Spiele');
    await button('Stimmt das? Teste acht Lösungsideen.');
    await button('Stimmt');
    await nav('Spiele');
    await button('Lösungspuzzle Setze die Zeichen zusammen.');
    await button('Ich weiß es noch nicht');
    await nav('Spiele');
    await button('Paare verbinden Finde sechs passende Paare.');
    for (const col of await page.locator('.duo .stack').all()) await col.locator('button').first().click();
    if (m.id.endsWith('groessenlabor')) {
      await nav('Spiele');
      await button('Größen ordnen Von klein nach groß.');
      await button('Ich weiß es noch nicht');
    }
    const before = (await stats()).total;
    await nav('Generalprobe');
    await button('Probe beginnen');
    assert.equal(await page.locator('main details').count(), 0);
    for (let i = 0; i < 20; i++) {
      await button('Keine Antwort');
      if (i === 19) assert.equal((await stats()).total, before);
      await button(i === 19 ? 'Ergebnis ansehen' : 'Weiter →');
    }
    assert.equal((await stats()).exams[0].total, 20);
    await page.setViewportSize({ width: 1280, height: 840 });
    await page.reload();
    await nav('Wiederholen');
    assert.equal((await stats()).total, before + 20);
    await page.setViewportSize({ width: 360, height: 780 });
    console.log(m.title, 'offline activities, 20-item exam and reload passed');
  }
};
