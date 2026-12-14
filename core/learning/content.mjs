import { bank } from './engine.mjs';
export function topic(id, title, source, cards, rows, tag = 'Lehrplanbezug') {
  const questions = rows
    .trim()
    .split('\n')
    .map((line) => {
      const [key, level, prompt, answer, b, c, explanation, kind = 'choice', label = tag] = line
        .trim()
        .split('|');
      return {
        id: id + '.' + key,
        skill: id,
        source,
        tag: label,
        level: Number(level),
        prompt,
        answer,
        options: [answer, b, c],
        explanation,
        kind,
      };
    });
  return {
    id,
    title,
    source,
    tag,
    cards: cards
      .trim()
      .split('\n')
      .map((x) => x.trim().split('|')),
    questions,
  };
}
export function defineModule(id, topics, exams = ['Grundlagen', 'Knobelprobe']) {
  const index = bank(topics.flatMap((t) => t.questions));
  if (
    new Set(topics.map((t) => t.id)).size !== topics.length ||
    topics.some((t) => !t.cards.length || t.cards.some((c) => c.length !== 2 || !c.every(Boolean)))
  )
    throw Error('Lernkarten oder Themen prüfen');
  return { id, topics, index, exams };
}
