import { station, drawing, toggle } from '../../../../core/learning/workshop.mjs';
import { button, el, group } from '../../../../core/learning/ui.mjs';

function mirror(stage, filled, show) {
  const chosen = new Set();
  const picture = group('mirror');
  for (let row = 0; row < 4; row++) {
    for (let col = 0; col < 6; col++) {
      const n = row * 3 + (col % 3);
      if (col < 3) {
        const mark = el('span', filled.includes(n) ? '◆' : '', filled.includes(n) ? 'filled' : '');
        mark.setAttribute('aria-hidden', 'true');
        picture.append(mark);
        continue;
      }
      const b = button('', () => {
        if (chosen.has(n)) chosen.delete(n);
        else chosen.add(n);
        toggle(b, chosen.has(n));
        b.textContent = chosen.has(n) ? '◆' : '';
        show(chosen.size + ' von 12 Feldern markiert');
      });
      b.setAttribute('aria-label', `Rechts, Zeile ${row + 1}, Spalte ${col - 2}`);
      toggle(b, false);
      picture.append(b);
    }
  }
  const description = el(
    'span',
    'Linke Hälfte, von oben nach unten. ' +
      [0, 1, 2, 3]
        .map((r) => [0, 1, 2].map((c) => (filled.includes(3 * r + c) ? 'voll' : 'leer')).join(', '))
        .join('. '),
    'sr-only',
  );
  stage.append(description, picture);
  show('Die rote Linie ist die Spiegelachse.');
  return () => (chosen.size ? describe([...chosen]) : '');
}
const describe = (arr) =>
  [0, 1, 2, 3].map((i) => [0, 1, 2].map((j) => (arr.includes(3 * i + j) ? '◆' : '·')).join('')).join(' / ');
function towers(stage, _, show) {
  const heights = [0, 0, 0];
  const read = () => heights.join(' · ');
  const city = group('towers');
  heights.forEach((v, i) => {
    const blocks = group('bricks'),
      amount = el('strong', '0');
    function update(delta) {
      heights[i] = Math.max(0, Math.min(5, heights[i] + delta));
      blocks.replaceChildren(
        ...Array.from({ length: heights[i] }, () =>
          drawing(
            '<path fill="#f2bc66" d="M4 13 40 2l36 11v36L40 61 4 49Z"/><path fill="#ffdf92" d="M4 13 40 2l36 11-36 12Z"/><path fill="#df8661" d="M40 25 76 13v36L40 61Z"/>',
            '0 0 80 64',
          ),
        ),
      );
      amount.textContent = heights[i];
      show('Würfel insgesamt: ' + heights.reduce((a, b) => a + b));
    }
    function action(label, delta) {
      const b = button(label, () => update(delta));
      b.setAttribute('aria-label', 'Turm ' + (i + 1) + (delta > 0 ? ' erhöhen' : ' verkleinern'));
      return b;
    }
    city.append(group('tower', blocks, amount, group('tool-row', action('−', -1), action('+', 1))));
  });
  stage.append(city);
  show('Würfel insgesamt: 0');
  return read;
}
const shapes = {
  ecke: [2, 5, 7, 8],
  blitz: [0, 1, 4, 7, 8],
  treppe: [0, 3, 4, 7, 8, 11],
  fluegel: [1, 3, 4, 5, 6, 7, 10],
  stern: [0, 2, 4, 6, 8, 10],
};
export default [
  station(
    'spiegelbild',
    'Spiegelatelier',
    'spiegel',
    'Spiegle das Muster von links nach rechts. Tippe auf die Kästchen, um sie zu färben oder zu leeren.',
    mirror,
    Object.entries(shapes).map(([id, left]) => [
      id,
      'Ergänze die rechte Hälfte des Spiegelbilds.',
      describe(left.map((i) => 3 * Math.floor(i / 3) + 2 - (i % 3))),
      'Lies die Lösung zeilenweise. Ein Punkt bedeutet leer. Jede Raute hat denselben Abstand zur roten Linie wie ihr Spiegelbild.',
      left,
    ]),
  ),
  station(
    'tuerme',
    'Würfelbaustelle',
    'volumen',
    'Baue von links nach rechts. Mit + und − änderst du die Höhe jedes Turms.',
    towers,
    [
      ['plan', 'Baue den Plan 1, 3, 2 nach.', '1 · 3 · 2', 'In der Mitte steht der höchste Turm.'],
      [
        'luecke',
        'Links stehen vier Würfel, rechts zwei. Die Mitte bleibt leer.',
        '4 · 0 · 2',
        'Eine Lücke zählt als null.',
      ],
      [
        'treppe',
        'Der linke Turm ist zwei Würfel hoch. Jeder weitere ist einen Würfel höher.',
        '2 · 3 · 4',
        'Bei jedem Schritt kommt ein Würfel dazu.',
      ],
      [
        'teilen',
        'Verteile zwölf Würfel auf drei gleich hohe Türme.',
        '4 · 4 · 4',
        '12 geteilt durch 3 ergibt 4.',
      ],
      [
        'doppelt',
        'Verbaue zehn Würfel. Links und rechts stehen je doppelt so viele wie in der Mitte.',
        '4 · 2 · 4',
        'Die Mitte zählt einmal, links und rechts je zweimal. Fünf gleiche Teile ergeben zehn Würfel.',
      ],
    ],
  ),
];
