const assert = require('node:assert/strict');
const pw = require('playwright');
const serve = require('./server.cjs');
async function baseline(page, context, url, disconnect) {
  await page.goto(url);
  await page.getByRole('button', { name: 'Ablehnen', exact: true }).click();
  await page.waitForFunction(() => navigator.serviceWorker.controller !== null);
  const hsu = await page.locator('a[href*="heimat-expedition"]').evaluate((a) => a.href);
  await page.goto(url + 'templates/module/index.html');
  await page.getByText('Training starten →').click();
  await disconnect();
  await page.reload();
  await page.getByText('Training starten →').click();
  await page.getByText('Los geht’s').click();
  await page.getByText('Ich weiß es noch nicht').click();
  assert.equal(await page.evaluate(() => Lernwelt.stats('klasse-4.mathematik.beispiel').total), 1);

  await page.goto(hsu);
  const stats = () => page.evaluate(() => Lernwelt.stats('klasse-4.hsu.heimat-expedition'));
  const click = (s) => page.locator(s).click();
  await click('[data-nav=learn]');
  await click('#flip');
  await click('#known');
  await click('[data-nav=atlas]');
  assert.equal(await page.locator('[data-hit]').count(), 7);
  await click('#challenge');
  await click('#mapSkip');
  await page.reload();
  const s = await stats();
  assert.equal(s.xp, 10);
  assert.equal(s.total, 2);
  assert.match(Object.keys(s.wrong)[0], /^m:by:regions:/);
  await click('[data-nav=exam]');
  await click('#start');
  for (let i = 0; i < 20; i++) {
    await click('#skip');
    assert.equal((await stats()).total, 2);
    await click('#nextQ');
  }
  assert.equal((await stats()).exams[0].total, 20);
  await click('#retry');
  assert.match(await page.locator('main').innerText(), /Frage 1 von 20/);
}
async function run() {
  const { url, close, setOffline } = await serve();
  try {
    for (const name of (process.env.BROWSERS || 'chromium').split(',')) {
      const browser = await pw[name].launch();
      try {
        const context = await browser.newContext({
          reducedMotion: 'reduce',
          viewport: { width: 360, height: 780 },
        });
        const page = await context.newPage();
        const errors = [];
        page.on('pageerror', (e) => errors.push(String(e)));
        page.setDefaultTimeout(7500);
        setOffline(false);
        await baseline(page, context, url, async () => {
          setOffline(true);
          if (name !== 'webkit') await context.setOffline(true);
        });
        await require('./modules-browser.cjs')(page, url);
        assert.deepEqual(errors, []);
        console.log(name, 'offline HSU regression passed');
      } finally {
        await browser.close();
      }
    }
  } finally {
    close();
  }
}
run().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
