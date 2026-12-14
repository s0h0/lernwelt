// Print a dictionary of the exact bundled teaching prompts for offline generation.
import { bank, symbols, alphabet, numberWords } from '../modules/vorschule/entdeckerreise/bank.mjs';
import { say, clipKey, instruction } from '../modules/vorschule/entdeckerreise/speech.mjs';
import { chapters, lessons } from '../modules/vorschule/entdeckerreise/path.mjs';
const phrases = [
  ...Object.values(say),
  ...numberWords,
  ...Object.keys(symbols),
  ...chapters.map((c) => c.title),
  ...lessons.map((l) => l.name),
  ...[...bank.values()].flatMap(instruction),
];
const lines = Object.fromEntries(phrases.map((text) => [text, text]));
const names =
  'Ah Beh Zeh Deh Eh Eff Geh Ha Ih Jott Ka Ell Emm Enn Oh Peh Kuh Err Ess Teh Uh Fau Weh Iks Ypsilon Zett Äh Öh Üh Eszett'.split(
    ' ',
  );
[...alphabet, 'ß'].forEach((letter, i) => (lines[clipKey(letter)] = names[i]));
for (const [letter, ipa] of Object.entries({ M: 'm', N: 'n', L: 'l', F: 'f', W: 'v', H: 'h' }))
  lines['Laut ' + letter] = '[[' + ipa.repeat(5) + '.]]';
console.log(JSON.stringify(lines));
