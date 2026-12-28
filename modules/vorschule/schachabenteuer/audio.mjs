import clips from './stimme.mjs';
import coach from './coach.mjs';
export const phrases = {
  welcome: 'Hallo, ich bin Fini! Entdecke mit mir das Schachschloss.',
  start: 'Tippe auf den Turm, um mit mir zu spielen.',
  try: 'Schau noch einmal hin.',
  yes: 'Genau! Gut gemacht!',
  spot: 'Gut gesehen!',
  pair: 'Das passt zusammen!',
  path: 'Genau, der Weg ist frei!',
  done: 'Geschafft!',
  board: 'Jetzt stimmt das Brett!',
  join: 'Tippe beide Bilder an.',
  touch: 'Tippe zuerst deine Figur an.',
  praise: 'Das hast du entdeckt!',
  show: 'Ich zeige es dir.',
  end: 'Runde geschafft! Weiter geht es auf der Karte.',
  earned: 'Du hast einen Stern verdient!',
  free: 'Probiere es aus. Hier gibt es keine Punkte.',
  key: 'Prima! Jetzt zur Truhe.',
  again: 'Probiere noch einen anderen Weg.',
  next: 'Weiter geht’s!',
  king: 'Der König ist unersetzlich. Beschütze ihn!',
  select: 'Tippe eine Figur an und dann ein Feld.',
  turn: 'Tippe auf den runden Pfeil.',
  clear: 'Tippe noch einmal zum Abwählen.',
};
let ctx,
  loading = new Map(),
  active = [],
  run = 0;
export let enabled = true;
export function toggle() {
  enabled = !enabled;
  stop();
}
export function stop() {
  run++;
  for (const s of active) s.stop();
  active = [];
}
export async function say(...lines) {
  stop();
  if (!enabled) return;
  const token = run;
  const note = document.querySelector('#audio');
  try {
    ctx ??= new AudioContext();
    // Some browsers leave resume() pending without an audio device.
    // Schedule buffers immediately. The context clock starts when output is available.
    if (ctx.state === 'suspended') {
      ctx.resume().catch(() => {
        if (token === run) note.hidden = false;
      });
      setTimeout(() => {
        if (token === run && ctx.state !== 'running') note.hidden = false;
      }, 1200);
    }
    ctx.onstatechange = () => {
      if (ctx.state === 'running') note.hidden = true;
    };
    const banks = lines.map((line) => (coach[line] ? 'coach' : 'stimme'));
    for (const name of new Set(banks))
      if (!loading.has(name))
        loading.set(
          name,
          fetch(name + '.ulaw').then(async (r) => {
            if (!r.ok) throw Error('voice');
            return new Uint8Array(await r.arrayBuffer());
          }),
        );
    const buffers = await Promise.all(banks.map((name) => loading.get(name)));
    if (token !== run) return;
    note.hidden = true;
    let time = ctx.currentTime + 0.02;
    for (const [j, line] of lines.entries()) {
      const data = buffers[j];
      const [offset, length] = coach[line] || clips[line];
      const buffer = ctx.createBuffer(1, length, 16000),
        out = buffer.getChannelData(0);
      for (let i = 0; i < length; i++) {
        const byte = 255 - data[offset + i];
        const magnitude = (((byte & 15) * 8 + 132) << ((byte >> 4) & 7)) - 132;
        out[i] = ((byte & 128 ? -1 : 1) * magnitude) / 32768;
      }
      const s = ctx.createBufferSource();
      s.buffer = buffer;
      s.connect(ctx.destination);
      active.push(s);
      s.start(time);
      time += buffer.duration + 0.13;
    }
  } catch {
    loading.clear();
    note.hidden = false;
  }
}
