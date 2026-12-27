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
