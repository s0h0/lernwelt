import { lessons, chapters } from './path.mjs';
import { bank, games } from './bank.mjs';
import { review, shuffle, record } from '../../../core/learning/engine.mjs';

export const solved = (stats, lesson) => games.get(lesson.key).filter((q) => stats.seen[q.id]).length;
export const earned = (stats, lesson) => solved(stats, lesson) >= 3;
export const stars = (stats) => lessons.filter((l) => earned(stats, l)).length;
export const complete = (stats, c) => c.lessons.every((l) => earned(stats, l));
export function next(stats) {
  return (
    lessons.find((l) => !earned(stats, l)) ||
    lessons.find((l) => l.key === review(bank, stats)[0]?.skill) ||
    lessons[0]
  );
}
export const level = (stats, key) => stats.learning?.skills[key]?.level || 1;
export function round(stats, lesson) {
  const target = level(stats, lesson.key);
  const due = review(bank, stats)
    .filter((q) => q.skill === lesson.key)
    .slice(0, 1);
  const unseen = (q) => Number(Boolean(stats.seen[q.id]));
  const rest = shuffle(games.get(lesson.key)).filter((q) => q !== due[0]);
  rest.sort((a, b) => unseen(a) - unseen(b) || Math.abs(a.level - target) - Math.abs(b.level - target));
  return [...due, ...rest].slice(0, 4);
}
export function attempt(stats, q, ok) {
  stats.learning ??= { version: 1, skills: {}, reviews: {} };
  stats.learning.skills[q.skill] ??= { level: 1, recent: [] };
  record(stats, q, ok);
}
export const openReviews = (stats) => review(bank, stats).slice(0, 4);
export const rewards = (stats) => chapters.filter((c) => complete(stats, c)).length;
