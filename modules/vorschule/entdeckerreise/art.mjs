import { el } from '../../../core/learning/ui.mjs';
const landmarks = [
  '<path fill="#ffdb8e" d="M20 86V43L60 13l40 30v43Z"/><path d="M79 28V12h13v30" fill="#ee8053"/><path fill="#ef7756" d="M7 43 60 6l53 37-6 10-47-32-47 32Z"/><path d="M48 86V63a12 12 0 0 1 24 0v23" fill="#4ea4a0"/><path d="M26 56h14v14H26Zm54 0h14v14H80Z" fill="#fff9d8"/><circle cx="60" cy="37" r="6" fill="#fff"/>',
  '<path d="M30 84V52m62 32V43" stroke-width="10"/><path d="M3 62L29 14l27 46Z" fill="#6bb56e"/><path d="M62 64 92 3l24 61Z" fill="#329878"/><path d="M30 80V22l29 14 29-14v58Z" fill="#b26c48"/><circle cx="47" cy="53" r="17" fill="#fff4c4"/><circle cx="71" cy="53" r="17" fill="#fff4c4"/><path d="m52 64 7 11 8-11" fill="#ffbd51"/><path d="M47 52v3m24-3v3" stroke-width="7"/>',
  '<path d="M18 80Q36 49 24 24" fill="none" stroke-width="9"/><path d="M25 29Q0 22 3 43Q20 40 25 29Q1 24 13 9Q22 10 28 24Q39 0 57 16Q40 30 25 29Q59 17 51 41Z" fill="#60c783"/><path fill="#ffca67" d="M28 45h42v41H28Z"/><path d="m37 75 12-22 12 22M42 67h15" stroke-width="5"/><path d="M70 25h39v40H70Z" fill="#f29e87"/><path d="M81 33v24h11c13 0 11-13 0-13 10 0 10-11 0-11ZM81 44h11" stroke-width="4"/>',
  '<path d="M32 80V32M85 82V42" stroke="#1b8c67" stroke-width="7"/><path fill="#ffc657" d="M17 18q-24 0-8 22-4 18 18 10 18 14 21-7 23-10 0-25-14-26-31 0Z"/><circle cx="29" cy="30" r="10" fill="#fff8d5"/><ellipse cx="75" cy="59" rx="31" ry="26" fill="#ed6750"/><circle cx="96" cy="42" r="13" fill="#293d4d"/><path d="M57 39 89 80"/><path d="M63 65h1M79 47h1M84 60h1" stroke-width="10"/>',
  '<path d="M4 78Q60 37 116 78V63Q60 22 4 63Z" fill="#e09250"/><path d="M13 85V42M34 65V30M86 65V30M107 85V42" stroke-width="7"/><path d="M5 45Q60 9 115 45"/><circle cx="60" cy="24" r="22" fill="#fff4cd"/><path d="M49 17C51 3 78 13 67 24L50 35H70" stroke-width="5"/>',
  '<path d="M45 79V31h30v48" fill="#ffbc5f"/><path d="M60 25V2l23 5-23 6" fill="#ee7657"/><path fill="#fff0b0" d="M12 85V40h24v13h48V40h24v45Z"/><path fill="#da756b" d="M5 40 24 10l19 30Zm72 0 19-30 19 30ZM40 34 60 12l20 22Z"/><path d="M49 85V70a11 11 0 0 1 22 0v15" fill="#8f6e8f"/><path d="M24 50v10m72-10v10M60 40v5" stroke-width="6"/>',
];
export function landmark(i) {
  const icon = el('span', undefined, 'landmark');
  icon.setAttribute('aria-hidden', 'true');
  icon.innerHTML = `<svg viewBox="0 0 120 98" fill="none" stroke="#264959" stroke-linejoin="round" stroke-linecap="round" stroke-width="3.4"><ellipse cx="60" cy="84" rx="53" ry="10" fill="#265946" opacity=".22" stroke="none"/>${landmarks[i]}</svg>`;
  return icon;
}
export function fox() {
  const img = el('img', undefined, 'fox');
  img.alt = '';
  img.src = 'fox.svg';
  return img;
}
