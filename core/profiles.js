/* Lernwelt: versioned, browser-local profile and progress API. */
(function (root) {
  'use strict';
  const KEY = 'lernwelt.platform.v1',
    LEGACY = 'lernwelt-hsu-heimat-v1',
    LEGACY_ACTIVE = 'lernwelt-hsu-heimat-profile',
    HSU = 'klasse-4.hsu.heimat-expedition';
  const avatars = ['🦊', '🐼', '🦁', '🐱', '🦄', '🐲', '🐸', '🐶', '🐨', '🦉', '🐧', '🤖'];
  const guest = { id: 'guest', name: 'Gast', grade: 4, avatar: '👤' };
  const fresh = () => ({ version: 1, active: 'guest', profiles: [{ ...guest }], progress: {} });
  const blank = () => ({ xp: 0, correct: 0, total: 0, seen: {}, wrong: {}, best: 0, exams: [] });
  const own = (o, k) => Object.prototype.hasOwnProperty.call(o, k);
  const obj = (o) => o && typeof o === 'object' && !Array.isArray(o);
  const idOK = (s) =>
    typeof s === 'string' &&
    /^[a-zA-Z0-9][a-zA-Z0-9._-]{0,100}$/.test(s) &&
    !['constructor', 'prototype'].includes(s);
  const num = (n) => Number.isSafeInteger(n) && n >= 0;
  const clone = (o) => JSON.parse(JSON.stringify(o));
  const validName = (n) => typeof n === 'string' && n.trim().length > 0 && n.trim().length <= 40;
  function validateLearning(data) {
    if (data === undefined) return {};
    if (!obj(data) || data.version !== 1 || !obj(data.skills) || !obj(data.reviews))
      throw Error('Ungültige Lernplanung');
    const skills = {},
      reviews = {};
    for (const [id, x] of Object.entries(data.skills)) {
      if (
        !idOK(id) ||
        !obj(x) ||
        ![1, 2, 3].includes(x.level) ||
        !Array.isArray(x.recent) ||
        x.recent.length > 4 ||
        !x.recent.every((v) => typeof v === 'boolean')
      )
        throw Error('Ungültige Kompetenz');
      skills[id] = { level: x.level, recent: x.recent.slice() };
    }
    for (const [id, x] of Object.entries(data.reviews)) {
      if (
        !id ||
        id.length > 300 ||
        ['__proto__', 'constructor', 'prototype'].includes(id) ||
        !obj(x) ||
        !num(x.step) ||
        x.step > 5 ||
        !num(x.due)
      )
        throw Error('Ungültige Wiederholung');
      reviews[id] = { step: x.step, due: x.due };
    }
    return { learning: { version: 1, skills, reviews } };
  }
  // Optional chess milestones contain no positions, names or answer histories.
  function validateChess(data) {
    if (data === undefined) return {};
    if (
      !obj(data) ||
      typeof data.started !== 'boolean' ||
      !num(data.assisted) ||
      !Array.isArray(data.wins) ||
      data.wins.length > 32 ||
      !data.wins.every(idOK)
    )
      throw Error('Ungültiger Schachfortschritt');
    return { chess: { started: data.started, assisted: data.assisted, wins: [...new Set(data.wins)] } };
  }
  function validateStats(s) {
    if (
      !obj(s) ||
      !['xp', 'correct', 'total', 'best'].every((k) => num(s[k])) ||
      s.correct > s.total ||
      !obj(s.seen) ||
      !obj(s.wrong) ||
      !Array.isArray(s.exams)
    )
      throw Error('Ungültiger Lernstand');
    for (const m of [s.seen, s.wrong])
      for (const [k, v] of Object.entries(m))
        if (!k || k.length > 300 || ['__proto__', 'constructor', 'prototype'].includes(k) || !num(v))
          throw Error('Ungültige Fragen-ID');
    for (const e of s.exams)
      if (
        !obj(e) ||
        typeof e.date !== 'string' ||
        e.date.length > 100 ||
        !num(e.correct) ||
        !num(e.total) ||
        !e.total ||
        e.correct > e.total
      )
        throw Error('Ungültige Probe');
    return {
      ...validateLearning(s.learning),
      ...validateChess(s.chess),
      xp: s.xp,
      correct: s.correct,
      total: s.total,
      best: s.best,
      seen: { ...s.seen },
      wrong: { ...s.wrong },
      exams: s.exams.map((e) => ({ date: e.date, correct: e.correct, total: e.total })),
    };
  }
  function validate(d) {
    if (!obj(d) || d.version !== 1 || !Array.isArray(d.profiles) || !obj(d.progress))
      throw Error('Unbekanntes Sicherungsformat');
    const ids = new Set(),
      profiles = d.profiles.map((p) => {
        if (
          !obj(p) ||
          !idOK(p.id) ||
          ids.has(p.id) ||
          !validName(p.name) ||
          ![1, 2, 3, 4].includes(p.grade) ||
          !(p.id === 'guest' ? p.avatar === '👤' : avatars.includes(p.avatar))
        )
          throw Error('Ungültiges Profil');
        ids.add(p.id);
        return p.id === 'guest'
          ? { ...guest }
          : { id: p.id, name: p.name.trim(), grade: p.grade, avatar: p.avatar };
      });
    if (!ids.has('guest') || !ids.has(d.active)) throw Error('Aktives Profil fehlt');
    const progress = {};
    for (const [pid, modules] of Object.entries(d.progress)) {
      if (!ids.has(pid) || !obj(modules)) throw Error('Unbekanntes Profil');
      progress[pid] = {};
      for (const [mid, s] of Object.entries(modules)) {
        if (!idOK(mid)) throw Error('Ungültiges Modul');
        progress[pid][mid] = validateStats(s);
      }
    }
    return { version: 1, active: d.active, profiles, progress };
  }
  let damaged = false;
  let memory = fresh(),
    persistent = true,
    warning = '';
  function readRaw(k) {
    try {
      return root.localStorage.getItem(k);
    } catch (e) {
      persistent = false;
      warning = 'Speichern nicht verfügbar. Änderungen bleiben nur auf dieser Seite.';
      return null;
    }
  }
  function write(d) {
    memory = d;
    if (damaged) return false;
    try {
      root.localStorage.setItem(KEY, JSON.stringify(d));
      persistent = true;
      warning = '';
      return true;
    } catch (e) {
      persistent = false;
      warning = 'Speichern nicht verfügbar. Bitte Sicherung exportieren.';
      return false;
    }
  }
  function initialize() {
    const raw = readRaw(KEY);
    if (raw !== null) {
      try {
        memory = validate(JSON.parse(raw));
        return;
      } catch (e) {
        persistent = false;
        damaged = true;
        warning = 'Gespeicherte Daten sind beschädigt. Bitte Sicherung wiederherstellen.';
        return;
      }
    }
    const legacy = readRaw(LEGACY);
    if (legacy !== null) {
      try {
        const l = JSON.parse(legacy),
          active = readRaw(LEGACY_ACTIVE),
          d = fresh();
        for (const [name, id, avatar] of [
          ['Spieler 1', 'legacy-player-1', '🦊'],
          ['Spieler 2', 'legacy-player-2', '🐼'],
          ['Gast', 'guest', '👤'],
        ]) {
          if (!own(l, name) && active !== name) continue;
          if (id !== 'guest') d.profiles.push({ id, name, avatar, grade: 4 });
          if (own(l, name)) d.progress[id] = { [HSU]: validateStats(l[name]) };
          if (active === name) d.active = id;
        }
        write(d);
      } catch (e) {
        warning = 'Alter HSU-Spielstand konnte nicht übernommen werden. Die Originaldaten bleiben erhalten.';
      }
    }
  }
  initialize();
  function read() {
    const raw = readRaw(KEY);
    if (raw !== null && persistent) {
      try {
        memory = validate(JSON.parse(raw));
      } catch (e) {
        damaged = true;
        persistent = false;
        warning = 'Gespeicherte Daten konnten nicht gelesen werden.';
      }
    }
    return clone(memory);
  }
  function mutate(fn) {
    const d = read();
    fn(d);
    return write(d);
  }
  function profile(id) {
    return read().profiles.find((p) => p.id === id) || { ...guest };
  }
  function setActive(id) {
    return mutate((d) => {
      if (!d.profiles.some((p) => p.id === id)) throw Error('Profil fehlt');
      d.active = id;
    });
  }
  function edit(id, name, grade, avatar) {
    if (!validName(name) || ![1, 2, 3, 4].includes(grade) || !avatars.includes(avatar))
      throw Error('Bitte gültigen Namen, Klasse und Avatar wählen.');
    return mutate((d) => {
      if (id) {
        const p = d.profiles.find((p) => p.id === id && id !== 'guest');
        if (!p) throw Error('Profil fehlt');
        Object.assign(p, { name: name.trim(), grade, avatar });
      } else {
        const newId =
          'p-' +
          (root.crypto?.randomUUID?.() ||
            Date.now().toString(36) + '-' + Math.random().toString(36).slice(2));
        d.profiles.push({ id: newId, name: name.trim(), grade, avatar });
        d.active = newId;
      }
    });
  }
  function remove(id) {
    if (id === 'guest') throw Error('Gast kann nicht gelöscht werden');
    return mutate((d) => {
      d.profiles = d.profiles.filter((p) => p.id !== id);
      delete d.progress[id];
      if (d.active === id) d.active = 'guest';
    });
  }
  function stats(mid, id = read().active) {
    return read().progress[id]?.[mid] || blank();
  }
  function save(mid, id, s) {
    if (!idOK(mid)) throw Error('Ungültiges Modul');
    const clean = validateStats(s);
    return mutate((d) => {
      if (!d.profiles.some((p) => p.id === id)) throw Error('Profil fehlt');
      (d.progress[id] ??= {})[mid] = clean;
    });
  }
  function reset(mid, id) {
    return mutate((d) => {
      if (d.progress[id]) delete d.progress[id][mid];
    });
  }
  function summary(id = read().active) {
    const modules = read().progress[id] || {},
      values = Object.values(modules),
      sum = (k) => values.reduce((a, s) => a + s[k], 0),
      xp = sum('xp');
    return {
      xp,
      level: Math.floor(xp / 250) + 1,
      next: 250 - (xp % 250),
      total: sum('total'),
      correct: sum('correct'),
      exams: values.flatMap((s) => s.exams),
      modules,
      badges: [
        { icon: '🌱', title: 'Entdecker', earned: xp >= 50 },
        { icon: '🔥', title: 'Rätsel-Ass', earned: values.some((s) => s.best >= 10) },
        {
          icon: '🏆',
          title: 'Proben-Profi',
          earned: values.some((s) => s.exams.some((e) => e.total >= 20 && e.correct / e.total >= 0.9)),
        },
        { icon: '💎', title: 'Super-Forscher', earned: xp >= 1000 },
      ],
    };
  }
  function restore(json) {
    const d = validate(JSON.parse(json));
    damaged = false;
    return write(d);
  }
  root.Lernwelt = {
    version: 1,
    avatars,
    read,
    profile,
    active: () => profile(read().active),
    setActive,
    edit,
    remove,
    stats,
    save,
    reset,
    summary,
    backup: () => JSON.stringify(read(), null, 2),
    restore,
    status: () => ({ persistent, warning }),
  };
})(globalThis);
