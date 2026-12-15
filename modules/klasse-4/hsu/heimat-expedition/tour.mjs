import { button, el, group } from '../../../../core/learning/ui.mjs';
import { session, select } from '../../../../core/learning/engine.mjs';
import { stations, groups, rounds, extra, stops, secret } from './journey.mjs';
import { play, illustration, factReview, answerText } from './boards.mjs';
import { silence, songs } from './anthems.mjs';
import { scene } from './postcards.mjs';

export const paperTitles = { probeBY: 'A · Bayern', probeDE: 'B · Deutschland', mix: 'C · Spielprobe' };
const quick = {
  bezirke: 'Regierungssitze',
  laender: 'Landeshauptstädte',
  nachbarn: 'Nachbarländer',
  orte: 'Sehenswürdigkeiten',
};
const tile = (name, caption, pic, open) => {
  const b = button('', open, 'trip-tile');
  b.innerHTML = scene(pic);
  b.append(el('strong', name), el('span', caption));
  return b;
};
export function examPicker(start) {
  const section = el('section', undefined, 'trip-papers');
  section.append(
    el('h2', 'Deutschland & Bayern'),
    el(
      'p',
      'Je 20 Aufgaben. In A und B geht es mit fünf Kartenaufgaben los. C mischt die Spiele der Entdeckertour.',
    ),
  );
  const row = group('trip-list');
  for (const [key, name] of Object.entries(paperTitles)) {
    const b = tile(
      name,
      'Probe starten →',
      { probeBY: 'schloss', probeDE: 'tor', mix: 'detektiv' }[key],
      () => start(session(rounds[key], true)),
    );
    b.dataset.paper = key;
    row.append(b);
  }
  const print = el('details');
  print.append(el('summary', 'Übungsproben ausdrucken (PDF)'));
  for (const [name, file] of [
    ['Probe A und B', 'Proben'],
    ['Lösungen mit Erklärungen', 'Loesungen'],
  ]) {
    const link = el('a', name);
    link.href = 'HSU-' + file + '.pdf';
    link.target = '_blank';
    link.rel = 'noopener';
    print.append(link);
  }
  section.append(row, print);
  return section;
}
export function banner(launch) {
  const b = button('', launch, 'trip-banner');
  b.innerHTML =
    scene('schloss') +
    '<span><small>DEUTSCHLAND & BAYERN</small><strong>Auf zur Entdeckertour!</strong>10 Stationen und 3 Proben →</span>';
  return b;
}
// No form data or personal notes are stored. Children can give answers aloud.
function warmup() {
  const panel = el('details', undefined, 'trip-intro');
  panel.append(
    el('summary', 'Zum Einstieg · Was weißt du schon?'),
    el(
      'p',
      'Denke an Bayern oder ganz Deutschland. Nenne eigene Beispiele. Öffne dann die Karte für weitere Ideen.',
    ),
  );
  const list = group('trip-list');
  for (const [title, examples] of [
    ['Essen und Trinken', 'Eine Breze aus Bayern oder Brot aus Roggen.'],
    ['Orte und Sehenswürdigkeiten', 'Nürnberg mit der Kaiserburg oder Berlin mit dem Brandenburger Tor.'],
    ['Tiere und Pflanzen', 'Edelweiß und Murmeltiere in den Alpen oder Seehunde an der Nordsee.'],
    ['Produkte', 'Käse aus dem Allgäu oder Kuckucksuhren aus dem Schwarzwald.'],
    ['Landschaften', 'Fränkisches Seenland, Bayerischer Wald oder Wattenmeer.'],
    ['Bräuche und Sprache', 'Kirchweih in Franken, Oktoberfest in München und viele Dialekte.'],
    ['Sport und Freizeit', 'Auf der Altmühl paddeln oder in den Alpen wandern.'],
    ['Bekannte Personen', 'König Ludwig II. von Bayern oder der Dichter Hoffmann von Fallersleben.'],
  ]) {
    const b = button(title, () => {
      b.textContent = b.textContent === title ? examples : title;
    });
    list.append(b);
  }
  panel.append(list);
  return panel;
}
export function tour(main, stats, start) {
  function top() {
    silence();
    window.scrollTo(0, 0);
    main.replaceChildren(
      el('div', 'Deutschland & Bayern', 'eyebrow'),
      el('h1', 'Deine Entdeckertour'),
      el('p', 'Wo geht es heute hin? Wähle eine Station zum Ausprobieren oder starte eine Probe.'),
    );
    const cards = group('trip-list');
    for (const [key, [title, hint, pic]] of Object.entries(stations)) {
      const tasks = extra.filter((q) => q.c === key);
      const b = tile(title, hint, pic, () => visit(key));
      b.dataset.station = key;
      b.append(
        el(
          'small',
          tasks.filter((q) => stats.seen[q.id] && !stats.wrong[q.id]).length +
            ' / ' +
            tasks.length +
            ' sicher',
        ),
      );
      cards.append(b);
    }
    const row = group('trip-keys');
    for (const [key, list] of Object.entries(groups)) {
      const b = button(quick[key] + ' · ' + list.length, () => start(session(list)));
      b.dataset.round = key;
      row.append(b);
    }
    main.append(warmup(), cards, el('h2', 'Kurz üben'), row, examPicker(start));
  }
  function visit(key) {
    window.scrollTo(0, 0);
    const [title] = stations[key];
    const list = extra.filter((q) => q.c === key);
    // Start each station with the interactive tasks, retain the knowledge cards below.
    const tasks = list.filter((q) => q.board).concat(list.filter((q) => !q.board));
    const panel = group('trip-preview');
    const back = button('← Alle Stationen', top, 'secondary');
    const bar = group('trip-keys');
    const run = button('Alle Aufgaben starten', () => start(session(tasks)), 'primary');
    run.dataset.guided = key;
    bar.append(
      run,
      button('5 passende Aufgaben', () => start(session(select(tasks, 5, stats), false, 'auto')), 'gold'),
    );
    const code = el('div', undefined, 'trip-code');
    const found = new Set();
    function updateCode() {
      code.textContent =
        'Lösungswort · ' + list.map((q) => (found.has(q.id) ? q.board.letter : '_')).join(' ');
    }
    const points = button(
      'Mit Punkten ↓',
      () => {
        run.focus({ preventScroll: true });
        modes.scrollIntoView({ block: 'center' });
      },
      'secondary',
    );
    const header = group('trip-head', group('row between', back, points), el('h1', title));
    const modes = group('trip-modes', el('b', 'Mit Punkten üben'), bar);
    main.replaceChildren(header, panel, modes);
    if (key === 'detektiv') {
      updateCode();
      code.setAttribute('role', 'status');
      modes.append(
        el('p', 'Gesammelte Buchstaben aus Runden mit Punkten'),
        el(
          'b',
          list.map((q) => (stats.seen[q.id] && !stats.wrong[q.id] ? q.board.letter : '_')).join(' '),
          'trip-code',
        ),
      );
    }
    if (key === 'berlin') {
      const strip = group('trip-route');
      for (const [i, [pic, name, , text]] of stops.slice(0, 5).entries()) {
        const b = tile(i + 1 + ' · ' + name, 'Station besuchen', pic, () => {
          note.textContent = text;
          draw(i);
          panel.querySelector('h2').before(el('p', text, 'subtle'));
        });
        strip.append(b);
      }
      const note = el('p', 'Wähle ein Ziel für deinen Rundgang in Berlin.', 'subtle');
      note.setAttribute('role', 'status');
      const route = el('details');
      route.append(el('summary', 'Fünf Ziele in Berlin erkunden'), strip, note);
      panel.after(route);
    }
    if (key === 'musik') {
      const info = el('details');
      info.append(el('summary', 'Beide Strophen zum Mitsingen'));
      for (const s of Object.values(songs))
        info.append(el('h3', s.title), el('p', s.text), el('p', s.credit, 'small'));
      panel.after(info);
    }
    function draw(i, focus = true) {
      silence();
      const q = tasks[i];
      const prev = button('← Zurück', () => draw((i + tasks.length - 1) % tasks.length));
      const next = button('Weiter →', () => draw((i + 1) % tasks.length));
      const box = el('div', undefined, 'trip-play');
      const heading = el('h2', q.q);
      const position = el('b', i + 1 + ' von ' + tasks.length);
      const navigation = group('row between trip-steps', prev, next);
      const intro = group('row between', el('span', 'Frei üben · ohne Punkte', 'eyebrow'), position);
      panel.replaceChildren(intro);
      if (key === 'detektiv') panel.append(code, el('p', 'Löse beide Fragen für einen Buchstaben.'));
      panel.append(heading, box, navigation);
      function focusTask() {
        heading.tabIndex = -1;
        heading.focus({ preventScroll: true });
        panel.scrollIntoView({ block: 'start' });
      }
      play(
        box,
        session([q]).items[0],
        (value) => {
          silence();
          const correct = value === q.a;
          const fact = q.board?.type === 'fact';
          let message = correct ? 'Richtig!' : value ? 'Schau noch einmal genau hin.' : 'Lösung';
          if (fact && correct) {
            found.add(q.id);
            updateCode();
            message += ' Dein Buchstabe ist ' + q.board.letter + '.';
            if (found.size === tasks.length) message += ' Du hast das Lösungswort geknackt!';
          }
          const feedback = group('feedback' + (value && !correct ? ' bad' : ''), el('strong', message));
          if (fact) feedback.append(factReview(q, value));
          else {
            if (value && !correct) feedback.append(el('p', 'Deine Wahl: ' + answerText(q, value)));
            feedback.append(el('p', 'Richtig ist: ' + answerText(q, q.a)));
          }
          feedback.append(el('p', q.ex));
          box.replaceChildren(feedback);
          const visual = !fact && illustration(q, true);
          if (visual) box.append(visual);
          box.append(button('Noch einmal', () => draw(i)));
          next.classList.add('primary');
          feedback.tabIndex = -1;
          feedback.focus({ preventScroll: true });
          panel.scrollIntoView({ block: 'start' });
        },
        true,
      );
      if (focus) focusTask();
    }
    draw(0, false);
    header.scrollIntoView({ block: 'start' });
  }
  top();
}
export function codeFor(answers) {
  if (answers.length !== secret.length || !answers.every((x) => x.q.c === 'detektiv')) return null;
  const word = extra
    .filter((q) => q.c === 'detektiv')
    .map((q) => (answers.find((a) => a.q.id === q.id)?.ok ? q.board.letter : '_'))
    .join(' ');
  return el('p', 'Dein Lösungswort · ' + word, 'trip-code');
}
