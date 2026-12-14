import { button, el, group } from './ui.mjs';

// Decorative drawings. All titles, instructions and outcomes are actual text.
const pictures = {
  uhr: '<circle cx="36" cy="33" r="28" fill="#6ac9b8"/><circle cx="36" cy="33" r="23" fill="#fffbed"/><path d="M36 13v4m0 32v4M16 33h4m32 0h4M36 33l-11 6" stroke-width="4"/><path d="M36 33V20" stroke="#dc623f" stroke-width="4"/>',
  kasse:
    '<path fill="#f3bd55" d="M6 38h35v16Q24 62 6 54Z"/><ellipse cx="23" cy="38" rx="17" ry="5" fill="#ffdf84"/><circle cx="44" cy="29" r="22" fill="#ffc956"/><circle cx="44" cy="29" r="16" fill="#fff4c0"/><path d="M51 21Q37 15 37 29t14 8M33 26h13m-13 6h13"/>',
  perlen:
    '<rect x="7" y="6" width="56" height="52" rx="5" fill="#ffe5ae"/><path d="M8 19h54M8 32h54M8 45h54"/><path stroke="#e76c4c" stroke-width="9" stroke-dasharray="1 11" d="M16 19h26M16 45h14"/><path stroke="#218478" stroke-width="9" stroke-dasharray="1 11" d="M41 32h14"/>',
  sprung:
    '<ellipse cx="36" cy="36" rx="29" ry="20" fill="#a3d986"/><circle cx="21" cy="18" r="12" fill="#fff"/><circle cx="51" cy="18" r="12" fill="#fff"/><circle cx="22" cy="20" r="4" fill="#193d4f"/><circle cx="50" cy="20" r="4" fill="#193d4f"/><path d="M20 38q17 16 32 0"/>',
  spiegelbild:
    '<path fill="#77c8b7" d="M28 34Q-3 -18 8 38q1 23 20 9Z"/><path fill="#ffcd69" d="M44 34q31-52 20 4Q63 61 44 47Z"/><path d="M36 5v54" stroke-dasharray="5 5"/>',
  tuerme:
    '<path fill="#ffcf64" d="M7 32h23v23H7z"/><path fill="#66c9b5" d="M35 32h23v23H35z"/><path fill="#f38a6a" d="M35 5h23v23H35z"/><path d="M13 38h10m18 0h10M41 11h10" stroke="#fff"/>',
  lupe: '<path d="m43 40 17 17" stroke-width="10"/><circle cx="29" cy="26" r="21" fill="#a0dcdf"/><path d="M19 36 29 15l10 21m-16-6h13" stroke-width="4"/>',
  silben:
    '<rect x="4" y="10" width="28" height="32" rx="4" fill="#ffca64"/><rect x="40" y="10" width="28" height="32" rx="4" fill="#8bd0bf"/><path d="M6 48q12 18 24 0m12 0q12 18 24 0M11 20h15m-15 9h8m28-9h13m-13 9h7"/>',
  finden:
    '<path fill="#fffdf3" d="M5 10h62v45H5z"/><path d="M14 20h20m8 0h16M14 43h14m6 0h23"/><path d="M14 32h31" stroke="#ffc956" stroke-width="10"/><path d="M14 32h31m8 0h6"/>',
  satzbau:
    '<path d="M6 9h35v19H6Z" fill="#f69570"/><path d="M48 9h17v19H48Z" fill="#fcd46c"/><path d="M6 37h22v18H6Z" fill="#8dd8b7"/><path d="M35 37h30v18H35Z" fill="#94cdec"/>',
  ort: '<path d="M11 54h50M16 48h40M19 24v24m12-24v24m11-24v24m11-24v24" stroke-width="5"/><path fill="#ffa277" d="m5 23 31-18 31 18Z"/>',
  ratssaal:
    '<path fill="#92d7ca" d="M8 28h56v29H8z"/><path d="M18 37h36"/><path fill="#fff6da" d="m25 37-6-24 29-8 9 32Z"/><path d="m29 22 7 5 8-12" stroke="#176c57" stroke-width="4"/>',

  learn:
    '<path fill="#4ab79d" d="M7 17h58v38H7z"/><path fill="#fffdf3" d="M11 12q14-5 25 3 12-8 25-3v37q-14-4-25 3-11-7-25-3Z"/><path d="M36 15v37M17 24h12m-12 8h12m-12 8h8m18-16h11m-11 8h11m-11 8h7"/><path fill="#f1a054" d="M44 9v14l4-4 4 4V9Z"/>',
  explore:
    '<path fill="#9ad7b6" d="M6 17 24 9l21 8 20-8v39l-20 8-21-8-18 8Z"/><path fill="#ffe5a0" d="M24 9v39l21 8V17Z"/><path d="m6 45 18-21 21 18 20-15" stroke="#fff9ee" stroke-width="5"/><path fill="#ee8265" d="M49 32Q28 13 43 7a11 11 0 0 1 16 9q0 6-10 16Z"/><circle fill="#fffdf3" cx="49" cy="16" r="4"/><path d="m12 28 8 8m-8 0 8-8"/>',
  train:
    '<circle cx="32" cy="34" r="25" fill="#ec8369"/><circle cx="32" cy="34" r="17" fill="#fffdf6"/><circle cx="32" cy="34" r="9" fill="#ffc459"/><path d="M32 34 58 8"/><path fill="#78cfb7" d="M49 17V9l9-7v8h8l-8 8Z"/>',
  games:
    '<path fill="#8bc8ea" d="M8 45Q10 10 24 14l12 4 12-4q14-4 16 31 0 14-13 4l-7-7H28l-7 7Q8 59 8 45Z"/><path d="M17 30h14m-7-7v14" stroke-width="5"/><circle cx="46" cy="34" r="4" fill="#ffcc65"/><circle cx="54" cy="25" r="4" fill="#f08672"/><path d="M36 18V8h8"/>',
  exam: '<rect x="13" y="9" width="40" height="49" rx="5" fill="#77c8b7"/><rect x="18" y="14" width="30" height="39" rx="2" fill="#fffdf3"/><rect x="25" y="5" width="16" height="12" rx="3" fill="#ffbc5c"/><path d="m22 27 3 3 6-7m-9 16 3 3 6-7m4-8h8m-8 11h6"/><path fill="#fdaf60" d="m43 52 3-12 14-24 7 4-14 24Z"/>',
  progress:
    '<path fill="#ffd46a" d="M23 15H9q0 21 19 21m21-21h14q0 21-19 21M20 9h32q0 31-16 32Q20 40 20 9Zm14 32v9H23v7h26v-7H38v-9Z"/><path fill="#fffdf3" d="m36 14 3 6 6 1-5 5 1 6-5-3-5 3 1-6-5-5 6-1Z"/>',
  start:
    '<path d="M13 30v26h46V30" fill="#ffe6aa"/><path d="M5 31 36 6l31 25-6 7-25-21L11 38Z" fill="#ef8e71"/><path d="M29 56V37h14v19" fill="#68c7ba"/>',
};
export function picture(key) {
  const frame = el('span', undefined, 'mission-picture');
  frame.setAttribute('aria-hidden', 'true');
  frame.innerHTML = `<svg viewBox="0 0 72 64" fill="none" stroke="#193d4f" stroke-linecap="round" stroke-linejoin="round" stroke-width="2.4">${pictures[key] ?? pictures.explore}</svg>`;
  return frame;
}
export function tile(key, name, detail, action) {
  const b = button('', action, 'mission');
  b.dataset.art = key;
  b.append(picture(key), group('mission-text', el('strong', name), el('span', detail)));
  return b;
}
export function dashboard(stats, entries) {
  const values = [
    [stats.xp + ' XP', 'Erfahrungspunkte'],
    [stats.total ? Math.round((stats.correct / stats.total) * 100) + ' %' : '–', 'Richtige Antworten'],
    [Object.keys(stats.seen).length, 'Aufgaben gelöst'],
  ];
  const row = group(
    'mission-stats',
    ...values.map(([value, label]) => group('metric', el('b', value), el('span', label))),
  );
  const grid = group('mission-grid');
  for (const [key, name, detail, action, route] of entries) {
    const node = tile(key, name, detail, action);
    if (route) node.dataset.go = route;
    grid.append(node);
  }
  return group('mission-home', row, el('h2', 'Wähle deine Mission'), grid);
}
