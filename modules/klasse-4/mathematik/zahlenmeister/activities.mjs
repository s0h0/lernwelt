import { station, tools, toggle } from '../../../../core/learning/workshop.mjs';
import { button, el, group } from '../../../../core/learning/ui.mjs';

const names = ['Tausender', 'Hunderter', 'Zehner', 'Einer'];
function abacus(stage, _, show) {
  const digits = [0, 0, 0, 0],
    row = group('abacus');
  const value = () => String(Number(digits.join('')));
  digits.forEach((v, i) => {
    const rod = group('rod'),
      num = el('strong', '0');
    function update(delta) {
      digits[i] = Math.max(0, Math.min(9, digits[i] + delta));
      rod.replaceChildren(...Array.from({ length: digits[i] }, () => el('span')));
      num.textContent = digits[i];
      show('Deine Zahl: ' + value());
    }
    const control = (symbol, delta) => {
      const b = button(symbol, () => update(delta));
      b.setAttribute('aria-label', names[i] + (delta > 0 ? ' dazu' : ' weg'));
      return b;
    };
    row.append(group('place', el('b', names[i][0]), control('+', 1), rod, num, control('−', -1)));
  });
  stage.append(row);
  show('Deine Zahl: 0');
  return value;
}
function line(stage, [start, step], show) {
  const lane = group('jump-lane');
  let pos = 0;
  function paint(i) {
    pos = i;
    Array.from(lane.children).forEach((b, j) => toggle(b, i === j));
    show('Marke ' + (i + 1) + ' von 11 · Start bei ' + start + ' · Schrittweite ' + step);
  }
  for (let i = 0; i < 11; i++) {
    const b = button('', () => paint(i));
    b.append(el('span', '🐸'), el('b', i % 5 === 0 ? String(start + i * step) : ''));
    b.setAttribute('aria-label', 'Marke ' + (i + 1) + (i % 5 === 0 ? ', Zahl ' + (start + i * step) : ''));
    lane.append(b);
  }
  stage.append(lane);
  tools(
    stage,
    [
      ['← Zurück', -1],
      ['Vor →', 1],
    ],
    (delta) => paint(Math.max(0, Math.min(10, pos + delta))),
  );
  paint(0);
  return () => String(start + step * pos);
}
export default [
  station(
    'perlen',
    'Rechenrahmen',
    'stellen',
    'Lege Kugeln mit + dazu und nimm sie mit − weg. T, H, Z und E stehen für Tausender, Hunderter, Zehner und Einer.',
    abacus,
    [
      ['klein', 'Lege 2 Zehner und 4 Einer.', '24', 'Zwei Zehner sind 20. Dazu kommen vier Einer.'],
      ['hundert', 'Lege die Zahl dreihundertfünf.', '305', 'Die Zehnerstange bleibt leer.'],
      ['gross', 'Zeige 2 Tausender, 1 Hunderter und 3 Zehner.', '2130', 'Es gibt keine Einer.'],
      ['tausch', 'Bündele 13 Zehner und 2 Einer.', '132', '10 Zehner ergeben einen Hunderter.'],
      [
        'buendel',
        'Stelle 21 Hunderter und 14 Einer dar.',
        '2114',
        '21 Hunderter sind 2 100. Dazu kommen 14.',
      ],
    ],
  ),
  station(
    'sprung',
    'Froschsprünge',
    'strahl',
    'Setze den Frosch auf eine Marke oder hüpfe mit den Pfeiltasten unter dem Zahlenstrahl.',
    line,
    [
      ['zehn', 'Lande auf der 30.', '30', 'Drei Sprünge von je zehn führen zu 30.', [0, 10]],
      ['plus', 'Starte bei 100. Springe bis 170.', '170', 'Sieben Zehnersprünge sind 70.', [100, 10]],
      [
        'halb',
        'Finde die Mitte zwischen 200 und 400.',
        '300',
        'Bei Schritten von 50 landest du nach sechs Sprüngen auf 300.',
        [0, 50],
      ],
      [
        'minus',
        'Starte bei 1 000. Finde 2 000 minus 200.',
        '1800',
        'Zwei Schritte vor dem rechten Ende liegt 1 800.',
        [1000, 100],
      ],
      [
        'reihe',
        'Wo geht es weiter? 2 000, 2 250, 2 500, …',
        '2750',
        'Die Zahlen wachsen um 250.',
        [2000, 250],
      ],
    ],
  ),
];
