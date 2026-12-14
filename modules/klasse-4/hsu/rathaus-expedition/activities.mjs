import { station, drawing, toggle } from '../../../../core/learning/workshop.mjs';
import { button, el, group } from '../../../../core/learning/ui.mjs';

const places = [
  [
    'Rathaus',
    'Hier arbeitet die Gemeindeverwaltung.',
    '#f2bf75',
    '<path d="M37 30V6h26l-9 7 9 7H37" fill="#58b9ab"/><circle cx="40" cy="36" r="9" fill="#fff"/><path d="M40 30v6h4"/>',
  ],
  [
    'Schule',
    'Hier lernen Kinder zusammen. Die Gemeinde kümmert sich oft um das Gebäude.',
    '#8cb9dd',
    '<path fill="#fff7db" d="M19 30q11-5 21 0 11-5 21 0v15q-10-4-21 0-10-4-21 0zM40 30v15"/>',
  ],
  [
    'Feuerwehr',
    'Die Feuerwehr hilft bei Bränden und technischen Notfällen.',
    '#ef8669',
    '<path fill="#fff6d2" d="M22 47h36v24H22zM22 55h36M22 63h36"/><rect x="34" y="24" width="12" height="10" rx="4" fill="#9adcf5"/>',
  ],
  [
    'Bauhof',
    'Hier stehen Fahrzeuge und Geräte für Straßen und Grünflächen.',
    '#f9d078',
    '<path d="m22 27 33 17m-11-3 4-9 13 7-5 10Z" fill="#d2dbe3" stroke-width="4"/>',
  ],
  [
    'Bücherei',
    'Hier kannst du Bücher und andere Medien ausleihen.',
    '#c5b2e8',
    '<path d="M24 28h8v16h-8Zm9-3h8v19h-8Zm9 4 9-3 5 15-9 3Z" fill="#fff8d5"/>',
  ],
  [
    'Wasserwerk',
    'Hier wird Trinkwasser für die Gemeinde bereitgestellt.',
    '#7acfc2',
    '<path d="M40 19q-20 23 0 26 20-3 0-26Z" fill="#65bdf4"/>',
  ],
];
function town(stage, _, show, free) {
  const map = group('village');
  map.append(
    drawing(
      '<rect width="410" height="305" fill="#c6e2ae" stroke="none"/><path d="M-5 140Q90 172 208 145T430 142M137 0v305M278 0v305" stroke="#fff9db" stroke-width="17"/><path d="M-5 140Q90 172 208 145T430 142M137 0v305M278 0v305" stroke="#d6b77c" stroke-dasharray="7 8"/><path d="M-20 275Q112 244 244 296T440 260" stroke="#6dbedb" stroke-width="24"/><path d="M278 276v37" stroke="#af7945" stroke-width="24"/><g fill="#4a9d77"><circle cx="104" cy="130" r="11"/><circle cx="87" cy="134" r="8"/><circle cx="25" cy="181" r="11"/><circle cx="301" cy="24" r="12"/><circle cx="247" cy="268" r="11"/><circle cx="228" cy="262" r="8"/></g>',
      '0 0 410 305',
    ),
  );
  let selected = '';
  const sites = places.map(([name, detail, color, symbol], i) => {
    const b = button(
      '',
      () => {
        selected = name;
        sites.forEach((x) => toggle(x, x === b));
        show(free ? name + ' · ' + detail : 'Ausgewählt: ' + name);
      },
      'building',
    );
    const house = drawing(
      `<ellipse cx="42" cy="72" rx="36" ry="5" fill="#739d70" stroke="none"/><path fill="${color}" d="M10 71V33L40 13 70 33v38Z"/><path fill="#fff5ce" d="M15 50h10v12H15zm40 0h10v12H55zM33 71V50h14v21"/><path fill="#cf735c" d="M3 32 40 8l37 24-4 6-33-21L7 38Z"/>${symbol}`,
      '0 0 80 78',
    );
    b.append(house, el('span', name));
    toggle(b, false);
    return b;
  });
  map.append(...sites);
  stage.append(map);
  show('Wähle ein Gebäude auf dem Ortsplan.');
  return () => selected;
}
function vote(stage, _, show) {
  const seats = group('council');
  let yes = 0;
  const read = () => yes + ' Ja, ' + (9 - yes) + ' Nein';
  for (let i = 1; i <= 9; i++) {
    const b = button('', () => {
      const active = b.getAttribute('aria-pressed') !== 'true';
      toggle(b, active);
      yes += active ? 1 : -1;
      b.textContent = active ? 'Ja' : 'Nein';
      b.setAttribute('aria-label', 'Sitz ' + i + ': ' + b.textContent);
      show(read() + ' · Mehrheit für ' + (yes >= 5 ? 'Ja' : 'Nein'));
    });
    b.textContent = 'Nein';
    b.setAttribute('aria-label', 'Sitz ' + i + ': Nein');
    toggle(b, false);
    seats.append(b);
  }
  stage.append(
    group(
      'council-hall',
      el('b', 'Gemeinderat Lindenau'),
      seats,
      el('span', '9 Stimmen · vereinfachtes Modell'),
    ),
  );
  show(read() + ' · Mehrheit für Nein');
  return read;
}
export default [
  station(
    'ort',
    'Ortsplan',
    'dienste',
    'Erkunde Lindenau. Tippe auf die Gebäude und finde heraus, wer welche Aufgabe übernimmt.',
    town,
    [
      'Wo kannst du einen neuen Ausweis beantragen?',
      'Wo lernen Kinder in der Gemeinde Lesen und Rechnen?',
      'Wo sind die Einsatzfahrzeuge für den Brandschutz?',
      'Wo fragst du wegen einer kaputten Bank im Park nach?',
      'Wo kannst du dir für die Ferien ein Buch leihen?',
      'Wo beginnt die Versorgung mit Trinkwasser?',
    ].map((prompt, i) => [places[i][0], prompt, places[i][0], places[i][1]]),
  ),
  station(
    'ratssaal',
    'Ratssaal',
    'rat',
    'Tippe auf einen Sitz, um zwischen Ja und Nein zu wechseln. Alle neun geben eine Stimme ab.',
    vote,
    [
      [
        'bank',
        'Drei Mitglieder stimmen für die neue Bank. Stelle die Abstimmung nach.',
        3,
        'Die sechs Nein-Stimmen bilden die Mehrheit.',
      ],
      [
        'baum',
        'Sieben stimmen für neue Bäume. Zeige das Ergebnis.',
        7,
        'Sieben Ja-Stimmen sind mehr als zwei Nein-Stimmen.',
      ],
      [
        'park',
        'Für den Park gibt es die knappste mögliche Ja-Mehrheit.',
        5,
        'Fünf Stimmen reichen bei neun abgegebenen Stimmen.',
      ],
      [
        'weg',
        'Der Weg wird mit einer Stimme Unterschied abgelehnt.',
        4,
        'Vier stimmen dafür und fünf dagegen.',
      ],
      [
        'fest',
        'Für das Fest stimmen doppelt so viele mit Ja wie mit Nein.',
        6,
        'Sechs Ja-Stimmen sind doppelt so viele wie drei Nein-Stimmen.',
      ],
    ].map(([key, prompt, n, why]) => [key, prompt, n + ' Ja, ' + (9 - n) + ' Nein', why]),
    'Vertiefung',
  ),
];
