import { type, white, range } from './rules.mjs';
const heads = {
  R: '<path d="M25 42 17 35V13H30V24H42V13H56V24H68V13H82V35L74 42Z"/><path d="M20 33H79"/>',
  N: '<path d="M23 70Q43 60 49 40L30 51Q16 54 14 42L31 19 29 5 45 14Q76 11 79 70Z"/><path d="M50 20Q71 29 71 59M21 42l2 -2"/><circle cx="38" cy="27" r="3" fill="currentColor" stroke="none"/>',
  Q:
    '<path d="M27 44 12 13 34 31 50 7 66 31 88 13 73 44Z"/>' +
    [
      [12, 13],
      [50, 7],
      [88, 13],
    ]
      .map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5" fill="#ffc14a"/>`)
      .join(''),
  B: '<path d="M49 10 Q7 34 39 47H61Q92 34 49 10Z"/><path d="M63 21 49 34" stroke-width="6"/><circle cx="49" cy="8" r="5"/>',
  K: '<path d="M50 4V26M40 11H60" stroke-width="8"/><path d="M29 47Q0 14 42 24L50 31 58 24Q100 14 71 47Z"/>',
  P: '<circle cx="50" cy="30" r="21"/>',
};
// Alternate silhouettes retain the identifying details even on a small square.
const carvings = {
  R: 'M22 11H34V22H43V11H57V22H66V11H78V37L66 44Q61 63 77 76H23Q39 63 34 44L22 37Z',
  K: 'M44 3H56V12H66V22H56V29Q81 18 78 35L65 49Q57 64 76 77H24Q43 64 35 49L22 35Q19 18 44 29V22H34V12H44Z',
  Q: 'M18 17L34 31 39 15 50 26 61 15 66 31 82 17 67 47Q57 66 75 77H25Q43 66 33 47Z',
  P: 'M40 43A17 17 0 1 1 60 43Q57 61 71 77H29Q43 61 40 43Z',
  B: 'M50 6Q60 14 63 20L47 36 52 41 68 27Q79 39 61 50Q56 66 76 77H24Q44 66 39 50Q12 35 50 6Z',
  N: 'M24 77Q53 59 51 39L26 54 14 43 29 21 32 7 46 14Q80 13 77 77Z',
};
const signs = {
  R: 'M14 12H30V24H42V12H58V24H70V12H86V38L71 50V72H29V50L14 38Z',
  K: 'M43 4H57V15H69V27H57V37H79L65 72H35L21 37H43V27H31V15H43Z',
  Q: 'M10 19L35 40 50 9 65 40 90 19 70 72H30Z',
  B: 'M51 5L65 22 46 40 53 47 71 29 82 45 63 72H37L18 45Z',
  N: 'M20 72L55 38 24 48 13 37 37 14V5L62 17 81 44V72Z',
  P: 'M50 19A19 19 0 1 0 50 57A19 19 0 1 0 50 19M39 52H61L73 72H27Z',
};
function alternate(p, style) {
  const t = type(p),
    wood = style === 'wood',
    light = white(p);
  const ink = wood ? '#522b28' : '#14294a';
  const fill = wood ? (light ? '#f8cb86' : '#995337') : light ? '#fffef3' : '#243956';
  const accent = wood ? (light ? '#b46c35' : '#67341d') : light ? '#355576' : '#c3eff4';
  return `<svg class="piece ${style}" viewBox="0 0 100 100" aria-hidden="true" fill="${fill}" stroke="${ink}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round">
 <path d="${(wood ? carvings : signs)[t]}"/>
 ${t === 'N' ? '<circle cx="39" cy="27" r="3" fill="' + accent + '" stroke="none"/>' : ''}
 ${
   wood
     ? `<path d="M37 68Q47 64 63 67M41 61Q48 58 59 60" fill="none" stroke="${accent}" stroke-width="2"/>
 <path d="M31 77Q44 59 42 51" stroke="#ffe8b5" opacity=".65" fill="none"/>
 <rect x="22" y="72" width="56" height="9" rx="4"/>
 <path d="M20 83Q50 77 80 83L85 91Q52 99 15 91Z"/>
 <path d="M23 87Q42 84 59 86" stroke="#ffe3ad" fill="none" stroke-width="3"/>`
     : `<path d="M20 73H80L87 88H13Z"/><path d="M30 81H70" stroke="${accent}"/>`
 }
 </svg>`;
}
export function piece(p, style = '') {
  if (style === 'wood' || style === 'sign') return alternate(p, style);
  const t = type(p),
    light = white(p),
    shade = style === 'shadow';
  const fill = shade ? '#233553' : light ? '#fff9e6' : '#33436a';
  const ink = '#172949';
  return `<svg class="piece ${style}" aria-hidden="true" viewBox="0 -3 100 105" style="color:${ink}" stroke="currentColor" stroke-width="4" fill="${fill}" stroke-linejoin="round" stroke-linecap="round">
 <ellipse cx="50" cy="92" rx="42" ry="7" stroke="none" fill="#20354b" opacity=".17"/>
 <g transform="${t === 'P' ? 'translate(6 13)scale(.88)' : ''}">
 ${t === 'N' ? '' : '<path d="M32 44H68L74 68 83 77H17L26 68Z"/>'}
 ${heads[t]}
 ${t === 'N' ? '' : '<rect x="23" y="41" width="54" height="9" rx="4"/>'}
 <path d="M24 70H76Q85 71 84 80Q94 81 90 92H10Q6 81 16 80Q15 71 24 70Z"/>
 <path d="M16 80H84"/>
 <path d="M20 86H67M31 75H57M${t === 'N' ? '57 35Q62 44 57 59' : '36 55 33 64'}" stroke="${light ? '#dca968' : '#90b4d7'}" opacity=".75" stroke-width="4"/>
 ${style === 'friend' && t !== 'N' ? `<g fill="${light ? ink : '#fff'}" stroke="none"><circle cx="42" cy="57" r="3"/><circle cx="58" cy="57" r="3"/><path d="M46 63q4 5 8 0" fill="none" stroke="${light ? ink : '#fff'}" stroke-width="2.5"/></g>` : ''}
 </g></svg>`;
}
const palette = [
  ['#86d8ee', '#b4df82', '#589574', '#28665d', '#f17251'],
  ['#8adfd4', '#94d56b', '#419870', '#205b59', '#f5b73f'],
  ['#ffcc97', '#efbd79', '#b76c59', '#703d50', '#416695'],
  ['#85ddff', '#5ec8cc', '#2988ae', '#13658f', '#f59048'],
  ['#b2c5fb', '#c7d7a2', '#808dcc', '#515084', '#ad4a74'],
  ['#fdbe88', '#c293bf', '#826098', '#433e71', '#e45f59'],
  ['#c4cffa', '#afcf91', '#627eb3', '#354474', '#dd5861'],
  ['#ffda88', '#88cabb', '#42888b', '#164f62', '#da5351'],
];
function tower(x, y, s, roof) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
 <path d="M-23 0V-100H23V0" fill="#ffefc2"/><path d="M6 0V-100H23V0" fill="#df9c6a"/>
 <path d="M-28 -90H28V-110L0 -153 -28 -110Z" fill="${roof}"/><path d="M0 -153L28 -110H8" fill="#773d57" opacity=".4"/>
 <path d="M0 -153v-28l30 8 -30 8" stroke="#764352" stroke-width="3" fill="#ffd253"/>
 <path d="M-28 -100H28" stroke="#ffdb92" stroke-width="9"/>
 <path d="M-6 -60v-13a6 6 0 0 1 12 0v13Z" fill="#384266"/>
 <path d="M-17 -43h10m12 18h10" stroke="#d79063" stroke-width="5"/></g>`;
}
function tree(x, y, s, c, d) {
  return `<g transform="translate(${x} ${y}) scale(${s})"><ellipse rx="25" ry="5" fill="#214358" opacity=".22"/><path d="M0 0V-58" stroke="#774940" stroke-width="8"/><path d="M0 -110L-24 -62H-15L-34 -21Q0 -11 34 -21L15 -62H24Z" fill="${c}"/><path d="M0 -110L24 -62H15L34 -21Q18 -15 0 -18L14 -55H0" fill="${d}" opacity=".72"/></g>`;
}
export function landscape(w) {
  const [sky, hill, mid, dark, roof] = palette[w];
  const group = range(16)
    .map((i) => tree((i * 97) % 540, 186 + ((i * 23) % 40), 0.25 + (i % 4) * 0.08, mid, dark))
    .join('');
  const castle =
    tower(280, 182, 0.99, roof) +
    tower(220, 192, 0.65, roof) +
    tower(336, 192, 0.7, roof) +
    '<path d="M222 196V137H333V196" fill="#ffe5ab"/><path d="M260 196v-29a17 17 0 0 1 34 0v29" fill="#683d49"/><path d="M269 191V167Q276 152 283 166V191" fill="#bc6653"/>' +
    range(7)
      .map((i) => `<path d="M${224 + 16 * i} 140v-12" stroke="#ffe5ab" stroke-width="10"/>`)
      .join('');
  const landmarks = [
    castle,
    tree(240, 191, 1.55, mid, dark) +
      tree(313, 186, 1.18, dark, mid) +
      '<path d="M160 199Q260 119 365 199" fill="none" stroke="#994a3c" stroke-width="21" stroke-dasharray="10 1"/>',
    [161, 261, 356]
      .map(
        (x, i) =>
          `<g transform="translate(${x} ${i === 1 ? 150 : 186})"><path d="M-45 0V-69H45V0Z" fill="#fff2c6"/><path d="M-55 -63 0 -111 55 -63Z" fill="${roof}"/><path d="M-24 -30v-18h14v18m18 30v-38h17v38" fill="${dark}"/></g>`,
      )
      .join(''),
    '<ellipse cx="255" cy="168" rx="145" ry="38" fill="#ffe7a4"/><path d="M177 158Q192 120 156 72" fill="none" stroke="#955137" stroke-width="12"/><path d="M156 73Q76 25 77 103Q130 62 156 73Q124 56 104 31Q144 23 156 73Q202 15 236 68Q198 55 156 73Q219 61 211 116Z" fill="#218066"/><path d="M230 105 250 77H318L341 105 285 157Z" fill="#09a9c5" stroke="#fff" stroke-width="5"/><path d="M230 105H341L318 77H288L259 105 285 157 307 105 288 77" fill="#87f3ff"/>',
    '<path d="M98 191 248 18 372 192" fill="#6562a1"/><path d="M184 92 248 18 302 94 253 72 237 95 219 76" fill="#fff"/>' +
      tower(338, 188, 0.55, roof),
    tower(206, 193, 0.8, roof) + castle + tower(374, 201, 0.88, roof),
    tower(165, 191, 0.86, roof) +
      tower(353, 191, 0.86, roof) +
      '<path d="M165 191v-86h20v14h26v-14h20v14h26v-14h20v14h26v-14h20v14h30v72Z" fill="#e1af7b"/><path d="M235 191v-30a24 24 0 0 1 48 0v30" fill="#573e52"/><path d="M259 108V37l52 14-52 15" fill="#f46248" stroke="#794330" stroke-width="4"/>',
    tower(118, 191, 0.76, roof) +
      tower(396, 191, 0.76, roof) +
      '<g fill="#ffca37" stroke="#934c28" stroke-width="5"><path d="M232 166h56l-24-21v-30h-8v30Z"/><path d="M226 63h-29q0 52 41 45M294 63h29q0 52-41 45" fill="none" stroke-width="10"/><path d="M218 47h84q0 83-42 83t-42-83Z"/><path d="m260 58 8 15 16 3-12 12 3 16-15-8-15 8 3-16-12-12 16-3Z" fill="#fff3ae" stroke="none"/></g>',
  ];
  return `<svg class="scene" viewBox="0 0 520 254" aria-hidden="true" preserveAspectRatio="xMidYMid slice">
 <path fill="${sky}" d="M0 0H520V254H0Z"/><circle cx="105" cy="64" r="37" fill="#fff3b0"/>
 <path d="M-20 85q7 -29 35 -17q27 -43 65 0q28 -8 34 17M350 60q9 -21 25 -15q31 -47 68 0q28 -9 39 15" fill="#fff" opacity=".78"/>
 <path d="M0 109Q142 64 267 171Q409 66 520 105V254H0" fill="${mid}" opacity=".6"/>
 <path d="M0 136Q158 214 520 131V254H0" fill="${hill}"/>
 ${group}${landmarks[w]}
 <path d="M0 183Q106 165 260 190T520 165V254H0" fill="${hill}"/>
 <path d="M254 188Q364 207 171 254H321Q408 205 290 188" fill="#ffe0a2" opacity=".9"/>
 ${tree(36, 245, 1.41, dark, mid) + tree(105, 235, 0.78, mid, dark) + tree(473, 233, 1.36, dark, mid) + tree(404, 242, 0.85, mid, dark)}
 <path d="M0 216Q85 195 207 254H0M520 212Q415 211 350 254H520" fill="${dark}"/>
 ${range(26)
   .map(
     (i) =>
       `<circle cx="${(i * 57) % 510}" cy="${218 + ((i * 19) % 35)}" r="${(i % 3) + 1.6}" fill="${i % 2 ? '#ffda78' : '#fffde5'}"/>`,
   )
   .join('')}</svg>`;
}

export function treasure(key) {
  const drawing = key
    ? '<g transform="rotate(42 32 32)"><path d="M27 21H37V55H19V47H27V43H21V36H27Z"/><circle cx="32" cy="17" r="13"/><circle cx="32" cy="17" r="5" fill="#fffbd2"/><path d="M32 32V48" stroke="#fffacc" stroke-width="2"/></g>'
    : '<path d="M6 28V18Q6 8 17 8H47Q58 8 58 18V28Z" fill="#de6232"/><rect x="7" y="27" width="50" height="28" rx="4" fill="#ae4430"/><path d="M13 10H20V54H13ZM44 10H51V54H44Z"/><rect x="4" y="25" width="56" height="8" rx="2"/><rect x="25" y="24" width="14" height="17" rx="4"/><circle cx="32" cy="32" r="2" fill="#71382a"/>';
  return (
    '<svg class="treasure" aria-hidden="true" viewBox="0 0 64 64" fill="#ffd34e" stroke="#723820" stroke-width="3" stroke-linejoin="round">' +
    drawing +
    '</svg>'
  );
}
