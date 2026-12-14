import { station, drawing, tools } from '../../../../core/learning/workshop.mjs';
import { button, el, group } from '../../../../core/learning/ui.mjs';

const time = (m) => (Math.floor(m / 60) % 12 || 12) + ':' + String(m % 60).padStart(2, '0') + ' Uhr';
function clock(stage, start, show) {
  let minutes = start;
  const marks = Array.from(
    { length: 60 },
    (_, i) =>
      `<path transform="rotate(${6 * i} 110 110)" d="M110 19v${i % 5 ? 3 : 8}" stroke-width="${i % 5 ? 1 : 3}"/>`,
  ).join('');
  const numbers = Array.from(
    { length: 12 },
    (_, i) =>
      `<text transform="rotate(${30 * i} 110 110) translate(110 41) rotate(${-30 * i})" text-anchor="middle" y="5" stroke="none" fill="#163d50" font-size="16" font-weight="800">${i || 12}</text>`,
  ).join('');
  const face = drawing(
    `<circle cx="110" cy="110" r="104" fill="#69c7b1"/><circle cx="110" cy="110" r="95" fill="#fffcf2"/>${marks}${numbers}<path class="hour" d="M110 110V64" stroke-width="9"/><path class="minute" d="M110 117V32" stroke="#b84228" stroke-width="5"/><circle cx="110" cy="110" r="6" fill="#ffd069"/>`,
    '0 0 220 220',
  );
  stage.append(face);
  function change(step) {
    minutes = (minutes + step + 720) % 720;
    face.querySelector('.hour').setAttribute('transform', `rotate(${minutes / 2} 110 110)`);
    face.querySelector('.minute').setAttribute('transform', `rotate(${minutes * 6} 110 110)`);
    show(time(minutes));
  }
  tools(
    stage,
    [
      ['− 1 h', -60],
      ['− 5 min', -5],
      ['+ 5 min', 5],
      ['+ 1 h', 60],
    ],
    change,
  );
  change(0);
  return () => time(minutes);
}
const money = (n) => (n / 100).toFixed(2).replace('.', ',') + ' €';
function purse(stage, _, show) {
  const tray = group('coin-tray'),
    coins = [];
  function coin(n) {
    return n < 100 ? n + ' ct' : n / 100 + ' €';
  }
  function total() {
    return money(coins.reduce((a, b) => a + b, 0));
  }
  function paint() {
    tray.replaceChildren(
      ...coins.map((n, i) =>
        button(
          coin(n),
          () => {
            coins.splice(i, 1);
            paint();
            (tray.querySelector('button') || wallet.firstElementChild).focus();
          },
          'coin',
        ),
      ),
    );
    if (!coins.length) tray.append(el('span', 'Hier landen deine Münzen.'));
    show(total());
  }
  const wallet = tools(
    stage,
    [5, 10, 20, 50, 100, 200].map((n) => [coin(n), n]),
    (n) => {
      if (coins.length >= 20) {
        show('Dein Fach ist voll. Tausche kleine Münzen gegen größere.');
        return;
      }
      coins.push(n);
      paint();
    },
  );
  wallet.classList.add('wallet');
  stage.append(tray);
  paint();
  return () => (coins.length ? total() : '');
}
export default [
  station(
    'uhr',
    'Uhrenwerkstatt',
    'zeit',
    'Stelle die Uhr vor oder zurück. Der lange rote Zeiger zeigt die Minuten.',
    clock,
    [
      [
        'viertel',
        'Der Bus fährt um Viertel nach acht. Stelle die Abfahrt ein.',
        time(495),
        'Viertel nach acht ist 8:15 Uhr.',
        480,
      ],
      ['halb', 'Stelle halb zehn ein.', time(570), 'Bis zehn fehlt eine halbe Stunde.', 600],
      [
        'pause',
        'Die Pause beginnt um 10:45 Uhr. Stelle die Uhr 20 Minuten weiter.',
        time(665),
        'Nach 15 Minuten ist es elf, dann fehlen noch fünf Minuten.',
        645,
      ],
      [
        'sport',
        'Um 4:10 Uhr endet das Spiel nach 35 Minuten. Wann hat es angefangen?',
        time(215),
        'Gehe zehn Minuten bis vier und noch 25 Minuten zurück.',
        250,
      ],
      [
        'mittag',
        'Um 11:35 Uhr fährt der Zug ab. Stelle die Ankunft nach 1 h 40 min ein.',
        time(75),
        'Nach einer Stunde ist es 12:35 Uhr. Weitere 40 Minuten führen zu 1:15 Uhr.',
        695,
      ],
    ],
  ),
  station(
    'kasse',
    'Marktstand',
    'geld',
    'Tippe auf Münzen, um zu bezahlen. Tippe im Geldfach auf eine Münze, um sie zurückzunehmen.',
    purse,
    [
      ['apfel', 'Lege für den Apfel 65 Cent bereit.', money(65), 'Du kannst 50, 10 und 5 Cent nehmen.'],
      ['brot', 'Das Brot kostet 2,35 €. Bezahle genau.', money(235), '2 Euro und 35 Cent sind 235 Cent.'],
      [
        'birnen',
        'Zwei Birnen kosten je 55 ct. Bezahle beide.',
        money(110),
        'Zweimal 55 Cent ergibt 110 Cent.',
      ],
      [
        'saft',
        'Du bezahlst 1,70 € mit 2 €. Lege das Rückgeld.',
        money(30),
        'Von 170 bis 200 Cent fehlen 30 Cent.',
      ],
      [
        'korb',
        'Du hast 5 €. Nach dem Kauf von Brot für 2,35 € und Milch für 1,20 € bleibt Geld übrig. Lege den Rest.',
        money(145),
        '5,00 € weniger 3,55 € ergibt 1,45 €.',
      ],
    ],
  ),
];
