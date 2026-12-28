// Movement on training boards, not a legality engine for complete games.
export const pieces = {
  R: [
    'Turm',
    5,
    'Suche die Zinnen oben auf dem Turm.',
    'Der Turm zieht gerade, nach oben, unten oder zur Seite.',
  ],
  N: [
    'Springer',
    3,
    'Der Springer hat einen Pferdekopf.',
    'Zwei Felder gerade und eins zur Seite. Der Springer darf über andere Figuren springen.',
  ],
  P: [
    'Bauer',
    1,
    'Der Bauer ist klein und hat einen runden Kopf.',
    'Bauern ziehen gerade vorwärts und schlagen schräg nach vorn.',
  ],
  B: [
    'Läufer',
    3,
    'Der Läufer hat einen Schlitz in seiner Mütze.',
    'Der Läufer zieht schräg und bleibt auf seiner Feldfarbe.',
  ],
  K: [
    'König',
    null,
    'Der König trägt ein Kreuz.',
    'Der König geht einen Schritt in jede Richtung. Sein Ziel muss sicher sein.',
  ],
  Q: [
    'Dame',
    9,
    'Die Dame trägt eine Krone mit Spitzen.',
    'Die Dame zieht gerade oder schräg, so weit der Weg frei ist.',
  ],
};
export const types = Object.keys(pieces);
export const type = (p) => p.toUpperCase();
export const white = (p) => p === type(p);
export const label = (p) => pieces[type(p)][0];
export const value = (p) => pieces[type(p)][1];
export const describe = (p) => label(p) + (white(p) ? ', weiß' : ', schwarz');
export const range = (n) => Array.from({ length: n }, (_, i) => i);
export const initial = 'rnbqkbnrpppppppp' + '.'.repeat(32) + 'PPPPPPPPRNBQKBNR';
export function moves({ n, cells, from, danger = [] }) {
  const p = cells[from],
    t = type(p),
    dir = white(p) ? -1 : 1,
    goals = [];
  const inside = (x, y) => x >= 0 && y >= 0 && x < n && y < n;
  const x = from % n,
    y = Math.floor(from / n);
  if (t === 'P') {
    const row = y + dir;
    if (!inside(x, row)) return goals;
    const one = from + dir * n;
    if (!cells[one]) {
      goals.push(one);
      if (y === (white(p) ? n - 2 : 1) && inside(x, row + dir) && !cells[one + dir * n])
        goals.push(one + dir * n);
    }
    for (const dx of [-1, 1]) {
      const q = cells[one + dx];
      if (inside(x + dx, row) && q && white(p) !== white(q)) goals.push(one + dx);
    }
    return goals;
  }
  for (const dx of [-2, -1, 0, 1, 2])
    for (const dy of [-2, -1, 0, 1, 2]) {
      if (t === 'N' ? Math.abs(dx * dy) !== 2 : Math.max(Math.abs(dx), Math.abs(dy)) !== 1) continue;
      if ((t === 'R' && dx * dy) || (t === 'B' && !(dx * dy))) continue;
      for (let a = x + dx, b = y + dy; inside(a, b); a += dx, b += dy) {
        const i = b * n + a,
          q = cells[i];
        if ((!q || white(q) !== white(p)) && !danger.includes(i)) goals.push(i);
        if (q || t === 'K' || t === 'N') break;
      }
    }
  return goals;
}
export function step(board, to) {
  const cells = { ...board.cells, [to]: board.cells[board.from] };
  delete cells[board.from];
  return { ...board, cells, from: to };
}
export const same = (a, b) => a.length === b.length && a.every((x) => b.includes(x));
export function valid(q, selection) {
  if (q.kind === 'shop') return selection.reduce((s, p) => s + value(p), 0) === q.amount;
  if (q.kind === 'sort')
    return (
      selection.length === q.options.length &&
      selection.every((p, i) => !i || value(p) >= value(selection[i - 1]))
    );
  if (q.kind === 'route')
    return q.answer.length === selection.length && q.answer.every((s, i) => selection[i] === s);
  return same(q.answer, selection);
}

// Attack maps include defended squares. Pawns only attack one diagonal step.
export function attackers({ n, cells }, to, byWhite) {
  return Object.keys(cells)
    .map(Number)
    .filter((from) => {
      const p = cells[from];
      if (from === to || white(p) !== byWhite) return false;
      if (type(p) === 'P')
        return (
          Math.abs((from % n) - (to % n)) === 1 &&
          Math.floor(to / n) - Math.floor(from / n) === (byWhite ? -1 : 1)
        );
      const open = { ...cells };
      delete open[to];
      return moves({ n, cells: open, from }).includes(to);
    });
}
export function kingSafe(board, to) {
  const next = step(board, to);
  return !attackers(next, to, !white(board.cells[board.from])).length;
}
export function explain(b, to, goal) {
  const p = b.cells[b.from],
    t = type(p);
  if (b.danger?.includes(to)) return 'Hier ist es gefährlich. Suche ein Feld ohne Kreuz.';
  if (b.cells[to] && white(b.cells[to]) === white(p))
    return 'Hier steht schon dein Freund. Wähle ein anderes Feld.';
  if (moves(b).includes(to)) {
    if (t === 'P' && Math.abs(goal - b.from) === 2 * b.n && Math.abs(to - b.from) === b.n)
      return 'Ein Schritt ist erlaubt! Versuche diesmal zwei Felder auf einmal.';
    return 'Das darfst du! Versuche jetzt, das Ziel in einem Zug zu erreichen.';
  }
  const dx = (to % b.n) - (b.from % b.n),
    dy = Math.floor(to / b.n) - Math.floor(b.from / b.n);
  if (t === 'P') {
    if (dy * (white(p) ? -1 : 1) <= 0)
      return white(p) ? 'Weiß zieht hier nach oben.' : 'Schwarz zieht hier nach unten.';
    if (dx && !b.cells[to]) return 'Schräg braucht dein Bauer hier einen Gegner zum Schlagen.';
    if (!dx && b.cells[to]) return 'Geradeaus ist besetzt. Dein Bauer schlägt schräg nach vorn.';
  }
  if (t === 'R' && dx && dy) return 'Das war schräg. Der Turm fährt gerade, wie auf Schienen.';
  if (t === 'B' && Math.abs(dx) !== Math.abs(dy))
    return 'Der Läufer zieht schräg und bleibt auf seiner Farbe.';
  if ('RBQ'.includes(t) && (!dx || !dy || Math.abs(dx) === Math.abs(dy)))
    return 'Der Weg ist versperrt. Du darfst nicht über die Figur springen.';
  return pieces[t][3];
}
