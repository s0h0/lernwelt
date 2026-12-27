import { round, mixed } from './variety.mjs';
import { el, button, group } from '../../../core/learning/ui.mjs';
import { shuffle, review, record } from '../../../core/learning/engine.mjs';
import { worlds, lessons, intro, bank, id } from './bank.mjs';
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
const byWorld = (w) => lessons.filter((l) => l.world === w);
const solved = (l) => l.tasks.filter((q) => stats.seen[q.id]).length;
const earned = (l) => solved(l) >= 3;
const stars = (w) => byWorld(w).filter(earned).length;
const due = () => review(bank, stats);
const first = () =>
  lessons.find((l) => !earned(l)) || lessons.find((l) => l.key === due()[0]?.skill) || lessons[0];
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
function worldsPage(free) {
  page(free ? 2 : 0, free ? 'Frei spielen' : 'Mein erstes Schachabenteuer', free ? [phrases.free] : []);
  const l = first();
  const hero = group(
    'hero',
    html('div', 'host', fox),
    group(
      'copy',
      el('b', free ? 'Ohne Punkte und Sterne' : 'Mit Fini durch sechs Welten'),
      el(
        'p',
        free ? 'Wähle einen Ort und probiere alles aus.' : 'Hallo! Ich bin Fini. Komm mit zum Schachschloss!',
      ),
    ),
  );
  if (!free)
    hero.lastChild.append(
      button(
        '▶  ' + (stats.total ? 'Weiter · ' + l.title : 'Los geht’s · Turm'),
        () => begin(l, false),
        'go',
      ),
      button('🏰 Turm-Abenteuer', () => preview(), 'plain'),
    );
  if (free) hero.lastChild.append(button('♟ Freies Brett', () => album(), 'go'));
  main.append(hero);
  const grid = group('worlds');
  worlds.forEach(([name, desc], w) => {
    const count = stars(w),
      total = byWorld(w).length;
    grid.append(
      card(
        'world',
        landscape(w) +
          `<span class="number">${w + 1}</span><strong>${name} <small>${count === total ? '🏅' : '⭐ ' + count + '/' + total}</small></strong><span>${desc}</span>${count ? '<span class="flag">🚩</span>' : ''}`,
        () => map(w, free),
      ),
    );
  });
  main.append(grid);
}
function map(w, free = false) {
  const [name, desc, family] = worlds[w];
  page(free ? 2 : 0, name, [name, free ? phrases.free : desc]);
  const banner = html('div', 'banner', landscape(w));
  const path = group('path');
  const ls = byWorld(w);
  for (const [i, l] of ls.entries()) {
    path.append(
      card(
        'station' + (earned(l) ? ' won' : ''),
        '<b class="stop">' +
          (i + 1) +
          '</b>' +
          piece(l.p) +
          `<span>${l.title}</span><small>${free ? '▶' : earned(l) ? '⭐' : solved(l) + '/3'}</small>`,
        () => begin(l, free),
      ),
    );
  }
  main.append(
    group(
      'bar',
      button('‹ Alle Welten', () => worldsPage(free)),
      button('🔊 Anhören', () => repeat()),
    ),
    group(
      'map',
      banner,
      group(
        'copy',
        el('h2', desc),
        el('p', free ? 'Freies Spiel · Ohne Wertung' : 'Sammle für jeden Ort einen Stern.'),
        button('▶ Start', () => begin(ls.find((l) => !earned(l)) || ls[0], free), 'go'),
      ),
    ),
    path,
  );
  const familyCard = group(
    'family',
    el('h2', '🏡 Zusammen am echten Brett'),
    button('🔊 ' + family, () => say(family)),
  );
  familyCard.append(
    button('Karte umdrehen', () => {
      familyCard.replaceChildren(
        el('h2', 'Zum Vergleichen'),
        el(
          'p',
          [
            'Turm, Springer, Läufer, Dame, König und Bauer.',
            'Das helle Eckfeld liegt rechts unten.',
            'Türme außen, danach Springer und Läufer. Dame auf eigener Farbe, König daneben. Bauern davor.',
            'Fünf Bauern sind so viel wert wie ein Turm.',
            'Der Turm zieht gerade, der Läufer schräg.',
            'Beim eigenen Bauern davor. Einen gegnerischen Bauern darf er schlagen.',
          ][w],
        ),
        button('↻', () => map(w, free)),
      );
    }),
  );
  main.append(familyCard);
}
function album(p = 'R') {
  page(1, 'Figurenalbum', [label(p), pieces[p][2], pieces[p][3]]);
  const cards = group('album');
  for (const t of types)
    cards.append(
      card(
        t === p ? 'selected' : '',
        piece(t) + label(t) + (earned(lessons.find((l) => l.key === 'bild.' + t)) ? ' ⭐' : ''),
        () => album(t),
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
          false,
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
      'Vier Aufgaben bilden eine Runde. Drei verschiedene selbst gelöste Aufgaben pro Lektion geben einen Stern. Die Turm-Demo, Familienkarten und freies Spielen bleiben ohne Wertung.',
    ),
  );
  for (const [w, [name, , family]] of worlds.entries()) {
    const box = el('details');
    box.append(
      el('summary', name + ' · ' + stars(w) + ' von ' + byWorld(w).length + ' Sternen'),
      el('p', family),
    );
    for (const l of byWorld(w)) box.append(el('p', l.title + ' · ' + solved(l) + ' von 8 Varianten gelöst'));
    main.append(box);
  }
  main.append(
    el(
      'p',
      'Die kleinen Bretter zeigen Bewegungen. Bei der Schatzjagd zieht dieselbe Figur mehrmals. Eine Partie beginnt mit Weiß, danach wechseln sich beide Seiten ab. Werte sind Richtwerte. Auf den Übungsbrettern sind Gefahren für den König ausdrücklich markiert.',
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
      button('▶ Abenteuer starten', () => play(intro, true, home, true), 'go'),
    ),
  );
}
function begin(l, free) {
  const pending = free ? null : due().find((q) => q.skill === l.key);
  const tasks = round(l.tasks, stats, pending, free);
  const run = () => play(tasks, free, () => map(l.world, free), false, l);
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
function play(tasks, free, leave, demo = false, lesson) {
  const before = lessons.filter(earned).length;
  let index = 0,
    score = 0,
    found = false;
  function end() {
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
    if (!free && lesson) box.append(button('▶ ' + first().title, () => begin(first(), false), 'go'));
    if (!free && lesson && earned(lesson) && solved(lesson) < lesson.tasks.length)
      box.append(button('🧩 Mehr zu diesem Thema', () => begin(lesson, false)));
    if (demo) box.append(button('📖 Zum Album', () => album(), 'go'));
    box.append(
      button('Zurück', leave),
      button('↻ Noch einmal', () => (lesson ? begin(lesson, free) : play(tasks, free, leave, demo))),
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
    page(free && !demo ? 2 : 0, lesson?.title || phase, [q.prompt]);
    const stage = group('stage'),
      status = el('p', '', 'feedback'),
      actions = group('actions');
    stage.dataset.task = q.id || 'demo';
    status.setAttribute('role', 'status');
    const front = group(
      'question',
      html('div', 'miniFox', fox),
      el('h2', q.prompt),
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
    const progress = html('span', 'progress', phase + ' · ' + (index + 1) + ' / ' + tasks.length);
    const frame = group('frame', front, stage, status, actions);
    main.append(group('bar', button('‹ Zurück', leave), progress), frame);
    function notice(line) {
      status.textContent = line;
      say(line);
    }
    let recorded = false,
      closed = false;
    const game = activity(stage, q, notice);
    redraw = game.redraw;
    function save(ok) {
      if (free || recorded) return;
      recorded = true;
      stats.learning ??= { version: 1, skills: {}, reviews: {} };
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
        notice(praise[index % 4]);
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
    function check() {
      if (!game.ready()) {
        notice(q.prompt);
        return;
      }
      const ok = game.check();
      save(ok && !game.missed());
      if (ok) {
        if (demo && index === tasks.length - 1) found = true;
        close(false);
      } else {
        notice(q.hint);
        frame.classList.add('retry');
      }
    }
    const reset = button('↺', () => {
      game.reset();
      frame.classList.remove('retry');
      notice(q.prompt);
    });
    reset.setAttribute('aria-label', 'Neu starten');
    actions.append(
      reset,
      button('💡 Hilfe', () => game.hint()),
      button('✓ Prüfen', check, 'go'),
      button('Lösung', () => close(true), 'plain'),
      button(
        'Überspringen',
        () => {
          save(false);
          advance();
        },
        'plain',
      ),
    );
  }
  next();
}
home();
