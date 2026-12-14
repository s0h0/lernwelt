import { button, el, group } from '../../../../core/learning/ui.mjs';
import { shuffle } from '../../../../core/learning/engine.mjs';
import { shapesDE, shapesBY, riversBY, riversDE } from './geography.mjs';
import europe from './europe.mjs';
import { pinSets } from './journey.mjs';
import { scene } from './postcards.mjs';
import { audioButton, silence } from './anthems.mjs';

// Only static model data enters the SVG. Answers and feedback use textContent.
const art = (markup, cls = '') => {
  const box = group(cls);
  box.innerHTML = markup;
  return box;
};
const pressed = (b, active) => b.setAttribute('aria-pressed', String(active));
const images = {
  eu: 'Nachbarländer Deutschlands',
  by: 'Regierungsbezirke',
  de: 'Bundesländer',
  sea: 'Küste und Landschaften',
  lake: 'Seen, Städte und Alpen',
  water: 'Bayerische Flüsse',
  stream: 'Flüsse Deutschlands',
};
// Connect labels to small features so that a button does not cover the whole island or lake.
const pointers = { sea: { G: [376, 60] }, lake: { A: [54, 454], B: [348, 405] } };
const instructions = {
  eu: 'Tippe auf ein Nachbarland.',
  by: 'Tippe auf einen Regierungsbezirk.',
  de: 'Tippe auf ein Bundesland mit Buchstaben.',
  sea: 'Tippe auf ein Meer, die Insel oder eine Landschaft.',
  lake: 'Tippe auf einen See, die Berge oder eine Stadt.',
  water: 'Tippe auf eine blaue Flusslinie.',
  stream: 'Tippe auf eine blaue Flusslinie.',
};
function riverLines(by, pins) {
  const rivers = by ? riversBY : riversDE;
  return pins
    .map(([letter, , , name]) => {
      const points = rivers[name]
        .map(([x, y]) =>
          by ? [20 + (x - 8.95) * 93, 20 + (50.65 - y) * 140] : [20 + (x - 5.8) * 47, 20 + (55.15 - y) * 74],
        )
        .join(' ');
      return `<g data-target="${letter}" fill="none" stroke-linecap="round">
      <polyline points="${points}" stroke="transparent" stroke-width="31"/>
      <polyline class="trip-river" points="${points}" stroke="#1b709d" stroke-width="6"/>
    </g>`;
    })
    .join('');
}
function mountains(by) {
  return `<g data-target="${by ? 'C' : 'F'}" fill="#c59a6a" stroke="#775638" transform="translate(${by ? '130 458' : '189 589'})">
    ${[0, 41, 90, 137].map((x, i) => `<path d="M${x} 10l32-${i % 2 ? 54 : 39} 32 ${i % 2 ? 54 : 39}Z"/>`).join('')}
  </g>`;
}
// Schematic landscape bands, clipped to Germany. Repeated maps in reviews need unique IDs.
let chartId = 0;
function landscapes() {
  const clip = 'trip-country-' + ++chartId;
  return `<path data-target="A" d="M0 0H158L147 84 126 116 101 153 75 136 0 164Z" fill="#99d5ed"/>
    <path data-target="B" d="M212 0H480V125L402 105 286 136 187 73Z" fill="#99d5ed"/>
    <path d="M158 0H212L187 73H148Z" fill="#f3e7c7"/>
    <text x="184" y="33" text-anchor="middle" font-size="17" font-weight="800">DK</text>
    <defs><clipPath id="${clip}">${Object.values(shapesDE)
      .map((d) => `<path d="${d}"/>`)
      .join('')}</clipPath></defs>
    <g clip-path="url(#${clip})">
      <rect data-target="C" width="480" height="625" fill="#b9dd98"/>
      <path data-target="D" d="M0 267L94 269 150 224 220 235 262 287 335 283 393 311 480 297V625H0Z" fill="#efcf98"/>
      <path data-target="E" d="M93 560L191 537 262 504 338 500 398 526V625H93Z" fill="#d8e6ab"/>
      <path data-target="F" d="M155 576L202 566 251 570 275 559 315 568 361 563V625H155Z" fill="#ad8861"/>
    </g>
    <path data-target="G" d="M365 53L377 47 381 57 391 61 389 72 370 72 363 64Z" fill="#6ca168" stroke="#375949"/>
    ${mountains(false)}`;
}
export function chart(area, solution) {
  const by = ['by', 'water', 'lake'].includes(area),
    eu = area === 'eu',
    pins = pinSets[area];
  const shape = eu ? europe : by ? shapesBY : shapesDE;
  const [w, h] = eu ? [500, 460] : by ? [510, 510] : [480, 625];
  let draw = '<rect width="100%" height="100%" fill="' + (eu ? '#c3e6ee' : '#edf5ef') + '"/>';
  if (area === 'sea') draw += landscapes();
  else
    for (const [name, d] of Object.entries(shape)) {
      const letter = pins.find((p) => p[3] === name)?.[0];
      const target = letter ? 'data-target="' + letter + '"' : '';
      const fill =
        name === 'Deutschland' ? '#7db699' : letter || by || area === 'stream' ? '#fffae5' : '#dde7e1';
      draw += `<path ${target} d="${d}" stroke="#547b7d" stroke-width="1.8" fill-rule="evenodd" fill="${fill}"/>`;
    }
  if (eu) draw += '<text x="226" y="243" font-size="24" font-weight="800" fill="#163a3c">DE</text>';
  if (['water', 'stream'].includes(area)) draw += riverLines(by, pins);
  if (area === 'lake')
    draw +=
      '<path data-target="A" d="M4 433l53 17 19-1-12 20-30-10Z" fill="#3386b2"/>' +
      '<path data-target="B" d="M329 405l17-14 20 9-10 18-21-3Z" fill="#3386b2"/>' +
      mountains(true);
  for (const [letter, x, y] of pins) {
    const point = pointers[area]?.[letter];
    if (point)
      draw += `<line data-target="${letter}" x1="${x}" y1="${y}" x2="${point[0]}" y2="${point[1]}" stroke="#16354a" stroke-width="3"/>`;
  }
  draw +=
    '<text x="96%" y="8%" text-anchor="end" font-size="24" font-weight="bold" fill="#16354a">N ↑</text>';
  const box = art(
    `<svg role="img" aria-label="${images[area]} · Norden ist oben" viewBox="0 0 ${w} ${h}">${draw}</svg>`,
    'trip-map',
  );
  box.style.aspectRatio = w + ' / ' + h;
  for (const [letter, x, y] of pins) {
    const pin = button(letter, null, 'trip-pin');
    pin.dataset.target = letter;
    pin.style.left = (x / w) * 100 + '%';
    pin.style.top = (y / h) * 100 + '%';
    pin.setAttribute(
      'aria-label',
      letter +
        ', von links ' +
        Math.round((x / w) * 100) +
        ' Prozent, von oben ' +
        Math.round((y / h) * 100) +
        ' Prozent',
    );
    box.append(pin);
  }
  mark(box, solution);
  return box;
}
function mark(box, letter) {
  for (const node of box.querySelectorAll('[data-target]')) {
    const active = node.dataset.target === letter;
    node.classList.toggle('picked', active);
    if (node.matches('button')) pressed(node, active);
  }
}
function mapGame(area, show, explore, solution) {
  const box = chart(area, solution),
    row = group('trip-keys'),
    note = el('output');
  const help = instructions[area] + ' Oder wähle einen Buchstaben.';
  const wrap = group(
    'trip-chart',
    group('trip-guide', note, el('span', help)),
    box,
    group('trip-controls', row),
  );
  const select = (letter) => {
    const pin = pinSets[area].find((p) => p[0] === letter);
    if (!pin) {
      const previous = box.querySelector('.trip-pin.picked');
      note.textContent =
        'Hier ist kein Ziel. ' +
        (previous ? 'Deine Wahl bleibt ' + previous.textContent + '.' : 'Versuche einen Buchstaben.');

      return;
    }
    mark(wrap, letter);
    note.textContent = explore ? letter + ' · ' + pin[3] : 'Gewählt: ' + letter;
    show?.(letter, '');
  };
  for (const pin of box.querySelectorAll('button')) {
    const key = button(pin.textContent, () => select(pin.dataset.target));
    key.dataset.target = pin.dataset.target;
    key.setAttribute('aria-label', pin.getAttribute('aria-label'));
    row.append(key);
  }
  box.onclick = (e) => select(e.target.closest('[data-target]')?.dataset.target);
  if (solution) select(solution);
  else mark(wrap, null);
  return wrap;
}
const palette = { Schwarz: '#1d2631', Rot: '#c03131', Gold: '#ffcb47', Weiß: '#fff', Blau: '#2889cb' };
const lion = (fill) =>
  `<path fill="${fill}" d="M28 34L14 19 5 26l14 23 19 1-4 12-13 12H9v8h22l14-10 19 10h17v-8H70L56 56Q86 53 79 31T91 9Q67 7 70 31T53 48L42 34 57 20 42 5 19 9 15 21l18 1Z"/>`;
const fields = [
  '<rect width="100" height="90" fill="#1d2732"/>' + lion('#ffce58'),
  '<rect width="100" height="90" fill="#fff"/><path d="M0 0H100V71L83 30 66 71 50 30 33 71 17 30 0 71Z" fill="#c03131"/>',
  '<rect width="100" height="90" fill="white"/>' +
    lion('#1873b1') +
    '<path d="M7 32l-7-8 9 1-8-12 13 9Z" fill="#c23034"/>',
  '<rect width="100" height="90" fill="#ffce58"/>' +
    [3, 31, 59]
      .map((y) => '<g transform="translate(7 ' + y + ') scale(.9 .32)">' + lion('#1d2732') + '</g>')
      .join(''),
  '<rect width="100" height="90" fill="white"/>' +
    [0, 1, 2, 3, 4]
      .map((x) =>
        [0, 1, 2, 3]
          .map(
            (y) =>
              '<path transform="translate(' +
              (x * 30 - y * 11) +
              ' ' +
              y * 30 +
              ')" d="M0 0l11 15-22 15-11-15Z" fill="#166eab"/>',
          )
          .join(''),
      )
      .join(''),
];
function field(i) {
  return '<svg viewBox="0 0 100 90" aria-hidden="true">' + fields[i] + '</svg>';
}
function paint(type, steps, values) {
  const color = (i) => palette[values[i]] || '#dce5eb';
  if (type === 'order') return values.length ? values.join(' → ') : 'Was kommt zuerst?';
  if (type === 'crest')
    return (
      '<svg viewBox="0 0 200 44" aria-hidden="true"><path d="M8 5L43 25 54 4 80 25 100 2 120 25 146 4 157 25 192 5 183 41H17Z" fill="#ffcc58" stroke="#996622" stroke-width="2"/></svg><div class="trip-shield">' +
      steps
        .map((_, i) => (values[i] ? field(steps.indexOf(values[i])) : '<span>' + (i + 1) + '</span>'))
        .join('') +
      (values.length === 4 ? '<div class="trip-heart">' + field(4) + '</div>' : '') +
      '</div>'
    );
  if (type === 'eagle')
    return `<svg viewBox="0 0 200 160" aria-hidden="true"><g stroke="#34566b" stroke-width="2"><path fill="${color(0)}" d="M25 5h150v95q0 40-75 56-75-16-75-56Z"/><path fill="${color(1)}" d="M91 48L47 28l-9 54 12-8-1 16 26-21-7 24 22-12-11 45 21-9 21 9-11-45 22 12-7-24 26 21-1-16 12 8-9-54-44 20 5-24-16-9-11 8Z"/><path fill="${color(2)}" d="M90 21l-18 6 19 5ZM84 96l-28 15 6 9 9-8 15-6Zm32 0 28 15-6 9-9-8-15-6Z"/></g></svg>`;
  return (
    '<svg viewBox="0 0 180 ' +
    steps.length * 36 +
    '" aria-hidden="true">' +
    steps
      .map(
        (_, i) => '<rect width="180" height="36" y="' + i * 36 + '" fill="' + color(i) + '" stroke="#456"/>',
      )
      .join('') +
    '</svg>'
  );
}
function build(root, board, show) {
  const { type, steps } = board,
    values = [],
    display = group('trip-build'),
    row = group('trip-keys');
  const undo = button('Letzten Schritt zurück', () => {
    const last = values.pop();
    for (const key of row.children) if (key.textContent === last) key.disabled = false;
    refresh();
  });
  const hint = el('b');
  root.append(hint, display, row, undo);
  const refresh = () => {
    undo.disabled = !values.length;
    const goal =
      type === 'eagle'
        ? ['Schild', 'Adler', 'Schnabel und Fänge'][values.length]
        : type === 'crest'
          ? ['oben links', 'oben rechts', 'unten links', 'unten rechts'][values.length]
          : type === 'paint'
            ? 'Streifen ' + (values.length + 1)
            : 'Ereignis ' + (values.length + 1);
    hint.textContent =
      values.length === steps.length
        ? 'Fertig! Prüfe deine Reihenfolge.'
        : 'Schritt ' + (values.length + 1) + ' von ' + steps.length + ' · ' + goal;
    if (type === 'order') display.textContent = paint(type, steps, values);
    else display.innerHTML = paint(type, steps, values);
    show(
      values.length === steps.length ? values.join(' → ') : '',
      type === 'order' ? '' : values.join(' → '),
    );
  };
  for (const v of shuffle(type === 'paint' || type === 'eagle' ? Object.keys(palette) : steps)) {
    const b = button(v, () => {
      if (values.length === steps.length) return;
      values.push(v);
      b.disabled = true;
      refresh();
    });
    if (palette[v]) b.style.borderBottom = '8px solid ' + palette[v];
    row.append(b);
  }
  refresh();
}
export function puzzle(q) {
  const words = q.o.map((x) => x.toUpperCase()),
    n = Math.max(8, ...words.map((x) => x.length));
  let seed = q.board.seed * 171;
  const next = (n) => {
    seed = (seed * 16807) % 2147483647;
    return seed % n;
  };
  const alphabet = 'ABCDEFGHIJKLMNOPRSTUVWXYZ',
    letters = Array.from({ length: n * n }, () => alphabet[next(alphabet.length)]);
  const vertical = q.board.seed % 2 === 0;
  const tracks = [1, Math.floor(n / 2), n - 2];
  const paths = words.map((word, i) => {
    const start = next(n - word.length + 1),
      track = tracks[(i + q.board.seed) % 3];
    return Array.from(word, (ch, j) => {
      const index = vertical ? (start + j) * n + track : track * n + start + j;
      letters[index] = ch;
      return index;
    });
  });
  return { letters, n, paths };
}
function wordGrid(root, q, show, check) {
  const { letters, n } = puzzle(q),
    board = group('trip-letters');
  board.style.setProperty('--n', n);
  let start = null;
  const cells = letters.map((letter, i) => {
    const b = button(letter, () => {
      cells.forEach((cell) => (cell.tabIndex = cell === b ? 0 : -1));
      input.value = '';
      const first = start;
      const step = first !== null && Math.floor(i / n) === Math.floor(first / n) ? 1 : n;
      const valid = first !== null && i > first && (step === 1 || i % n === first % n);
      const path = valid ? Array.from({ length: 1 + (i - first) / step }, (_, j) => first + j * step) : [i];
      start = valid ? null : i;
      cells.forEach((v, k) => pressed(v, path.includes(k)));
      const word = path.map((k) => letters[k]).join('');
      show(
        valid ? q.o.find((x) => x.toUpperCase() === word) || word : '',
        valid
          ? word
          : (first === null ? 'Start: ' : 'Neuer Start: ') +
              letter +
              ' · Tippe jetzt auf den letzten Buchstaben.',
      );
    });
    pressed(b, false);
    b.tabIndex = i ? -1 : 0;
    b.setAttribute('aria-label', letter + ', Zeile ' + (1 + Math.floor(i / n)) + ', Spalte ' + (1 + (i % n)));
    b.onkeydown = (e) => {
      const shift = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -n, ArrowDown: n }[e.key];
      if (!shift) return;
      if (!cells[i + shift] || (Math.abs(shift) === 1 && Math.floor(i / n) !== Math.floor((i + shift) / n))) {
        e.preventDefault();
        return;
      }
      e.preventDefault();
      b.tabIndex = -1;
      cells[i + shift].tabIndex = 0;
      cells[i + shift].focus();
    };
    return b;
  });
  board.append(...cells);
  root.append(
    el(
      'p',
      'Tippe auf den ersten und letzten Buchstaben. Suche nach rechts oder unten. Mit den Pfeiltasten kannst du im Gitter wandern.',
    ),
    board,
  );
  const form = el('form'),
    label = el('label', 'Oder schreibe den Städtenamen: '),
    input = el('input');
  input.autocomplete = 'off';
  input.oninput = () => {
    start = null;
    cells.forEach((b) => pressed(b, false));
    const v = input.value.trim();
    show(q.o.find((x) => x.toUpperCase() === v.toUpperCase()) || v, v);
  };
  form.onsubmit = (e) => {
    e.preventDefault();
    if (input.value.trim()) check.click();
  };
  label.append(input);
  form.append(label);
  root.append(form);
}
function describe(board) {
  if (board?.type === 'picture') return art(scene(board.pic, board.alt), 'trip-view');
  if (board?.type === 'symbol') {
    const node = art(field(board.i), 'trip-build');
    node.setAttribute('role', 'img');
    node.setAttribute('aria-label', board.alt);
    return node;
  }
  if (board?.type === 'song') return audioButton(board.song);
  return null;
}
function detective(stage, board, show) {
  let decision, reason;
  const choose = (options, action) => {
    const row = group('trip-keys');
    for (const v of options) {
      const key = button(v, () => {
        for (const b of row.children) pressed(b, b === key);
        action(v);
        show(decision && reason ? decision + ' · ' + reason : '', '');
      });
      pressed(key, false);
      row.append(key);
    }
    return row;
  };
  const follow = group(
    'trip-step',
    el('b', '2 · ' + board.follow),
    choose(shuffle(board.reasons), (v) => {
      reason = v;
      hint.textContent = '';
    }),
  );
  follow.hidden = true;
  const hint = el('span', 'Danach kommt eine zweite Frage.');
  hint.setAttribute('role', 'status');
  stage.append(
    group(
      'trip-step',
      el('b', '1 · Stimmt die Aussage oben?'),
      choose(['Stimmt', 'Stimmt nicht'], (v) => {
        decision = v;
        follow.hidden = false;
        hint.textContent = reason ? '' : 'Jetzt löse Frage 2.';
      }),
      hint,
    ),
    follow,
  );
}
export function answerText(q, value) {
  if (!value) return 'Keine Antwort';
  if (q.board?.type !== 'map') return value;
  const pin = pinSets[q.board.area].find((p) => p[0] === value);
  return pin ? value + ' · ' + pin[3] : value;
}
export function factReview(q, value) {
  const [decision, reason] = q.a.split(' · '),
    [first, second] = value.split(' · ');
  const line = (label, given, correct) => {
    const row = el('p', label + ' ');
    if (given && given !== correct) row.append('Deine Wahl war „' + given + '“. Richtig ist ');
    row.append(el('strong', correct + (given === correct ? ' ✓' : '')));
    return row;
  };
  return group(
    'trip-step',
    line('1 · Aussage:', first, decision),
    line('2 · ' + q.board.follow, second, reason),
  );
}
export function illustration(q, solved) {
  const b = q.board;
  if (b?.type === 'map') return mapGame(b.area, null, true, solved ? q.a : null);
  if (b?.type === 'fact') return factReview(q, '');
  if (b?.type === 'grid') {
    const { letters, n, paths } = puzzle(q);
    const grid = group('trip-letters');
    grid.style.setProperty('--n', n);
    letters.forEach((v, i) => grid.append(el('span', v, solved && paths[0].includes(i) ? 'picked' : '')));
    grid.setAttribute('aria-hidden', 'true');
    return grid;
  }
  if (solved && b?.steps && b.type !== 'order') return art(paint(b.type, b.steps, b.steps), 'trip-build');
  return describe(b);
}
export function play(root, q, submit, free = false) {
  const board = q.board,
    stage = group('trip-stage'),
    out = el('output'),
    check = button('Prüfen', () => submit(value), 'primary');
  let value = '';
  const show = (v, note = v) => {
    value = v;
    check.disabled = !v;
    out.textContent = note;
  };
  const start = () => {
    silence();
    stage.replaceChildren();
    show('');
    const visual = describe(board);
    if (visual) stage.append(visual);
    if (board?.type === 'map') stage.append(mapGame(board.area, show, free));
    else if (board?.steps) build(stage, board, show);
    else if (board?.type === 'grid') wordGrid(stage, q, show, check);
    else if (board?.type === 'fact') detective(stage, board, show);
    else {
      const row = group('trip-keys');
      for (const choice of q.options) {
        const key = button(choice, () => {
          for (const b of row.children) pressed(b, b === key);
          show(choice);
        });
        pressed(key, false);
        row.append(key);
      }
      stage.append(row);
    }
  };
  start();
  const reset = button(
    'Zurücksetzen',
    () => {
      start();
      stage.querySelector('button')?.focus({ preventScroll: true });
      root.scrollIntoView({ block: 'nearest' });
    },
    'secondary',
  );
  const actions = group('row trip-actions', reset, check);
  if (free) actions.append(button('Auflösen', () => submit(''), 'trip-reveal'));
  root.append(stage, out, actions);
}
