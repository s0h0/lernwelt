import { chapters, chapterOf, opening, training, count, medal, nextStep } from './journey.mjs';
import { arena, games } from './arena.mjs';
import { round, mixed } from './variety.mjs';
import { el, button, group } from '../../../core/learning/ui.mjs';
import { shuffle, review, record } from '../../../core/learning/engine.mjs';
import { lessons, intro, bank, id } from './bank.mjs';
import { types, pieces, label, value } from './rules.mjs';
import { piece, landscape } from './art.mjs';
import { activity, sandbox } from './games.mjs';
import { phrases, say, enabled, stop, toggle } from './audio.mjs';
const main = document.querySelector('main'),
  nav = document.querySelector('nav'),
  LW = globalThis.Lernwelt,
  profile = LW.active(),
  stats = LW.stats(id, profile.id);
const $ = (s) => document.querySelector(s);
const fox = '<img class="fox" src="fox.svg" alt="Fini">';
const solved = (l) => count(l, stats);
const earned = (l) => medal(l, stats) > 0;
const due = () => review(bank, stats);
const progress = (stats.chess ??= { started: false, assisted: 0, wins: [] });
const medals = ['', '🥉 Bronze', '🥈 Silber', '🥇 Gold'];
function helpButton(fn) {
  const b = button('💡', fn, 'help');
  b.setAttribute('aria-label', 'Hilfe');
  b.title = 'Hilfe';
  return b;
}
function saveProgress() {
  LW.save(id, profile.id, stats);
  refresh();
}
let repeat = () => say(phrases.welcome),
  redraw = () => {};
function refresh() {
  $('#player').textContent = profile.avatar + ' ' + profile.name + ' · ⭐ ' + lessons.filter(earned).length;
  $('#warning').textContent = LW.status().warning || '';
  $('#warning').hidden = !$('#warning').textContent;
}
function html(tag, cls, s) {
  const e = el(tag, undefined, cls);
  e.innerHTML = s;
  return e;
}
function card(cls, s, fn) {
  const b = button('', fn, cls);
  b.innerHTML = s;
  return b;
}
function page(tab, title, lines = []) {
  stop();
  refresh();
  redraw = () => {};
  repeat = () => say(...lines);
  if (lines.length) repeat();
  nav.replaceChildren(
    ...[
      ['🗺️ Reise', home],
      ['📖 Album', album],
      ['🎲 Frei spielen', () => worldsPage(true)],
      ['🔄 Üben', practice],
      ['⚙ Eltern', parents],
    ].map(([s, fn], i) => {
      const btn = button(s, () => fn());
      if (i === tab) btn.setAttribute('aria-current', 'page');
      return btn;
    }),
  );
  const h = el('h1', title);
  h.tabIndex = -1;
  main.replaceChildren(h);
  h.focus({ preventScroll: true });
  window.scrollTo(0, 0);
}
$('#sound').onclick = () => {
  toggle();
  $('#sound').textContent = enabled ? '🔊' : '🔇';
  $('#sound').setAttribute('aria-pressed', String(enabled));
  if (enabled) repeat();
  redraw();
};
window.addEventListener('pagehide', stop);
function home() {
  worldsPage(false);
}
function continueButton() {
  const step = nextStep(stats);
  if (!step) return button('👑 Meine Urkunde', diploma, 'go');
  if (step.opening) return button('▶ Mein Abenteuer starten', startAdventure, 'go');
  if (step.game)
    return button('▶ ' + games[step.game][0], () => challenge(step.game, step.chapter, false), 'go');
  return button((step.challenge ? '🏅 ' : '▶ ') + step.lesson.title, () => begin(step.lesson, false), 'go');
}
function startAdventure() {
  page(0, 'Hallo, kleiner Turm!', [pieces.R[2], pieces.R[3]]);
  main.append(
    group(
      'family',
      html('div', 'demo', piece('R', 'friend')),
      el('p', pieces.R[3]),
      button('▶ Los geht’s', () => play(opening, false, home, false, null, true), 'go'),
    ),
  );
}
function worldsPage(free) {
  page(free ? 2 : 0, free ? 'Frei spielen' : 'Mein erstes Schachabenteuer', free ? [phrases.free] : []);
  const copy = group(
    'copy',
    el('b', free ? 'Ohne Punkte und Sterne' : 'Mit Fini durch acht Welten'),
    el('p', free ? 'Entdecke alle Spiele und Übungen.' : 'Erkunde das Brett und baue dein eigenes Schloss!'),
  );
  if (free) copy.append(button('♟ Freies Brett', () => album('R', true), 'go'));
  else copy.append(continueButton(), button('🏰 Mein Schloss', castle, 'plain'));
  main.append(group('hero', html('div', 'host', fox), copy));
  if (free) main.append(button('🏰 Turm-Abenteuer · Proberunde', preview, 'plain'));
  const grid = group('worlds');
  for (const c of chapters) {
    const n = c.lessons.filter(earned).length;
    grid.append(
      card(
        'world',
        landscape(c.art) +
          '<span class="number">' +
          (c.i + 1) +
          '</span><strong>' +
          c.name +
          '<small>' +
          (free ? '▶' : '⭐ ' + n + '/' + c.lessons.length) +
          '</small></strong><span>' +
          c.desc +
          '</span>' +
          (!free && c.games.every((k) => progress.wins.includes(k))
            ? '<span class="flag">' + c.icon + '</span>'
            : ''),
        () => map(c, free),
      ),
    );
  }
  main.append(grid);
}
function map(c, free = false) {
  page(free ? 2 : 0, c.name, [c.name, free ? phrases.free : c.desc]);
  const step = nextStep(stats);
  const first = c.lessons.find((l) => !earned(l) && !training.includes(l.key)) || c.lessons[0];
  const start =
    !free && (step?.chapter === c || (step?.opening && c.i === 0))
      ? continueButton()
      : button('▶ ' + first.title, () => begin(first, free), 'go');
  main.append(
    group(
      'bar',
      button('‹ Alle Welten', () => worldsPage(free)),
      button('🔊 Anhören', () => repeat()),
    ),
    group(
      'map',
      html('div', 'banner', landscape(c.art)),
      group(
        'copy',
        el('h2', c.desc),
        el('p', free ? 'Spiele ohne Wertung.' : 'Entdecke, übe und spiele mit Fini.'),
        start,
      ),
    ),
  );
  const path = group('path'),
    extra = group('path');
  for (const l of c.lessons) {
    const box = training.includes(l.key) ? extra : path;
    box.append(
      card(
        'station' + (!free && earned(l) ? ' won' : ''),
        piece(l.p) +
          '<span>' +
          l.title +
          '</span><small>' +
          (free ? '▶' : medals[medal(l, stats)] || solved(l) + '/3') +
          '</small>',
        () => begin(l, free),
      ),
    );
  }
  main.append(path);
  const gamesBox = group('family', el('h2', c.icon + ' Spielen mit Fini'));
  for (const key of c.games)
    gamesBox.append(
      button(
        (!free && progress.wins.includes(key) ? '🏅 ' : '▶ ') + games[key][0],
        () => challenge(key, c, free),
        'go',
      ),
    );
  main.append(gamesBox);
  if (extra.children.length) main.append(el('h2', 'Mehr zum Üben'), extra);
  const family = group(
    'family',
    el('h2', '🏡 Zusammen am echten Brett'),
    button('🔊 ' + c.family, () => say(c.family)),
  );
  const answers = [
    'Vor einem eigenen Bauern muss der Turm anhalten. Einen Gegner darf er schlagen.',
    'Der Turm zieht gerade, der Läufer schräg.',
    'Alle freien Felder auf der Linie und Reihe des Turms bis zur ersten Figur sind gefährlich.',
    'Zwei Felder gerade, eines zur Seite. Dazwischen darf etwas stehen.',
    'Bauern ziehen geradeaus und schlagen schräg nach vorn.',
    'Ein Turm ist ungefähr fünf Bauern wert.',
    'Ecken für die Türme, dann Springer und Läufer. Die Dame steht auf ihrer Farbe.',
    'Weiß beginnt. Danach wechselt ihr euch ab.',
  ];
  family.append(
    button('Karte umdrehen', () =>
      family.replaceChildren(
        el('p', answers[c.i]),
        button('↻ Zurück', () => map(c, free)),
      ),
    ),
  );
  main.append(family);
}
function challenge(key, c, free) {
  page(free ? 2 : 0, games[key][0]);
  const leave = () => map(c, free);
  arena(
    main,
    key,
    leave,
    () => {
      if (free) return button('Zur Karte', leave, 'go');
      if (!progress.wins.includes(key)) {
        progress.wins.push(key);
        saveProgress();
      }
      main.append(
        el(
          'p',
          c.games.every((k) => progress.wins.includes(k))
            ? c.icon + ' ' + c.reward + ' für dein Schloss!'
            : 'Ein Spiel geschafft!',
          'prizeNote',
        ),
      );
      if (!nextStep(stats)) return button('👑 Meine Urkunde', diploma, 'go');
      return continueButton();
    },
    helpButton,
  );
}
function castle() {
  page(0, 'Mein Schloss');
  const won = chapters.filter((c) => c.games.every((k) => progress.wins.includes(k)));
  const stage = html('div', 'castle', landscape(won.length > 5 ? 5 : won.length > 2 ? 0 : 2));
  const awards = group('awards');
  for (const c of chapters)
    awards.append(button(won.includes(c) ? c.icon + ' ' + c.reward : '🔒 ' + c.name, () => map(c)));
  main.append(
    stage,
    el('h2', won.length + ' von 8 Schätzen'),
    awards,
    continueButton(),
    button('Zurück', home),
  );
}
function diploma() {
  page(0, 'Schachfest', ['Du hast die Schachkrone gewonnen!']);
  const certificate = group(
    'certificate',
    el('div', '♜  ♞  👑  ♝  ♛', 'crown'),
    el('h2', 'Schachurkunde'),
    el('p', 'Für'),
    el('strong', profile.id === 'guest' ? '________________' : profile.name),
    el('p', 'Alle acht Welten erkundet, knifflige Aufgaben gelöst und gegen Fini gespielt.'),
    el(
      'p',
      '🏆 ' + progress.wins.length + ' Spiele gewonnen · ⭐ ' + lessons.filter(earned).length + ' Lektionen',
    ),
    html('div', 'seal', fox),
    el('p', 'Fini · Mein erstes Schachabenteuer'),
  );
  main.append(
    certificate,
    button('Urkunde drucken', () => window.print(), 'go'),
    button('Mein Schloss', castle),
    button('Weiter üben', practice),
    button('Alle Welten', home),
  );
}
function album(p = 'R', free = false) {
  page(1, 'Figurenalbum', [label(p), pieces[p][2], pieces[p][3]]);
  const cards = group('album');
  for (const t of types)
    cards.append(
      card(
        t === p ? 'selected' : '',
        piece(t) + label(t) + (earned(lessons.find((l) => l.key === 'bild.' + t)) ? ' ⭐' : ''),
        () => album(t, free),
      ),
    );
  const panel = group(
    'family',
    html('div', 'duo', piece(p, 'friend') + piece(p.toLowerCase(), 'friend')),
    el('h2', label(p) + (value(p) ? ' · ' + value(p) + ' 💎' : ' · unersetzlich')),
    el('p', pieces[p][2]),
    el('p', pieces[p][3]),
    button('🔊 Anhören', () => repeat()),
    button(
      '▶ Züge üben',
      () =>
        begin(
          lessons.find((l) => l.key === (p === 'P' ? 'bauer.0' : 'ziel.' + p)),
          free,
        ),
      'go',
    ),
  );
  const stage = group('sandbox');
  const note = el('p', 'Tippe auf einen Punkt. Probiere alle Wege aus!');
  note.setAttribute('role', 'status');
  sandbox(stage, p, (text) => {
    note.textContent = text;
  });
  panel.append(note, stage);
  main.append(cards, panel);
}
function practice() {
  page(3, 'Noch einmal üben');
  const tasks = due();
  main.append(
    group(
      'family',
      el('h2', tasks.length ? tasks.length + ' zum Wiederholen' : 'Alles aufgeholt!'),
      button(
        '▶ ' + (tasks.length ? 'Wiederholen' : 'Gemischte Runde'),
        () =>
          play(
            mixed(
              tasks.length
                ? tasks
                : shuffle([...bank.values()].filter((q) => stats.seen[q.id] || q.skill === 'bild.R')),
            ),
            false,
            practice,
          ),
        'go',
      ),
    ),
  );
}
function parents() {
  page(4, 'Für Eltern');
  main.append(
    el(
      'p',
      'Drei verschiedene selbst gelöste Aufgaben ergeben Bronze. Für Silber kommt eine Aufgabe aus „Ausprobieren“ dazu, für Gold auch eine aus „Anwenden“. Die Karte bleibt frei zugänglich.',
    ),
    el(
      'p',
      'Mit Hilfe gelöst: ' +
        progress.assisted +
        ' · Zum Wiederholen: ' +
        due().length +
        ' · Gewonnene Spiele: ' +
        progress.wins.length +
        '/9',
    ),
    el(
      'p',
      'Eine Auswahl wird sofort geprüft. Korrekturen und Tipps führen zur Wiederholung. Im freien Spiel werden keine Ergebnisse gespeichert.',
    ),
  );
  for (const c of chapters) {
    const box = el('details');
    box.append(
      el('summary', c.name + ' · ' + c.lessons.filter(earned).length + ' von ' + c.lessons.length),
      el('p', c.family),
    );
    for (const l of c.lessons)
      box.append(
        el('p', l.title + ' · ' + solved(l) + '/8 · ' + (medals[medal(l, stats)] || 'Noch kein Stern')),
      );
    main.append(box);
  }
  main.append(
    el(
      'p',
      'Die kleinen Bretter zeigen Bewegungen. Bei der Schatzjagd zieht dieselbe Figur mehrmals. Bei einer Partie beginnt Weiß. Die Minispiele haben eigene Ziele und vereinfachte Regeln. Figurenwerte sind Richtwerte.',
    ),
  );
}
function preview() {
  page(0, 'Der Turm sucht den Schatz', [pieces.R[2], pieces.R[3]]);
  main.append(
    group(
      'family',
      html('div', 'demo', piece('R', 'friend')),
      el('p', pieces.R[3]),
      el('p', 'Drei kleine Runden und eine Schatzjagd · ohne Wertung'),
      button('▶ Abenteuer starten', () => play(intro, true, () => worldsPage(true), true), 'go'),
    ),
  );
}
function begin(l, free) {
  const pending = free ? null : due().find((q) => q.skill === l.key);
  const tasks = round(l.tasks, stats, pending, free);
  const run = () => play(tasks, free, () => map(chapterOf(l), free), false, l);
  if (!free && !l.tasks.some((q) => stats.seen[q.id] || stats.wrong[q.id]) && /^(bild|ziel)\./.test(l.key)) {
    const clue = pieces[l.p][l.world === 0 ? 2 : 3];
    page(0, l.title, [label(l.p), clue]);
    main.append(
      group(
        'family',
        html('div', 'demo', piece(l.p, 'friend')),
        el('p', clue),
        button('🔊 Anhören', () => repeat()),
        button('▶ Start', run, 'go'),
      ),
    );
  } else run();
}
function play(tasks, free, leave, demo = false, lesson, openingRound = false) {
  const rank = lesson ? medal(lesson, stats) : 0;
  let assistedCount = 0,
    corrected = 0;
  const before = lessons.filter(earned).length;
  let index = 0,
    score = 0,
    found = false;
  function end() {
    if (openingRound) {
      progress.started = true;
      saveProgress();
    }
    if (
      !free &&
      !nextStep(stats) &&
      rank < 3 &&
      lesson &&
      medal(lesson, stats) === 3 &&
      !training.includes(lesson.key)
    ) {
      diploma();
      return;
    }
    const star = lessons.filter(earned).length > before;
    page(free && !demo ? 2 : 0, demo && found ? 'Schatz gefunden!' : 'Runde geschafft!', [
      star ? phrases.earned : phrases.end,
    ]);
    if (!free) globalThis.LernweltAnalytics?.event('quiz_completed');
    const box = group(
      'family',
      html('div', 'duo', demo ? piece('R', 'friend') + (found ? '🏅' : '') : fox),
      el(
        'h2',
        demo
          ? 'Deine Turmkarte'
          : free
            ? 'Gut ausprobiert!'
            : score + ' von ' + tasks.length + ' selbst gelöst',
      ),
      el('p', demo ? pieces.R[3] : star ? '⭐ Ein neuer Stern!' : ''),
    );
    if (!free && corrected) box.append(el('p', corrected + ' nach einem neuen Versuch gelöst'));
    if (!free && assistedCount) box.append(el('p', assistedCount + ' mit Hilfe gelöst'));
    if (!free && lesson && medal(lesson, stats) > rank)
      box.append(el('h2', medals[medal(lesson, stats)] + ' · ' + lesson.title));
    if (!free && (lesson || openingRound)) box.append(continueButton());
    if (
      !free &&
      lesson &&
      nextStep(stats)?.lesson !== lesson &&
      earned(lesson) &&
      solved(lesson) < lesson.tasks.length
    )
      box.append(button('🧩 Mehr zu diesem Thema', () => begin(lesson, false)));
    if (demo) box.append(button('📖 Zum Album', () => album('R', true), 'go'));
    box.append(
      button('Zurück', leave),
      button('↻ Noch einmal', () =>
        lesson ? begin(lesson, free) : play(tasks, free, leave, demo, lesson, openingRound),
      ),
    );
    main.append(box);
  }
  function next() {
    const card = tasks[index];
    if (!card) {
      end();
      return;
    }
    // Shuffle once per card so a retry never moves a child's choices.
    const q =
      !demo && card.options && ['choice', 'compare', 'sort'].includes(card.kind)
        ? { ...card, options: shuffle(card.options) }
        : card;
    const phase = demo
      ? ['Verstehen', 'Ausprobieren', 'Anwenden', 'Schatzjagd'][Math.floor(index / 4)]
      : ['Verstehen', 'Ausprobieren', 'Anwenden'][q.level - 1];
    const prompt =
      q.kind === 'rotate' && !q.pickBoard
        ? 'Drehe das Brett oder tippe auf die helle Ecke rechts unten.'
        : q.counter
          ? 'Wie viele Edelsteine sind es? Tippe auf die passende Menge.'
          : openingRound && index === 1
            ? 'Ziehe mit dem Turm gerade zur Truhe.'
            : q.prompt;
    page(free && !demo ? 2 : 0, lesson?.title || (openingRound ? 'Mein erster Zug' : phase), [prompt]);
    const stage = group('stage'),
      status = el('p', '', 'feedback'),
      actions = group('actions');
    stage.dataset.task = q.id || 'demo';
    status.setAttribute('role', 'status');
    const front = group(
      'question',
      html('div', 'miniFox', fox),
      el('h2', prompt),
      button(
        '🔊',
        () => {
          if (!enabled) $('#sound').click();
          else repeat();
        },
        'hear',
      ),
    );
    front.lastChild.setAttribute('aria-label', 'Aufgabe anhören');
    const indicator = html('span', 'progress', phase + ' · ' + (index + 1) + ' / ' + tasks.length);
    const frame = group('frame', front, stage, status, actions);
    main.append(group('bar', button('‹ Zurück', leave), indicator), frame);
    function notice(line) {
      status.textContent = line;
      say(line);
    }
    let recorded = false,
      closed = false;
    let assisted = false,
      attempts = 0;
    const game = activity(stage, q, notice, check);
    redraw = game.redraw;
    function save(ok, withHelp = false) {
      if (free || recorded) return;
      recorded = true;
      stats.learning ??= { version: 1, skills: {}, reviews: {} };
      // A hint followed by a solution is a practice event. Keep it due without
      // adding a failure to the skill history or erasing an earlier mistake.
      if (withHelp) {
        stats.learning.reviews[q.id] = { step: 0, due: Date.now() };
        return;
      }
      stats.learning.skills[q.skill] ??= { level: 1, recent: [] };
      record(stats, q, ok);
      LW.save(id, profile.id, stats);
      refresh();
      if (ok) score++;
    }
    function advance() {
      index++;
      next();
    }
    function close(show) {
      if (closed) return;
      closed = true;
      frame.classList.remove('retry');
      if (show) {
        save(false);
        game.reveal();
        notice(q.hint);
        frame.classList.add('reverse');
      } else {
        game.lock();
        const praise = [phrases.yes, phrases.spot, phrases.done, phrases.praise];
        if (index % 4 === 3 && (q.twins || q.kind === 'memory')) praise[3] = phrases.pair;
        if (index % 4 === 2 && (q.kind === 'setup' || q.kind === 'rotate')) praise[2] = phrases.board;
        if (attempts && !assisted) corrected++;
        if (assisted && !free) {
          progress.assisted++;
          assistedCount++;
          saveProgress();
        }
        notice(
          q.skill === 'schlag'
            ? 'Prima! Dein Turm hat den schwarzen Bauern geschlagen.'
            : q.kind === 'rotate'
              ? 'Richtig! Auf der rechten Seite ist die helle Ecke.'
              : praise[index % 4],
        );
        frame.classList.add('right');
      }
      const more = button('Weiter ▶', advance, 'go');
      actions.replaceChildren(more);
      if (!show)
        actions.append(
          button('↻ Erklärung', () => {
            game.reveal();
            notice(q.hint);
            frame.classList.add('reverse');
          }),
        );
      more.focus({ preventScroll: true });
    }
    function check(ok, reason) {
      if (closed) return;
      save(ok && !assisted && !game.missed(), ok && assisted);
      if (ok) {
        if (demo && index === tasks.length - 1) found = true;
        close(false);
      } else {
        attempts++;
        notice(reason || q.hint);
        if (q.kind === 'route' && q.cells[q.from]?.toUpperCase() === 'R' && reason !== q.hint)
          stage.querySelectorAll('.board button').forEach((cell) => {
            const x = Number(cell.dataset.k),
              from = Number(stage.querySelector('.source').dataset.k);
            if (x % q.n === from % q.n || Math.floor(x / q.n) === Math.floor(from / q.n))
              cell.classList.add('rail');
          });
        frame.classList.add('retry');
        if (attempts >= 2) solution.hidden = false;
      }
    }
    const reset = button('↺', () => {
      game.reset();
      frame.classList.remove('retry');
      notice(prompt);
    });
    reset.setAttribute('aria-label', 'Neu starten');
    const solution = button('Lösung', () => close(true), 'plain');
    solution.hidden = !free;
    const help = helpButton(() => {
      assisted = true;
      game.hint();
      solution.hidden = false;
    });
    const skip = button(
      '▷|',
      () => {
        save(false);
        advance();
      },
      'plain',
    );
    skip.setAttribute('aria-label', 'Überspringen');
    skip.title = 'Überspringen';
    actions.append(reset, help, solution, skip);
    if (q.n === 8 && stage.querySelector('.arrows')) {
      const arrows = button('✥', () =>
        arrows.setAttribute('aria-pressed', String(frame.classList.toggle('showArrows'))),
      );
      arrows.setAttribute('aria-label', 'Richtungstasten');
      arrows.setAttribute('aria-pressed', 'false');
      actions.append(arrows);
    }
  }
  next();
}
home();
