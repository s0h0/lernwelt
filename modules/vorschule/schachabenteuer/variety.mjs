import { type, label, white, range, moves } from './rules.mjs';
import { shuffle } from '../../../core/learning/engine.mjs';

// A slot always has two difficulty variants. Keep the saved task and its solution
// together even when we change how the child interacts with the position.
export function round(tasks, stats, due, free = false, random = Math.random) {
  const target = stats.learning?.skills[tasks[0].skill]?.level || 1;
  const pool = shuffle(tasks, random);
  if (!free)
    pool.sort(
      (a, b) =>
        (stats.seen[a.id] || 0) - (stats.seen[b.id] || 0) ||
        Math.abs(a.level - target) - Math.abs(b.level - target),
    );
  const selected = range(4).map((s) => (!free && due?.slot === s ? due : pool.find((q) => q.slot === s)));
  if (free) return selected;
  return due ? [due, ...selected.filter((q) => q !== due)] : selected;
}
// Keep the most urgent card first. Skipped reviews remain due for the next round.
export function mixed(pool) {
  const chosen = [];
  while (chosen.length < Math.min(4, pool.length)) {
    const remaining = pool.filter((q) => !chosen.includes(q));
    const different = remaining.filter((q) => !chosen.some((prev) => prev.prompt === q.prompt));
    const candidates = different.length ? different : remaining;
    chosen.push(candidates.find((q) => !chosen.some((prev) => prev.slot === q.slot)) || candidates[0]);
  }
  return chosen;
}
const names = {
  R: 'den Turm',
  P: 'den Bauern',
  B: 'den Läufer',
  K: 'den König',
  N: 'den Springer',
  Q: 'die Dame',
};
const clues = {
  R: 'Erkennst du den Turm an diesen Zinnen?',
  P: 'Wer hat so einen runden Kopf?',
  N: 'Zu wem gehört diese Mähne?',
  B: 'Siehst du den Schlitz in der Mütze? Finde die Figur dazu.',
  K: 'Wer trägt dieses Kreuz?',
  Q: 'Zu wem passt die Krone mit den Spitzen?',
};
const plurals = { R: 'Türme', P: 'Bauern', N: 'Springer', B: 'Läufer', Q: 'Damen', K: 'Könige' };
const skins = ['normal', 'wood', 'friend', 'sign'];
function recognition(q, i) {
  const s = q.slot,
    p = q.answer[0],
    t = type(p);
  const name = names[t];
  const styles = i < 4 ? ['friend', 'normal', 'wood', 'sign'] : ['sign', 'wood', 'shadow', 'friend'];
  return {
    style: styles[s],
    search: s === 1,
    detail: s === 2 ? p : undefined,
    twins: s === 3,
    sample: s === 3 ? (white(p) ? t.toLowerCase() : t) : undefined,
    sampleStyle: s === 3 ? 'wood' : 'normal',
    prompt: [
      i < 4 ? 'Zeig mir ' + name + '!' : 'Erkennst du ' + name + ' als Zeichen?',
      i < 4
        ? 'Auf welchem Feld steht ' + (t === 'Q' ? 'die ' : 'der ') + label(t) + '?'
        : 'Suche ' + name + ' zwischen den Holzfiguren.',
      i < 4 ? clues[t] : 'Welcher Schatten passt zu diesem Ausschnitt?',
      i < 4
        ? 'Tippe auf die Holzfigur. Findest du sie auch in Schwarz?'
        : 'Finde das Paar. Tippe auf die Holzfigur und ihren Zwilling.',
    ][s],
  };
}

function picture(q, i) {
  const s = q.slot,
    t = type(q.answer[0]),
    name = names[t];
  if (q.skill.startsWith('bild.')) return recognition(q, i);
  const style = skins[(s + (i >= 4 ? 1 : 0)) % 4];
  switch (q.skill) {
    case 'schatten':
      return {
        search: s % 2 === 1,
        style: 'shadow',
        sample: s === 2 ? t : null,
        prompt: [
          'Welcher Schatten zeigt ' + name + '?',
          'Finde ' + name + ' auf dem Brett.',
          'Welcher Umriss passt zum Bild?',
          'Suche ' + name + ' zwischen den Schatten.',
        ][s],
      };
    case 'detail':
      return {
        style,
        search: s % 2 === 1,
        prompt: [
          clues[t],
          'Wo siehst du dieses Stück auf dem Brett?',
          'Schau durch die Lupe. Welche Figur ist das?',
          'Entdecke auf dem Brett ' + name + '!',
        ][s],
      };
    case 'krone':
      return {
        style,
        search: s % 2 === 1,
        prompt: [
          'Wer trägt eine Krone mit Spitzen?',
          'Zeig mir die Dame auf dem Brett.',
          'Suche die Figur mit dem Kreuz.',
          'Wo steht der König?',
        ][s],
      };
    case 'holz':
      return {
        search: s % 2 === 1,
        style: 'wood',
        sampleStyle: skins[(s + 2) % 4],
        prompt: [
          'Welche Holzfigur passt zum Bild?',
          'Suche die gleiche Form auf dem Brett.',
          'Findest du ' + name + ' aus Holz?',
          'Auf welchem Feld steht das Gegenstück?',
        ][s],
      };
    case 'paar':
      return {
        style,
        search: s % 2 === 1,
        sampleStyle: skins[(s + 2) % 4],
        prompt: [
          'Finde die gleiche Figur in der anderen Farbe.',
          'Wo steht der Partner auf dem Brett?',
          'Welche Figur sieht genauso aus?',
          'Suche ' + name + ' in der anderen Farbe.',
        ][s],
      };
    case 'alle':
      return {
        style,
        search: s % 2 === 1,
        prompt: [
          'Findest du beide ' + plurals[t] + '?',
          'Zeige ' + name + ' auf dem Brett. Einmal hell, einmal dunkel.',
          'Tippe auf die zwei ' + plurals[t] + '.',
          'Wo stehen die beiden ' + plurals[t] + '?',
        ][s],
      };
  }
}

const setupPrompts = {
  ecken: [
    'Besetze die freie Ecke.',
    'Welcher Turm gehört in die Lücke?',
    'Finde den falschen Gast in der Ecke.',
    'Bringe den Turm nach Hause.',
  ],
  mitte: [
    'Setze die Dame auf ihre Farbe.',
    'Wer fehlt neben der Dame?',
    'Welche Figur steht hier falsch?',
    'Stelle den König neben seine Dame.',
  ],
  wache: [
    'Schließe die Lücken in der Bauernreihe.',
    'Wo fehlen noch zwei Bauern?',
    'Finde die beiden falschen Wächter.',
    'Die Bauern wollen vor ihren Freunden stehen. Hilf ihnen!',
  ],
  gegenseite: [
    'Fülle die Lücken auf beiden Seiten.',
    'Ergänze die beiden Reihen. Achte auf die Farben.',
    'Auf jeder Seite steht eine falsche Figur. Tippe beide an.',
    'Hilf beiden Farben beim Aufstellen.',
  ],
  aufbauen: [
    'Stelle die Türme in alle vier Ecken.',
    'Bringe die Springer zu ihren Türmen.',
    'Wer steht an den Plätzen der Läufer? Tippe die falschen Figuren an.',
    'Ordne die beiden Königspaare.',
  ],
  fehler: [
    'Wer fehlt in den beiden Reihen?',
    'Setze die letzten drei Figuren ein.',
    'Drei Figuren haben sich verirrt. Finde sie.',
    'Repariere die Lücken in der Startstellung.',
  ],
};
function setup(q, i) {
  const s = q.slot;
  const repair = s === 2;
  const prompt =
    i < 4
      ? setupPrompts[q.skill][s]
      : [
          'Baue die fehlenden Figuren auf.',
          'Wer gehört in die freien Felder?',
          q.skill === 'aufbauen'
            ? 'An welchen Plätzen fehlen Bauern? Tippe die Springer in den Bauernreihen an.'
            : 'Finde alle Figuren am falschen Platz.',
          'Mach die Startstellung vollständig.',
        ][s];
  return { prompt, repair, style: skins[s] };
}
function material(q) {
  const s = q.slot,
    style = skins[s];
  switch (q.skill) {
    case 'wert':
      return {
        counter: s % 2 === 1,
        sampleStyle: style,
        prompt: [
          'Wie viel ist diese Figur wert?',
          'Lege so viele Edelsteine wie die Figur wert ist.',
          'Welcher Schatz passt zu dieser Figur?',
          'Zähle den Wert mit Edelsteinen ab.',
        ][s],
      };
    case 'mehr':
      return {
        style,
        search: s === 1 || s === 3,
        prompt: [
          'Welche Figur ist mehr wert?',
          'Wer bringt dir auf diesem Brett mehr Edelsteine?',
          'Zeige den größeren Schatz.',
          'Wo steht die wertvollere Figur?',
        ][s],
      };
    case 'gleich':
      return {
        style,
        search: s % 2 === 1,
        prompt: [
          'Welche zwei Figuren sind gleich viel wert?',
          'Suche zwei mit gleichem Wert auf dem Brett.',
          'Finde das Paar mit je drei Edelsteinen.',
          'Auf welchen zwei Feldern ist der Schatz gleich groß?',
        ][s],
      };
    case 'memory':
      return {
        style,
        faceUp: s % 2 === 0,
        prompt: [
          'Verbinde die hellen Figuren mit ihren dunklen Freunden.',
          'Decke die versteckten Paare auf.',
          'Welche Bilder gehören zusammen? Tippe immer zwei an.',
          'Wer versteckt sich hier? Finde alle Paare.',
        ][s],
      };
    case 'laden':
      return {
        style,
        preset: s === 1,
        prompt:
          q.kind === 'sort'
            ? s === 2
              ? q.prompt
              : 'Wer hat den kleinsten Schatz? Ordne von wenig nach viel.'
            : [
                'Kaufe für ' + q.amount + ' Edelsteine ein.',
                'Ein Bauer steht schon da. Ergänze auf ' + q.amount + ' Edelsteine.',
                'Sammle genau ' + q.amount + ' Punkte mit deinen Figuren.',
                'Fülle die Waage bis ' + q.amount + '.',
              ][s],
      };
  }
}

const directions = {
  'bauer.1': [
    'Ziehe zwei Felder nach vorne.',
    'Nutze den Doppelschritt vom Start.',
    'Wie weit darf der Bauer beim ersten Zug höchstens gehen? Zeige das Ziel.',
    'Ziehe vom Start zwei Felder nach oben.',
  ],
  'bauer.2': [
    'Geradeaus ist besetzt. Schlage den Springer.',
    'Schau schräg nach vorn. Wen kannst du schlagen?',
    'Der Weg ist zu. Schnapp dir das Pferd!',
    'Welchen Gegner kann der Bauer erreichen?',
  ],
  'bauer.3': [
    'Schlage den schwarzen Springer.',
    'Zeige, wie der Bauer schräg schlägt.',
    'Welche Figur kann der Bauer schlagen?',
    'Nimm das Pferd mit deinem Bauern.',
  ],
  'bauer.4': [
    'Schwarz zieht nach unten. Schlage den Springer.',
    'Wo kann der schwarze Bauer schlagen?',
    'Hole das weiße Pferd.',
    'Denk an die Richtung. Wen kann Schwarz schlagen?',
  ],
  schlag: [
    'Schlage den schwarzen Bauern.',
    'Wo landet dein Turm beim Schlagen?',
    'Welche Figur kann der Turm nehmen?',
    'Räume den gegnerischen Bauern aus dem Weg.',
  ],
  sicher: [
    'Finde das sichere Nachbarfeld.',
    'Wohin kann der König gehen? Meide die Kreuze.',
    'Bringe den König mit einem Schritt in Sicherheit.',
    'Nur ein Nachbarfeld ist sicher. Welches?',
  ],
  zaun: [
    'Springe zur Truhe.',
    'Zeige den Sprung zum Schatz.',
    'Hüpfe wie ein Pferd zur Truhe!',
    'Finde das Ziel für deinen Springer.',
  ],
};
function travel(q) {
  const s = q.slot;
  const instructions =
    directions[q.skill] ||
    [
      [
        'Ziehe zur Truhe.',
        'Wie kommst du in einem Zug zum Schatz?',
        'Zeige den Weg zur Truhe.',
        'Erreiche den Schatz in einem Schritt.',
      ],
      [
        'Hole den Schlüssel und dann die Truhe.',
        'Finde den Schlüssel. Danach geht es zum Schatz.',
        'Zwei Züge bis zum Schatz. Sammle zuerst den Schlüssel ein.',
        'Öffne die Truhe mit dem Schlüssel.',
      ],
      [
        'Sammle beide Schlüssel. Dann geht es zur Truhe.',
        'Zwei Schlüssel öffnen den Schatz. Hole einen nach dem anderen.',
        'Folge den Schlüsseln bis zur Truhe.',
        'Erst zwei Schlüssel und dann der Schatz. Schaffst du alle drei Züge?',
      ],
    ][q.answer.length - 1];
  // Keep the original route. Alternate direct movement with a choice of destinations.
  if (q.answer.length === 1 && s % 2 === 1) {
    const [goal] = q.answer;
    const legal = moves(q);
    const wrong = range(q.n * q.n).filter(
      (x) => x !== q.from && !legal.includes(x) && !q.cells[x] && !q.danger?.includes(x),
    );
    const decoy = wrong.find((x) => Math.abs(x - goal) === 1) ?? wrong[0];
    if (decoy != null) {
      const question = q.cells[goal]
        ? ['Welche Truhe bekommst du beim Schlagen?', 'Wo kannst du schlagen und dabei den Schatz holen?']
        : q.skill === 'sicher'
          ? [
              'Welchen Schatz kann der König sicher erreichen?',
              'Wo kann der König die Truhe mit einem Schritt holen?',
            ]
          : [
              'Welche Truhe erreichst du mit einem Zug?',
              'Auf welchem Brett darf die Figur zur Truhe ziehen?',
            ];
      return {
        kind: 'compare',
        options: (s === 1) === (q.level === 1) ? [goal, decoy] : [decoy, goal],
        prompt: question[s === 1 ? 0 : 1],
      };
    }
  }
  return {
    trace: q.answer.length > 1 && s % 2 === 1,
    prompt:
      (q.answer.length > 1 && s % 2 === 1 ? 'Tippe vor jedem Zug auf deine Figur. ' : '') + instructions[s],
  };
}

function destination(q) {
  const s = q.slot;

  const options = q.markers || q.options;
  if (q.answer.length > 1)
    return {
      style: skins[s],
      trace: s % 2 === 1,
      prompt: [
        'Welche zwei Schlüssel erreichst du jeweils in einem Sprung?',
        'Tippe den Springer an. Markiere beide Sprungziele.',
        'Finde zwei passende Schlüssel für das Pferd.',
        'Wähle erst den Springer und dann die zwei erreichbaren Schlüssel.',
      ][s],
    };
  const compare = q.kind === 'compare' ? s % 2 === 0 : s % 2 === 1;
  const prompts = compare
    ? [
        'Auf welchem Brett geht es in einem Zug zur Truhe?',
        'Wähle das Brett mit dem erreichbaren Schatz.',
        'Vergleiche die Wege. Welche Truhe erreichst du sofort?',
        'Wo reicht ein einziger Zug zum Schatz?',
      ]
    : [
        'Welchen Schlüssel erreichst du in einem Zug?',
        'Tippe den Schlüssel an, den du direkt erreichst.',
        'Ein Schlüssel liegt auf deinem Weg. Welcher?',
        'Wo kannst du den Schlüssel sofort holen?',
      ];
  const result = { style: skins[s], prompt: prompts[s] };
  if (q.skill.startsWith('ziel.') && s === 0)
    result.prompt = {
      R: 'Zu welchem Schlüssel zieht der Turm geradeaus oder zur Seite?',
      B: 'Zu welchem Schlüssel führt ein schräger Weg?',
      Q: 'Welchen Schlüssel kann die Dame gerade oder schräg erreichen?',
      K: 'Welcher Schlüssel liegt direkt neben dem König?',
      N: 'Zu welchem Schlüssel kann das Pferd springen?',
    }[q.p];
  if (q.skill === 'wege')
    result.prompt = [
      'Welcher Schlüssel liegt auf einer geraden Linie?',
      'Auf welchem Brett liegt der Schatz schräg?',
      'Folge dem geraden Weg zum Schlüssel.',
      'Finde die Truhe auf einer schrägen Linie.',
    ][s];
  if (q.skill === 'mix' && s === 0) result.prompt = 'Auf welchem Brett liegt der Schatz in Reichweite?';
  if (compare) {
    // Keep potential capture targets visible. The treasure is a marker, not a blocking piece.
    result.kind = 'compare';
    result.options = options;
    result.markers = undefined;
  } else {
    result.kind = 'target';
    result.markers = options;
    result.options = undefined;
  }
  return result;
}
export function variety(q, i) {
  const s = i % 4;
  q.slot = s;
  if (q.kind === 'setup') return setup(q, i);
  if (q.world === 0) return picture(q, i);
  if (q.world === 3) return material(q);
  if (q.kind === 'target' || q.kind === 'compare') return destination(q);
  if (q.kind === 'route') return { ...travel(q), style: skins[s] };
  if (q.kind === 'paint')
    return {
      copy: s % 2 === 1,
      prompt: [
        'Welche Farbe fehlt?',
        'Tippe ein Feld an, das dieselbe Farbe wie die Lücke haben soll.',
        'Hell oder dunkel? Repariere das Muster.',
        'Suche im Brett die passende Farbe für das Fragezeichen.',
      ][s],
    };
  if (q.kind === 'rotate')
    return {
      pickBoard: s % 2 === 1,
      prompt: [
        'Drehe das Brett richtig herum. Passt es schon? Dann drücke den Haken.',
        'Welches Brett liegt richtig?',
        'Prüfe die Ecke rechts unten. Drehe das Brett, wenn es nötig ist.',
        'An welchem Brett kannst du gleich losspielen?',
      ][s],
    };
  if (q.skill === 'wechsel')
    return {
      style: skins[s],
      search: s % 2 === 1,
      prompt: [
        !i ? q.prompt : 'Schwarz ist fertig. Wer zieht jetzt?',
        'Weiß hat gezogen. Wer ist dran?',
        'Nach Schwarz kommt welche Farbe?',
        'Welche Seite zieht nach Weiß?',
      ][s],
    };
  if (q.puzzle)
    return {
      style: skins[s],
      pieceBoards: s % 2 === 1,
      prompt: [
        'Welche Figur erreicht die Truhe in einem Zug?',
        'Auf welchem Brett kommt die Figur schräg zum Ziel?',
        'Wer kann zum Schatz springen?',
        'Auf welchem Brett reicht ein Zug bis zur Truhe?',
      ][s],
    };
  throw Error(q.id);
}
