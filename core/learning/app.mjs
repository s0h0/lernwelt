import { picture, dashboard, tile } from './missions.mjs';
import { registerStations, board } from './workshop.mjs';
import {
  accepts,
  select as draw,
  review,
  session,
  answer,
  advance,
  shuffle,
  pairs,
  pickPair,
  record,
  difficulty,
} from './engine.mjs';
import { el, button, group, select, status } from './ui.mjs';
const LW = globalThis.Lernwelt;
const event = (name) => globalThis.LernweltAnalytics?.event(name);
const levels = ['Automatisch', 'Leicht', 'Mittel', 'Schwer'];
export function mount(mod) {
  const { topics, index: questions, id } = mod;
  const index = new Map(questions);
  for (const q of mod.ordering || []) index.set(q.id, q);
  const stations = registerStations(mod, index);
  const workshops = [...stations.values()];
  const all = [...questions.values()];
  const root = document.querySelector('main');
  const profile = LW.active();
  let stats = LW.stats(id, profile.id);
  const count = () => review(index, stats).length;
  const nav = document.querySelector('#activities');
  const notice = document.querySelector('#warning');
  function refresh() {
    document.querySelector('#score').textContent = profile.name + ' · ' + stats.xp + ' XP';
    notice.textContent = LW.status().warning;
  }
  function save() {
    LW.save(id, profile.id, stats);
    refresh();
  }
  function activate(key) {
    for (const node of nav.children) {
      if (node.dataset.page === key) node.setAttribute('aria-current', 'page');
      else node.removeAttribute('aria-current');
    }
  }
  function screen(title, ...nodes) {
    showSection(nav.querySelector('[aria-current]')?.dataset.page, title, ...nodes);
  }
  function showSection(art, title, ...nodes) {
    const heading = el('h1', title);
    heading.tabIndex = -1;
    root.replaceChildren(group('section-title', picture(art), heading), ...nodes);
    heading.focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }
  function home() {
    activate('start');
    const banner = group(
      'lab-banner',
      group(
        'banner-text',
        el('p', mod.subject + ' · Klasse 4', 'kicker'),
        el('h1', mod.title),
        el('p', mod.intro),
        group(
          'actions',
          button('Training starten →', () => start(false), 'primary'),
          button('Entdecken', () => explore(), 'sun'),
        ),
      ),
    );
    const illustration = el('img');
    illustration.src = './cover.svg';
    illustration.alt = '';
    banner.append(illustration);
    const missions = dashboard(
      stats,
      routes.slice(1).map(([key, title, action, detail]) => [key, title, detail(), action]),
    );
    root.replaceChildren(banner, missions, el('h2', 'Deine Themen'));
    if (count())
      missions.prepend(
        button('Jetzt wiederholen (' + count() + ')', () => retry(review(index, stats)), 'topic'),
      );
    for (const t of topics)
      root.append(button(t.title + ' · ' + t.tag + ' · ' + t.source, () => cards(t), 'topic'));
    root.append(
      el(
        'p',
        'Lehrplanbezug zeigt passende Lernziele für die Klassen 3 und 4. Vertiefung und Zusatzwissen sind freiwillig. Die Proben sind selbst erstellte Übungen.',
        'muted',
      ),
    );
    window.scrollTo(0, 0);
  }
  function explore(s = workshops[0], i = 0) {
    activate('explore');
    const q = index.get(s.tasks[i].id);
    const tabs = group(
      'actions',
      ...workshops.map((x) => {
        const b = button(x.title, () => explore(x), 'station-button');
        b.prepend(picture(x.key));
        b.setAttribute('aria-pressed', String(x === s));
        return b;
      }),
    );
    const panel = group(
      'panel station-intro',
      el('p', q.tag + ' · ' + q.source, 'kicker'),
      el('h2', s.title),
      el('p', 'Probiere alles in Ruhe aus. Hier gibt es keine Punkte.'),
      el('strong', 'Probieridee'),
      el('p', q.prompt),
      button(
        'Aufträge starten',
        () =>
          play(
            session(
              s.tasks.map((t) => index.get(t.id)),
              false,
              'explore',
            ),
          ),
        'primary',
      ),
      button('Anderes Beispiel', () => explore(s, (i + 1) % s.tasks.length)),
    );
    screen('Entdecken', tabs, group('explorer', board(q, s), panel));
  }
  function cards(t = topics[0], i = 0) {
    activate('learn');
    const filters = group(
      'actions',
      ...topics.map((x) => button(x.title, () => cards(x), x === t ? 'primary' : '')),
    );
    const [title, text] = t.cards[i];
    const card = group('panel flashcard', el('p', t.tag + ' · ' + t.source, 'muted'), el('h2', title));
    const flip = button(
      'Aufdecken',
      () => {
        flip.replaceWith(status(text));
      },
      'primary',
    );
    card.append(flip);
    const n = t.cards.length;
    screen(
      'Lernkarten',
      filters,
      card,
      group(
        'actions',
        button('← Zurück', () => cards(t, (i + n - 1) % n)),
        el('strong', i + 1 + ' / ' + n),
        button('Weiter →', () => cards(t, (i + 1) % n)),
        button('Thema üben', () => start(false, t.id), 'primary'),
      ),
    );
  }
  function start(exam, skill = '') {
    activate(exam ? 'exam' : 'train');
    const topic = select('Thema', [['', 'Alle Themen'], ...topics.map((t) => [t.id, t.title])]);
    topic.input.value = skill;
    const level = select(
      'Schwierigkeit',
      levels.map((x, i) => [i, x]),
    );
    const size = select(
      'Aufgaben',
      [10, 5, 20, 40].map((n) => [n, n]),
    );
    const config = select(
      'Übungsprobe',
      mod.exams.map((x, i) => [i, x]),
    );
    const go = button(
      exam ? 'Probe beginnen' : 'Los geht’s',
      () => {
        const pool = exam || !topic.input.value ? all : all.filter((q) => q.skill === topic.input.value);
        const variant = Number(config.input.value);
        const items = draw(
          pool,
          exam ? 20 : Number(size.input.value),
          stats,
          exam ? [1, 3, 2][variant] : Number(level.input.value),
          variant,
        );
        play(session(items, exam));
      },
      'primary',
    );
    screen(
      exam ? 'Generalprobe' : 'Training',
      el(
        'p',
        exam
          ? '20 Aufgaben ohne Hinweise. Du erhältst die Auswertung am Schluss. Dies ist eine Übungsprobe.'
          : 'Automatisch passt sich jedem Thema an. Wir wählen passende Aufgaben, solange der Vorrat reicht.',
      ),
      group('panel stack', ...(exam ? [config.node] : [topic.node, level.node, size.node]), go),
      ...(!exam ? [el('h2', 'Selbst ausprobieren'), stationLinks()] : []),
    );
  }
  function retry(items) {
    if (!items.length) return;
    event('error_training_started');
    play(session(items));
  }
  function play(s) {
    const q = s.items[s.i];
    const box = group('panel stack', el('p', q.tag + ' · ' + q.source, 'muted'), el('h2', q.prompt));
    const controls = group('stack');
    function submit(value, correct = accepts(q, value)) {
      if (!answer(s, value, correct, stats)) return;
      if (!s.exam) save();
      controls.replaceChildren(
        status(
          s.exam
            ? 'Antwort gespeichert.'
            : (correct ? 'Richtig! +10 XP' : 'Lösung: ' + q.answer) + ' ' + q.explanation,
        ),
      );
      const next = button(
        s.i === s.items.length - 1 ? 'Ergebnis ansehen' : 'Weiter →',
        () => {
          if (!advance(s, stats)) return;
          if (!s.done) return play(s);
          if (s.exam) save();
          event(s.exam ? 'exam_completed' : 'quiz_completed');
          const wrong = s.answers.filter((a) => !a.ok).map((a) => a.q);
          screen(
            'Dein Ergebnis',
            el('h2', s.items.length - wrong.length + ' von ' + s.items.length + ' richtig'),
            group(
              'actions',
              ...(s.d === 'explore' ? [button('Weitere Stationen', () => explore())] : []),
              ...(wrong.length ? [button('Fehler üben', () => retry(wrong), 'primary')] : []),
              button('Zum Start', home),
            ),
            ...s.answers.map((a) =>
              group(
                'panel',
                el('strong', a.q.prompt),
                el('p', (a.ok ? 'Richtig' : 'Noch üben') + ' · Deine Antwort: ' + (a.value || '–')),
                el('p', 'Lösung: ' + a.q.answer + '. ' + a.q.explanation),
              ),
            ),
          );
        },
        'primary',
      );
      controls.append(next);
      next.focus();
    }
    if (q.kind === 'interactive') {
      const station = stations.get(q.station);
      const experiment = board(q, station, submit);
      box.prepend(el('strong', station.title, 'kicker'));
      controls.append(experiment);
    } else if (s.d === 'check') {
      const proposal = Math.random() < 0.5 ? q.answer : q.options.find((x) => x !== q.answer);
      controls.append(
        el('strong', 'Vorschlag: ' + proposal),
        ...['Stimmt', 'Stimmt nicht'].map((x, i) =>
          button(x, () => submit(x, (proposal === q.answer) === (i === 0))),
        ),
      );
    } else if (s.d === 'puzzle') {
      const pieces = shuffle(Array.from(q.answer));
      const result = el('output', '');
      const buttons = pieces.map((ch) => {
        const b = button(ch === ' ' ? '␣' : ch, () => {
          result.textContent += ch;
          b.disabled = true;
        });
        return b;
      });
      controls.append(
        el('p', 'Setze die Lösung zusammen. ␣ bedeutet Leerzeichen.'),
        result,
        group('actions', ...buttons),
        button('Neu legen', () => play(s)),
        button('Prüfen', () => submit(result.textContent), 'primary'),
      );
    } else if (q.order) {
      const options = shuffle(q.options);
      const order = [];
      const buttons = options.map((x) => {
        const b = button(x, () => {
          b.disabled = true;
          order.push(x);
          result.textContent = order.join(' < ');
          if (order.length === options.length)
            submit(result.textContent, order.join('|') === q.order.join('|'));
        });
        return b;
      });
      const result = el('output', '');
      controls.append(
        result,
        group('actions', ...buttons),
        button('Neu ordnen', () => play(s)),
      );
    } else if (q.kind === 'choice' || (q.level === 1 && q.kind !== 'exact')) {
      controls.append(...q.options.map((x) => button(x, () => submit(x))));
    } else {
      const form = el('form'),
        label = el('label', 'Deine Antwort'),
        input = el('input');
      input.required = true;
      input.autocomplete = 'off';
      input.spellcheck = false;
      if (q.kind === 'number') input.inputMode = 'decimal';
      input.setAttribute('autocapitalize', 'off');
      input.setAttribute('autocorrect', 'off');
      label.append(input);
      form.append(label, el('button', 'Prüfen', 'primary'));
      form.onsubmit = (e) => {
        e.preventDefault();
        if (input.value.trim()) submit(input.value.trim());
      };
      controls.append(form);
    }
    if (!s.exam) {
      const topic = topics.find((t) => t.id === q.skill);
      if (topic) {
        const hint = el('details');
        hint.append(el('summary', 'Tipp · ' + topic.title));
        for (const [title, text] of topic.cards) hint.append(el('strong', title), el('p', text));
        controls.append(hint);
      }
    }
    controls.append(button(s.exam ? 'Keine Antwort' : 'Ich weiß es noch nicht', () => submit('', false)));
    box.append(controls);
    const progress = el('progress');
    progress.max = s.items.length;
    progress.value = s.i + 1;
    progress.setAttribute('aria-label', 'Aufgaben');
    showSection(
      q.station || nav.querySelector('[aria-current]')?.dataset.page,
      (s.exam ? 'Probe' : 'Aufgabe') + ' ' + (s.i + 1) + ' von ' + s.items.length,
      progress,
      box,
    );
  }
  function games() {
    activate('games');
    const grid = group(
      'mission-grid',
      tile('games', 'Paare verbinden', 'Finde sechs passende Paare.', () => match(pairs(all))),
      tile('train', 'Stimmt das?', 'Teste acht Lösungsideen.', () =>
        play(session(shuffle(all).slice(0, 8), false, 'check')),
      ),
      tile('learn', 'Lösungspuzzle', 'Setze die Zeichen zusammen.', () =>
        play(
          session(
            shuffle(all.filter((q) => q.answer.length > 1 && q.answer.length <= 15)).slice(0, 6),
            false,
            'puzzle',
          ),
        ),
      ),
    );
    if (mod.sort)
      grid.append(
        tile('progress', 'Größen ordnen', 'Von klein nach groß.', () =>
          play(session(mod.sort(), false, 'sort')),
        ),
      );
    screen('Spiele', grid, el('h2', 'Mitmachstationen'), stationLinks());
  }
  function stationLinks() {
    return group('mission-grid', ...workshops.map((x) => tile(x.key, x.title, x.guide, () => explore(x))));
  }
  function match(game, message = 'Wähle Aufgabe und Lösung.') {
    const column = (items, side) =>
      group(
        'stack',
        ...items.map((q) => {
          const b = button(side ? q.answer : q.prompt, () => {
            const result = pickPair(game, q.id, side);
            if (!result) return match(game, 'Wähle die andere Seite.');
            record(stats, index.get(result.key), result.ok);
            save();
            if (result.done) {
              event('match_completed');
              screen('Alle Paare gefunden!', el('p', game.tries + ' Versuche'), button('Neue Runde', games));
              return;
            }
            match(game, result.ok ? 'Das passt!' : 'Versuche es noch einmal.');
          });
          b.disabled = game.matched.includes(q.id);
          b.setAttribute('aria-pressed', String(game.picked === q.id && game.side === side));
          return b;
        }),
      );
    screen('Paare verbinden', status(message), group('duo', column(game.left, 0), column(game.right, 1)));
  }
  function progress() {
    activate('progress');
    const due = review(index, stats),
      wrong = review(index, stats, true);
    const explored = new Set([...index.values()].filter((q) => stats.seen[q.id]).map((q) => q.skill)).size;
    screen(
      'Dein Fortschritt',
      el('p', stats.correct + ' von ' + stats.total + ' richtig · Beste Serie: ' + stats.best),
      group(
        'actions',
        ...(wrong.length ? [button('Fehler üben (' + wrong.length + ')', () => retry(wrong))] : []),
        ...(due.length
          ? [button('Jetzt wiederholen (' + due.length + ')', () => retry(due), 'primary')]
          : [el('p', 'Heute ist keine Wiederholung offen.')]),
      ),
      ...topics.map((t) =>
        button(t.title + ' · ' + levels[difficulty(stats, t.id)], () => start(false, t.id), 'topic'),
      ),
      el('h2', 'Generalproben'),
      ...stats.exams
        .slice()
        .reverse()
        .map((e) => el('p', e.date + ' · ' + e.correct + ' von ' + e.total)),
      el('h2', 'Deine Abzeichen'),
      el(
        'p',
        explored === topics.length
          ? '🌟 Alle Themen entdeckt!'
          : 'Themen entdeckt: ' + explored + ' von ' + topics.length,
      ),
      el(
        'p',
        stats.exams.some((e) => e.correct === e.total && e.total >= 20)
          ? '🏅 Fehlerfreie Probe!'
          : 'Nächstes Ziel: eine Probe mit 20 richtigen Antworten.',
      ),
      ...LW.summary(profile.id)
        .badges.filter((x) => x.earned)
        .map((x) => el('p', x.icon + ' ' + x.title)),
    );
  }
  const routes = [
    ['start', 'Start', home],
    [
      'learn',
      'Lernkarten',
      () => cards(),
      () => topics.reduce((n, t) => n + t.cards.length, 0) + ' Karten mit Merkhilfen',
    ],
    ['explore', 'Entdecken', () => explore(), () => workshops.map((x) => x.title).join(' und ')],
    ['train', 'Training', () => start(false), () => 'Üben in deinem Tempo'],
    ['games', 'Spiele', games, () => 'Knobeln und kombinieren'],
    ['exam', 'Generalprobe', () => start(true), () => '20 Aufgaben ohne Tipps'],
    [
      'progress',
      'Wiederholen',
      progress,
      () => (count() ? count() + ' fällig · Dein Fortschritt' : 'Deine Erfolge und Abzeichen'),
    ],
  ];
  for (const [key, name, fn] of routes) {
    const b = button(name, fn);
    b.prepend(picture(key));
    b.dataset.page = key;
    nav.append(b);
  }
  const header = document.querySelector('header');
  const brand = el('strong', mod.title, 'module-name');
  header.insertBefore(brand, document.querySelector('#score'));
  addEventListener('pageshow', (e) => {
    if (e.persisted) location.reload();
  });
  addEventListener('storage', (e) => {
    if (e.key === 'lernwelt.platform.v1' || e.key === null) location.reload();
  });
  refresh();
  home();
  if ('serviceWorker' in navigator) navigator.serviceWorker.register('../../../../sw.js').catch(() => {});
}
