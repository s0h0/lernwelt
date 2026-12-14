import clips from './stimme.mjs';
let ctx,
  data,
  request,
  generation = 0;
const playing = new Set();
export const prefs = { voice: true, music: false, effects: true };
function start() {
  ctx ??= new AudioContext();
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}
export function stop() {
  generation++;
  for (const n of playing) n.stop();
  playing.clear();
}
function schedule(source, when, duration) {
  playing.add(source);
  source.onended = () => playing.delete(source);
  source.start(when);
  if (duration) source.stop(when + duration);
}
function decode(key) {
  const [offset, length] = clips[key];
  const buf = ctx.createBuffer(1, length, 16000);
  const out = buf.getChannelData(0);
  for (let i = 0; i < length; i++) {
    const byte = 255 - data[offset + i];
    const magnitude = (((byte & 15) * 8 + 132) << ((byte >> 4) & 7)) - 132;
    out[i] = ((byte & 128 ? -1 : 1) * magnitude) / 32768;
  }
  return buf;
}
function note(freq, when, length, volume = 0.075, type = 'sine') {
  const n = ctx.createOscillator(),
    gain = ctx.createGain();
  n.type = type;
  n.frequency.value = freq;
  gain.gain.setValueAtTime(volume, when);
  gain.gain.exponentialRampToValueAtTime(0.0001, when + length);
  n.connect(gain).connect(ctx.destination);
  schedule(n, when, length);
}
function noise(name, time) {
  if (name === 'Regen') {
    const rain = ctx.createBuffer(1, ctx.sampleRate * 1.6, ctx.sampleRate);
    const vals = rain.getChannelData(0);
    for (let j = 0; j < vals.length; j++) vals[j] = (Math.random() - 0.5) * (0.14 + 0.07 * Math.sin(j / 650));
    const src = ctx.createBufferSource();
    src.buffer = rain;
    src.connect(ctx.destination);
    schedule(src, time);
    return;
  }
  if (name === 'Polizeiauto') {
    for (let i = 0; i < 6; i++) note(i % 2 ? 485 : 650, time + i * 0.31, 1, 0.038, 'triangle');
  } else if (name === 'Glocke') {
    for (const f of [660, 1320, 1980]) note(f, time, 2, 0.08);
  } else if (name === 'Trommel') {
    for (let i = 0; i < 3; i++) note(110, time + i * 0.33, 0.36, 0.25, 'triangle');
  } else if (name === 'Wecker') {
    for (let i = 0; i < 4; i++) note(1300, time + i * 0.29, 0.28, 0.05, 'square');
  } else {
    for (let i = 0; i < 12; i++) note(i % 2 ? 980 : 735, time + 0.08 * i, 0.13, 0.06, 'triangle');
  }
}
export async function speak(lines = [], q) {
  stop();
  if (!prefs.voice && !q?.noise) return;
  const token = generation;
  try {
    start();
    if (!data) {
      request ??= fetch('stimme.ulaw').then((r) => {
        if (!r.ok) throw Error('audio');
        return r.arrayBuffer();
      });
      data = new Uint8Array(await request);
    }
    if (token !== generation) return;
    let time = ctx.currentTime + 0.02;
    if (prefs.voice)
      for (const key of lines) {
        const source = ctx.createBufferSource();
        source.buffer = decode(key);
        source.connect(ctx.destination);
        schedule(source, time);
        time += source.buffer.duration + 0.12;
      }
    if (q?.noise) {
      noise(q.noise, time);
      if (q.repeat) noise(q.noise, time + 2.35);
    }
    document.querySelector('#audio-note').hidden = true;
  } catch {
    request = null;
    document.querySelector('#audio-note').hidden = false;
  }
}
export function ding(win = false) {
  if (!prefs.effects || !globalThis.AudioContext) return;
  start();
  note(win ? 523 : 175, ctx.currentTime, 0.25, 0.13, 'triangle');
  if (win) {
    note(659, ctx.currentTime + 0.1, 0.32);
    note(784, ctx.currentTime + 0.2, 0.4);
  }
}
let beat = 0,
  timer;
export function music() {
  clearInterval(timer);
  if (!prefs.music || !globalThis.AudioContext) return;
  start();
  const step = () => {
    if (!document.hidden && !playing.size)
      note([330, 392, 494, 392, 294, 370, 440, 370][beat++ % 8], ctx.currentTime, 0.65, 0.028);
  };
  step();
  timer = setInterval(step, 680);
}
addEventListener('pagehide', () => {
  stop();
  clearInterval(timer);
});
addEventListener('pageshow', (e) => {
  if (e.persisted) music();
});
