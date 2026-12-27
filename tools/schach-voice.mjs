import { bank, intro, worlds, lessons } from '../modules/vorschule/schachabenteuer/bank.mjs';
import { pieces } from '../modules/vorschule/schachabenteuer/rules.mjs';
import { phrases } from '../modules/vorschule/schachabenteuer/audio.mjs';
const lines = [
  ...Object.values(phrases),
  ...worlds.flat(),
  ...lessons.map((l) => l.title),
  ...Object.values(pieces)
    .flat()
    .filter((x) => typeof x === 'string'),
  ...[...bank.values(), ...intro].flatMap((q) => [q.prompt, q.hint]),
];
console.log(JSON.stringify(Object.fromEntries(lines.map((t) => [t, t.replace(' · ', '. ')]))));
