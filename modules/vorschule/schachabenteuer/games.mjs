import { piece, treasure } from './art.mjs';
import { range, describe, type, value, valid, step, moves, initial, explain } from './rules.mjs';
import { shuffle } from '../../../core/learning/engine.mjs';
import { phrases } from './audio.mjs';
const gems = (n) =>
  `<span class="gems" aria-hidden="true">${range(n)
    .map(() => '<i></i>')
    .join('')}</span>`;
const control = (key, label, html, active = false, cls = '') =>
  `<button data-k="${key}" aria-label="${label}" aria-pressed="${active}" class="${cls}">${html}</button>`;
const tile = (p, i, active = false, style = '') => control(i, describe(p), piece(p, style), active, 'tile');
const coord = (x, n) => 'Reihe ' + (Math.floor(x / n) + 1) + ', Feld ' + ((x % n) + 1);
const shade = (x, n) => (((x % n) + Math.floor(x / n)) % 2 ? 'dark' : 'light');
export function board(
  b,
  { mini = false, selected = [], markers = [], to, danger = [], active, slots = [], mask } = {},
) {
  const { n, from, cells } = b;
  return `<div class="board ${mini ? 'mini' : ''}" style="--n:${n}">${range(n * n)
    .map((x) => {
      const p = cells[x],
        mark = markers.includes(x),
        isTo = to === x,
        stop = danger.includes(x),
        slot = slots.includes(x);
      const gold = isTo ? (b.kind === 'route' && x !== b.answer.at(-1) ? '🔑' : '🎁') : mark ? '🔑' : '';
      const face =
        x === mask
          ? '?'
          : (p ? piece(p, b.style) : '') +
            (gold
              ? `<span class="${p ? 'badge' : 'prize'}">${treasure(gold === '🔑')}</span>`
              : stop
                ? '✕'
                : '');
      const cls = [
        shade(x, n),
        stop ? 'unsafe' : '',
        slot ? 'slot' : '',
        x === mask ? 'mask' : '',
        from === x ? 'source' : '',
      ].join(' ');
      if (mini) return `<span class="${cls}">${face}</span>`;
      const label = [
        coord(x, n),
        p ? describe(p) : 'leer',
        shade(x, n) === 'light' ? 'helles Feld' : 'dunkles Feld',
        gold === '🎁' ? 'Truhe' : gold ? 'Schlüssel' : stop ? 'Gefahr' : slot ? 'Startplatz' : '',
      ].join(' ');
      return control(x, label, face, selected.includes(x) || active === x, cls);
    })
    .join('')}</div>`;
}
export function activity(stage, q, notice, onAnswer = () => {}) {
  let b, chosen, active, placed, rotation, open, deck, back, locked, tip, twin;
  let wrong = false;
  function miss(line = q.hint) {
    wrong = true;
    onAnswer(false, line);
  }
  // Stable locations on the small search board, including after a mistake.
  const positions = [0, 5, 7, 2, 6, 3, 8, 1, 4].map((x) => (x + (q.slot || 0) + 2 * (q.level || 1)) % 9);
  const squares = Object.fromEntries(q.search ? q.options.map((p, i) => [positions[i], p]) : []);

  const repairCells = { ...q.cells };
  if (q.repair)
    for (const x of q.slots) {
      const intruder = type(initial[x]) === 'P' ? 'N' : 'P';
      repairCells[x] = initial[x] === type(initial[x]) ? intruder : intruder.toLowerCase();
    }
  function reset() {
    b = q;
    twin = false;
    chosen = q.preset ? ['P'] : [];
    active = null;
    placed = {};
    rotation = q.rotation;
    open = [];
    deck = q.kind === 'memory' ? shuffle(q.options) : [];
    back = false;
    cursor = null;
    locked = false;

    tip = false;
    draw();
  }
  function answer() {
    if (q.repair) return chosen;
    if (q.twins && !twin) return [];
    if (q.pickBoard) return chosen;
    if (q.kind === 'setup') return Object.entries(placed).map(([x, p]) => x + p);
    if (q.kind === 'rotate') return [rotation % 2 ? 'dark' : 'light'];
    return chosen;
  }
  function draw() {
    const focus = stage.contains(document.activeElement) ? document.activeElement.dataset.k : null;
    let html = '';
    switch (q.kind) {
      case 'choice':
      case 'sort':
      case 'shop': {
        if (q.pieceBoards) {
          const { n, start, target } = q.puzzle;
          html =
            '<div class="options">' +
            q.options
              .map((p, i) =>
                control(
                  i,
                  describe(p) + ' auf ' + coord(start, n) + ', Truhe auf ' + coord(target, n),
                  board(
                    { n, cells: { [start]: p }, from: start, style: q.style },
                    { mini: true, to: target },
                  ),
                  chosen.includes(p),
                  'compare',
                ),
              )
              .join('') +
            '</div>';
          break;
        }
        if (q.puzzle)
          html += `<div role="img" aria-label="Start: ${coord(q.puzzle.start, q.puzzle.n)}. Truhe: ${coord(q.puzzle.target, q.puzzle.n)}">${board(q.puzzle, { mini: true, mask: q.puzzle.start, to: q.puzzle.target })}</div>`;
        if (q.twins) html += '<div class="twin">' + tile(q.sample, 'pair', twin, 'wood') + '</div>';
        else if (q.sample || q.detail)
          html += `<div role="img" aria-label="${describe(q.sample || q.detail)}" class="sample ${q.detail ? 'zoom' : ''}">${piece(q.sample || q.detail, q.sampleStyle)}</div>`;
        if (!q.sample && !q.detail && q.example)
          html += `<div class="sample fallback">${piece(q.example)}</div>`;
        if (q.counter) {
          html +=
            '<div class="counter">' +
            range(9)
              .map((i) =>
                control(
                  i + 1,
                  i + 1 + ' Edelsteine',
                  gems(i + 1) + '<b>' + (i + 1) + '</b>',
                  chosen[0] === i + 1,
                  'tile',
                ),
              )
              .join('') +
            '</div>';
          break;
        }
        if (q.kind === 'shop') {
          const sum = chosen.reduce((a, p) => a + value(p), 0);
          html += `<div class="scale"><div style="transform:translateY(${Math.sign(sum - q.amount) * 7}px)">${chosen.map((p) => piece(p)).join('') || '＋'}<br>${sum} 💎</div>⚖️<div>${gems(q.amount)}<br>${q.amount} 💎</div></div>`;
        }
        if (q.kind === 'sort')
          html += `<div class="ordered">${range(4)
            .map((i) => (chosen[i] ? piece(chosen[i]) : '○'))
            .join(' → ')}</div>`;
        if (q.scale)
          html += `<div class="scale">⚖️ ${chosen.map((p) => piece(p) + gems(value(p))).join(' · ')}</div>`;
        if (q.search) {
          html += board(
            { n: 3, cells: squares, style: q.style },
            { selected: chosen.map((p) => positions[q.options.indexOf(p)]) },
          );
          break;
        }
        html +=
          '<div class="options">' +
          q.options
            .map((p, i) => {
              if (typeof p === 'number')
                return control(
                  i,
                  p + ' Edelsteine',
                  gems(p) + '<b>' + p + '</b>',
                  chosen.includes(p),
                  'tile',
                );
              if (q.kind === 'shop' || (back && q.scale))
                return control(
                  i,
                  describe(p) + ', ' + value(p),
                  piece(p, q.style) + '<b>' + value(p) + '</b>',
                  back && q.scale && chosen.includes(p),
                  'tile price',
                );
              return tile(p, i, chosen.includes(p), q.style);
            })
            .join('') +
          '</div>';
        break;
      }
      case 'memory':
        html =
          '<div class="options">' +
          deck
            .map((p, i) =>
              q.faceUp || open.includes(i) || chosen.includes(type(p))
                ? tile(p, i, chosen.includes(type(p)) || (q.faceUp && open.includes(i)), q.style)
                : control(i, 'Karte ' + (i + 1), '?', false, 'tile covered'),
            )
            .join('') +
          '</div>';
        break;
      case 'rotate':
        if (q.pickBoard) {
          const boards = q.mark === 1 || q.mark === 7 ? ['dark', 'light'] : ['light', 'dark'];
          html =
            '<div class="options">' +
            boards
              .map((c) =>
                control(
                  c,
                  'Rechts unten ' + (c === 'light' ? 'hell' : 'dunkel'),
                  '<span class="orientation ' +
                    c +
                    'Corner">' +
                    board({ n: 8, cells: {} }, { mini: true }) +
                    '</span>',
                  chosen.includes(c),
                  'compare',
                ),
              )
              .join('') +
            '</div>';
          break;
        }
        html =
          `<div class="orientBoard"><div class="turn" style="transform:rotate(${rotation * 90}deg)" role="img" aria-label="Rechts unten ${rotation % 2 ? 'dunkel' : 'hell'}">${board({ n: 8, cells: {} }, { mini: true })}<span style="left:${q.mark * 12.5}%">🍂</span></div>` +
          control('corner', 'Ecke rechts unten', '', false, 'cornerTap') +
          '</div>' +
          control('turn', 'Drehen', '↻ Drehen');
        break;
      case 'paint':
        if (q.copy) {
          const matching = range(q.n * q.n).filter((x) => x !== q.hole && chosen.includes(shade(x, q.n)));
          html = board(
            { n: q.n, cells: {} },
            { mask: q.hole, selected: back ? matching : active === null ? [] : [active] },
          );
          break;
        }
        html =
          `<div role="img" aria-label="Links oben hell. Welche Farbe fehlt in ${coord(q.hole, q.n)}?">${board({ n: q.n, cells: {} }, { mini: true, mask: q.hole })}</div>` +
          '<div class="options">' +
          ['light', 'dark']
            .map((c, i) => control(i, i ? 'Dunkel' : 'Hell', '', chosen.includes(c), c + ' tile'))
            .join('') +
          '</div>';
        break;
      case 'setup': {
        if (q.repair) {
          html = board(
            { ...q, cells: back ? { ...q.cells, ...placed } : repairCells },
            { selected: chosen.map((x) => parseInt(x)) },
          );
          break;
        }
        const remaining = q.slots.map((x) => initial[x]);
        // Keep pieces in place as the inventory shrinks. Decoys make placement a real choice.
        const supplies = [...new Set(remaining)].sort();
        if (supplies.length === 1 && (q.slot !== 0 || q.level > 1)) {
          const dark = supplies[0] === supplies[0].toLowerCase();
          for (const piece of dark ? 'rnb' : 'RNB')
            if (!supplies.includes(piece) && supplies.length < 3) supplies.push(piece);
          supplies.sort();
        }
        for (const p of Object.values(placed)) remaining.splice(remaining.indexOf(p), 1);
        html =
          '<div class="tray">' +
          supplies
            .map((p) =>
              control(
                p,
                describe(p) + ' ×' + Math.max(1, remaining.filter((t) => t === p).length),
                piece(p, q.style) + '×' + Math.max(1, remaining.filter((t) => t === p).length),
                p === active,
                'supply' + (Object.values(placed).includes(p) && !remaining.includes(p) ? ' used' : ''),
              ),
            )
            .join('') +
          '</div>';
        html += board(
          { ...q, cells: { ...q.cells, ...placed } },
          { slots: q.level === 3 && !tip ? [] : q.slots, selected: Object.keys(placed).map(Number) },
        );
        break;
      }
      case 'compare':
        html =
          '<div class="options">' +
          q.options
            .map((x, i) =>
              control(
                i,
                'Brett ' +
                  (i + 1) +
                  ', ' +
                  describe(q.cells[q.from]) +
                  ' auf ' +
                  coord(q.from, q.n) +
                  ', Truhe auf ' +
                  coord(x, q.n),
                board(q, { mini: true, to: x, danger: q.danger }),
                chosen.includes(x),
                'compare',
              ),
            )
            .join('') +
          '</div>';
        break;
      case 'target':
      case 'route': {
        const target = q.kind === 'target';
        html = board(b, {
          selected: target ? chosen : [],
          markers: q.markers,
          to:
            target || q.skill === 'sicher' || q.cells[q.answer[chosen.length]] || q.skill === 'bauer.1'
              ? null
              : q.answer[chosen.length],
          danger: q.danger,
          active,
        });
        if (q.kind === 'route' && q.answer.length > 1)
          html +=
            '<div class="trail">' +
            q.answer
              .map((_, i) => (chosen.length > i ? '✓' : i === q.answer.length - 1 ? '🎁' : '🔑'))
              .join(' · ') +
            '</div>';
        break;
      }
    }
    if (!back && !locked && q.n === 8 && ['setup', 'route', 'target'].includes(q.kind))
      html +=
        '<div class="arrows">' +
        ['↑', '←', '◎', '→', '↓']
          .map((s, i) => control('a' + i, ['Hoch', 'Links', 'Feld wählen', 'Rechts', 'Runter'][i], s))
          .join('') +
        '</div>';
    stage.innerHTML = html;
    if (back && ['target', 'compare'].includes(q.kind)) {
      const boards = stage.querySelectorAll('.board');
      for (const goal of q.answer) {
        const grid = boards[q.kind === 'target' ? 0 : q.options.indexOf(goal)];
        const path = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
        path.setAttribute('viewBox', '0 0 ' + q.n + ' ' + q.n);
        path.setAttribute('class', 'line');
        path.setAttribute('aria-hidden', 'true');
        const center = (x) => (x % q.n) + 0.5 + ',' + (Math.floor(x / q.n) + 0.5);
        const corner =
          type(q.cells[q.from]) === 'N'
            ? (Math.abs((goal % q.n) - (q.from % q.n)) === 2
                ? center(Math.floor(q.from / q.n) * q.n + (goal % q.n))
                : center(Math.floor(goal / q.n) * q.n + (q.from % q.n))) + ' '
            : '';
        path.innerHTML = '<polyline points="' + center(q.from) + ' ' + corner + center(goal) + '"/>';
        grid.append(path);
      }
    }
    if (back && q.kind === 'route') {
      [q.from, ...q.answer].forEach((x, i) => {
        const cell = stage.querySelector('.board [data-k="' + x + '"]');
        const pin = document.createElement('span');
        pin.className = 'pin';
        pin.textContent = i || '●';
        cell.append(pin);
      });
    }
    if (tip && !back && ['route', 'target'].includes(q.kind)) {
      for (const pos of moves(b)) stage.querySelector('.board [data-k="' + pos + '"]')?.classList.add('hint');
    }
    for (const el of stage.querySelectorAll('button')) el.disabled = back || locked;
    if (focus != null) stage.querySelector('[data-k="' + focus + '"]')?.focus({ preventScroll: true });
    if (q.n === 8 && cursor != null)
      stage.querySelector('.board button[data-k="' + cursor + '"]')?.classList.add('cursor');
  }
  let cursor = null;
  function navigate(i) {
    const n = q.search ? 3 : q.n;
    cursor ??= b.from ?? q.slots?.[0] ?? 0;
    if (i === 2) {
      pick(String(cursor));
      return;
    }
    const x = cursor % n;
    if (i === 1 && x > 0) cursor--;
    if (i === 3 && x < n - 1) cursor++;
    if (i === 0 && cursor >= n) cursor -= n;
    if (i === 4 && cursor < n * (n - 1)) cursor += n;
    draw();
    stage.querySelector('.board button[data-k="' + cursor + '"]')?.focus({ preventScroll: true });
  }
  stage.onkeydown = (e) => {
    if (back || locked) return;
    if (e.key === 'Escape') {
      active = null;
      draw();
      return;
    }
    const i = ['ArrowUp', 'ArrowLeft', '', 'ArrowRight', 'ArrowDown'].indexOf(e.key);
    if (i >= 0 && e.target.closest('.board')) {
      e.preventDefault();
      cursor = Number(e.target.dataset.k);
      navigate(i);
    }
  };
  function pick(k) {
    if (back || locked) return;
    if (k.startsWith('a')) {
      navigate(+k[1]);
      return;
    }
    const x = +k;
    const last = b.from;
    // A source tap, a partial pair or a navigation gesture is not an answer.
    const before = JSON.stringify(answer());
    if (q.search) {
      if (squares[x]) toggle(squares[x]);
      else return;
    } else if (q.counter) {
      chosen = [x];
    } else if (q.twins && k === 'pair') twin = !twin;
    else if (q.pickBoard) chosen = [k];
    else if (q.copy) {
      if (x === q.hole) return;
      active = x;
      chosen = [shade(x, q.n)];
    } else if (q.repair) {
      if (!repairCells[x]) return;
      toggle(x + initial[x]);
    } else if (q.trace && x !== b.from && active !== b.from) {
      notice(phrases.touch);
      return;
    } else
      switch (q.kind) {
        case 'setup':
          if (isNaN(x)) {
            if (
              Object.values(placed).includes(k) &&
              !q.slots.some((pos) => initial[pos] === k && !placed[pos])
            )
              return;
            active = active === k ? null : k;
          } else if (q.slots.includes(x)) {
            if (placed[x]) {
              delete placed[x];
              active = null;
            } else if (active) {
              if (initial[x] !== active) {
                active = null;
                draw();
                miss();
                return;
              }
              placed[x] = active;
              active = null;
            } else notice(phrases.select);
          } else if (active) {
            miss();
            return;
          }
          break;
        case 'memory': {
          if (open.length === 2) open = [];
          if (!chosen.includes(type(deck[x])) && !open.includes(x)) open.push(x);
          if (open.length === 2 && type(deck[open[0]]) === type(deck[x])) {
            chosen.push(type(deck[x]));
            open = [];
            if (chosen.length < q.answer.length) notice(phrases.pair);
          } else if (open.length === 2) notice(phrases.try);
          break;
        }
        case 'rotate':
          if (k === 'turn') rotation++;
          if (rotation % 2) {
            draw();
            miss();
            return;
          }
          draw();
          onAnswer(true);
          return;
        case 'route':
          if (x === b.from) {
            active = x;
            break;
          }
          if (chosen.length === q.answer.length) break;
          if (x !== q.answer[chosen.length] || !moves(b).includes(x)) {
            miss(explain(b, x, q.answer[chosen.length]));
            return;
          }
          chosen.push(x);
          b = step(b, x);
          active = null;
          tip = false;
          if (chosen.length < q.answer.length)
            notice(chosen.length === q.answer.length - 1 ? phrases.key : phrases.next);
          break;
        case 'target':
          if (x === q.from) {
            active = x;
            break;
          }
          if (!q.markers.includes(x)) {
            notice(q.prompt);
            return;
          }
          toggle(x);
          break;
        case 'shop':
          if (chosen.reduce((sum, p) => sum + value(p), 0) + value(q.options[x]) > q.amount) {
            miss('Das sind zu viele Edelsteine. Versuche eine kleinere Figur.');
            return;
          }
          chosen.push(q.options[x]);
          break;
        case 'sort':
          if (chosen.includes(q.options[x])) return;
          if (value(q.options[x]) !== value(q.answer[chosen.length])) {
            miss();
            return;
          }
          chosen.push(q.options[x]);
          break;
        case 'paint':
          chosen = [x ? 'dark' : 'light'];
          break;
        default:
          toggle(q.options[x]);
      }
    const result = answer();
    if ((q.answer.length > 1 && ['target', 'choice'].includes(q.kind)) || q.repair) {
      if (chosen.some((v) => !q.answer.includes(v))) {
        chosen = chosen.filter((v) => q.answer.includes(v));
        draw();
        miss();
        return;
      }
    }
    draw();
    if (q.kind === 'route' && last !== b.from && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const cell = (x) => stage.querySelector('.board [data-k="' + x + '"]');
      const end = cell(b.from),
        a = cell(last).getBoundingClientRect(),
        z = end.getBoundingClientRect();
      const dx = a.left - z.left,
        dy = a.top - z.top;
      const frames = [{ transform: 'translate(' + dx + 'px,' + dy + 'px)' }];
      if (type(b.cells[b.from]) === 'N')
        frames.push({ transform: 'translate(' + dx / 2 + 'px,' + dy / 2 + 'px) scale(1.38)' });
      frames.push({ transform: 'none' });
      end.style.zIndex = 2;
      end.querySelector('svg').animate(frames, { duration: 360, easing: 'ease-out' });
    }
    if (q.twins && (!twin || !chosen.length)) {
      notice(phrases.join);
      return;
    }
    if (before === JSON.stringify(result)) return;
    if (q.kind === 'shop' && !valid(q, result)) return;
    if (q.kind !== 'shop' && result.length !== q.answer.length) return;
    if (valid(q, result)) onAnswer(true);
    else miss();
  }
  function toggle(x) {
    if (chosen.includes(x)) chosen = chosen.filter((k) => k !== x);
    else if (q.answer.length === 1) chosen = [x];
    else chosen.push(x);
  }
  stage.onclick = (e) => {
    const el = e.target.closest('button');
    if (el) pick(el.dataset.k);
  };
  reset();
  return {
    reset,
    check: () => valid(q, answer()),
    ready: () => {
      if (q.twins && (!twin || !chosen.length)) {
        notice(phrases.join);
        return false;
      }
      if (q.kind === 'route') return chosen.length === q.answer.length;
      if (['setup', 'sort', 'memory'].includes(q.kind)) return answer().length === q.answer.length;
      return answer().length > 0;
    },
    missed: () => wrong,
    lock() {
      locked = true;
      // Preserve the last move animation.
      for (const button of stage.querySelectorAll('button')) button.disabled = true;
      stage.querySelector('.arrows')?.remove();
    },
    hint() {
      tip = true;
      draw();
      notice(q.hint);
    },
    reveal() {
      back = true;
      chosen = [...q.answer];
      if (q.twins) twin = true;
      if (q.kind === 'setup') for (const x of q.slots) placed[x] = initial[x];
      if (q.kind === 'rotate') rotation += rotation % 2;
      if (q.kind === 'memory') open = [];
      if (q.kind === 'route') {
        b = q;
        for (const to of chosen) b = step(b, to);
      }
      draw();
    },
    redraw: draw,
  };
}

// An unscored practice board shared by the album and free play.
export function sandbox(stage, p, report) {
  const n = 5;
  let current = { n, from: p === 'P' ? 17 : 12, cells: { [p === 'P' ? 17 : 12]: p } };
  function paint() {
    const targets = moves(current);
    stage.innerHTML = board(current);
    for (const x of targets) {
      const btn = stage.querySelector('[data-k="' + x + '"]');
      btn.classList.add('destination');
      btn.setAttribute('aria-label', btn.getAttribute('aria-label') + ', mögliches Ziel');
    }
  }
  stage.onclick = (e) => {
    const button = e.target.closest('button');
    if (!button) return;
    const x = +button.dataset.k;
    if (moves(current).includes(x)) {
      current = step(current, x);
      paint();
      stage.querySelector('[data-k="' + x + '"]').focus({ preventScroll: true });
      if (p === 'P' && x < 5) report('Am Ziel! Tippe auf den Bauern im Album für einen Neustart.');
    } else report('Folge einem der Punkte.');
  };
  paint();
}
