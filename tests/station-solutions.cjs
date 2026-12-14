// Independent solution paths through every published station, using the visible controls.
const assert = require('node:assert/strict');
const repeat = (text, n) => Array(n).fill(text);
const plans = {
  uhr: [
    [0, 3],
    [0, -6],
    [0, 4],
    [0, -7],
    [1, 8],
  ].map(([h, m]) => [...repeat('+ 1 h', h), ...repeat(m > 0 ? '+ 5 min' : '− 5 min', Math.abs(m))]),
  kasse: [
    [50, 10, 5],
    [200, 20, 10, 5],
    [100, 10],
    [20, 10],
    [100, 20, 20, 5],
  ].map((coins) => coins.map((n) => (n < 100 ? n + ' ct' : n / 100 + ' €'))),
  perlen: ['0024', '0305', '2130', '0132', '2114'].map((n) =>
    n
      .split('')
      .flatMap((v, i) => repeat(['Tausender', 'Hunderter', 'Zehner', 'Einer'][i] + ' dazu', Number(v))),
  ),
  sprung: [3, 7, 6, 8, 3].map((n) => repeat('Vor →', n)),
  spiegelbild: [
    [0, 3, 6, 7],
    [1, 2, 4, 6, 7],
    [2, 4, 5, 6, 7, 9],
    [1, 3, 4, 5, 7, 8, 10],
    [0, 2, 4, 6, 8, 10],
  ].map((cells) => cells.map((n) => `Rechts, Zeile ${1 + Math.floor(n / 3)}, Spalte ${1 + (n % 3)}`)),
  tuerme: [
    [1, 3, 2],
    [4, 0, 2],
    [2, 3, 4],
    [4, 4, 4],
    [4, 2, 4],
  ].map((towers) => towers.flatMap((n, i) => repeat(`Turm ${i + 1} erhöhen`, n))),
  lupe: [['l'], ['eu'], ['f', 'ß'], ['b', 'k'], ['s', 'ss']],
  silben: [['3n'], ['3s'], ['3s'], ['3l'], ['3t'], ['3m', '6r', '9n']].map((cuts) =>
    cuts.map(([n, c]) => `Nach dem ${n}. Buchstaben ${c} trennen`),
  ),
  finden: [
    ['liest'],
    ['Am', 'Morgen'],
    ['das', 'kleine', 'Kind'],
    ['unter', 'dem', 'Baum'],
    ['haben', 'gesungen'],
    ['Den', 'roten', 'Apfel'],
  ],
  satzbau: [
    ['Der Hund', 'schläft', 'im Korb.'],
    ['Im Garten', 'singt', 'eine Amsel.'],
    ['Heute', 'spielt', 'Tim', 'Ball.'],
    ['Wann', 'kommt', 'dein Zug', 'an?'],
    ['Gestern', 'ist', 'Lina', 'Rad', 'gefahren.'],
    ['Morgen', 'holt', 'Leo', 'mich', 'ab.'],
  ],
  ort: ['Rathaus', 'Schule', 'Feuerwehr', 'Bauhof', 'Bücherei', 'Wasserwerk'].map((name) => [name]),
  ratssaal: [3, 7, 5, 4, 6].map((n) => Array.from({ length: n }, (_, i) => `Sitz ${i + 1}: Nein`)),
};
module.exports = async function solve(page, m, i) {
  const { default: stations } = await import('../' + m.path.replace('index.html', 'activities.mjs'));
  const { tasks, key } = stations[i];
  assert.equal(plans[key].length, tasks.length);
  await page.getByRole('button', { name: 'Aufträge starten' }).click();
  for (const [j, steps] of plans[key].entries()) {
    const area = page.locator('.workbench');
    assert.equal(await page.locator('main h2').innerText(), tasks[j].prompt);
    for (const name of steps) await area.getByRole('button', { name, exact: true }).first().click();
    await area.getByRole('button', { name: 'Prüfen' }).click();
    assert.match(await page.locator('main .notice').innerText(), /^Richtig!/, tasks[j].id);
    await page
      .getByRole('button', { name: j === tasks.length - 1 ? 'Ergebnis ansehen' : 'Weiter →' })
      .click();
  }
  await page.getByRole('button', { name: 'Weitere Stationen' }).click();
  console.log(key, tasks.length, 'solutions passed');
};
