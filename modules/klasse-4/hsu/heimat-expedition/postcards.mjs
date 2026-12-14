// Original small vector scenes. The same landmarks appear on the tour and in challenges.
const repeat = (n, draw) => Array.from({ length: n }, (_, i) => draw(i)).join('');
const windows = (x, y, n, gap = 15) =>
  repeat(n, (i) => '<path d="M' + (x + i * gap) + ' ' + y + 'v9" stroke="#315361" stroke-width="5"/>');
const tower = (x, y, w = 30) =>
  `<g transform="translate(${x} ${y})"><path fill="#fff2d6" d="M0 0h${w}v110H0Z"/><path fill="#37566c" d="M-4 0l${w / 2 + 4} -42 ${w / 2 + 4} 42Z"/>${windows(w / 2, 10, 1)}${windows(w / 2, 34, 1)}</g>`;
const dome = (x, y) =>
  `<g transform="translate(${x} ${y})"><path fill="#9cd1d4" d="M-42 0a42 42 0 0 1 84 0Z"/><path d="M-38 -17H38M-29 -30H29M0 -42V0M-16 0q1 -30 16 -42 16 12 16 42" stroke="#3b6870" fill="none"/></g>`;
const columns = (x, y, n) =>
  repeat(
    n,
    (i) =>
      `<path d="M${x + i * 24} ${y}v47" stroke="#b28853" stroke-width="12"/><path d="M${x - 2 + i * 24} ${y}v47" stroke="#ffe8b0" stroke-width="7"/>`,
  );
const gate = `<path d="M65 74h190v13H65Z M74 66h172v8H74Z M61 133h198v7H61Z" fill="#f3c384"/>${columns(76, 87, 8)}
<g stroke="#225255" fill="#36766e">${repeat(4, (i) => `<path transform="translate(${131 + 15 * i} 45)" d="M0 20l-3-14 3-6 7 3v4H3l6 13Z"/>`)}<circle cx="160" cy="33" r="5"/><path d="M155 60l3-20 -17 -7 12 -2 7 6 7-6 12 2 -16 7 4 20Z"/></g>`;
const silhouettes = {
  tor: gate,
  reich:
    dome(160, 77) +
    `<path fill="#edc58e" d="M45 87h230v54H45Z M43 66h41v75H43Z M236 66h41v75H236Z"/>${[52, 245].map((x) => windows(x, 75, 3, 11) + windows(x, 97, 3, 11)).join('')}${columns(99, 90, 6)}<path fill="#f9dea1" d="M83 90l77-29 77 29Z"/><path fill="#cf704e" d="M143 131h34v10h-34Z"/><path d="M55 65V29h28v18H55" fill="#ffc262"/><path d="M55 32h28" stroke="#152736" stroke-width="6"/><path d="M55 38h28" stroke="#cf4730" stroke-width="6"/>`,
  turm: `<path d="M99 142V90h30v52m64 0V99h16V81h27v61" fill="#578f93"/><path d="M148 145l9-99h6l9 99Z" fill="#fef9eb"/><path d="M160 4v45" stroke="#974937" stroke-width="4"/><path d="M160 5v38" stroke="#fff" stroke-dasharray="6 6" stroke-width="4"/><circle cx="160" cy="55" r="22" fill="#749cac"/><circle cx="155" cy="48" r="13" fill="#ccedf0"/><path d="M137 55h46" stroke="#214455" stroke-width="6"/>`,
  platz: `<path fill="#e1a572" d="M15 140V76h86v64M214 140V63h98v77Z"/>${windows(22, 86, 6)}${windows(223, 72, 6)}<path d="M160 91v48" stroke="#335667" stroke-width="14"/><ellipse cx="160" cy="44" rx="44" ry="16" stroke="#3c595b" stroke-width="3" fill="none" transform="rotate(-20 160 44)"/><circle cx="160" cy="44" r="11" fill="#eeae44"/><path d="M96 62h128v39H96Z" fill="#143d51"/><path d="M96 70h128v22H96Z" fill="#fff7d9"/><text x="160" y="87" fill="#143d51" font-size="16" text-anchor="middle" font-weight="800">9 10 11 12 13 14</text>`,
  insel: `<path d="M10 105l148-38 141 38v35H10Z" fill="#d69862"/>${windows(25, 112, 18)}${dome(160, 73)}<path d="M119 69h82v72h-82Z" fill="#ffe2aa"/>${columns(126, 79, 4)}<path d="M0 134h320v26H0Z" fill="#448aa8"/><path d="M40 143h44m47 5h72m13-6h60" stroke="white" stroke-width="3"/>`,
  burg: `<path d="M55 60h57v78H55Z" fill="#c9815e"/><path d="M49 61l34-36 35 36Z" fill="#713e36"/><path fill="#ffe9b5" d="M107 86h159v53H107Z"/><path fill="#ad4835" d="M99 86l32-33h106l37 33Z"/>${windows(67, 71, 3)}${windows(125, 94, 9)}<path d="M16 150l22-49 61 6 42 15 98-5 60 33Z" fill="#a96c52"/><path d="M81 27V10l32 6-32 6" fill="#bb3f2a" stroke="#894334"/>`,
  schloss: `<path fill="#73929b" d="M0 105L62 30l61 75L235 8l85 97v42H0Z"/><path fill="#fff" d="M36 61l26-31 31 38-25-13-10 5-6-8Z M189 48l46-40 38 44-35-21-19 13-9-6Z"/>${tower(85, 77)}${tower(131, 47, 24)}${tower(211, 69, 21)}<path d="M106 78h96v73h-96Z" fill="#fff3db"/><path d="M98 78l53-21 56 21Z" fill="#525067"/>${windows(114, 89, 6)}${tower(185, 97, 27)}${tower(64, 97, 26)}<path d="M12 150l59-24 99-2 68 13 65 13" fill="#417565"/>`,
  holsten: `<path d="M102 142V64h19V51h17V37h12V25h20v12h12v14h17v13h19v78h-40v-23a18 18 0 0 0-36 0v23Z" fill="#a64630"/>${windows(130, 72, 5)}${[65, 203].map((x) => `<g transform="translate(${x},64)"><path d="M0 0h52v78H0Z" fill="#bd583e"/><path d="M-6 0l32-53L58 0Z" fill="#245858"/><path d="M0 12h52M0 45h52" stroke="#ffcd88" stroke-width="6"/>${windows(11, 24, 3)}${windows(11, 57, 3)}</g>`).join('')}`,
  dom: `<path d="M85 144V84l75-32 70 32v60" fill="#776356"/>${[88, 192].map((x) => `<g transform="translate(${x},10)"><path d="M0 132V50l6 8 14-58 14 58 6-8v82Z" fill="#443f41"/><path d="M12 120V70l8-10 8 10v50M20 50V25" fill="none" stroke="#d7bb95" stroke-width="3"/>${windows(9, 124, 3, 11)}</g>`).join('')}<circle cx="160" cy="84" r="14" fill="#d6b784" stroke="#453c39" stroke-width="6"/><path d="M146 144v-25l14-17 14 17v25Z" fill="#433839"/>`,
  sans: `<path fill="#f6c75d" d="M16 61h288v41H16Z"/>${windows(27, 73, 18)}${dome(160, 60)}${columns(124, 59, 4)}<path d="M0 103h320v45H0Z" fill="#478678"/>${repeat(5, (i) => `<path d="M0 ${106 + i * 9}h320" stroke="#ddec91" stroke-width="3"/><path d="M${133 - 5 * i} ${106 + i * 9}h${54 + 10 * i}" stroke="#ffe5ae" stroke-width="8"/>`)}`,
  watt: `<path d="M0 76h320v85H0Z" fill="#69b7c8"/><path d="M0 95q272-12 104 18t45 32L0 160ZM320 93q-230 24-105 33t-45 44h150Z" fill="#c8a378"/><path d="M80 65V27L59 61h43L83 38" fill="#fff8d7"/><path d="M53 63h54l-9 10H62Z" fill="#995752"/><path d="M194 45q9-8 17 1 10-9 18-3m-81-11q8-10 17 0 10-9 17-3" stroke="#20455a" fill="none" stroke-width="3"/>`,
};
const specials = {
  europa:
    '<circle cx="160" cy="81" r="67" fill="#287b9b"/><path d="M120 32l25 16-10 19-28 3 2 28 28-5 12 26 24 11 4-25-11-24 15 6 28-8-7-21-16 5-8-14 17-6-25-18-15 18-6-19Z" fill="#aadead"/><path d="M162 85q-38-48 0-48t0 48" fill="#d94428"/><circle cx="162" cy="54" r="8" fill="white"/>',
  musik:
    '<g stroke="#7097a2" transform="rotate(-8,160,79)">' +
    repeat(5, (i) => '<path d="M54 ' + (52 + i * 12) + 'h210"/>') +
    '<path d="M124 108V53l82-15v56" fill="none" stroke="#153c54" stroke-width="10"/><ellipse cx="112" cy="108" rx="17" ry="12" fill="#153c54"/><ellipse cx="194" cy="94" rx="17" ry="12" fill="#153c54"/></g>',
  zeit: '<circle cx="160" cy="79" r="62" fill="#ffcf60" stroke="#925533" stroke-width="5"/><circle cx="160" cy="79" r="51" fill="#fff6d8"/><path d="M160 38v41l32 14" stroke="#214458" stroke-width="9" stroke-linecap="round" fill="none"/>',
  suche: repeat(
    3,
    (i) =>
      '<g transform="translate(' +
      (75 + i * 59) +
      ' 58) rotate(' +
      (i * 10 - 10) +
      ')"><rect width="54" height="54" rx="10" fill="#ffebae" stroke="#c28f50" stroke-width="3"/><text x="27" y="40" font-weight="800" text-anchor="middle" font-size="36" fill="#174c54">' +
      'ABC'[i] +
      '</text></g>',
  ),
  detektiv:
    '<path d="M180 98l49 38" stroke="#bd5738" stroke-linecap="round" stroke-width="24"/><circle cx="143" cy="65" r="46" stroke="#244955" stroke-width="10" fill="#fffbed"/><path d="M122 64l15 15 30-33" stroke="#12805f" stroke-width="9" fill="none"/>',
  farben:
    '<path d="M101 20h118v68q0 36-59 57-59-21-59-57Z" fill="#fef6dc" stroke="#23506a" stroke-width="5"/><path d="M105 23h110v65l-22-27-13 30-24-30-13 30-24-30-14 30Z" fill="#c6483a"/>',
  natur:
    '<path d="M0 140l80-83 43 41 75-83 122 131Z" fill="#527480"/><path d="M149 69l49-54 52 54-50-20-11 13-9-9Z" fill="white"/><path d="M0 100q108 58 320 0v60H0Z" fill="#38a0b8"/>',
};
export function scene(id, alt = '') {
  const sun = ['burg', 'dom', 'tor', 'zeit', 'watt'].includes(id);
  return `<svg class="postcard" viewBox="0 0 320 160" ${alt ? 'role="img" aria-label="' + alt + '"' : 'aria-hidden="true"'}><rect width="320" height="160" fill="${sun ? '#ffdda0' : '#bde6eb'}"/><circle cx="48" cy="39" r="20" fill="#fff6c8"/><path d="M232 38q9-16 18-8 15-24 30 1l17 7Z" fill="#fff"/><path d="M0 102Q50 69 102 110T320 87V160H0Z" fill="#86bfa2"/><path d="M0 127q26-35 77-10T320 107v53H0Z" fill="#427e70"/>${silhouettes[id] || specials[id]}${['watt', 'insel', 'natur'].includes(id) ? '' : '<path d="M0 150Q80 136 164 143T320 139v21H0Z" fill="#225f59"/>'}</svg>`;
}
