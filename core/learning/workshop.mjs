import { button, el, group } from './ui.mjs';

// A station shares one manipulative between free exploration, practice and review.
export function station(key, title, skill, guide, render, examples, tag = 'Lehrplanbezug') {
  const tasks = examples.map(([slug, prompt, answer, explanation, model], i) => ({
    id: 'werkstatt.' + key + '.' + slug,
    skill,
    prompt,
    answer,
    explanation,
    model,
    tag,
    level: Math.min(3, 1 + Math.floor(i / 2)),
    options: [],
    kind: 'interactive',
    station: key,
  }));
  return { key, title, guide, render, tasks };
}

export function registerStations(mod, index) {
  if (!mod.stations?.length) throw Error('Mitmachstationen fehlen');
  const stations = new Map();
  for (const s of mod.stations) {
    if (
      !/^[a-z][a-z0-9-]*$/.test(s.key) ||
      !s.title ||
      !s.guide ||
      stations.has(s.key) ||
      !s.tasks.length ||
      typeof s.render !== 'function'
    )
      throw Error('Station prüfen: ' + s.key);
    stations.set(s.key, s);
    for (const q of s.tasks) {
      const t = mod.topics.find((t) => t.id === q.skill);
      if (
        !t ||
        q.station !== s.key ||
        q.id.length > 300 ||
        !['Lehrplanbezug', 'Vertiefung', 'Zusatzwissen'].includes(q.tag) ||
        index.has(q.id) ||
        ![q.prompt, q.answer, q.explanation].every((v) => typeof v === 'string' && v.trim())
      )
        throw Error('Mitmachaufgabe prüfen: ' + q.id);
      index.set(q.id, { ...q, source: t.source });
    }
  }
  return stations;
}

// Controls remain mounted while the picture changes, preserving keyboard focus.
export function board(q, s, submit) {
  const area = group('workbench');
  const stage = group('apparatus');
  const result = el('output');
  result.setAttribute('aria-live', 'polite');
  const actions = group('actions');
  let read;
  function reset() {
    stage.replaceChildren();
    result.textContent = '';
    read = s.render(
      stage,
      q.model,
      (text) => {
        result.textContent = text;
      },
      !submit,
    );
  }
  reset();
  actions.append(button('Zurücksetzen', reset));
  if (submit)
    actions.append(
      button(
        'Prüfen',
        () => {
          const value = read();
          if (!value) {
            result.textContent = 'Probiere zuerst etwas aus.';
            return;
          }
          submit(value, value === q.answer);
        },
        'primary',
      ),
    );
  area.append(el('p', s.guide, 'guide'), stage, result, actions);
  return area;
}
export function drawing(markup, viewBox = '0 0 300 180') {
  const node = el('div', undefined, 'diagram');
  node.setAttribute('aria-hidden', 'true');
  node.innerHTML = `<svg viewBox="${viewBox}" fill="none" stroke="#193d4f" stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5">${markup}</svg>`;
  return node;
}
export function tools(target, entries, update) {
  const row = group('tool-row');
  for (const [label, value] of entries) row.append(button(label, () => update(value)));
  target.append(row);
  return row;
}
export function toggle(b, selected) {
  b.setAttribute('aria-pressed', String(selected));
}
