import { button, el, group, status } from '../../../core/learning/ui.mjs';
import { chapters, lessons, moduleId, worlds } from './path.mjs';
import { games, alphabet } from './bank.mjs';
import {
  level,
  solved,
  earned,
  stars,
  next,
  round,
  attempt,
  openReviews,
  rewards,
  complete,
} from './journey.mjs';
import { speak, stop, ding, prefs, music } from './audio.mjs';
import { say, instruction, clipKey } from './speech.mjs';
import { fox, landmark } from './art.mjs';
import { game } from './games.mjs';

const root = document.querySelector('main'),
  nav = document.querySelector('nav');
const LW = globalThis.Lernwelt,
  profile = LW.active(),
  stats = LW.stats(moduleId, profile.id);
const navItems = [
  ['🗺️', 'Reise', home],
  ['🎒', 'Entdeckerbuch', album],
  ['🔄', 'Üben', practice],
  ['⚙️', 'Eltern', parents],
];
const starList = ['🐇', '🦉', '🐳', '🐞', '🦋', '🦄'];
const name = (l) => l.symbol + ' ' + l.name;
function refresh() {
  document.querySelector('#player').textContent =
    profile.avatar + ' ' + profile.name + ' · ⭐ ' + stars(stats);
  const warning = document.querySelector('#warning');
  warning.textContent = LW.status().warning || '';
  warning.hidden = !warning.textContent;
}
function show(index, ...parts) {
  stop();
  for (const [i, n] of [...nav.children].entries()) {
    if (i === index) n.setAttribute('aria-current', 'page');
    else n.removeAttribute('aria-current');
  }
  root.replaceChildren(...parts);
  const title = root.querySelector('h1');
  title.tabIndex = -1;
  title.focus({ preventScroll: true });
  window.scrollTo(0, 0);
  refresh();
}
function ear(fn) {
  const b = button('🔊', fn, 'ear');
  b.setAttribute('aria-label', 'Noch einmal hören');
  return b;
}
function intro(title, line, sound, action) {
  const text = group('speech', el('h1', title), el('p', line));
  return group(
    'intro',
    fox(),
    text,
    group(
      'controls',
      ear(() => speak([sound])),
      ...(action ? [action] : []),
    ),
  );
}
function home() {
  const current = next(stats);
  const map = group('journey-map');
  const points = [
    [13, 60],
    [30, 28],
    [47, 65],
    [63, 33],
    [78, 64],
    [88, 21],
  ];
  chapters.forEach((c, i) => {
    const b = button('', () => chapter(i), 'place');
    b.style.setProperty('--x', points[i][0] + '%');
    b.style.setProperty('--y', points[i][1] + '%');
    b.append(landmark(i), el('span', (complete(stats, c) ? '⭐ ' : i + 1 + ' · ') + c.title, 'sign'));
    if (i === current.chapter) b.classList.add('current');
    map.append(b);
  });
  const title = 'Meine erste Entdeckerreise';
  const go = button('▶  ' + (stars(stats) ? 'Weiter' : 'Los geht’s'), () => play(current), 'go');
  show(
    0,
    intro(title, 'Mit Fini durch die Vorschule · ' + stars(stats) + ' von 31 Sternen', say.welcome, go),
    map,
    group(
      'below',
      button('🔤  Mein ABC', abc),
      button('🌱  Mein Garten', album),
      button('🎲  Frei spielen', () => practice(true)),
    ),
  );
}
function lessonButton(l, free = false) {
  const b = button('', () => play(l, free), 'lesson');
  b.append(
    el('span', l.symbol, 'medal'),
    el('strong', l.name),
    el('span', earned(stats, l) ? '⭐' : '▶', 'arrow'),
  );
  return b;
}
function chapter(i) {
  const c = chapters[i];
  show(
    0,
    intro(
      c.title,
      c.subtitle,
      c.title,
      button('▶  Spielen', () => play(c.lessons.find((l) => !earned(stats, l)) || c.lessons[0]), 'go'),
    ),
    group('chapters', ...c.lessons.map((l) => lessonButton(l))),
    button('←  Zur Karte', home),
  );
  speak([c.title]);
}
function abc() {
  const display = group('abc-stage'),
    keys = group('letters');
  const choose = (x) => {
    const pair = x === 'ß' ? 'ẞ ß' : x + ' ' + x.toLowerCase();
    display.replaceChildren(
      el('strong', pair),
      ear(() => speak([clipKey(x)])),
    );
  };
  for (const x of alphabet + 'ß')
    keys.append(
      button(x, () => {
        choose(x);
        speak([clipKey(x)]);
      }),
    );
  choose('A');
  show(2, el('h1', 'Mein ABC'), display, keys, button('←  Zur Karte', home));
}
function practice(free = false) {
  const due = openReviews(stats);
  const buttonNext =
    due.length && !free
      ? button('🔄  Wiederholen', () => play(null, false, due), 'go')
      : button('▶  Spielen', () => play(next(stats), free), 'go');
  show(
    2,
    intro(
      free ? 'Frei spielen' : 'Noch einmal',
      free ? 'Probiere alles ohne Punkte aus.' : 'Wähle ein Bild zum Üben.',
      say.help,
      buttonNext,
    ),
    ...Object.entries(worlds).flatMap(([key, title]) => [
      el('h2', title),
      group('chapters', ...lessons.filter((l) => l.world === key).map((l) => lessonButton(l, free))),
    ]),
  );
}
function album() {
  const total = stars(stats);
  const garden = group('garden');
  for (let i = 0; i < 31; i++)
    garden.append(el('span', i < total ? ['🌱', '🌷', '🌻', '🌼', '🌳'][i % 5] : '·'));
  garden.setAttribute('aria-hidden', 'true');
  const stickers = group(
    'stickers',
    ...chapters.map((c, i) => {
      const unlocked = complete(stats, c);
      const b = button(unlocked ? starList[i] : '🔒 ' + (i + 1), () => {
        if (!unlocked) return chapter(i);
        const slot = garden.children[i * 4];
        slot.textContent = slot.textContent === starList[i] ? '🌳' : starList[i];
        ding(true);
      });
      b.setAttribute('aria-label', unlocked ? 'Tier in den Garten setzen, ' + c.title : b.textContent + ' · ' + c.title);
      return b;
    }),
  );
  show(
    1,
    intro(
      'Mein Entdeckerbuch',
      total + ' Sterne · ' + rewards(stats) + ' von 6 Tieren',
      total ? say.star : say.welcome,
      button('▶  Weiter', () => play(next(stats)), 'go'),
    ),
    garden,
    el('h2', 'Meine Tiere'),
    stickers,
    el('h2', 'Meine Aufkleber'),
    group('stickers', ...lessons.filter((l) => earned(stats, l)).map((l) => button(l.symbol, () => play(l)))),
    el(
      'p',
      'Drei verschiedene Aufgaben in einem Spiel lösen, um einen Stern zu bekommen. Für jeden fertigen Ort gibt es ein Tier. Tippe es an, um den Garten zu schmücken.',
    ),
  );
}
function parents() {
  const settings = group('controls');
  for (const [key, title] of [
    ['voice', 'Stimme'],
    ['music', 'Musik'],
    ['effects', 'Spieleffekte'],
  ]) {
    const paint = () => {
      b.textContent = title + (prefs[key] ? ' an' : ' aus');
      b.setAttribute('aria-pressed', String(prefs[key]));
    };
    const b = button('', () => {
      prefs[key] = !prefs[key];
      stop();
      if (key === 'music') music();
      paint();
    });
    paint();
    settings.append(b);
  }
  const report = group('reports');
  for (const l of lessons) {
    const tasks = games.get(l.key),
      missed = tasks.filter((q) => stats.wrong[q.id]).length;
    const d = el('details');
    const examples = tasks.filter((q) => stats.seen[q.id]).map((q) => q.cue || q.answer);
    d.append(
      el('summary', name(l) + ' · ' + solved(stats, l) + ' gelöst'),
      el('p', l.goal + ' · Stufe ' + level(stats, l.key) + ' von 3 · ' + missed + ' zum Wiederholen'),
    );
    if (examples.length) d.append(el('p', 'Schon geübt: ' + [...new Set(examples)].join(' · ')));
    d.append(button('▶  Zusammen üben', () => play(l, true)));
    report.append(d);
  }
  show(
    3,
    el('h1', 'Für Eltern'),
    settings,
    el(
      'p',
      'Einstellungen gelten bis zum Verlassen der Seite. Für Hörspiele werden Geräusche auch bei ausgeschalteter Stimme abgespielt.',
    ),
    el(
      'p',
      'Für Kinder von 5 bis 6 Jahren. Begleiten Sie die ersten Schritte. Die Übersicht zeigt Übungen und ist kein Test der Schulreife. Die Inhalte ergänzen die bayerischen Bildungsziele für Sprache und Mathematik.',
    ),
    el('h2', 'Als Nächstes'),
    lessonButton(next(stats)),
    el('h2', 'Lernstand auf diesem Gerät'),
    report,
  );
}
function play(lesson, free = false, questions = null) {
  const tasks = questions || round(stats, lesson);
  const before = stars(stats),
    owned = chapters.map((c) => complete(stats, c));
  let i = 0,
    passed = 0;
  function task() {
    const q = tasks[i],
      l = lessons.find((x) => x.key === q.skill);
    let failed = false,
      locked = false,
      value = '',
      hint;
    const repeat = () =>
      speak([...instruction(q), ...(i === 0 && !q.pictures && !q.noise ? [say.check] : [])], q);
    const title = el('h1', q.prompt);
    const dots = el('div', tasks.map((_, j) => (j <= i ? '●' : '○')).join(' '), 'steps');
    dots.setAttribute('aria-label', `Aufgabe ${i + 1} von ${tasks.length}`);
    const back = button('←', () => (lesson ? chapter(l.chapter) : practice()));
    back.setAttribute('aria-label', 'Spiel verlassen');
    const bar = group('round-bar', back, el('strong', name(l) + (free ? ' · Frei' : '')), dots);
    const panel = group('activity');
    const live = el('output');
    live.setAttribute('aria-live', 'polite');
    const feedback = status('');
    const check = button('✓ Prüfen', submit, 'go');
    const retry = button('↺', () => {
      reset();
      repeat();
    });
    retry.setAttribute('aria-label', 'Von vorn');
    const demo = button('💡', () => {
      hint();
      speak([say.hint]);
      panel.classList.add('demo');
      setTimeout(() => panel.classList.remove('demo'), 1600);
    });
    demo.setAttribute('aria-label', 'Zeig es mir');
    const actions = group('controls', retry, demo, check);
    const holder = group('board');
    const skip = button('Überspringen ↷', advance, 'skip');
    function reset() {
      value = '';
      feedback.textContent = '';
      live.textContent = '';
      const rendered = game(q, (result, message) => {
        value = result;
        live.textContent = message;
      });
      hint = rendered.hint;
      holder.replaceChildren(rendered.stage);
    }
    function save(ok) {
      if (free || failed) return;
      attempt(stats, q, ok);
      LW.save(moduleId, profile.id, stats);
      refresh();
    }
    function submit() {
      if (locked) return;
      if (value !== q.answer) {
        if (value !== '' && !failed) {
          save(false);
          failed = true;
        }
        if (value !== '') reset();
        hint();
        feedback.textContent = 'Schau noch einmal. Du schaffst das!';
        speak([say.retry]);
        return;
      }
      locked = true;
      if (!failed) {
        save(true);
        passed++;
      }
      feedback.textContent = failed ? 'Jetzt passt es!' : 'Toll gemacht!';
      holder.inert = true;
      panel.classList.add('success');
      actions.replaceChildren(button('▶  Weiter', advance, 'go'));
      skip.remove();
      actions.firstElementChild.focus();
      speak([say.yes]);
      ding(true);
    }
    function advance() {
      if (!locked && !failed) save(false);
      if (++i < tasks.length) task();
      else end();
    }
    reset();
    panel.append(group('prompt', fox(), title, ear(repeat)), holder, live, feedback, actions, skip);
    show(0, bar, panel);
    repeat();
  }
  function end() {
    const won = stars(stats) > before;
    const unlocked = chapters.findIndex((c, i) => !owned[i] && complete(stats, c));
    if (!free) globalThis.LernweltAnalytics?.event('quiz_completed');
    const line = free ? 'Du hast alles ausprobiert!' : passed + ' von ' + tasks.length + ' gleich geschafft.';
    const go = button('▶  Weiter', () => (free ? practice(true) : play(next(stats))), 'go');
    const prize =
      unlocked >= 0
        ? button(
            '🎁',
            () => {
              prize.textContent = starList[unlocked];
              prize.setAttribute('aria-label', 'Dein Tier');
              ding(true);
            },
            'gift',
          )
        : el('span', won ? '⭐ ' + (lesson?.symbol || '') : '🌈');
    if (unlocked >= 0) prize.setAttribute('aria-label', 'Schatz öffnen');
    show(
      0,
      intro(won ? 'Ein neuer Stern!' : 'Runde geschafft!', line, won ? say.star : say.next, go),
      group('prize', prize, button('🎒 Entdeckerbuch', album)),
      group(
        'controls',
        button('↺  Noch einmal', () => play(lesson, free, tasks)),
        button('🗺️  Karte', home),
      ),
    );
    speak([unlocked >= 0 ? say.box : won ? say.star : say.next]);
    ding(true);
  }
  task();
}
navItems.forEach(([icon, title, fn]) => nav.append(button(icon + ' ' + title, () => fn())));
addEventListener('pageshow', (e) => {
  if (e.persisted) location.reload();
});
addEventListener('storage', (e) => {
  if (e.key === 'lernwelt.platform.v1' || e.key === null) location.reload();
});
home();
if ('serviceWorker' in navigator) navigator.serviceWorker.register('../../../sw.js').catch(() => {});
