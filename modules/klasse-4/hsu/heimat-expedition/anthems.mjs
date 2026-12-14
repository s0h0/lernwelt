// Public-domain melodies in a single voice. MIDI pitch and duration in quarter notes.
// One singable stanza each, with phrase repeats. No external recordings.
const bayernEnd =
  '69 71 72:1.5 71:.5 69 67 67 66 69 71 72:1.5 71:.5 69 67 66:2 74 72 71:1.5 69:.5 67 66 64 66 67 69 62:1.5 62:.5 64 66 67:2';
const deutschlandStart = '60:1.5 62:.5 64 62 65 64 62:.5 59:.5 60 69 67 65 64 62 64:.5 60:.5 67:2';
const deutschlandEnd =
  '72:1.5 71:.5 71:.5 69:.5 67 69:1.5 67:.5 67:.5 65:.5 64 62:1.5 64:.25 65:.25 67:.5 69:.5 65:.5 62:.5 60 64:.5 62:.5 60:2';
export const songs = {
  by: {
    title: 'Bayernhymne',
    credit: 'Michael Öchsner · Konrad Max Kunz',
    text: 'Gott mit dir, du Land der Bayern, deutsche Erde, Vaterland! Über deinen weiten Gauen ruhe seine Segenshand! Er behüte deine Fluren, schirme deiner Städte Bau und erhalte dir die Farben seines Himmels, weiß und blau!',
    phrases: [
      '67 71 74:1.5 74:.5 72 71 69 67 71 67 62:1.5 62:.5 64 62:.5 60:.5 59:2 62 67 67:1.5 66:.5 69 72 72 71 69 67 66:1.5 66:.5 67 64 62:2',
      bayernEnd,
      bayernEnd,
    ],
  },
  de: {
    title: 'Deutsche Nationalhymne',
    credit: 'Hoffmann von Fallersleben · Joseph Haydn',
    text: 'Einigkeit und Recht und Freiheit für das deutsche Vaterland! Danach lasst uns alle streben, brüderlich mit Herz und Hand! Einigkeit und Recht und Freiheit sind des Glückes Unterpfand. Blüh im Glanze dieses Glückes, blühe, deutsches Vaterland!',
    phrases: [
      deutschlandStart,
      deutschlandStart,
      '62 64 62:.5 59:.5 55 65 64 62:.5 59:.5 55 67 65 64:1.5 64:.5 66 66:.5 67:.5 67:2',
      deutschlandEnd,
      deutschlandEnd,
    ],
  },
};
let current;
export function silence() {
  if (current) {
    current.close().catch(() => {});
    current = null;
  }
}
export function audioButton(key) {
  const button = document.createElement('button'),
    title = '♫ ' + songs[key].title + ' anhören';
  button.type = 'button';
  button.textContent = title;
  button.onclick = async () => {
    if (current) {
      silence();
      button.textContent = title;
      return;
    }
    try {
      const ctx = (current = new AudioContext());
      button.textContent = '■ Musik stoppen';
      await ctx.resume();
      if (ctx !== current) return;
      let when = ctx.currentTime + 0.05,
        osc;
      for (const note of songs[key].phrases.join(' ').split(' ')) {
        const [midi, beats = 1] = note.split(':').map(Number),
          length = 0.6 * beats;
        osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.frequency.value = 440 * 2 ** ((midi - 69) / 12);
        gain.gain.setValueAtTime(0, when);
        gain.gain.linearRampToValueAtTime(0.14, when + 0.018);
        gain.gain.exponentialRampToValueAtTime(0.065, when + length * 0.78);
        gain.gain.linearRampToValueAtTime(0, when + length);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(when);
        osc.stop(when + length);
        when += length;
      }
      osc.onended = () => {
        if (current === ctx) {
          silence();
          button.textContent = title;
        }
      };
    } catch {
      silence();
      button.textContent = 'Ton nicht verfügbar · Erneut versuchen';
    }
  };
  return button;
}
