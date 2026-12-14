import { dashboard } from '../../../../core/learning/missions.mjs';
import { Q as original, notes as oldNotes, categories as classic } from './content.mjs';
import { extra, index, units } from './journey.mjs';
import { illustration, play, answerText, factReview } from './boards.mjs';
import { silence } from './anthems.mjs';
import { banner, tour, examPicker, codeFor } from './tour.mjs';

const Q = [...original, ...extra];
const categories = { ...classic, ...Object.fromEntries(Object.entries(units).map(([k, v]) => [k, v[0]])) };
const notes = { ...oldNotes, ...Object.fromEntries(Object.entries(units).map(([k, v]) => [k, v[1]])) };
import {
  mapItems as targets,
  shapesDE,
  shapesBY,
  states,
  districts,
  citiesDE,
  citiesBY,
  riversDE,
  riversBY,
} from './geography.mjs';
import * as rules from '../../../../core/learning/engine.mjs';
const { shuffle } = rules;
const $ = (s) => document.querySelector(s),
  main = $('#main'),
  nav = $('#nav');
const esc = (s) =>
  String(s ?? '').replace(
    /[&<>"']/g,
    (m) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[m],
  );

const icons = {
  bayern: '🏰',
  europa: '🌍',
  natur: '⛰️',
  farben: '🎨',
  musik: '🎵',
  safari: '📷',
  berlin: '🏛️',
  zeit: '⏳',
  detektiv: '🔎',
  suche: '🔤',
  probeBY: '🏔️',
  probeDE: '🇩🇪',
  by: '🏰',
  de: '🇩🇪',
  water: '🌊',
  dir: '🧭',
  map: '🗺️',
  home: '🏡',
};
const pages = [
  ['home', '🏕️ Start'],
  ['tour', '🧳 Entdeckertour'],
  ['learn', '📚 Lernen'],
  ['quiz', '🎯 Quiz'],
  ['atlas', '🗺️ Karten'],
  ['match', '🧩 Paare'],
  ['exam', '📝 Probe'],
  ['progress', '🏆 Fortschritt'],
];
const LW = Lernwelt,
  MODULE_ID = 'klasse-4.hsu.heimat-expedition';
let profileId = LW.active().id,
  profile = LW.active().name,
  currentStats = LW.stats(MODULE_ID, profileId),
  storageOK = LW.status().persistent;
function populateProfiles() {
  const select = $('#profile');
  select.replaceChildren(
    ...LW.read().profiles.map((p) => {
      const o = document.createElement('option');
      o.value = p.id;
      o.textContent = p.avatar + ' ' + p.name;
      return o;
    }),
  );
  select.value = profileId;
}
populateProfiles();
function stats() {
  return currentStats;
}
function save() {
  try {
    storageOK = LW.save(MODULE_ID, profileId, currentStats);
  } catch (e) {
    storageOK = false;
  }
  $('#topScore').textContent = '⭐ ' + stats().xp + ' XP';
}
function record(id, ok) {
  rules.record(stats(), index.get(id) || { id, skill: 'atlas' }, ok);
  save();
}
let page = location.hash === '#entdeckertour' ? 'tour' : 'home',
  category = 'all',
  learnCat = 'by',
  flash = null,
  session = null,
  mapState = null,
  matchState = null;
function goto(p) {
  page = p;
  session = null;
  matchState = null;
  mapState = null;
  render();
  window.scrollTo({ top: 0, behavior: 'instant' });
}
$('#profile').onchange = (e) => {
  profileId = e.target.value;
  LW.setActive(profileId);
  profile = LW.profile(profileId).name;
  currentStats = LW.stats(MODULE_ID, profileId);
  flash = null;
  goto('home');
};
function navRender() {
  nav.innerHTML = pages
    .map(
      ([p, t]) =>
        `<button data-nav="${p}" class="${page === p ? 'active' : ''}" ${page === p ? 'aria-current="page"' : ''}>${t}</button>`,
    )
    .join('');
  nav.querySelectorAll('button').forEach((b) => (b.onclick = () => goto(b.dataset.nav)));
  save();
}
const footer = () =>
  `<div class="footer">Heimat-Expedition · HSU 4 · <a href="../../../../license.html">Lizenz &amp; Nutzungsrechte</a> · <a href="../../../../privacy.html">Datenschutz</a> · <a href="https://www.lehrplanplus.bayern.de/fachlehrplan/grundschule/4/hsu" target="_blank" rel="noopener">LehrplanPLUS</a> · Grenzdaten: © <a href="https://www.bkg.bund.de" target="_blank" rel="noopener">BKG</a> (Datenabruf aus Spiegel 2026), <a href="https://www.govdata.de/dl-de/by-2-0" target="_blank" rel="noopener">dl-de/by-2-0</a> · <a href="https://github.com/juliuste/german-administrative-areas" target="_blank" rel="noopener">GeoJSON-Quelle</a> · <a href="https://sgx.geodatenzentrum.de/web_public/gdz/datenquellen/datenquellen_vg_nuts.pdf" target="_blank" rel="noopener">Datenquellen</a> · Bearbeitung: reprojiziert, vereinfacht und gerundet; Datenstand des Spiegels nicht verifiziert<br>Karten und Aufgaben sind Lernhilfen, keine amtlichen Karten. Zusatzstoff kann von der Schulprobe abweichen. ${storageOK ? 'Spielstände werden lokal im Browser gespeichert.' : 'Speichern ist in diesem Browser nicht verfügbar; Spielstand bleibt nur bis zum Schließen erhalten.'}</div>`;
function openRound(round) {
  page = round.exam ? 'exam' : 'quiz';
  session = round;
  render();
  main.querySelector('.question')?.scrollIntoView();
}
function render() {
  silence();
  navRender();
  (
    ({
      home: homePage,
      tour: () => {
        put('<div id="tour"></div>');
        tour($('#tour'), stats(), openRound);
      },
      learn: learnPage,
      quiz: quizPage,
      atlas: atlasPage,
      match: matchPage,
      exam: examPage,
      progress: progressPage,
    })[page] || homePage
  )();
  if (page === 'match' || page === 'atlas') main.append(banner(() => goto('tour')));
  main.insertAdjacentHTML('beforeend', footer());
}
function put(html) {
  main.innerHTML = html;
}
function click(id, fn) {
  const el = $('#' + id);
  if (el) el.onclick = fn;
}
function change(id, fn) {
  const el = $('#' + id);
  if (el) el.onchange = (e) => fn(e.target.value);
}
function homePage() {
  put(
    `<section class="hero"><div><div class="eyebrow">Mission 01 · Heimat entdecken</div><h1>Auf Entdeckungsreise,<br>${esc(profile)}!</h1><p>Erkunde Bayern und Deutschland, löse knifflige Rätsel und sammle Sterne. Werde Karten-Profi!</p><button class="primary" id="quick">🎯 10 Fragen starten</button></div><svg viewBox="0 0 320 205" aria-hidden="true"><path d="M10 151 Q76 60 136 120 T310 71 V205 H10Z" fill="#8ac0a2"/><path d="M0 175 Q100 108 164 160 T320 129 V205H0Z" fill="#5b9b81"/><path d="M30 155 Q105 168 115 110T193 67" fill="none" stroke="#fff2bd" stroke-width="6" stroke-dasharray="6 9" stroke-linecap="round"/><circle cx="226" cy="76" r="59" fill="#fff9e7" stroke="#245b58" stroke-width="4"/><circle cx="226" cy="76" r="42" fill="none" stroke="#b0c9b9" stroke-width="1"/><g transform="rotate(28 226 76)"><path d="M226 24 240 76 226 70 212 76Z" fill="#dc7053"/><path d="M226 128 240 76 226 82 212 76Z" fill="#286a73"/></g><circle cx="226" cy="76" r="5" fill="#245b58"/><text x="226" y="13" font-size="12" font-weight="800" text-anchor="middle" fill="#245b58">N</text><path d="M32 80 46 106 18 106Z M77 53 99 97 55 97Z" fill="#fff9e7"/><path d="M16 106H101" stroke="#245b58" stroke-width="2"/><circle cx="135" cy="31" r="16" fill="#ffcc65"/></svg></section>`,
  );
  main.append(banner(() => goto('tour')));
  const missions = [
    ['learn', 'Entdeckerbuch', 'Merkhilfen und digitale Lernkarten', 'learn'],
    ['explore', 'Karten-Abenteuer', 'Finde Länder, Städte und Flüsse', 'atlas'],
    ['train', 'Quiz-Arena', 'Rätsel in drei Schwierigkeitsstufen', 'quiz'],
    ['games', 'Paare finden', 'Ordne Länder und Hauptstädte zu', 'match'],
    ['exam', 'Generalprobe', '20 Fragen wie in einer Schulprobe', 'exam'],
    ['progress', 'Schatzkammer', 'Fehler üben und Fortschritt ansehen', 'progress'],
  ];
  main.append(
    dashboard(
      stats(),
      missions.map(([key, title, desc, route]) => [key, title, desc, () => goto(route), route]),
    ),
  );
  main.append(
    Object.assign(document.createElement('p'), {
      className: 'small',
      textContent: Q.length + ' Aufgaben + Karten',
    }),
  );
  click('quick', () => {
    page = 'quiz';
    startQuiz('all', 10, 'mix', false);
    render();
  });
}
function filterHTML(selected, all = true) {
  return `<div class="filters">${(all ? [['all', 'Klassische Themen'], ...Object.entries(categories)] : Object.entries(categories)).map(([k, v]) => `<button data-cat="${k}" class="${k === selected ? 'sel' : ''}">${icons[k] || '✨'} ${v}</button>`).join('')}</div>`;
}
function bindFilters(fn) {
  main.querySelectorAll('[data-cat]').forEach((b) => (b.onclick = () => fn(b.dataset.cat)));
}
function learnPage() {
  let list = Q.filter((q) => q.c === learnCat),
    pairs = learnCat === 'by' ? districts : learnCat === 'de' ? states : null;
  if (!flash || flash.cat !== learnCat)
    flash = { cat: learnCat, index: 0, show: false, items: shuffle(list) };
  let q = flash.items[flash.index];
  put(
    `<div class="eyebrow">Entdeckerbuch</div><h1>Schlau wie ein Fuchs</h1><p>Wähle ein Thema. Lies die Merkhilfe, dann versuche die Lernkarten aus dem Kopf zu beantworten.</p>${filterHTML(learnCat, false)}<div class="split"><section class="card"><p class="small">${q.tag} · ${q.source}</p><h2>${icons[learnCat]} ${categories[learnCat]}</h2><p>${esc(notes[learnCat])}</p>${pairs ? `<div class="learnlist">${pairs.map(([r, c]) => `<div class="learnitem"><span>${esc(r)}</span><b>${esc(c)}</b></div>`).join('')}</div>` : learnCat === 'dir' ? `<div class="directionbox">${['NW', 'N', 'NO', 'W', '🧭', 'O', 'SW', 'S', 'SO'].map((t) => `<div class="subtle center" style="margin:0;padding:9px;font-weight:800">${t}</div>`).join('')}</div><p class="small">N = Norden, O = Osten, S = Süden, W = Westen.</p>` : learnCat === 'map' ? `<div class="subtle"><b>Beispiel: Maßstab</b><p>1 cm = 5 km. Dann sind 3 cm in Wirklichkeit 15 km.</p></div><svg viewBox="0 0 250 120" style="width:100%" aria-label="Höhenlinien: links eng, rechts weit"><g fill="none" stroke="#af7950" stroke-width="2"><ellipse cx="120" cy="60" rx="103" ry="52"/><ellipse cx="106" cy="60" rx="80" ry="39"/><ellipse cx="92" cy="60" rx="57" ry="26"/><ellipse cx="79" cy="60" rx="34" ry="13"/></g><text x="15" y="115" font-size="11" fill="#193548">steil</text><text x="206" y="115" font-size="11" fill="#193548">flach</text></svg>` : ''}</section><section class="card stack"><div class="row between"><h2>Lernkarten</h2><span class="pill">${flash.index + 1} / ${flash.items.length}</span></div><button id="flip" class="flash ${flash.show ? 'revealed' : ''}">${flash.show ? `<div><div class="small">Lösung</div><div class="flashanswer">${esc(answerText(q, q.a))}</div><p class="small">${esc(q.ex)}</p></div>` : `<div>${esc(q.q)}<p class="small">Antippen zum Umdrehen</p></div>`}</button><div class="row between"><button id="prev">← Zurück</button><button id="shuffle">🔀 Mischen</button><button id="next" class="primary">Weiter →</button></div>${flash.show ? `<button id="known" class="gold">⭐ Gewusst! (+10 XP)</button>` : ''}</section></div>`,
  );
  if (q.board) {
    const flip = $('#flip');
    const task = document.createElement('div');
    task.className = 'trip-play';
    const title = document.createElement('h3');
    title.textContent = q.q;
    flip.before(title, task);
    if (flash.show) {
      const pic = illustration(q, true);
      if (pic) task.append(pic);
    } else {
      flip.hidden = true;
      play(
        task,
        rules.session([q]).items[0],
        (value) => {
          flash.show = true;
          render();
          const card = $('#flip');
          if (value)
            card.querySelector('.small').textContent =
              value === q.a ? 'Richtig!' : 'Deine Wahl: ' + answerText(q, value) + ' · Lösung';
          card.focus();
        },
        true,
      );
    }
  }
  bindFilters((c) => {
    learnCat = c;
    flash = null;
    render();
  });
  click('flip', () => {
    flash.show = !flash.show;
    render();
  });
  click('prev', () => {
    flash.index = (flash.index + flash.items.length - 1) % flash.items.length;
    flash.show = false;
    render();
  });
  click('next', () => {
    flash.index = (flash.index + 1) % flash.items.length;
    flash.show = false;
    render();
  });
  click('shuffle', () => {
    flash = null;
    render();
  });
  click('known', () => {
    record(q.id, true);
    flash.index = (flash.index + 1) % flash.items.length;
    flash.show = false;
    render();
  });
}
function makePool(c, d) {
  // The original random rounds and their keyboard shortcuts remain available.
  let p = c === 'all' ? original : Q.filter((q) => q.c === c);
  return d === 'easy' ? p.filter((q) => q.level === 1) : p;
}
function startQuiz(c, n, d, exam, custom) {
  const pool = custom || makePool(c, d);
  const items = d === 'auto' ? rules.select(pool, n, stats()) : shuffle(pool).slice(0, n);
  session = rules.session(items, exam, d);
}
function setup(exam) {
  put(
    `<div class="eyebrow">${exam ? 'Generalprobe' : 'Quiz-Arena'}</div><h1>${exam ? 'Bereit für die HSU-Probe?' : 'Wissens-Schatzjagd'}</h1><p>${exam ? 'Löse 20 Fragen ohne Hinweise. Die Auflösung gibt es erst am Ende.' : 'Sammle für jede richtige Antwort 10 XP. Falsche Antworten landen in deinem Fehlertraining.'}</p><div class="card" style="margin-top:17px"><h2>${exam ? 'Prüfungsstoff' : 'Thema auswählen'}</h2>${filterHTML(category)}<div class="formrow"><div class="field"><label for="difficulty">Schwierigkeit</label><select id="difficulty"><option value="mix">Normal · gemischt</option><option value="easy">Leicht · Auswahlfragen</option><option value="hard">Schwer · selbst schreiben</option>${exam ? '' : '<option value="auto">Automatisch</option>'}</select></div>${exam ? '' : `<div class="field"><label for="count">Rundenlänge</label><select id="count"><option value="10">10 Fragen</option><option value="5">5 Fragen</option><option value="20">20 Fragen</option><option value="40">40 Fragen</option><option value="999">Alle Fragen</option></select></div>`}</div><button class="primary" id="start">${exam ? 'Probe beginnen' : 'Los geht’s'} →</button><p class="small">Die Anzahl ist auf die verfügbaren Fragen des gewählten Themas begrenzt.</p></div>`,
  );
  if (exam) main.insertBefore(examPicker(openRound), main.querySelector('.card'));
  else main.append(banner(() => goto('tour')));
  const diff = $('#difficulty');
  const easy = diff.querySelector('[value=easy]');
  easy.disabled = !makePool(category, 'easy').length;
  if (units[category]) {
    easy.textContent = 'Leicht · Stufe 1';
    diff.querySelector('[value=hard]').textContent = 'Schwer · Schreiben und Spiele';
  }
  bindFilters((c) => {
    category = c;
    render();
  });
  click('start', () => {
    startQuiz(category, exam ? 20 : Number($('#count').value), $('#difficulty').value, exam);
    render();
  });
}
function quizPage() {
  session ? showSession() : setup(false);
}
function examPage() {
  session ? showSession() : setup(true);
}
function normalize(v) {
  return String(v)
    .toLowerCase()
    .trim()
    .replace(/ß/g, 'ss')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[.,!?\s-]+/g, '');
}
function correctTyped(v, a) {
  return (
    normalize(v) === normalize(a) ||
    normalize(v) ===
      normalize(a.toLowerCase().replaceAll('ä', 'ae').replaceAll('ö', 'oe').replaceAll('ü', 'ue'))
  );
}
function showSession() {
  let s = session;
  if (s.done) {
    resultPage();
    return;
  }
  let q = s.items[s.i];
  if (!q) {
    s.done = true;
    resultPage();
    return;
  }
  let ans = s.answers[s.i],
    typed =
      (s.d === 'hard' || (s.d === 'auto' && rules.difficulty(stats(), q.skill) === 3)) &&
      !q.board &&
      (!units[q.c] || /^reise\.\w+\.(bezirke|laender|nachbarn)-/.test(q.id) || /^\d{4}$/.test(q.a)) &&
      q.a.length < 28 &&
      !q.a.includes(',') &&
      !q.a.includes('→');
  put(
    `<section class="question"><p class="small">${q.tag} · ${q.source}</p><div class="row between"><span class="pill">${s.exam ? '📝 Probe' : '🎯 Quiz'} · ${icons[q.c]} ${categories[q.c]}</span><span class="small">Frage ${s.i + 1} von ${s.items.length}</span></div><div class="bar"><i style="width:${(100 * s.i) / s.items.length}%"></i></div>${s.exam ? '<p class="testnotice">Prüfungsmodus: Die Lösungen bleiben bis zum Ende verborgen.</p>' : `<div class="row between"><span class="small">🔥 Serie: ${s.streak}</span><span class="small">⭐ ${s.answers.filter((a) => a.ok).length * 10} XP in dieser Runde</span></div>`}<div class="card" style="margin-top:12px"><h2>${esc(q.q)}</h2>${q.board ? '<div class="trip-play" id="board"></div>' : typed ? `<form id="typeform" class="stack"><label for="typed">Schreibe deine Antwort:</label><input id="typed" autocomplete="off" placeholder="Antwort eingeben" ${s.locked ? 'disabled' : ''} value="${esc(ans?.value || '')}"><button class="primary" ${s.locked ? 'disabled' : ''}>Prüfen</button></form>` : `<div class="answers">${q.options.map((o, i) => `<button data-answer="${i}" class="answer ${s.locked && !s.exam ? (o === q.a ? 'correct' : ans?.value === o ? 'incorrect' : '') : ''}" ${s.locked ? 'disabled' : ''}><span class="letter">${'ABCD'[i]}</span><span>${esc(o)}</span></button>`).join('')}</div>`}${s.locked ? `<div class="feedback ${!s.exam && !ans.ok ? 'bad' : ''}" role="status"><strong>${s.exam ? 'Antwort gespeichert.' : ans.ok ? '🎉 Richtig! +10 XP' : '💡 Fast! Richtig ist: ' + esc(answerText(q, q.a))}</strong>${s.exam ? '' : `<p>${esc(q.ex)}</p>`}</div><button id="nextQ" class="primary" style="margin-top:15px;width:100%">${s.i === s.items.length - 1 ? 'Ergebnis ansehen' : 'Nächste Frage'} →</button>` : `<button id="skip" class="secondary" style="margin-top:15px">${s.exam ? 'Keine Antwort' : 'Ich weiß es noch nicht'}</button>`}</div><p class="small" style="text-align:center;margin-top:12px">Mit den Tasten 1–4 kannst du Auswahlantworten geben.</p></section>`,
  );
  if (q.board) {
    const root = $('#board');
    main.querySelector('.question>p:last-child').remove();
    if (!s.locked) play(root, q, answer);
    else {
      const feedback = main.querySelector('.feedback');
      if (!s.exam && q.board.type === 'fact') {
        root.append(factReview(q, ans.value));
        if (ans.ok) root.append('Dein Buchstabe: ' + q.board.letter);
        else feedback.querySelector('strong').textContent = 'Prüfe beide Spuren noch einmal.';
      } else {
        const response = document.createElement('p');
        response.textContent =
          'Deine Antwort: ' + (s.exam ? ans.value || 'Keine Antwort' : answerText(q, ans.value));
        root.append(response);
        if (!s.exam) {
          const solved = illustration(q, true);
          if (solved) $('#nextQ').after(solved);
        }
      }
    }
  }
  function answer(v) {
    if (session !== s || s.locked || s.items[s.i] !== q) return;
    let ok = typed ? correctTyped(v, q.a) : v === q.a;
    if (!rules.answer(s, v, ok, stats())) return;
    if (!s.exam) save();
    render();
    $('#nextQ')?.focus({ preventScroll: true });
    main
      .querySelector(q.board ? '.question h2' : '.feedback')
      ?.scrollIntoView({ block: q.board ? 'start' : 'nearest' });
  }
  main
    .querySelectorAll('[data-answer]')
    .forEach((b) => (b.onclick = () => answer(q.options[Number(b.dataset.answer)])));
  let form = $('#typeform');
  if (form)
    form.onsubmit = (e) => {
      e.preventDefault();
      let v = $('#typed').value.trim();
      if (v) answer(v);
    };
  click('skip', () => answer(''));
  click('nextQ', () => {
    if (!rules.advance(s, stats())) return;
    if (s.done) {
      if (s.exam) save();
      window.LernweltAnalytics?.event(s.exam ? 'exam_completed' : 'quiz_completed');
    }
    render();
    if (!s.done) {
      const heading = main.querySelector('.question h2');
      heading.tabIndex = -1;
      heading.focus({ preventScroll: true });
    }
    main.querySelector('.question')?.scrollIntoView();
  });
}
function resultPage() {
  let s = session,
    n = s.answers.filter((a) => a.ok).length,
    p = Math.round((100 * n) / s.items.length),
    wrong = s.answers.filter((a) => !a.ok);
  put(
    `<section class="question card center"><div class="eyebrow">Mission abgeschlossen</div><h2>${p >= 90 ? '🏆 Spitzenleistung!' : p >= 65 ? '🎉 Gut gemacht!' : '🌱 Jeder Versuch macht dich besser!'}</h2><div class="result-num">${n} / ${s.items.length}</div><p>${p}% richtig · ⭐ ${10 * n} XP</p><div class="bar"><i style="width:${p}%"></i></div><div class="row" style="justify-content:center;margin:15px 0"><button class="primary" id="again">Neue Runde</button>${wrong.length ? '<button class="gold" id="retry">Fehler erneut üben</button>' : ''}<button id="resultHome">Startseite</button></div><div style="text-align:left"><h3>Deine Antworten</h3>${s.answers.map((a) => `<div class="review"><b>${a.ok ? '✅' : '❌'} ${esc(a.q.q)}</b><p class="small">Deine Antwort: ${esc(answerText(a.q, a.value))}</p>${!a.ok ? `<p><b>Richtig:</b> ${esc(answerText(a.q, a.q.a))}</p>` : ''}</div>`).join('')}</div></section>`,
  );
  const code = codeFor(s.answers);
  if (code) main.querySelector('.result-num').after(code);
  main.querySelectorAll('.review').forEach((row, i) => {
    const { q, ok } = s.answers[i];
    if (units[q.c]) {
      row.append(Object.assign(document.createElement('p'), { textContent: q.ex }));
      if (!ok && q.board && q.board.type !== 'song') {
        const pic = illustration(q, true);
        if (pic) row.append(pic);
      }
    }
  });
  main.querySelector('#resultHome').after(
    Object.assign(document.createElement('button'), {
      textContent: 'Entdeckertour',
      onclick: () => goto('tour'),
    }),
  );
  click('again', () => {
    session = null;
    render();
  });
  click('resultHome', () => goto('home'));
  click('retry', () => {
    window.LernweltAnalytics?.event('error_training_started');
    page = 'quiz';
    startQuiz(
      'all',
      wrong.length,
      'mix',
      false,
      wrong.map((a) => a.q),
    );
    render();
  });
}
const palettes = [
  '#b8dcb9',
  '#f3d9a2',
  '#dfbde2',
  '#aed9e4',
  '#f2c5ad',
  '#c3caeb',
  '#d8e6a9',
  '#f7dda9',
  '#b9daca',
  '#d5d4ee',
  '#f5c5ce',
  '#b7d7e8',
  '#e3d4a9',
  '#a8d8c6',
  '#d7c8ec',
  '#e2e8b3',
];
const mapPrefs = { area: 'by', kind: 'regions', mode: 'learn' };
function proj(p, by) {
  return by
    ? [20 + (p[0] - 8.95) * 93, 20 + (50.65 - p[1]) * 140]
    : [20 + (p[0] - 5.8) * 47, 20 + (55.15 - p[1]) * 74];
}
function mapItems() {
  return targets(mapPrefs.area, mapPrefs.kind);
}
function startMap() {
  mapState = {
    items: shuffle(mapItems()),
    index: 0,
    correct: 0,
    locked: false,
    chosen: null,
    done: false,
    learned: null,
  };
  if (mapPrefs.mode === 'quiz') mapState.items = mapState.items.slice(0, 10);
}
function mapSvg() {
  let by = mapPrefs.area === 'by',
    shapes = by ? shapesBY : shapesDE,
    kind = mapPrefs.kind,
    learn = mapPrefs.mode === 'learn',
    s = mapState,
    target = s.items[s.index];
  let view = by ? '0 0 510 510' : '0 0 480 625',
    html = `<svg viewBox="${view}" role="group" aria-label="Lernkarte ${by ? 'Bayern' : 'Deutschland'}"><g transform="translate(${by ? 463 : 441} 28)"><path d="M0 22V-4 M-5 5L0 -4 5 5" fill="none" stroke="#234b5a" stroke-width="2"/><text x="0" y="-9" font-size="12" font-weight="800" text-anchor="middle" fill="#234b5a">N</text></g>`;
  function color(name, base) {
    return s.locked && target === name
      ? '#52ad78'
      : s.chosen === name
        ? s.locked
          ? '#df817b'
          : '#f3c65e'
        : base;
  }
  function attr(n) {
    return `data-hit="${esc(n)}" tabindex="0" role="button" aria-label="${learn ? esc(n) : 'Kartenpunkt auswählen'}"`;
  }
  Object.entries(shapes).forEach(([name, d], i) => {
    let hit = kind === 'regions';
    html += `<path class="${hit ? 'region' : 'base'}" d="${d}" fill="${hit ? color(name, palettes[i % palettes.length]) : '#f4efd6'}" stroke="#fff" stroke-width="1.5" fill-rule="evenodd" ${hit ? attr(name) : ''}/>`;
  });
  if (kind === 'regions') {
    let rows = by ? districts : states;
    for (const [n, c, x, y] of rows) {
      let [px, py] = proj([x, y], by);
      if (learn || (s.locked && target === n) || s.chosen === n) {
        let label = by
          ? n
          : {
              'Mecklenburg-Vorpommern': 'Meckl.-Vorp.',
              'Baden-Württemberg': 'Baden-Württ.',
              'Nordrhein-Westfalen': 'NRW',
              'Schleswig-Holstein': 'Schleswig-H.',
              'Rheinland-Pfalz': 'Rheinland-Pf.',
              Niedersachsen: 'Niedersachsen',
              'Sachsen-Anhalt': 'Sachsen-Anh.',
            }[n] || n;
        let pos = by
          ? {
              Unterfranken: [95, 119],
              Mittelfranken: [192, 215],
              Oberfranken: [252, 109],
              Oberpfalz: [323, 195],
              Niederbayern: [387, 288],
              Oberbayern: [298, 385],
              Schwaben: [157, 375],
            }
          : {
              'Baden-Württemberg': [167, 514],
              Bayern: [305, 498],
              Berlin: [389, 201],
              Brandenburg: [402, 252],
              Bremen: [137, 159],
              Hamburg: [224, 120],
              Hessen: [174, 359],
              'Mecklenburg-Vorpommern': [331, 127],
              Niedersachsen: [185, 203],
              'Nordrhein-Westfalen': [99, 292],
              'Rheinland-Pfalz': [90, 405],
              Saarland: [73, 480],
              Sachsen: [389, 320],
              'Sachsen-Anhalt': [299, 253],
              'Schleswig-Holstein': [200, 89],
              Thüringen: [273, 331],
            };
        [px, py] = pos[n];
        html += `<text class="map-label" text-anchor="middle" x="${px}" y="${py}">${esc(label)}</text>`;
      }
    }
  }
  if (kind === 'rivers') {
    for (const [n, points] of Object.entries(by ? riversBY : riversDE)) {
      let pts = points
          .map((p) =>
            proj(p, by)
              .map((v) => v.toFixed(1))
              .join(','),
          )
          .join(' '),
        mid = proj(points[Math.floor(points.length / 2)], by);
      html += `<g class="map-hit" ${attr(n)}><polyline points="${pts}" fill="none" stroke="transparent" stroke-width="16"/><polyline class="river" points="${pts}" stroke="${color(n, '#2585b5')}" stroke-linecap="round" stroke-linejoin="round" stroke-width="3.5" fill="none" pointer-events="none"/>${learn || (s.locked && target === n) || s.chosen === n ? `<text class="map-label" x="${mid[0] + 5}" y="${mid[1] - 6}">${esc(n)}</text>` : ''}</g>`;
    }
  }
  if (kind === 'cities') {
    for (const [n, x, y] of by ? citiesBY : citiesDE) {
      let [px, py] = proj([x, y], by);
      html += `<g class="map-hit" ${attr(n)}><circle cx="${px}" cy="${py}" r="10" fill="transparent"/><circle class="dot" cx="${px}" cy="${py}" r="5" fill="${color(n, '#b5543f')}" stroke="white" stroke-width="1.5"/>${learn || (s.locked && target === n) || s.chosen === n ? `<text class="map-label" x="${px + 8}" y="${py - 6}">${esc(n)}</text>` : ''}</g>`;
    }
  }
  return html + '</svg>';
}
function atlasPage() {
  if (!mapState) startMap();
  let s = mapState,
    learn = mapPrefs.mode === 'learn',
    t = s.items[s.index],
    by = mapPrefs.area === 'by',
    k = mapPrefs.kind;
  put(
    `<div class="eyebrow">Karten-Abenteuer</div><h1>Spurensuche auf der Landkarte</h1><p>Entdecke Orte und Grenzen oder finde sie ohne Beschriftung.</p><div class="formrow"><div class="field"><label for="area">Region</label><select id="area"><option value="by" ${by ? 'selected' : ''}>Bayern</option><option value="de" ${!by ? 'selected' : ''}>Deutschland</option></select></div><div class="field"><label for="kind">Karteninhalt</label><select id="kind"><option value="regions" ${k === 'regions' ? 'selected' : ''}>${by ? 'Regierungsbezirke' : 'Bundesländer'}</option><option value="cities" ${k === 'cities' ? 'selected' : ''}>Städte</option><option value="rivers" ${k === 'rivers' ? 'selected' : ''}>Flüsse</option></select></div><div class="field"><label for="mapmode">Modus</label><select id="mapmode"><option value="learn" ${learn ? 'selected' : ''}>Entdecken (mit Namen)</option><option value="quiz" ${!learn ? 'selected' : ''}>Kartenquiz (stumm)</option></select></div></div><div class="map-layout"><div class="map-frame">${mapSvg()}</div><div class="card map-controls">${
      learn
        ? `<span class="pill">🔎 Entdecken</span><h2>${s.learned ? esc(s.learned) : 'Tippe auf die Karte!'}</h2><p>${s.learned && k === 'regions' ? `${by ? 'Regierungssitz' : 'Landeshauptstadt'}: <b>${esc((by ? districts : states).find((r) => r[0] === s.learned)?.[1])}</b>` : 'Tippe auf ein Gebiet, einen Stadtpunkt oder eine blaue Flusslinie.'}</p><div class="map-choices">${mapItems()
            .map(
              (n) =>
                `<button data-name="${esc(n)}" class="${s.learned === n ? 'selected' : ''}">${esc(n)}</button>`,
            )
            .join('')}</div><button id="challenge" class="primary">Jetzt ohne Namen üben →</button>`
        : s.done
          ? `<span class="pill">🏆 Mission geschafft</span><h2>${s.correct} von ${s.items.length} richtig!</h2><p>⭐ ${s.correct * 10} XP gesammelt.</p><button id="newMap" class="primary">Neue Kartenrunde</button>`
          : `<div class="row between"><span class="pill">Kartenquiz</span><span class="small">${s.index + 1} / ${s.items.length}</span></div><div class="bar"><i style="width:${(100 * s.index) / s.items.length}%"></i></div><h2>Finde: ${esc(t)}</h2><p>Tippe direkt auf ${k === 'regions' ? 'das richtige Gebiet' : k === 'cities' ? 'den richtigen Stadtpunkt' : 'den richtigen Fluss'}.</p>${s.locked ? `<div class="feedback ${s.chosen !== t ? 'bad' : ''}" role="status"><strong>${s.chosen === t ? '🎉 Richtig! +10 XP' : '💡 Gesucht war ' + esc(t) + '.'}</strong><p>${s.chosen !== t ? 'Das richtige Ziel ist grün markiert.' : 'Sehr gut gefunden.'}</p></div><button class="primary" id="mapNext">${s.index === s.items.length - 1 ? 'Ergebnis' : 'Weiter'} →</button>` : `<button id="mapSkip" class="secondary">Lösung zeigen</button>`}`
    }<div class="legend"><span>🟠 Städte</span><span><b>━</b> Flüsse</span><span>⬆ Norden</span></div><div class="notice">Grenzen und Flussverläufe sind für das Lernen vereinfacht; die Karten sind nicht maßstabsgetreu.</div></div></div>`,
  );
  function pick(n) {
    if (learn) {
      s.learned = n;
      s.chosen = n;
      render();
      return;
    }
    if (s.locked || s.done) return;
    s.chosen = n;
    s.locked = true;
    let ok = n === t;
    if (ok) s.correct++;
    record('m:' + mapPrefs.area + ':' + k + ':' + t, ok);
    render();
  }
  main.querySelectorAll('[data-hit]').forEach((e) => {
    e.onclick = () => pick(e.dataset.hit);
    e.onkeydown = (x) => {
      if (x.key === 'Enter' || x.key === ' ') {
        x.preventDefault();
        pick(e.dataset.hit);
      }
    };
  });
  main.querySelectorAll('[data-name]').forEach((b) => (b.onclick = () => pick(b.dataset.name)));
  for (let [id, key] of [
    ['area', 'area'],
    ['kind', 'kind'],
    ['mapmode', 'mode'],
  ])
    change(id, (v) => {
      mapPrefs[key] = v;
      startMap();
      render();
    });
  click('challenge', () => {
    mapPrefs.mode = 'quiz';
    startMap();
    render();
  });
  click('mapNext', () => {
    s.index++;
    s.locked = false;
    s.chosen = null;
    if (s.index >= s.items.length) {
      s.done = true;
      window.LernweltAnalytics?.event('map_exercise_completed');
      s.index = s.items.length - 1;
    }
    render();
  });
  click('mapSkip', () => pick(null));
  click('newMap', () => {
    startMap();
    render();
  });
}
let matchCat = 'by';
function startMatch() {
  const list = (matchCat === 'by' ? districts : states).map((row) => ({ id: row[0], answer: row[1], row }));
  const game = rules.pairs(list);
  matchState = {
    ...game,
    pairs: game.left,
    left: game.left.map((x) => x.row),
    right: game.right.map((x) => x.row),
    miss: null,
  };
}
function matchPage() {
  if (!matchState) startMatch();
  let s = matchState,
    done = s.matched.length === s.pairs.length;
  put(
    `<div class="eyebrow">Paar-Spiel</div><h1>Wer gehört zu wem?</h1><p>Verbinde jedes Gebiet mit seinem Regierungssitz oder seiner Landeshauptstadt.</p><div class="filters"><button id="mby" class="${matchCat === 'by' ? 'sel' : ''}">🏰 Bayern</button><button id="mde" class="${matchCat === 'de' ? 'sel' : ''}">🇩🇪 Deutschland</button></div><section class="card question"><div class="row between"><span class="pill">${s.matched.length} / ${s.pairs.length} Paare</span><span class="small">${s.tries} Versuche</span></div><div class="bar"><i style="width:${(100 * s.matched.length) / s.pairs.length}%"></i></div>${done ? '<div class="feedback"><strong>🏆 Alle Paare gefunden! Super!</strong></div>' : ''}<div class="matching" style="margin-top:15px"><div class="stack"><h3>${matchCat === 'by' ? 'Regierungsbezirk' : 'Bundesland'}</h3>${s.left.map((p) => matchButton(p, 0, s)).join('')}</div><div class="stack"><h3>${matchCat === 'by' ? 'Regierungssitz' : 'Hauptstadt'}</h3>${s.right.map((p) => matchButton(p, 1, s)).join('')}</div></div><div class="row" style="margin-top:14px"><button id="newMatch" class="primary">Neue Paare</button><span class="small" role="status">${s.miss ? 'Nicht ganz – probiere ein anderes Paar.' : s.picked ? 'Wähle jetzt die passende Gegenseite.' : 'Wähle eine Karte aus.'}</span></div></section>`,
  );
  function changeMatch(c) {
    matchCat = c;
    startMatch();
    render();
  }
  click('mby', () => changeMatch('by'));
  click('mde', () => changeMatch('de'));
  click('newMatch', () => {
    startMatch();
    render();
  });
  main.querySelectorAll('[data-pair]').forEach(
    (b) =>
      (b.onclick = () => {
        let n = b.dataset.pair,
          side = Number(b.dataset.side);
        s.miss = null;
        const previous = s.picked;
        const result = rules.pickPair(s, n, side);
        if (result) {
          const q = Q.find((q) => q.q.includes(' von ' + result.key + '?') && q.c === matchCat);
          if (result.done) window.LernweltAnalytics?.event('match_completed');
          if (!result.ok) s.miss = [previous, n];
          if (q) record(q.id, result.ok);
        }
        render();
      }),
  );
}
function matchButton(p, side, s) {
  let n = p[0],
    matched = s.matched.includes(n),
    cl = matched
      ? 'matched'
      : s.picked === n && s.side === side
        ? 'chosen'
        : s.miss?.includes(n)
          ? 'miss'
          : '';
  return `<button class="${cl}" data-pair="${esc(n)}" data-side="${side}" ${matched ? 'disabled' : ''}>${matched ? '✓ ' : ''}${esc(p[side])}</button>`;
}
function progressPage() {
  let s = stats();
  const due = rules.review(index, s).filter((q) => !s.wrong[q.id]);
  const mapDue = Object.entries(s.learning?.reviews || {})
    .filter(([id, r]) => id.startsWith('m:') && !s.wrong[id] && r.due <= Date.now())
    .map(([id]) => id);
  let wrong = Q.filter((q) => s.wrong[q.id]),
    mapWrong = Object.keys(s.wrong).filter((x) => x.startsWith('m:'));
  put(
    `<div class="eyebrow">Schatzkammer</div><h1>Lernfortschritt: ${esc(profile)}</h1><div class="statgrid"><div class="stat"><b>⭐ ${s.xp}</b><span>XP</span></div><div class="stat"><b>${s.correct}/${s.total}</b><span>Richtige Antworten</span></div><div class="stat"><b>🔥 ${s.best}</b><span>Beste Quiz-Serie</span></div></div><div class="sectionhead"><h2>Deine Lerngebiete</h2></div><div class="grid">${Object.entries(
      categories,
    )
      .map(([c, n]) => {
        let a = Q.filter((q) => q.c === c),
          b = a.filter((q) => s.seen[q.id] && !s.wrong[q.id]).length;
        return `<div class="card"><h3>${icons[c]} ${n}</h3><div class="bar"><i style="width:${(100 * b) / a.length}%"></i></div><p class="small">${b} von ${a.length} Wissensfragen sicher gelöst</p><button class="secondary" data-train="${c}" style="margin-top:9px">Üben</button></div>`;
      })
      .join(
        '',
      )}</div><div class="sectionhead"><h2>Wiederholen</h2></div><div class="card">${due.length ? '<button id="review">Fällige Fragen üben (' + due.length + ')</button>' : 'Keine fälligen Wissensfragen.'}${mapDue.map((id, i) => '<button data-maperror="' + (mapWrong.length + i) + '">' + esc(id.split(':').at(-1)) + ' wiederholen</button>').join('')}</div><div class="sectionhead"><h2>Fehlertraining</h2></div><div class="card"><h3>${wrong.length} Wissensfragen · ${mapWrong.length} Kartenpunkte</h3><p>${wrong.length || mapWrong.length ? 'Hier kannst du offene Fehler gezielt wiederholen. Sobald du richtig antwortest, verschwindet die Aufgabe aus der Fehlerliste.' : 'Noch keine offenen Fehler. Starte eine Quizrunde!'}</p>${wrong.length ? `<button id="errorQuiz" class="primary" style="margin-top:10px">Offene Fragen üben</button>` : ''}${mapWrong.length ? `<div class="learnlist">${mapWrong.map((x, i) => `<button class="secondary" data-maperror="${i}">${esc(x.split(':').at(-1))} auf der Karte üben</button>`).join('')}</div>` : ''}</div><div class="sectionhead"><h2>Abzeichen</h2></div><div class="grid">${[
      ['🌱', 'Entdecker', s.xp >= 50, '50 XP'],
      [
        '🧭',
        'Karten-Profi',
        Object.keys(s.seen).filter((x) => x.startsWith('m:')).length >= 15,
        '15 Kartenpunkte',
      ],
      ['🔥', 'Rätsel-Ass', s.best >= 10, '10 richtige Antworten in Folge'],
      [
        '🏆',
        'HSU-Champion',
        s.exams.some((e) => e.correct / e.total >= 0.9 && e.total >= 20),
        '90 % in einer 20-Fragen-Probe',
      ],
      [
        '📚',
        'Wissens-Schatz',
        Q.filter((q) => s.seen[q.id] && !s.wrong[q.id]).length >= 50,
        '50 Wissensfragen',
      ],
      ['💎', 'Super-Forscher', s.xp >= 1000, '1.000 XP'],
    ]
      .map(
        ([e, t, ok, goal]) =>
          `<div class="card center" style="border-style:${ok ? 'solid' : 'dashed'}"><div style="font-size:30px">${e}</div><b>${t}</b><p class="small">${ok ? 'Freigeschaltet!' : goal}</p></div>`,
      )
      .join('')}</div><div class="sectionhead"><h2>Geschriebene Generalproben</h2></div><div class="card">${
      s.exams.length
        ? s.exams
            .slice()
            .reverse()
            .map(
              (e) =>
                `<div class="learnitem"><span>${esc(e.date)}</span><b>${e.correct} / ${e.total} · ${Math.round((e.correct / e.total) * 100)}%</b></div>`,
            )
            .join('')
        : 'Noch keine Probe geschrieben.'
    }</div><div class="row" style="margin-top:15px"><button id="reset" class="secondary danger">Spielstand zurücksetzen</button></div>`,
  );
  main.querySelectorAll('[data-train]').forEach(
    (b) =>
      (b.onclick = () => {
        page = 'quiz';
        category = b.dataset.train;
        session = null;
        render();
      }),
  );
  click('review', () => {
    page = 'quiz';
    startQuiz('all', due.length, 'mix', false, due);
    render();
  });
  click('errorQuiz', () => {
    window.LernweltAnalytics?.event('error_training_started');
    page = 'quiz';
    startQuiz('all', wrong.length, 'mix', false, wrong);
    render();
  });
  main.querySelectorAll('[data-maperror]').forEach(
    (b) =>
      (b.onclick = () => {
        window.LernweltAnalytics?.event('error_training_started');
        let [, area, kind, target] = mapWrong.concat(mapDue)[Number(b.dataset.maperror)].split(':');
        page = 'atlas';
        Object.assign(mapPrefs, { area, kind, mode: 'quiz' });
        startMap();
        mapState.items = [target];
        render();
      }),
  );
  click('reset', () => {
    if (confirm('Nur den Spielstand von ' + profile + ' wirklich löschen?')) {
      LW.reset(MODULE_ID, profileId);
      currentStats = LW.stats(MODULE_ID, profileId);
      save();
      render();
    }
  });
}
document.addEventListener('keydown', (e) => {
  if (
    (page === 'quiz' || page === 'exam') &&
    session &&
    !session.locked &&
    !session.done &&
    !['INPUT', 'SELECT', 'TEXTAREA'].includes(document.activeElement?.tagName) &&
    /^[1-4]$/.test(e.key)
  ) {
    main.querySelector(`[data-answer="${Number(e.key) - 1}"]`)?.click();
  }
});
render();
addEventListener('pagehide', silence);
addEventListener('pageshow', (e) => {
  if (e.persisted) location.reload();
});
addEventListener('storage', (e) => {
  if (e.key === 'lernwelt.platform.v1' || e.key === null) location.reload();
});
if ('serviceWorker' in navigator) navigator.serviceWorker.register('../../../../sw.js').catch(() => {});
