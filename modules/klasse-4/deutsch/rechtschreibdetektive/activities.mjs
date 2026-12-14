import { station, toggle } from '../../../../core/learning/workshop.mjs';
import { button, el, group } from '../../../../core/learning/ui.mjs';

function repair(stage, [left, parts, right], show) {
  const words = group('repair');
  const state = parts.map((x) => (typeof x === 'string' ? x : x[0]));
  const read = () => state.join('');
  parts.forEach((part, i) => {
    if (typeof part === 'string') {
      words.append(el('span', part));
      return;
    }
    const b = button(part[0], () => {
      state[i] = part[(part.indexOf(state[i]) + 1) % part.length];
      b.textContent = state[i];
      show('Dein Wort: ' + read());
    });
    words.append(b);
  });
  stage.append(group('notebook', el('p', left + ' ___ ' + right), words));
  show('Dein Wort: ' + read());
  return read;
}
function syllables(stage, word, show) {
  const strip = group('syllables');
  const cuts = new Set();
  function read() {
    return Array.from(word)
      .map((ch, i) => ch + (cuts.has(i) ? '-' : ''))
      .join('');
  }
  Array.from(word).forEach((ch, i) => {
    const b = button(ch, () => {
      if (cuts.has(i)) cuts.delete(i);
      else cuts.add(i);
      toggle(b, cuts.has(i));
      show(read());
    });
    b.setAttribute('aria-label', `Nach dem ${i + 1}. Buchstaben ${ch} trennen`);
    if (i === word.length - 1) b.disabled = true;
    else toggle(b, false);
    strip.append(b);
  });
  stage.append(group('notebook', strip));
  show(read());
  return read;
}
export default [
  station(
    'lupe',
    'Fehlerlupe',
    'spuren',
    'Ändere die gelben Wortteile durch Antippen. Achte auch auf Großbuchstaben.',
    repair,
    [
      [
        'ball',
        'Repariere das Wort im Satz.',
        'Ball',
        'Denke an Bälle. Nach dem kurzen a kommt ll.',
        ['Der', ['Ba', ['l', 'll']], 'rollt.'],
      ],
      [
        'maus',
        'Finde den passenden Umlaut.',
        'Mäuse',
        'Maus hat au. Daraus wird in der Mehrzahl äu.',
        ['Zwei', ['M', ['eu', 'äu'], 'se'], 'piepsen.'],
      ],
      [
        'fluss',
        'Untersuche Anfang und Ende des Wortes.',
        'Fluss',
        'Das Nomen beginnt groß. Nach dem kurzen u steht ss.',
        ['Der', [['f', 'F'], 'lu', ['ß', 'ss']], 'ist tief.'],
      ],
      [
        'bruecke',
        'Prüfe das Nomen und den k-Laut.',
        'Brücke',
        'Nach dem kurzen ü steht hier ck. Nomen beginnen groß.',
        ['Die', [['b', 'B'], 'rü', ['k', 'ck'], 'e'], 'führt über den Bach.'],
      ],
      [
        'strasse',
        'Achte auf das lange a und den Wortanfang.',
        'Straße',
        'Nach dem langen a steht hier ß. Straße ist ein Nomen.',
        ['Diese', [['s', 'S'], 'tra', ['ss', 'ß'], 'e'], 'ist gesperrt.'],
      ],
    ],
  ),
  station(
    'silben',
    'Silbenklatschen',
    'kurz',
    'Sprich das Wort langsam. Tippe auf den letzten Buchstaben jeder Silbe außer der letzten. Erneutes Tippen entfernt den Strich.',
    syllables,
    ['Son-ne', 'Was-ser', 'Kis-sen', 'Tel-ler', 'Mut-ter', 'Som-mer-son-ne'].map((answer) => {
      const word = answer.replaceAll('-', '');
      return [
        word,
        'Wo trennst du „' + word + '“?',
        answer,
        'Bei einem doppelten Mitlaut steht ein Buchstabe am Ende der ersten und einer am Anfang der nächsten Silbe.',
        word,
      ];
    }),
  ),
];
