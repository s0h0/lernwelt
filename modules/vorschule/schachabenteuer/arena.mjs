import { moves, step, attackers, kingSafe, white, range, explain } from './rules.mjs';
import { board } from './games.mjs';
import { button, el, group } from '../../../core/learning/ui.mjs';
import { say, phrases } from './audio.mjs';

export const games = {
  rescue: [
    'Turm rettet Fini',
    'Hole die beiden Schlüssel und befreie Fini.',
    { 20: 'R', 15: 'P', 9: 'P' },
    20,
    [22, 2, 4],
  ],
  crystal: ['Edelsteinjagd', 'Sammle mit dem Läufer alle drei Kristalle.', { 20: 'B' }, 20, [12, 4, 16]],
  guard: ['Beschütze den König', 'Weiche dem schwarzen Turm aus.', { 20: 'K', 11: 'r' }, 20],
  jump: [
    'Pferdesprung',
    'Springe mit dem Pferd zu den Sternen.',
    { 22: 'N', 16: 'P', 17: 'P', 18: 'P' },
    22,
    [11, 2, 13],
  ],
  race: [
    'Bauernrennen',
    'Ziehe abwechselnd mit Fini. Wer erreicht zuerst die andere Seite?',
    { 16: 'P', 18: 'P', 5: 'p', 9: 'p' },
  ],
  defend: [
    'Rette die Bauern',
    'Der schwarze Turm greift an. Decke den bedrohten Bauern mit deinem Turm.',
    { 20: 'R', 17: 'P', 19: 'P', 2: 'r' },
    20,
  ],
  duel: [
    'Figuren-Duell',
    'Schlage einen Bauern, ohne dass der schwarze Turm zurückschlagen kann.',
    { 20: 'R', 10: 'p', 22: 'p', 2: 'r' },
    20,
  ],
  maze: [
    'Schachlabyrinth',
    'Finde mit der Dame den kürzesten Weg zur Truhe.',
    { 20: 'Q', 15: 'P', 16: 'P', 12: 'P', 8: 'P', 14: 'P', 19: 'P' },
    20,
    [4],
  ],
  match: [
    'Meine erste Partie',
    'Du bist Weiß. Schlage Finis Turm oder bringe deinen Bauern ans Ziel.',
    { 20: 'R', 21: 'N', 18: 'P', 4: 'r', 3: 'n', 6: 'p' },
  ],
};
export const guardBoards = [
  { 20: 'K', 11: 'r' },
  { 22: 'K', 18: 'r' },
  { 22: 'K', 2: 'r' },
];
export const guardLines = [
  'Meide die Kreuze. Finde ein sicheres Feld.',
  'Wo kann der König sicher stehen? Achte auf den Turm.',
  'Schach! Ziehe den König aus der Gefahrenlinie.',
];
export const teamMoves = (b, side) =>
  Object.keys(b.cells)
    .map(Number)
    .filter((x) => white(b.cells[x]) === side)
    .flatMap((from) => moves({ ...b, from }).map((to) => ({ from, to })));
export function winner(b, side, key) {
  const values = Object.values(b.cells);
  if (key === 'match' && !values.includes(side ? 'r' : 'R')) return true;
  if (range(b.n).some((x) => b.cells[x + (side ? 0 : b.n * (b.n - 1))] === (side ? 'P' : 'p'))) return true;
  return !teamMoves(b, !side).length;
}
// Fini looks one move ahead. The mini-game ends on a rook capture, a pawn finish or a blockade.
export function reply(b, key) {
  return teamMoves(b, false)
    .map(({ from, to }) => {
      const next = step({ ...b, from }, to);
      const score = winner(next, false, key)
        ? 1000
        : (b.cells[to] ? 15 : 0) +
          (b.cells[from] === 'p' ? Math.floor(to / b.n) + 2 : 0) -
          (attackers(next, to, true).length ? 4 : 0);
      return { from, to, score };
    })
    .sort((a, b) => b.score - a.score)[0];
}
export function allowed(key, b, x) {
  if (!moves(b).includes(x)) return false;
  const next = step(b, x);
  if (key === 'guard') return kingSafe(b, x);
  if (key === 'duel') return b.cells[x] === 'p' && !attackers(next, x, false).length;
  if (key === 'defend') return attackers(next, 17, true).includes(x);
  return true;
}
export function distance(b, target) {
  const queue = [[b, 0]],
    seen = new Set([b.from]);
  for (const [pos, d] of queue) {
    if (pos.from === target) return d;
    for (const to of moves(pos))
      if (!seen.has(to)) {
        seen.add(to);
        queue.push([step(pos, to), d + 1]);
      }
  }
  return Infinity;
}
export function arena(main, key, leave, finish, helpButton) {
  const [, instruction, cells, from, goals] = games[key],
    versus = from == null;
  let b = { cells, from, n: 5 },
    index = 0,
    turns = 0,
    over = false,
    hints = false,
    replySquares = [];
  const goal = () => goals?.[index];
  const par = key === 'maze' ? distance(b, goal()) : 0;
  const prompt = el('h2', instruction),
    stage = group('stage'),
    status = el('p', '', 'feedback'),
    actions = group('actions');
  const message = (line) => {
    status.textContent = line;
    say(line);
  };
  const path = el('p', '', 'trail');
  status.setAttribute('role', 'status');
  function restart() {
    main.querySelector('.prizeNote')?.remove();
    frame.remove();
    arena(main, key, leave, finish, helpButton);
  }
  const frame = group(
    'frame arena',
    group(
      'question',
      prompt,
      button('🔊', () => say(prompt.textContent), 'hear'),
    ),
    stage,
    path,
    status,
    actions,
  );
  frame.querySelector('.hear').setAttribute('aria-label', 'Aufgabe anhören');
  main.append(frame);
  function paint() {
    const danger =
      key === 'guard' && (index === 0 || hints)
        ? range(25).filter((x) => !b.cells[x] && attackers(b, x, false).length)
        : [];
    stage.innerHTML = board(b, { danger, active: b.from });
    const cell = (x) => stage.querySelector('[data-k="' + x + '"]');
    if (goal() != null) {
      const icon =
        key === 'rescue' ? ['🔑', '🔑', '🦊'][index] : key === 'jump' ? '⭐' : key === 'maze' ? '🎁' : '💎';
      cell(goal()).textContent = icon;
      cell(goal()).ariaLabel += ' Ziel ' + icon;
    }
    if (!over && hints) {
      const options =
        b.from == null ? teamMoves(b, true).map((m) => m.from) : moves(b).filter((x) => allowed(key, b, x));
      for (const x of options) cell(x).classList.add('hint');
    }
    for (const x of replySquares) {
      cell(x).classList.add('finiMove');
      cell(x).ariaLabel += x === replySquares[0] ? ', Finis Startfeld' : ', Finis Zielfeld';
    }
    for (const c of stage.querySelectorAll('button')) c.disabled = over;
    path.textContent = versus
      ? 'Weiß gegen Fini · ' + turns + ' Züge'
      : key === 'maze'
        ? 'Züge ' + turns + ' · Rekordweg ' + par
        : goals || key === 'guard'
          ? index + ' / ' + (goals?.length || 3)
          : '';
  }
  function end(won) {
    over = true;
    paint();
    frame.classList.add(won ? 'right' : 'retry');
    const praise = {
      guard: 'Der schwarze Turm greift gerade an. Jetzt ist dein König sicher.',
      duel: 'Stark! Der schwarze Turm kann dich dort nicht schlagen.',
      defend: 'Schön! Dein Turm kann den Bauern jetzt verteidigen.',
    };
    message(
      won
        ? key === 'maze' && turns === par
          ? 'Der kürzeste Weg!'
          : praise[key] || phrases.done
        : 'Fini gewinnt diese Runde. Probier es noch einmal!',
    );
    actions.replaceChildren();
    if (won) actions.append(finish());
    actions.append(button('↻ Noch einmal', restart), button('Zurück', leave));
    actions.firstChild.focus({ preventScroll: true });
  }
  function select(x) {
    if (over) return;
    const p = b.cells[x];
    if (versus && p && white(p)) {
      b = { ...b, from: x };
      paint();
      message(moves(b).length ? 'Wähle ein Zielfeld.' : 'Hier ist der Weg zu. Wähle eine andere Figur.');
      return;
    }
    if (b.from == null) {
      message(phrases.touch);
      return;
    }
    if (x === b.from) return;
    if (!moves(b).includes(x)) {
      message(explain(b, x, goal()));
      return;
    }
    if (!allowed(key, b, x)) {
      message(
        key === 'guard'
          ? 'Dort greift der Turm an. Suche ein anderes Feld.'
          : key === 'defend'
            ? 'Von dort schützt dein Turm den Bauern noch nicht.'
            : b.cells[x]
              ? 'Dort kann der Turm zurückschlagen.'
              : 'Versuche einen Bauern zu schlagen.',
      );
      return;
    }
    b = step(b, x);
    turns++;
    hints = false;
    if (versus) {
      replySquares = [];
      if (winner(b, true, key)) {
        end(true);
        return;
      }
      const ai = reply(b, key);
      replySquares = [ai.from, ai.to];
      const took = b.cells[ai.to];
      b = { ...step({ ...b, from: ai.from }, ai.to), from: undefined };
      if (winner(b, false, key)) {
        end(false);
        return;
      }
      message(took ? 'Fini hat geschlagen. Du bist dran!' : 'Fini hat gezogen. Du bist dran!');
    } else if (key === 'guard') {
      if (++index === guardBoards.length) {
        end(true);
        return;
      }
      b = { n: 5, cells: guardBoards[index], from: 22 };
      prompt.textContent = guardLines[index];
      message(prompt.textContent);
    } else if (!goals || goal() === x) {
      if (!goals || ++index === goals.length) {
        end(true);
        return;
      }
      message(phrases.next);
    } else message(phrases.path);
    paint();
  }
  stage.onclick = (e) => {
    const c = e.target.closest('button');
    if (!c) return;
    select(+c.dataset.k);
    if (!over) stage.querySelector('[data-k="' + c.dataset.k + '"]').focus({ preventScroll: true });
  };
  stage.onkeydown = (e) => {
    const d = { ArrowLeft: -1, ArrowRight: 1, ArrowDown: 5, ArrowUp: -5 }[e.key];
    if (!d) return;
    e.preventDefault();
    const x = +e.target.dataset.k;
    if (Math.abs(d) === 1 && Math.floor(x / 5) !== Math.floor((x + d) / 5)) return;
    stage.querySelector('[data-k="' + (x + d) + '"]')?.focus();
  };
  actions.append(
    button('Zurück', leave),
    helpButton(() => {
      hints = true;
      paint();
      message(prompt.textContent);
    }),
    button('↻ Neustart', restart),
  );
  if (key === 'guard') prompt.textContent = guardLines[0];
  if (versus) status.textContent = 'Wähle zuerst eine weiße Figur. Wer nicht ziehen kann, verliert.';
  paint();
  say(prompt.textContent);
}
