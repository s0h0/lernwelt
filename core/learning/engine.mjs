// Pure learning rules. Callers own storage, time, randomness and presentation.
export function shuffle(items, random = Math.random) {
  const out = items.slice();
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}
export function accepts(q, value) {
  const input = String(value).trim().normalize('NFC');
  if (!input) return false;
  if (q.kind === 'number') {
    const decimal = /^-?\d+(?:[.,]\d+)?$/;
    return decimal.test(input) && Number(input.replace(',', '.')) === Number(q.answer.replace(',', '.'));
  }
  if (q.kind === 'word') return input.toLocaleLowerCase('de') === q.answer.toLocaleLowerCase('de');
  return input === q.answer.normalize('NFC');
}
export function bank(questions) {
  const index = new Map();
  for (const q of questions) {
    if (
      ![q.id, q.skill, q.prompt, q.answer, q.explanation, q.source].every(
        (x) => typeof x === 'string' && x.trim(),
      ) ||
      !/^[a-z][\w.-]*$/i.test(q.skill) ||
      q.id.length > 300 ||
      Object.hasOwn(Object.prototype, q.id) ||
      Object.hasOwn(Object.prototype, q.skill) ||
      q.skill.length > 101 ||
      index.has(q.id) ||
      !['Lehrplanbezug', 'Vertiefung', 'Zusatzwissen'].includes(q.tag) ||
      ![1, 2, 3].includes(q.level) ||
      !['number', 'word', 'exact', 'choice'].includes(q.kind) ||
      !Array.isArray(q.options) ||
      q.options.some((x) => typeof x !== 'string' || !x.trim()) ||
      new Set(q.options).size !== q.options.length ||
      !q.options.includes(q.answer) ||
      q.options.filter((x) => accepts(q, x)).length !== 1 ||
      q.options.length < 2
    )
      throw Error('Ungültige Aufgabe: ' + q.id);
    index.set(q.id, q);
  }
  if (!index.size) throw Error('Aufgaben fehlen');
  return index;
}
const intervals = [1, 3, 7, 14, 30];
export const difficulty = (stats, skill) => stats.learning?.skills[skill]?.level ?? 2;
export function record(stats, q, ok, now = Date.now()) {
  stats.total++;
  if (ok) {
    stats.correct++;
    stats.xp += 10;
    stats.seen[q.id] = (stats.seen[q.id] || 0) + 1;
    delete stats.wrong[q.id];
  } else stats.wrong[q.id] = (stats.wrong[q.id] || 0) + 1;
  const learning = (stats.learning ??= { version: 1, skills: {}, reviews: {} });
  const skill = (learning.skills[q.skill] ??= { level: 2, recent: [] });
  skill.recent.push(ok);
  if (skill.recent.length === 5) {
    const n = skill.recent.filter(Boolean).length;
    skill.level = Math.max(1, Math.min(3, skill.level + (n >= 4 ? 1 : n <= 2 ? -1 : 0)));
    skill.recent = [];
  }
  const step = ok ? Math.min(intervals.length, (learning.reviews[q.id]?.step || 0) + 1) : 0;
  learning.reviews[q.id] = { step, due: now + (step ? intervals[step - 1] * 86400000 : 0) };
}
export function review(index, stats, errorsOnly = false, now = Date.now()) {
  const reviews = stats.learning?.reviews || {};
  const errors = Object.keys(stats.wrong);
  const due = errorsOnly
    ? []
    : Object.keys(reviews)
        .filter((id) => !stats.wrong[id] && reviews[id].due <= now)
        .sort((a, b) => reviews[a].due - reviews[b].due);
  return [...errors, ...due].map((id) => index.get(id)).filter(Boolean);
}
// Draw across skills first. Prefer unused families within the requested level.
export function select(items, count, stats, level = 0, offset = 0) {
  const groups = new Map();
  for (const q of shuffle(items)) {
    if (!groups.has(q.skill)) groups.set(q.skill, []);
    groups.get(q.skill).push(q);
  }
  const pools = [...groups.values()];
  const chosen = [],
    used = new Set();
  if (!pools.length) return [];
  for (let i = 0; i < Math.min(count, items.length); i++) {
    const j = (i + offset) % pools.length;
    const pool = pools[j];
    const target = level || difficulty(stats, pool[0].skill);
    const rank = (q) => Math.abs(target - q.level) * 10 + Number(used.has(q.family || q.id));
    pool.sort((a, b) => rank(a) - rank(b));
    const q = pool.shift();
    used.add(q.family || q.id);
    chosen.push(q);
    if (!pool.length) pools.splice(j, 1);
  }
  return shuffle(chosen);
}
export function session(items, exam = false, mode = 'mix') {
  if (!items.length) throw Error('Keine passenden Aufgaben');
  return {
    items: items.map((q) => ({ ...q, options: shuffle(q.options) })),
    exam,
    d: mode,
    i: 0,
    answers: [],
    locked: false,
    done: false,
    streak: 0,
    best: 0,
  };
}
export function answer(s, value, ok, stats) {
  if (s.locked || s.done) return false;
  const q = s.items[s.i];
  s.answers.push({ q, value, ok });
  s.locked = true;
  s.streak = ok ? s.streak + 1 : 0;
  s.best = Math.max(s.best, s.streak);
  if (!s.exam) {
    record(stats, q, ok);
    stats.best = Math.max(stats.best, s.best);
  }
  return true;
}
export function advance(s, stats, date = new Date()) {
  if (!s.locked || s.done) return false;
  s.i++;
  s.locked = false;
  if (s.i === s.items.length) {
    s.done = true;
    if (s.exam) {
      for (const a of s.answers) record(stats, a.q, a.ok, date.getTime());
      stats.exams.push({
        date: date.toLocaleDateString('de-DE'),
        correct: s.answers.filter((a) => a.ok).length,
        total: s.items.length,
      });
    }
  }
  return true;
}
export function pairs(items) {
  const chosen = new Map();
  for (const q of shuffle(items)) {
    if (!chosen.has(q.answer)) chosen.set(q.answer, q);
    if (chosen.size === 6) break;
  }
  const left = [...chosen.values()];
  return { left, right: shuffle(left), matched: [], tries: 0, picked: null, side: null };
}
export function pickPair(game, id, side) {
  if (game.matched.includes(id)) return;
  if (game.picked === null || game.side === side) {
    game.picked = id;
    game.side = side;
    return;
  }
  game.tries++;
  const key = side === 0 ? id : game.picked;
  const ok = game.picked === id;
  game.picked = null;
  game.side = null;
  if (ok) game.matched.push(key);
  return { key, ok, done: game.matched.length === game.left.length };
}
