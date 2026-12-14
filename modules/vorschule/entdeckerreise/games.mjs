import { el, button, group } from '../../../core/learning/ui.mjs';
import { shuffle } from '../../../core/learning/engine.mjs';
import { symbols, numberWords } from './bank.mjs';
import { trace } from './trace.mjs';
import { clipKey } from './speech.mjs';
import { ding, speak } from './audio.mjs';

const press = (b, active) => b.setAttribute('aria-pressed', String(active));
const help = (b) => b?.classList.add('helped');
const label = (b, name) => {
  b.setAttribute('aria-label', name);
  return b;
};
const icon = (symbol, cls = 'object') => el('span', symbol, cls);
function objects(n, symbol) {
  const row = group('objects');
  for (let i = 0; i < n; i++) row.append(icon(symbol));
  return row;
}
function dots(n, scene) {
  const die = group('die');
  const places = [[], [4], [0, 8], [0, 4, 8], [0, 2, 6, 8], [0, 2, 4, 6, 8], [0, 2, 3, 5, 6, 8]][n];
  for (let i = 0; i < 9; i++) die.append(icon(places.includes(i) ? '●' : '', 'pip'));
  die.style.transform = 'rotate(' + scene * 90 + 'deg)';
  return label(die, n + ' Punkte');
}
function fingers(n) {
  const row = group('hands');
  for (const amount of [Math.min(n, 5), Math.max(0, n - 5)]) {
    const hand = group('hand');
    for (let i = 0; i < 5; i++) hand.append(icon('', i < amount ? 'finger up' : 'finger'));
    row.append(hand);
  }
  row.setAttribute('role', 'img');
  return label(row, n + ' ausgestreckte Finger');
}
function showCue(q, stage) {
  if (q.theme === 'dice') stage.append(dots(q.n, q.scene));
  else if (q.theme === 'fingers') stage.append(fingers(q.n));
  else if (q.theme === 'flash') {
    const box = objects(q.n, '●');
    box.classList.add('flash');
    const repeat = button('👁', () => {
      box.classList.remove('covered');
      repeat.classList.remove('peek');
      clearTimeout(repeat.hide);
      repeat.hide = setTimeout(() => box.classList.add('covered'), 2400);
    });
    label(repeat, 'Noch einmal zeigen');
    stage.append(box, repeat);
    // Let the child hear the instructions before starting the brief view.
    box.classList.add('covered');
    repeat.textContent = '👁  ▶';
    repeat.classList.add('peek');
  } else if (q.sequence) {
    const row = group(
      'sequence',
      icon(q.theme === 'rocket' ? '🚀' : '🧱'),
      ...q.sequence.map((x) => icon(String(x))),
    );
    stage.append(row);
  } else if (q.theme === 'puzzle') {
    const half = icon(q.cue, 'half left-half');
    stage.append(group('puzzle', half, icon('?')));
  } else if (q.cue) {
    const cue = button(symbols[q.cue] || q.cue, () => speak([clipKey(q.cue)]), 'cue');
    if (symbols[q.cue]) label(cue, q.cue);
    if (['three', 'five', 'jump'].includes(q.theme)) {
      cue.textContent = '🔊';
      label(cue, 'Zahl anhören');
      stage.append(
        cue,
        objects(Number(q.cue), { three: ['🐥', '🐢', '🐌', '🍓'][q.scene], five: '🫧', jump: '🪷' }[q.theme]),
      );
    } else stage.append(cue);
  } else if (q.phoneme) {
    const replay = button('', () => speak(['Laut ' + q.phoneme]), 'cue word-pair');
    const ear = icon('👂');
    ear.setAttribute('aria-hidden', 'true');
    replay.append(ear);
    for (const word of q.examples) {
      const sample = el('span');
      sample.append(el('b', word[0]), word.slice(1));
      replay.append(' ', sample);
    }
    replay.title = 'Anfang noch einmal hören';
    stage.append(replay);
  } else if (q.noise)
    stage.append(
      label(
        button('🔊', () => speak([], q), 'cue'),
        'Geräusch wiederholen',
      ),
    );
  else if (q.theme === 'compare')
    stage.append(icon('🐻 ' + (q.prompt.includes('weniger') ? '↓' : '↑'), 'bear'));
}
function pick(q, stage, update) {
  showCue(q, stage);
  const row = group('options');
  const choices = shuffle(q.options);
  const selected = new Set();
  if (q.theme === 'flash') row.inert = true;
  if (q.theme === 'flash') stage.querySelector('button').addEventListener('click', () => (row.inert = false));
  const multi = q.kind === 'find';
  function choose(i) {
    const value = choices[i];
    if (!multi) selected.clear();
    if (selected.has(i)) selected.delete(i);
    else selected.add(i);
    Array.from(row.children).forEach((b, j) => press(b, selected.has(j)));
    if (q.theme === 'puzzle')
      stage.querySelector('.puzzle').lastChild.replaceWith(icon(value, 'half right-half'));
    if (q.pictures) speak([value]);
    else if (q.kind !== 'compare' && q.kind !== 'empty') speak([clipKey(value)]);
    const result = [...selected].map((n) => choices[n]);
    const complete = !multi || selected.size === choices.filter((x) => x === q.answer).length;
    update(
      !result.length ? '' : complete && result.every((x) => x === q.answer) ? q.answer : '–',
      result.map((x) => (q.pictures ? symbols[x] : x)).join(' '),
    );
  }
  choices.forEach((value, i) => {
    const b = button('', () => choose(i), 'option');
    b.dataset.value = value;
    if (q.kind === 'empty' || q.kind === 'compare') {
      const symbol = q.object || '🍯';
      b.append(objects(Number(value), symbol));
      label(b, value + ' Stück');
    } else if (q.theme === 'puzzle') {
      b.append(icon(value, 'half right-half'));
      label(b, 'Puzzleteil ' + value);
    } else {
      b.append(icon(q.pictures ? symbols[value] : value));
      if (q.pictures) label(b, value);
    }
    press(b, false);
    row.append(b);
  });
  stage.append(row);
  return () => {
    if (q.theme === 'flash') stage.querySelector('button').click();
    Array.from(row.children).forEach((b, i) => {
      if (choices[i] === q.answer) help(b);
    });
  };
}
function pairUp(q, stage, update) {
  const memory = q.theme === 'memory';
  const upper = shuffle(q.targets),
    lower = shuffle(q.targets).map((v) => v.toLowerCase());
  const values = memory ? shuffle([...upper, ...lower]) : [...upper, ...lower];
  const row = group('pairs');
  row.style.setProperty('--cols', upper.length);
  let open = [],
    done = new Set();
  function paint() {
    Array.from(row.children).forEach((b, i) => {
      const visible = !memory || open.includes(i) || done.has(i);
      b.textContent = visible ? values[i] : '?';
      label(b, visible ? values[i] : 'Karte ' + (i + 1));
      b.disabled = done.has(i);
      press(b, open.includes(i));
    });
  }
  function choose(i) {
    if (open.length === 2) open = [];
    if (open.includes(i)) {
      open = [];
      paint();
      return;
    }
    open.push(i);
    speak([clipKey(values[i])]);
    if (open.length === 2) {
      const [a, b] = open;
      if (values[a].toUpperCase() === values[b].toUpperCase()) {
        done.add(a);
        done.add(b);
        open = [];
        ding(true);
      }
    }
    paint();
    update(done.size === values.length ? q.answer : '', done.size / 2 + ' / ' + upper.length);
  }
  values.forEach((x, i) => {
    const b = button('', () => choose(i));
    b.dataset.value = x;
    if (!memory) {
      b.draggable = true;
      b.ondragstart = (e) => e.dataTransfer.setData('text/plain', String(i));
      b.ondragover = (e) => e.preventDefault();
      b.ondrop = (e) => {
        e.preventDefault();
        const n = Number(e.dataTransfer.getData('text/plain'));
        if (Number.isInteger(n) && n >= 0 && n < values.length && n !== i && !done.has(n)) {
          open = [];
          choose(n);
          choose(i);
        }
      };
    }
    row.append(b);
  });
  paint();
  stage.append(row);
  return () => {
    const n = values.findIndex((_, i) => !done.has(i));
    if (n < 0) return;
    open = values.flatMap((v, i) => (v.toUpperCase() === values[n].toUpperCase() ? [i] : []));
    paint();
    for (const i of open) help(row.children[i]);
  };
}
function train(q, stage, update) {
  const train = group('cars'),
    row = group('options'),
    order = [];
  function paint() {
    train.replaceChildren(icon('🚂'), ...q.options.map((_, i) => icon(order[i]?.textContent || '·', 'car')));
    for (const b of row.children) b.disabled = order.includes(b);
    update(
      order.length === q.options.length ? order.map((b) => b.textContent).join(' ') : '',
      order.length + ' / ' + q.options.length,
    );
  }
  const numbers = shuffle(q.options);
  if (numbers.join(' ') === q.answer) numbers.reverse();
  for (const n of numbers) {
    const b = button(n, () => {
      order.push(b);
      speak([numberWords[n]]);
      paint();
    });
    row.append(b);
  }
  stage.append(
    train,
    row,
    label(
      button('↶', () => {
        order.pop();
        paint();
      }),
      'Letzten Wagen zurück',
    ),
  );
  paint();
  return () => {
    const wrong = order.findIndex((b, i) => b.textContent !== q.options[i]);
    if (wrong >= 0) {
      order.length = wrong;
      paint();
    }
    help([...row.children].find((b) => b.textContent === q.options[order.length]));
  };
}
function feed(q, stage, update) {
  const field = group('options');
  const fed = new Set();
  for (let i = 0; i < q.n; i++) {
    const b = label(
      button('🐇', () => {
        if (fed.has(i)) fed.delete(i);
        else fed.add(i);
        carrots.replaceChildren(...objects(q.n - fed.size, '🥕').children);
        press(b, fed.has(i));
        b.textContent = fed.has(i) ? '🐇🥕' : '🐇';
        update(String(fed.size), fed.size + ' / ' + q.n);
        speak([numberWords[fed.size]]);
      }),
      'Hase ' + (i + 1),
    );
    press(b, false);
    field.append(b);
  }
  const carrots = objects(q.n, '🥕');
  stage.append(carrots, field);
  return () => help([...field.children].find((b) => b.getAttribute('aria-pressed') === 'false'));
}
function count(q, stage, update) {
  const drum = q.theme === 'drum';
  const symbol = { drum: '🥁', apples: '🍎', ladybug: '●', flowers: ['🌷', '🌻', '🌼'][q.scene], ice: '🍨' }[
    q.theme
  ];
  const pad = group('count-pad');
  const apple = ['🍎', '🍏', '🍎'][q.scene];
  const filled = new Set();
  let n = 0;
  function paint() {
    if (drum) pad.replaceChildren(...Array.from({ length: n }, () => icon('●')));
    else
      Array.from(pad.children).forEach((b, i) => {
        const full = filled.has(i);
        if (q.theme === 'apples') {
          b.textContent = full ? '' : apple;
          b.disabled = full;
          b.draggable = !full;
        } else {
          b.textContent = full ? symbol : '＋';
          press(b, full);
        }
      });
    basket.replaceChildren(...Array.from({ length: n }, () => icon(apple)));
    update(String(n), String(n));
  }
  function change(step, index) {
    if (drum) {
      n = Math.min(5, Math.max(0, n + step));
      ding();
    } else {
      if (step === 1 && n < 10) filled.add(index ?? [...Array(10).keys()].find((i) => !filled.has(i)));
      if (step === -1 && n) filled.delete(index ?? [...filled].at(-1));
      n = filled.size;
      speak([numberWords[n]]);
    }
    paint();
  }
  if (!drum)
    for (let i = 0; i < 10; i++) {
      const fruit = q.theme === 'apples';
      const b = label(
        button('', () => change(filled.has(i) ? -1 : 1, i)),
        (fruit ? 'Apfel ' : 'Platz ') + (i + 1),
      );
      if (fruit) b.ondragstart = (e) => e.dataTransfer.setData('text/plain', String(i));
      pad.append(b);
    }
  const plus = label(
    button(drum ? '🥁' : '＋', () => change(1), 'plus'),
    drum ? 'Trommeln' : 'Dazulegen',
  );
  const minus = label(
    button('−', () => change(-1)),
    'Wegnehmen',
  );
  const basket = label(
    button('', () => change(-1), 'basket'),
    'Korb, Apfel zurücklegen',
  );
  basket.ondragover = (e) => e.preventDefault();
  basket.ondrop = (e) => {
    e.preventDefault();
    const val = e.dataTransfer.getData('text/plain');
    if (/^[0-9]$/.test(val)) change(1, Number(val));
  };
  if (drum) showCue(q, stage);
  else if (q.theme === 'ice' || q.theme === 'flowers')
    stage.append(
      objects(q.n, symbol),
      icon(q.theme === 'flowers' ? '=' : q.answer > q.n ? '+ 1' : '− 1', 'target'),
    );
  else stage.append(icon(String(q.n), 'target'));
  stage.append(pad);
  if (q.theme === 'apples') stage.append(basket);
  stage.append(group('stepper', minus, plus));
  paint();
  return () => {
    help(n > Number(q.answer) ? minus : plus);
    if (drum) update(String(n), q.parts.join(' · '));
  };
}
function split(q, stage, update) {
  const remaining = group('objects'),
    plates = group('plates'),
    history = [];
  const piles = [0, 0];
  function paint() {
    remaining.replaceChildren(...Array.from({ length: q.n - piles[0] - piles[1] }, () => icon('🍪')));
    Array.from(plates.children).forEach((plate, i) => {
      plate.replaceChildren(
        icon(i === 0 ? String(q.left) : '?', 'target'),
        objects(piles[i], '🍪'),
        icon('＋'),
      );
    });
    update(piles[0] + piles[1] === q.n ? piles.join(' + ') : '', piles.join(' + '));
  }
  for (let i = 0; i < 2; i++) {
    const b = label(
      button('', () => {
        if (piles[0] + piles[1] < q.n) {
          piles[i]++;
          history.push(i);
          paint();
          ding();
        }
      }),
      i ? 'Rechter Teller' : 'Linker Teller',
    );
    plates.append(b);
  }
  stage.append(
    remaining,
    plates,
    label(
      button('↶', () => {
        if (history.length) {
          piles[history.pop()]--;
          paint();
        }
      }),
      'Letzten Keks zurück',
    ),
  );
  paint();
  return () => help(plates.children[Number(piles[0] >= q.left)]);
}
const renderers = { pairs: pairUp, trace, order: train, feed, count, split };
export function game(q, update) {
  const stage = group('game ' + q.theme);
  if (q.scene !== undefined) stage.dataset.scene = q.scene;
  const hint = (renderers[q.kind] || pick)(q, stage, update);
  return { stage, hint };
}
