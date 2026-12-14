import { button, group, el } from '../../../core/learning/ui.mjs';
// Normalized points on a 100 × 100 drawing pad. A separate path starts a new stroke.
const lines = {
  I: '50,10 50,50 50,90',
  L: '24,10 24,50 24,90 79,90',
  T: '15,10 50,10 85,10/50,10 50,50 50,90',
  V: '15,10 32,50 50,90 68,50 85,10',
  A: '15,90 32,50 50,10 68,50 85,90/29,58 71,58',
  X: '15,10 50,50 85,90/85,10 50,50 15,90',
  H: '20,10 20,50 20,90/80,10 80,50 80,90/20,50 50,50 80,50',
  M: '12,90 12,50 12,10 50,58 88,10 88,50 88,90',
  N: '18,90 18,50 18,10 50,50 82,90 82,50 82,10',
  E: '81,10 20,10 20,50 20,90 81,90/20,50 69,50',
  F: '81,10 20,10 20,50 20,90/20,50 69,50',
  K: '20,10 20,50 20,90/80,10 20,51 80,90',
  0: '50,10 26,20 20,50 26,80 50,90 74,80 80,50 74,20 50,10',
  1: '24,37 55,10 55,50 55,90',
  2: '20,30 32,12 57,10 76,21 76,40 50,66 21,90 80,90',
  3: '20,16 50,10 76,22 70,43 46,50 72,57 78,76 58,90 22,85',
  4: '60,10 19,62 55,62 83,62/62,40 62,90',
  5: '78,10 27,10 25,46 55,42 77,55 75,77 55,90 23,84',
  6: '69,10 41,25 22,53 25,80 49,90 73,82 78,61 64,45 43,43 22,56',
  7: '17,10 50,10 83,10 60,50 39,90/34,50 77,50',
  8: '50,50 28,35 30,18 50,10 70,18 72,35 50,50 23,63 28,83 50,90 72,83 77,63 50,50',
  9: '74,42 52,54 28,48 22,25 37,10 62,12 77,28 74,56 57,78 32,90',
};
export function trace(q, stage, update) {
  const pad = group('trace-pad');
  const strokes = (q.cue === '10' ? [lines[1], lines[0]] : [lines[q.cue]]).flatMap((s, side) =>
    s.split('/').map((path) =>
      path.split(' ').map((pair) => {
        const [x, y] = pair.split(',').map(Number);
        return [q.cue === '10' ? x * 0.5 + side * 50 : x, y];
      }),
    ),
  );
  const points = strokes.flat();
  const svg = el('div');
  svg.setAttribute('aria-hidden', 'true');
  svg.innerHTML = `<svg viewBox="0 0 100 100" fill="none" stroke-width="8" stroke-linecap="round" stroke-linejoin="round">${strokes.map((p) => `<polyline stroke="#d3e2d9" points="${p.join(' ')}"/><polyline stroke="#31ad86"/>`).join('')}</svg>`;
  pad.append(svg);
  let index = 0,
    drag = null;
  const star = button(
    '★',
    () => {
      if (!drag) step();
    },
    'trace-star',
  );
  star.setAttribute('aria-label', 'Nächster Punkt');
  function paint() {
    let drawn = index;
    strokes.forEach((s, i) => {
      svg
        .querySelectorAll('polyline')
        [2 * i + 1].setAttribute('points', s.slice(0, Math.max(0, drawn)).join(' '));
      drawn -= s.length;
    });
    star.hidden = index === points.length;
    if (!star.hidden) {
      const [x, y] = points[index];
      star.style.left = x + '%';
      star.style.top = y + '%';
    }
  }
  function step() {
    if (index >= points.length) return;
    index++;
    paint();
    update(index === points.length ? q.answer : '', index + ' / ' + points.length);
  }
  pad.onpointerdown = (e) => {
    const b = pad.getBoundingClientRect();
    const close = (x, y) =>
      Math.hypot(((e.clientX - b.left) / b.width) * 100 - x, ((e.clientY - b.top) / b.height) * 100 - y) < 11;
    if (points[index] && close(...points[index])) {
      drag = e.pointerId;
      pad.setPointerCapture(drag);
      step();
    }
  };
  pad.onpointermove = (e) => {
    if (drag !== e.pointerId || !points[index]) return;
    const [x, y] = points[index],
      b = pad.getBoundingClientRect();
    if (
      Math.hypot(((e.clientX - b.left) / b.width) * 100 - x, ((e.clientY - b.top) / b.height) * 100 - y) < 10
    )
      step();
  };
  pad.onlostpointercapture = () => (drag = null);
  pad.append(star);
  stage.append(pad);
  paint();
  return () => star.classList.add('helped');
}
