'use strict';
const assert = require('node:assert/strict'),
  fs = require('node:fs'),
  path = require('node:path');
const { chromium } = require('playwright');
const cfg = require('../core/analytics-config.json');
(async () => {
  const sdkResponse = await fetch(cfg.scriptUrl);
  assert.ok(sdkResponse.ok);
  const sdk = await sdkResponse.text();
  assert.ok(sdk.length > 100);
  const browser = await chromium.launch({ headless: true });
  try {
    const context = await browser.newContext({ serviceWorkers: 'block', extraHTTPHeaders: { DNT: '1' } }),
      page = await context.newPage();
    await page.addInitScript(() =>
      Object.defineProperty(navigator, 'doNotTrack', { get: () => '1', configurable: true }),
    );
    const collected = [],
      externalUmami = [];
    let sdkLoads = 0,
      localFailure = null,
      directLoads = 0;
    const errors = [];
    page.on('pageerror', (e) => errors.push(String(e)));
    const origin = 'https://s0h0.github.io/lernwelt/';
    await context.route('**/*', async (r) => {
      const req = r.request(),
        url = new URL(req.url());
      if (url.origin === 'https://s0h0.github.io' && url.pathname === '/lernwelt/assets/umami-tracker.js') {
        if (localFailure === 'blocked') return r.abort('blockedbyclient');
        if (localFailure === 'missing')
          return r.fulfill({ status: 404, contentType: 'text/plain', body: 'Not found' });
        sdkLoads++;
        return r.fulfill({ status: 200, contentType: 'application/javascript', body: sdk });
      }
      if (req.url() === cfg.scriptUrl) {
        directLoads++;
        externalUmami.push(req.url());
        return r.fulfill({ status: 200, contentType: 'application/javascript', body: sdk });
      }
      if (req.url().startsWith(origin)) {
        const rel = url.pathname.slice('/lernwelt/'.length) || 'index.html',
          file = path.resolve(__dirname, '..', rel);
        if (
          !file.startsWith(path.resolve(__dirname, '..') + path.sep) ||
          !fs.existsSync(file) ||
          !fs.statSync(file).isFile()
        )
          return r.fulfill({ status: 404 });
        const ext = path.extname(file),
          mime =
            {
              '.html': 'text/html',
              '.js': 'application/javascript',
              '.mjs': 'text/javascript',
              '.css': 'text/css',
              '.json': 'application/json',
              '.svg': 'image/svg+xml',
              '.webmanifest': 'application/manifest+json',
            }[ext] || 'application/octet-stream';
        return r.fulfill({ status: 200, contentType: mime, body: fs.readFileSync(file) });
      }
      if (url.hostname.endsWith('umami.is')) externalUmami.push(req.url());
      if (req.method() === 'POST' && url.hostname.endsWith('umami.is')) {
        collected.push(req.postDataJSON());
        return r.fulfill({
          status: 200,
          contentType: 'application/json',
          headers: { 'access-control-allow-origin': '*' },
          body: '{}',
        });
      }
      if (req.method() === 'OPTIONS' && url.hostname.endsWith('umami.is'))
        return r.fulfill({
          status: 204,
          headers: {
            'access-control-allow-origin': '*',
            'access-control-allow-methods': 'POST, OPTIONS',
            'access-control-allow-headers': '*',
          },
        });
      return r.abort();
    });
    await page.goto(origin + '?privacy=1');
    await page.getByRole('button', { name: 'Ablehnen', exact: true }).waitFor();
    await page.waitForFunction(() => typeof window.umami?.track === 'function');
    assert.equal(sdkLoads, 1);
    assert.equal(collected.length, 0);
    assert.equal(externalUmami.length, 0);
    assert.equal(await page.evaluate(() => navigator.doNotTrack), '1');
    assert.match(await page.locator('#analytics-dialog-status').textContent(), /Do Not Track/);
    await page.getByRole('button', { name: 'Ablehnen', exact: true }).click();
    assert.equal(sdkLoads, 1);
    assert.equal(collected.length, 0);
    assert.equal(externalUmami.length, 0);
    await page.getByRole('button', { name: 'Statistik-Einstellungen ändern' }).click();
    await page.getByRole('button', { name: 'Zustimmen (Eltern)', exact: true }).click();
    await page.waitForFunction(() => typeof window.umami?.track === 'function', {}, { timeout: 20000 });
    await page.waitForFunction(() =>
      document.querySelector('#analytics-settings [role=status]')?.textContent.includes('Tracker geladen'),
    );
    await page.waitForTimeout(1000);
    assert.equal(sdkLoads, 1);
    assert.ok(
      collected.some((x) => x.payload?.website === cfg.websiteId && !x.payload.name),
      'actual SDK sends pageview payload',
    );
    await page.evaluate(() => window.LernweltAnalytics.event('quiz_completed'));
    await page.waitForTimeout(500);
    assert.ok(
      collected.some((x) => x.payload?.name === 'quiz_completed'),
      'actual SDK sends quiz event',
    );
    await page.getByRole('button', { name: 'Statistik-Einstellungen ändern' }).click();
    await page.getByRole('button', { name: 'Ablehnen', exact: true }).click();
    const count = collected.length;
    await page.evaluate(() => window.LernweltAnalytics.event('quiz_completed'));
    await page.waitForTimeout(500);
    assert.equal(collected.length, count);
    localFailure = 'missing';
    const beforeFallback = externalUmami.length;
    await page.goto(origin + '?privacy=1');
    await page.getByRole('button', { name: 'Ablehnen', exact: true }).click();
    await page.waitForTimeout(500);
    assert.equal(directLoads, 0);
    assert.equal(externalUmami.length, beforeFallback);
    await page.getByRole('button', { name: 'Statistik-Einstellungen ändern' }).click();
    await page.getByRole('button', { name: 'Zustimmen (Eltern)', exact: true }).click();
    await page.waitForFunction(() =>
      document.querySelector('#analytics-settings [role=status]')?.textContent.includes('Tracker geladen'),
    );
    assert.equal(directLoads, 1);
    await page.waitForTimeout(500);
    assert.ok(collected.length > count);
    await page.getByRole('button', { name: 'Statistik-Einstellungen ändern' }).click();
    await page.getByRole('button', { name: 'Ablehnen', exact: true }).click();
    localFailure = 'blocked';
    await page.goto(origin + '?privacy=1');
    await page.getByRole('button', { name: 'Zustimmen (Eltern)', exact: true }).click();
    await page.waitForFunction(() =>
      document.querySelector('#analytics-settings [role=status]')?.textContent.includes('Browser-Schutz'),
    );
    assert.equal(directLoads, 1, 'blocked requests must not trigger alternate source');
    assert.deepEqual(errors, []);
    localFailure = null;
    const profileId = await page.evaluate(() => {
      Lernwelt.edit(null, 'SyntheticPrivacyTest', 4, '🦊');
      return Lernwelt.active().id;
    });
    await page.goto(
      origin + 'modules/klasse-4/deutsch/rechtschreibdetektive/index.html?private=SecretQuery#SecretHash',
    );
    await page.getByText('Training starten →', { exact: true }).click();
    await page.locator('select').nth(1).selectOption('2');
    await page.locator('select').nth(2).selectOption('5');
    await page.getByText('Los geht’s', { exact: true }).click();
    for (let i = 0; i < 5; i++) {
      await page.locator('main input').fill('SyntheticPrivateAnswer');
      await page.locator('main input').press('Enter');
      await page.getByText(i === 4 ? 'Ergebnis ansehen' : 'Weiter →', { exact: true }).click();
    }
    await page.waitForTimeout(600);
    assert.ok(
      collected.some(
        ({ payload: p }) =>
          p?.name === 'quiz_completed' && p.title === 'klasse-4.deutsch.rechtschreibdetektive',
      ),
    );
    for (const payload of collected.map((x) => x.payload)) {
      const json = JSON.stringify(payload);
      assert.ok(!json.includes(profileId));
      assert.doesNotMatch(
        json,
        /SyntheticPrivacyTest|SyntheticPrivateAnswer|SecretQuery|SecretHash|"score"|"correct"|"wrong"/,
      );
      if (payload.name === 'quiz_completed')
        assert.ok(!payload.data || Object.keys(payload.data).length === 0);
    }
    assert.deepEqual(errors, []);
    console.log(
      'Actual Umami SDK: local preload, opt-in, refusal, withdrawal, verified missing-file fallback and no fallback when blocked. All collection intercepted.',
    );
  } finally {
    await browser.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
