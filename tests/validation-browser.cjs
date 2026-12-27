const assert = require('node:assert/strict');
const { chromium } = require('playwright');
const serve = require('./server.cjs');
const catalog = require('../core/catalog.json');
async function run() {
  const { url, close } = await serve();
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage({ viewport: { width: 320, height: 700 }, reducedMotion: 'reduce' });
    const issues = [];
    const errors = [];
    page.on('pageerror', (e) => errors.push(String(e)));
    page.on('request', (req) => {
      if (!req.url().startsWith(url)) errors.push(req.url());
    });
    page.setDefaultTimeout(5000);
    async function audit(name) {
      if (!(await page.evaluate(() => typeof window.axe === 'object')))
        await page.addScriptTag({ path: require.resolve('axe-core/axe.min.js') });
      const violations = await page.evaluate(async () =>
        (
          await axe.run(document, {
            runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'] },
          })
        ).violations.map((v) => [v.id, v.nodes.slice(0, 2).map((n) => n.target)]),
      );
      if (violations.length) issues.push([name, violations]);
      assert.ok(
        await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
        name + ' overflow',
      );
    }
    await page.goto(url + 'license.html');
    await page.evaluate(async () => {
      await caches.open('lernwelt-v13');
      await caches.open('other-app');
    });
    await page.goto(url);
    await page.getByText('Ablehnen', { exact: true }).click();
    await page.waitForFunction(() => navigator.serviceWorker.controller !== null);
    const keys = await page.evaluate(() => caches.keys());
    assert.ok(keys.includes('other-app') && !keys.includes('lernwelt-v13'));
    await audit('portal');
    const lesson = catalog.modules.find((m) => m.id.endsWith('groessenlabor'));
    await page.evaluate(() => Lernwelt.edit(null, 'Testkind', 4, '🦊'));
    await page.goto(url + lesson.path);
    const nav = (name) => page.locator('nav').getByText(name, { exact: true }).click();
    const button = (name) => page.getByRole('button', { name, exact: true }).click();
    await nav('Generalprobe');
    await button('Probe beginnen');
    await button('Keine Antwort');
    await page.reload();
    assert.equal(await page.evaluate((id) => Lernwelt.stats(id).total, lesson.id), 0);
    await nav('Training');
    await page.locator('select').nth(0).selectOption('laenge');
    await page.locator('select').nth(1).selectOption('2');
    await button('Los geht’s');
    await audit('training');
    const input = page.locator('main input');
    await input.fill('123456');
    await input.press('Enter');
    await page.getByText('Weiter →', { exact: true }).waitFor();
    const data = await page.evaluate(() => Lernwelt.backup());
    assert.ok(!data.includes('123456'));
    await page.evaluate(() => Lernwelt.setActive('guest'));
    await page.reload();
    assert.equal(await page.evaluate((id) => Lernwelt.stats(id).total, lesson.id), 0);
    await page.evaluate((data) => Lernwelt.restore(data), data);
    assert.equal(await page.evaluate((id) => Lernwelt.stats(id).total, lesson.id), 1);
    for (const m of catalog.modules) {
      await page.goto(url + m.path);
      await page.locator('main h1').first().waitFor();
      await audit(m.title);
      if (m.id.endsWith('heimat-expedition'))
        await require('./expedition-browser.cjs').validation(page, audit);
      if (m.id === 'vorschule.entdeckerreise') await require('./preschool-browser.cjs').allTasks(page, audit);
      if (m.id === 'vorschule.schachabenteuer') await require('./schach-browser.cjs').validation(page, audit);
      if (process.env.CAPTURE) await page.screenshot({ path: '/tmp/' + m.id + '.png', fullPage: true });
      if (m.type === 'learning') {
        await nav('Entdecken');
        for (const [i, tab] of (await page.locator('main > .actions button').all()).entries()) {
          await tab.click();
          await audit(m.title + ' ' + (await tab.textContent()));
          await require('./station-solutions.cjs')(page, m, i);
        }
      }
    }
    assert.deepEqual(errors, []);
    assert.deepEqual(issues, []);
    console.log(
      'Accessibility, narrow layout, interrupted exam, keyboard, local profiles, backup and cache upgrade passed',
    );
  } finally {
    await browser.close();
    close();
  }
}
run().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
