const assert = require('node:assert/strict');

const repeat = (text, n) => Array(n).fill(text);
const moves = {
  groessenlabor: [repeat('+ 5 min', 3), ['50 ct', '10 ct', '5 ct']],
  zahlenmeister: [[...repeat('Zehner dazu', 2), ...repeat('Einer dazu', 4)], repeat('Vor →', 3)],
  'geometrie-werkstatt': [
    [
      [1, 1],
      [2, 1],
      [3, 1],
      [3, 2],
    ].map(([r, c]) => `Rechts, Zeile ${r}, Spalte ${c}`),
    [1, 3, 2].flatMap((n, i) => repeat(`Turm ${i + 1} erhöhen`, n)),
  ],
  rechtschreibdetektive: [['l'], ['Nach dem 3. Buchstaben n trennen']],
  'grammatik-abenteuer': [['liest'], ['Der Hund', 'schläft', 'im Korb.']],
  'rathaus-expedition': [['Rathaus'], [1, 2, 3].map((i) => `Sitz ${i}: Nein`)],
};

module.exports = async function checkWorkshop(page, m, stats, nav, button) {
  const workbench = page.locator('.workbench');
  const move = (name) => workbench.getByRole('button', { name, exact: true }).press('Enter');
  const tasks = moves[m.id.split('.').pop()];
  for (const [i, steps] of tasks.entries()) {
    const before = await stats();
    await nav('Entdecken');
    await page.locator('main > .actions button').nth(i).click();
    await move(steps[0]);
    await button('Zurücksetzen');
    await button('Anderes Beispiel');
    assert.deepEqual(await stats(), before);
    await button('Aufträge starten');
    await button('Ich weiß es noch nicht');
    const [id] = Object.keys((await stats()).wrong);
    assert.ok(id.startsWith('werkstatt.'));
    await page.reload();
    await nav('Wiederholen');
    await button('Fehler üben (1)');
    for (const step of steps) await move(step);
    await button('Prüfen');
    await page.getByText('Richtig! +10 XP', { exact: false }).waitFor();
    const after = await stats();
    assert.equal(after.xp, before.xp + 10);
    assert.equal(after.total, before.total + 2);
    assert.equal(after.seen[id], 1);
    assert.deepEqual(after.wrong, {});
    await button('Ergebnis ansehen');
  }
};
