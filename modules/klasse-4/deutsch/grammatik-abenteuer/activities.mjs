import { station, toggle } from '../../../../core/learning/workshop.mjs';
import { button, el, group } from '../../../../core/learning/ui.mjs';

import { shuffle } from '../../../../core/learning/engine.mjs';
function mark(stage, sentence, show) {
  const words = sentence.split(' '),
    chosen = new Set();
  const read = () => words.filter((_, i) => chosen.has(i)).join(' ');
  const line = group('word-strip');
  words.forEach((word, i) => {
    const b = button(word, () => {
      if (chosen.has(i)) chosen.delete(i);
      else chosen.add(i);
      toggle(b, chosen.has(i));
      show('Markiert: ' + (read() || '–'));
    });
    toggle(b, false);
    line.append(b);
  });
  stage.append(group('notebook', line));
  show('Noch kein Wort markiert');
  return read;
}
function sentence(stage, words, show) {
  let available = shuffle(words);
  if (available.join() === words.join()) available.push(available.shift());
  const line = group('word-strip'),
    bank = group('word-strip');
  const placed = [];
  function paint() {
    function move(word, from, to) {
      return button(word, () => {
        from.splice(from.indexOf(word), 1);
        to.push(word);
        paint();
        (from === available ? line : bank).lastElementChild.focus();
      });
    }
    line.replaceChildren(...placed.map((w) => move(w, placed, available)));
    bank.replaceChildren(...available.map((w) => move(w, available, placed)));
    show(placed.length + ' von ' + words.length + ' Bausteinen gelegt');
  }
  stage.append(group('notebook', el('b', 'Dein Satz'), line), bank);
  paint();
  return () => placed.join(' ');
}
export default [
  station(
    'finden',
    'Satzdetektiv',
    'glieder',
    'Markiere alle passenden Wörter im Satz. Tippe noch einmal, um ein Wort abzuwählen.',
    mark,
    [
      ['liest', 'Finde das Verb.', 'liest', 'Was macht Mia? Sie liest.', 'Mia liest ein Buch'],
      [
        'morgen',
        'Markiere die Zeitangabe.',
        'Am Morgen',
        'Wann singt Ben? Am Morgen.',
        'Am Morgen singt Ben',
      ],
      [
        'kind',
        'Finde das ganze Subjekt.',
        'das kleine Kind',
        'Wer spielt? Das kleine Kind.',
        'Heute spielt das kleine Kind',
      ],
      [
        'ort',
        'Wo spielt das Ganze? Markiere die komplette Ortsangabe.',
        'unter dem Baum',
        'Wo sitzt der Hund? Unter dem Baum.',
        'Der Hund sitzt unter dem Baum',
      ],
      [
        'lied',
        'Finde beide Teile des Prädikats.',
        'haben gesungen',
        'Die Zeitform Perfekt besteht hier aus haben und gesungen.',
        'Wir haben gestern ein Lied gesungen',
      ],
      [
        'apfel',
        'Markiere das ganze Akkusativobjekt.',
        'Den roten Apfel',
        'Wen oder was isst der Junge? Den roten Apfel.',
        'Den roten Apfel isst der Junge',
      ],
    ],
  ),
  station(
    'satzbau',
    'Satzbaukasten',
    'glieder',
    'Tippe die Bausteine in der richtigen Reihenfolge an. Tippe oben auf einen Baustein, um ihn zurückzulegen.',
    sentence,
    [
      ['hund', 'Beginne mit „Der Hund“.', ['Der Hund', 'schläft', 'im Korb.']],
      ['garten', 'Beginne mit dem Ort.', ['Im Garten', 'singt', 'eine Amsel.']],
      ['ball', 'Beginne mit der Zeitangabe.', ['Heute', 'spielt', 'Tim', 'Ball.']],
      ['frage', 'Bilde eine Frage mit „Wann“.', ['Wann', 'kommt', 'dein Zug', 'an?']],
      ['rad', 'Beginne mit „Gestern“ und bilde das Perfekt.', ['Gestern', 'ist', 'Lina', 'Rad', 'gefahren.']],
      [
        'morgen',
        'Beginne mit „Morgen“ und lege den letzten Teil des Verbs ans Ende.',
        ['Morgen', 'holt', 'Leo', 'mich', 'ab.'],
      ],
    ].map(([key, prompt, words]) => [
      key,
      prompt,
      words.join(' '),
      'Hier steht der erste Verbteil an zweiter Stelle. Die Wortgruppen bleiben zusammen.',
      words,
    ]),
  ),
];
