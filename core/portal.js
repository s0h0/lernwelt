import { el, button } from './learning/ui.mjs';
const LW = Lernwelt,
  $ = (id) => document.getElementById(id);
function put(id, ...children) {
  $(id).replaceChildren(...children);
}
function notice(msg) {
  $('notice').hidden = !msg;
  $('notice').textContent = msg || '';
}
let catalog = null,
  editing = null,
  grade = LW.active().grade;
for (const a of LW.avatars) {
  const o = el('option', a);
  o.value = a;
  $('avatar').append(o);
}
function showEditor(id = null) {
  editing = id;
  const p = id ? LW.profile(id) : null;
  $('profileEditor').open = true;
  $('name').value = p?.name || '';
  $('profileGrade').value = p?.grade || grade;
  $('avatar').value = p?.avatar || LW.avatars[0];
  $('deleteProfile').hidden = !id;
  $('name').focus();
}
function closeEditor() {
  editing = null;
  $('profileEditor').open = false;
  $('profileForm').reset();
  $('deleteProfile').hidden = true;
}
$('profileEditor').addEventListener('toggle', () => {
  if (!$('profileEditor').open) {
    editing = null;
    $('profileForm').reset();
    $('deleteProfile').hidden = true;
  }
});
$('cancelEdit').onclick = closeEditor;
$('profileForm').onsubmit = (e) => {
  e.preventDefault();
  try {
    const creating = !editing;
    LW.edit(editing, $('name').value, Number($('profileGrade').value), $('avatar').value);
    if (creating) window.LernweltAnalytics?.event('profile_created');
    grade = LW.active().grade;
    closeEditor();
    render();
  } catch (err) {
    notice(err.message);
  }
};
$('deleteProfile').onclick = () => {
  if (editing && confirm('Dieses Profil und alle zugehörigen Lernstände wirklich löschen?')) {
    LW.remove(editing);
    grade = LW.active().grade;
    closeEditor();
    render();
  }
};
$('export').onclick = () => {
  const url = URL.createObjectURL(new Blob([LW.backup()], { type: 'application/json' }));
  const a = el('a');
  a.href = url;
  a.download = 'lernwelt-sicherung.json';
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 2000);
};
$('import').onclick = () => $('backupFile').click();
$('backupFile').onchange = async (e) => {
  const f = e.target.files[0];
  e.target.value = '';
  if (!f) return;
  if (f.size > 10000000) {
    notice('Sicherung ist zu groß.');
    return;
  }
  if (!confirm('Alle aktuellen lokalen Profile und Lernstände durch diese Sicherung ersetzen?')) return;
  try {
    const ok = LW.restore(await f.text());
    grade = LW.active().grade;
    render();
    notice(
      ok
        ? 'Sicherung wiederhergestellt.'
        : 'Sicherung nur für diese Seite geladen; lokales Speichern nicht verfügbar.',
    );
  } catch (err) {
    notice('Import nicht möglich: ' + err.message);
  }
};
function moduleCard(m) {
  const s = LW.stats(m.id),
    p = el('article', undefined, 'panel');
  p.append(
    el('h3', m.icon + ' ' + m.title),
    el('p', m.description),
    el('p', m.topic + ' · ' + s.xp + ' XP', 'muted'),
  );
  const due = new Set(Object.keys(s.wrong));
  for (const [id, r] of Object.entries(s.learning?.reviews || {})) if (r.due <= Date.now()) due.add(id);
  if (due.size)
    p.append(
      el('strong', due.size === 1 ? '1 Aufgabe zum Wiederholen' : due.size + ' Aufgaben zum Wiederholen'),
    );
  const a = el('a', 'Lernabenteuer starten', 'moduleLink');
  a.href = m.path;
  a.setAttribute('aria-label', m.title + ' – Lernabenteuer starten');
  p.append(a);
  return p;
}
function render() {
  const p = LW.active(),
    s = LW.summary();
  $('greeting').textContent = 'Hallo, ' + (p.id === 'guest' ? 'Lernchampion' : p.name) + '! 👋';
  put(
    'heroStats',
    el('span', '⭐ ' + s.xp + ' XP'),
    el('span', '🏆 Level ' + s.level),
    el('span', s.next + ' XP bis zum nächsten Level'),
  );
  const cards = LW.read().profiles.map((p) => {
    const b = button(
      '',
      () => {
        LW.setActive(p.id);
        grade = p.grade;
        closeEditor();
        render();
      },
      'profileCard',
    );
    b.setAttribute('aria-pressed', String(p.id === LW.active().id));
    b.append(
      el('span', p.avatar, 'avatar'),
      el('span', p.name),
      el('small', p.id === 'guest' ? 'Ohne Anmeldung' : p.grade + '. Klasse'),
    );
    return b;
  });
  cards.push(button('＋ Neues Profil', () => showEditor(), 'profileCard'));
  if (p.id !== 'guest') cards.push(button('✏️ Profil bearbeiten', () => showEditor(p.id), 'profileCard'));
  put('profileCards', ...cards);
  if (catalog) {
    const adventures = catalog.modules.filter((m) => m.type === 'preschool' && m.status === 'published');
    const links = adventures.map((preschool) => {
      const cover = el('img');
      cover.src = preschool.path.replace('index.html', 'fox.svg');
      cover.alt = '';
      const text = el('div');
      text.append(
        el('strong', 'VORSCHULE · ' + (preschool.age || '5–6') + ' JAHRE'),
        el('h2', preschool.title),
        el('p', preschool.description),
      );
      const link = el('a', undefined, 'preschool-link');
      link.href = preschool.path;
      link.append(cover, text, el('span', '▶  Los geht’s', 'moduleLink'));
      return link;
    });
    put('vorschule', ...links);
    $('vorschule').hidden = !links.length;
    const select = $('gradeFilter');
    select.replaceChildren(
      ...catalog.grades.map((n) => {
        const o = el('option', n + '. Klasse');
        o.value = n;
        return o;
      }),
    );
    select.value = grade;
    select.onchange = () => {
      grade = Number(select.value);
      render();
    };
    put(
      'subjectCards',
      ...catalog.subjects.map((sub) => {
        const card = el('article', undefined, 'subject');
        card.style.background = sub.color;
        card.append(el('h3', sub.icon + ' ' + sub.title));
        const modules = catalog.modules.filter(
          (m) => m.grade === grade && m.subject === sub.id && m.status === 'published',
        );
        if (!modules.length) card.append(el('p', 'Weitere Lernabenteuer folgen.'));
        else card.append(...modules.map(moduleCard));
        return card;
      }),
    );
  }
  put(
    'summary',
    el(
      'p',
      s.correct +
        ' von ' +
        s.total +
        ' Antworten richtig · ' +
        s.exams.length +
        ' geschriebene Generalproben',
    ),
    el('p', 'Level ' + s.level + ' · ' + s.next + ' XP bis zum nächsten Level'),
  );
  const bar = el('progress');
  bar.max = 250;
  bar.value = s.xp % 250;
  bar.setAttribute('aria-label', 'Fortschritt zum nächsten Level');
  $('summary').append(bar);
  put(
    'badges',
    ...s.badges.map((b) => {
      const d = el('div', undefined, 'panel badge' + (b.earned ? '' : ' locked'));
      d.append(
        el('span', b.icon, 'avatar'),
        el('strong', b.title),
        el('p', b.earned ? 'Freigeschaltet' : 'Noch zu entdecken', 'muted'),
      );
      return d;
    }),
  );
  const reports = Object.entries(s.modules).map(([id, m]) => {
    const meta = catalog?.modules.find((x) => x.id === id),
      d = el('article', undefined, 'panel');
    d.append(
      el('h3', meta?.title || id),
      el(
        'p',
        m.xp +
          ' XP · ' +
          m.correct +
          '/' +
          m.total +
          ' richtig · ' +
          Object.keys(m.wrong).length +
          ' offene Fehler',
      ),
    );
    for (const ex of m.exams.slice().reverse())
      d.append(
        el(
          'p',
          ex.date +
            ' · ' +
            ex.correct +
            '/' +
            ex.total +
            ' (' +
            Math.round((100 * ex.correct) / ex.total) +
            ' %)',
          'muted',
        ),
      );
    return d;
  });
  put('moduleProgress', ...(reports.length ? reports : [el('p', 'Noch keine Lernaktivität.', 'muted')]));
  const status = LW.status();
  notice(status.warning || (!status.persistent ? 'Lokaler Speicher ist nicht verfügbar.' : ''));
}
render();
fetch('core/catalog.json')
  .then((r) => {
    if (!r.ok) throw Error('catalog');
    return r.json();
  })
  .then((c) => {
    catalog = c;
    render();
  })
  .catch(() =>
    put('subjectCards', el('p', 'Lernwelten konnten nicht geladen werden. Bitte erneut online öffnen.')),
  );
addEventListener('pageshow', () => {
  grade = LW.active().grade;
  render();
});
addEventListener('storage', (e) => {
  if (e.key === 'lernwelt.platform.v1') {
    grade = LW.active().grade;
    render();
  }
});
if ('serviceWorker' in navigator) {
  navigator.serviceWorker
    .register('sw.js')
    .then(() => navigator.serviceWorker.ready)
    .then(() => ($('offlineStatus').textContent = ' · Offline-Modus vorbereitet'))
    .catch(() => {});
}
