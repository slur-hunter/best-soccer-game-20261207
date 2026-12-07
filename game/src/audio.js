// audio.js — synthesized sound: no audio files, everything is WebAudio.
// One job: whistle, kick thump, crowd cheer. Silent until the first input.
let ctx = null;
let muted = false;

export function ensureAudio() {
  if (!ctx) {
    try { ctx = new (window.AudioContext || window.webkitAudioContext)(); } catch { ctx = null; }
  }
  if (ctx && ctx.state === 'suspended') ctx.resume().catch(() => {});
  return ctx;
}

export function setMuted(m) { muted = m; }
export function isMuted() { return muted; }

function tone(freq, dur, type, gain) {
  if (muted || !ctx) return;
  const t = ctx.currentTime;
  const o = ctx.createOscillator();
  const g = ctx.createGain();
  o.type = type; o.frequency.value = freq;
  g.gain.setValueAtTime(gain, t);
  g.gain.exponentialRampToValueAtTime(0.001, t + dur);
  o.connect(g).connect(ctx.destination);
  o.start(t); o.stop(t + dur);
}

function noiseBurst(dur, gain, filterFreq) {
  if (muted || !ctx) return;
  const t = ctx.currentTime;
  const len = Math.floor(ctx.sampleRate * dur);
  const buf = ctx.createBuffer(1, len, ctx.sampleRate);
  const data = buf.getChannelData(0);
  for (let i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / len);
  const src = ctx.createBufferSource();
  src.buffer = buf;
  const f = ctx.createBiquadFilter();
  f.type = 'bandpass'; f.frequency.value = filterFreq; f.Q.value = 0.8;
  const g = ctx.createGain();
  g.gain.setValueAtTime(gain, t);
  g.gain.exponentialRampToValueAtTime(0.001, t + dur);
  src.connect(f).connect(g).connect(ctx.destination);
  src.start(t);
}

export const sfx = {
  kick() { tone(140, 0.09, 'sine', 0.25); noiseBurst(0.06, 0.12, 900); },
  pass() { tone(220, 0.07, 'triangle', 0.18); },
  whistle(long = false) {
    tone(2350, long ? 0.5 : 0.18, 'square', 0.12);
    setTimeout(() => tone(2350, long ? 0.5 : 0.18, 'square', 0.12), long ? 550 : 200);
    if (long) setTimeout(() => tone(2350, 0.6, 'square', 0.12), 1100);
  },
  goalCheer() { noiseBurst(1.6, 0.5, 1200); tone(523, 0.4, 'triangle', 0.15); tone(659, 0.4, 'triangle', 0.15); },
  tackle() { noiseBurst(0.08, 0.2, 500); },
};
