import { numberWords } from './bank.mjs';
export const say = {
  welcome: 'Hallo, ich bin Fini! Komm mit auf unsere Entdeckerreise. Tippe auf den großen Pfeil.',
  listen: 'Hör auf den Anfang.',
  next: 'Prima! Weiter geht’s!',
  yes: 'Das hast du toll gemacht!',
  retry: 'Probier es noch einmal. Ich zeige dir einen Tipp.',
  hint: 'Schau mal hier!',
  peek: 'Tippe auf das Auge und schau genau hin.',
  show: 'Auf den Bildern kannst du etwas entdecken.',
  choose: 'Tippe auf ein Bild und dann auf den grünen Haken.',
  guide: 'Tippe auf die Glühbirne, wenn du Hilfe brauchst.',
  memory: 'Decke zwei Karten auf. Suche immer den großen und den kleinen Buchstaben.',
  box: 'Du hast eine Schatztruhe gefunden. Tippe auf die Truhe!',

  star: 'Hurra! Ein Stern für dein Entdeckerbuch!',
  finish: 'Du hast alle Orte entdeckt! Lass uns noch einmal spielen.',
  again: 'Versuche es noch einmal.',
  help: 'Tippe auf den Lautsprecher, um die Aufgabe noch einmal zu hören.',
  check: 'Tippe zum Schluss auf den grünen Haken.',
  plus: 'Mit Plus legst du etwas dazu. Mit Minus nimmst du etwas weg.',
  tap: 'Tippe auf die Bilder und hör dir die Namen an. Dann wähle mit dem Haken.',
  go: 'Jetzt bist du dran!',
  left: 'Auf den linken Teller kommen',
  trace: 'Folge den Punkten. Beginne beim Stern.',
  more: 'Mach weiter!',
};
export const clipKey = (value) =>
  /^\d+$/.test(value)
    ? numberWords[Number(value)]
    : value.length === 1
      ? 'Zeichen ' + value.toLowerCase().toUpperCase()
      : value;
export function instruction(q) {
  const cue = q.cue ? [clipKey(q.cue)] : [];
  if (q.phoneme) return [say.listen, 'Laut ' + q.phoneme, q.prompt];
  if (q.theme === 'apples' || q.theme === 'ladybug') cue.push(numberWords[q.n]);
  if (q.kind === 'split') cue.push(say.left, numberWords[q.left]);
  if (q.kind === 'trace') cue.push(say.trace);
  if (q.kind === 'count' && q.theme !== 'drum') cue.push(say.plus);
  if (q.pictures && q.theme !== 'noise') cue.push(say.tap);
  if (q.theme === 'flash') return [say.peek, q.prompt];
  if (q.theme === 'memory') return [say.memory];
  return [q.prompt, ...cue];
}
