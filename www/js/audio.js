// Töne werden synthetisch erzeugt (kein Download nötig).
// Später: echte Soundeffekte und Musik pro Raum.
export const sound = { on: true };
let ac = null;
export function tone(f, d, type = 'sine', v = .15, delay = 0) {
  if (!sound.on) return;
  try {
    ac = ac || new (window.AudioContext || window.webkitAudioContext)();
    const t = ac.currentTime + delay, o = ac.createOscillator(), g = ac.createGain();
    o.type = type; o.frequency.setValueAtTime(f, t); g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.001, t + d);
    o.connect(g).connect(ac.destination); o.start(t); o.stop(t + d);
  } catch (e) {}
}
// Rauschen (Donner, Wind, Böe) – nur bei Bedarf erzeugt
function noise(d, v, lp, delay = 0, f2) {
  if (!sound.on) return;
  try {
    ac = ac || new (window.AudioContext || window.webkitAudioContext)();
    const n = Math.floor(ac.sampleRate * d), buf = ac.createBuffer(1, n, ac.sampleRate), x = buf.getChannelData(0);
    for (let i = 0; i < n; i++) x[i] = Math.random() * 2 - 1;
    const s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain(), t = ac.currentTime + delay;
    s.buffer = buf; f.type = 'lowpass'; f.frequency.setValueAtTime(lp, t); if (f2) f.frequency.exponentialRampToValueAtTime(f2, t + d);
    g.gain.setValueAtTime(.001, t); g.gain.exponentialRampToValueAtTime(v, t + .08); g.gain.exponentialRampToValueAtTime(.001, t + d);
    s.connect(f).connect(g).connect(ac.destination); s.start(t); s.stop(t + d);
  } catch (e) {}
}
export function sfx(k) {
  if (k === 'thunder') { noise(2.6, .35, 220, 0, 60); noise(1.2, .2, 500, .05, 120); }
  if (k === 'gust') { noise(1.6, .12, 900, 0, 300); [1568, 2093, 1760].forEach((n, i) => tone(n, .5, 'sine', .025, .25 + i * .09)); }
  if (k === 'swish') noise(.45, .08, 1800, 0, 400);
  if (k === 'zoom') { noise(.5, .05, 1200, 0, 3000); tone(240, .35, 'sine', .04); }
  if (k === 'wind') noise(2.2, .15, 700, 0, 250);
  if (k === 'click') tone(320, .06, 'triangle', .08);
  if (k === 'pick') { tone(660, .12, 'sine', .12); tone(990, .18, 'sine', .1, .09); }
  if (k === 'unlock') { tone(523, .15, 'triangle', .12); tone(784, .2, 'triangle', .12, .12); tone(1046, .4, 'sine', .1, .26); }
  if (k === 'no') tone(120, .18, 'sawtooth', .06);
  if (k === 'slide') tone(90, .25, 'triangle', .12);
  if (k === 'chime') [0, 1, 2].forEach(i => { tone(392, 1.4, 'sine', .14, 1.6 + i * .9); tone(784, 1, 'sine', .05, 1.6 + i * .9); });
  if (k === 'door') { tone(70, .9, 'sawtooth', .05); tone(110, .7, 'triangle', .08, .3); }
  if (k === 'music') [392, 440, 494, 523, 494, 440, 392, 330, 349, 392].forEach((n, i) => tone(n, .45, 'triangle', .07, i * .32));
  if (k === 'parrot') { [0, .12, .24].forEach(d => tone(200, .08, 'square', .05, d)); [1400, 1700, 1300, 1900, 1500].forEach((n, i) => tone(n, .12, 'square', .05, .5 + i * .14)); }
}
