// Procedural audio: every sound effect and the music loop are synthesised with
// the Web Audio API, so the game ships with no audio files.

const mtof = m => 440 * Math.pow(2, (m - 69) / 12);
const PENTA = [0, 2, 4, 7, 9]; // major pentatonic steps

export class AudioEngine {
  constructor() {
    this.ctx = null;
    this.sfxOn = true;
    this.musicOn = true;
    this.mode = 'intro';
    this._sched = null;
    this._chuffAlt = 0;
  }

  /** Must be called from a user gesture (browser autoplay rules). */
  init() {
    if (this.ctx) { if (this.ctx.state === 'suspended') this.ctx.resume(); return; }
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    const ctx = this.ctx = new AC();
    this.master = ctx.createGain(); this.master.gain.value = 0.9;
    const comp = ctx.createDynamicsCompressor();
    comp.threshold.value = -16; comp.ratio.value = 4;
    this.master.connect(comp).connect(ctx.destination);
    this.sfx = ctx.createGain(); this.sfx.gain.value = this.sfxOn ? 1 : 0; this.sfx.connect(this.master);
    this.music = ctx.createGain(); this.music.gain.value = 0; this.music.connect(this.master);
    // reverb from a generated impulse response
    this.verb = ctx.createConvolver();
    const len = ctx.sampleRate * 2.2, ir = ctx.createBuffer(2, len, ctx.sampleRate);
    for (let ch = 0; ch < 2; ch++) {
      const d = ir.getChannelData(ch);
      for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 3.2);
    }
    this.verb.buffer = ir;
    this.verbIn = ctx.createGain(); this.verbIn.gain.value = 0.35;
    this.verbIn.connect(this.verb).connect(this.master);
    // white noise source buffer
    this.noiseBuf = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
    const nd = this.noiseBuf.getChannelData(0);
    for (let i = 0; i < nd.length; i++) nd[i] = Math.random() * 2 - 1;
    // music layers
    this.layers = {};
    for (const k of ['lead', 'bass', 'pad', 'perc']) { const g = ctx.createGain(); g.connect(this.music); this.layers[k] = g; }
    this.setMode(this.mode);
    if (this.musicOn) this.startMusic();
  }

  get now() { return this.ctx ? this.ctx.currentTime : 0; }
  get ready() { return !!this.ctx && this.ctx.state === 'running'; }

  setSfx(on) { this.sfxOn = on; if (this.sfx) this.sfx.gain.setTargetAtTime(on ? 1 : 0, this.now, 0.03); }
  setMusic(on) {
    this.musicOn = on;
    if (!this.ctx) return;
    if (on) this.startMusic(); else this.stopMusic();
  }
  /** 'intro' = full arrangement, 'game' = calmer bed under the puzzle, 'win' = brief lift */
  setMode(mode) {
    this.mode = mode;
    if (!this.ctx) return;
    const lv = { intro: [0.55, 0.5, 0.35, 0.45], game: [0.28, 0.42, 0.3, 0.18], win: [0.6, 0.5, 0.4, 0.5] }[mode];
    ['lead', 'bass', 'pad', 'perc'].forEach((k, i) => this.layers[k].gain.setTargetAtTime(lv[i], this.now, 0.6));
  }

  // ── primitives ──
  _osc({ type = 'sine', f, t = this.now, dur = 0.2, gain = 0.1, attack = 0.005, glide, dest, detune = 0, verb = 0 }) {
    const ctx = this.ctx, o = ctx.createOscillator(), g = ctx.createGain();
    o.type = type; o.frequency.setValueAtTime(f, t); o.detune.value = detune;
    if (glide) o.frequency.exponentialRampToValueAtTime(glide, t + dur);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(gain, t + attack);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g).connect(dest || this.sfx);
    if (verb) { const s = ctx.createGain(); s.gain.value = verb; g.connect(s).connect(this.verbIn); }
    o.start(t); o.stop(t + dur + 0.05);
    return o;
  }
  _noise({ t = this.now, dur = 0.2, gain = 0.1, type = 'bandpass', f = 1000, f2, q = 1, attack = 0.004, dest, verb = 0 }) {
    const ctx = this.ctx, src = ctx.createBufferSource(), flt = ctx.createBiquadFilter(), g = ctx.createGain();
    src.buffer = this.noiseBuf;
    flt.type = type; flt.frequency.setValueAtTime(f, t); flt.Q.value = q;
    if (f2) flt.frequency.exponentialRampToValueAtTime(f2, t + dur);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(gain, t + attack);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    src.connect(flt).connect(g).connect(dest || this.sfx);
    if (verb) { const s = ctx.createGain(); s.gain.value = verb; g.connect(s).connect(this.verbIn); }
    src.start(t, Math.random() * 1.5); src.stop(t + dur + 0.05);
  }
  _bell(f, t, gain = 0.08, dur = 0.9, dest) {
    this._osc({ f, t, dur, gain, verb: 0.5, dest });
    this._osc({ f: f * 2.01, t, dur: dur * 0.6, gain: gain * 0.35, verb: 0.5, dest });
    this._osc({ f: f * 3.98, t, dur: dur * 0.3, gain: gain * 0.15, dest });
  }
  _can() { return !!this.ctx && this.sfxOn; }

  // ── sound effects ──
  pop(pitch = 1) {        // laying a dot of track
    if (!this._can()) return;
    const t = this.now;
    this._osc({ f: 880 * pitch, glide: 440 * pitch, dur: 0.09, gain: 0.12, type: 'sine' });
    this._noise({ t, dur: 0.05, gain: 0.04, f: 3000, q: 0.7 });
  }
  unpop() {
    if (!this._can()) return;
    this._osc({ f: 420, glide: 700, dur: 0.1, gain: 0.08, type: 'triangle' });
  }
  hover() {
    if (!this._can()) return;
    this._osc({ f: 1600, dur: 0.035, gain: 0.025, type: 'sine' });
  }
  click() {
    if (!this._can()) return;
    this._osc({ f: 620, glide: 380, dur: 0.07, gain: 0.07, type: 'triangle' });
    this._noise({ dur: 0.03, gain: 0.03, f: 2500 });
  }
  chuff(strength = 1) {   // one steam exhaust beat
    if (!this._can()) return;
    const t = this.now, alt = (this._chuffAlt = 1 - this._chuffAlt);
    this._noise({ t, dur: 0.16, gain: 0.05 * strength * (alt ? 1 : 0.7), f: alt ? 900 : 650, f2: 300, q: 0.9, attack: 0.006 });
    this._osc({ t, f: 95, glide: 60, dur: 0.09, gain: 0.04 * strength });
  }
  clack() {               // wheels crossing a junction dot
    if (!this._can()) return;
    const t = this.now;
    for (const d of [0, 0.075]) {
      this._noise({ t: t + d, dur: 0.035, gain: 0.07, type: 'highpass', f: 2200, q: 0.5, attack: 0.001 });
      this._osc({ t: t + d, f: 1900, glide: 1200, dur: 0.03, gain: 0.025, type: 'square' });
    }
  }
  coin(index = 0) {       // chime that climbs as the run collects more coins
    if (!this._can()) return;
    const t = this.now;
    const base = 72 + PENTA[index % 5] + 12 * Math.floor(index / 5);
    this._bell(mtof(base), t, 0.09, 0.8);
    this._bell(mtof(base + 7), t + 0.07, 0.07, 0.9);
    this._noise({ t, dur: 0.25, gain: 0.025, type: 'highpass', f: 7000, verb: 0.4 });
  }
  uncoin() {
    if (!this._can()) return;
    this._osc({ f: 900, glide: 500, dur: 0.18, gain: 0.05, type: 'triangle', verb: 0.2 });
  }
  bump() {                // tapped somewhere invalid
    if (!this._can()) return;
    this._osc({ f: 160, glide: 70, dur: 0.18, gain: 0.14, type: 'sine' });
    this._noise({ dur: 0.08, gain: 0.05, type: 'lowpass', f: 600 });
  }
  clang() {               // dead end: hitting the buffers
    if (!this._can()) return;
    const t = this.now;
    [220, 563, 897, 1251].forEach((f, i) => this._osc({ t, f, dur: 0.7 - i * 0.12, gain: 0.05 / (i + 1), type: 'sine', verb: 0.5 }));
    this._noise({ t, dur: 0.12, gain: 0.08, type: 'lowpass', f: 900 });
  }
  whoosh(up = true) {     // transitions
    if (!this._can()) return;
    this._noise({ dur: 0.55, gain: 0.09, f: up ? 300 : 3000, f2: up ? 3500 : 250, q: 1.4, attack: 0.25, verb: 0.3 });
  }
  hint() {
    if (!this._can()) return;
    const t = this.now;
    [79, 83, 86, 91].forEach((m, i) => this._bell(mtof(m), t + i * 0.07, 0.05, 0.6));
  }
  miss() {
    if (!this._can()) return;
    const t = this.now;
    this._osc({ t, f: 392, glide: 370, dur: 0.25, gain: 0.08, type: 'triangle', verb: 0.3 });
    this._osc({ t: t + 0.24, f: 311, glide: 262, dur: 0.45, gain: 0.08, type: 'triangle', verb: 0.3 });
  }
  whistle(long = false) { // steam whistle: chord of partials + breathy noise + vibrato
    if (!this._can()) return;
    const ctx = this.ctx, t0 = this.now;
    const blasts = long ? [[0, 0.42], [0.55, 0.9]] : [[0, 0.35]];
    for (const [d, len] of blasts) {
      const t = t0 + d;
      const out = ctx.createGain();
      out.gain.setValueAtTime(0.0001, t);
      out.gain.exponentialRampToValueAtTime(0.09, t + 0.06);
      out.gain.setValueAtTime(0.09, t + len - 0.08);
      out.gain.exponentialRampToValueAtTime(0.0001, t + len);
      out.connect(this.sfx);
      const send = ctx.createGain(); send.gain.value = 0.5; out.connect(send).connect(this.verbIn);
      const lfo = ctx.createOscillator(), lg = ctx.createGain();
      lfo.frequency.value = 6; lg.gain.value = 6; lfo.connect(lg);
      for (const [f, a] of [[587, 1], [740, 0.8], [880, 0.6]]) {
        const o = ctx.createOscillator(), g = ctx.createGain();
        o.type = 'triangle';
        o.frequency.setValueAtTime(f * 0.94, t);
        o.frequency.exponentialRampToValueAtTime(f, t + 0.08);
        lg.connect(o.detune);
        g.gain.value = a * 0.33;
        o.connect(g).connect(out);
        o.start(t); o.stop(t + len + 0.05);
      }
      lfo.start(t); lfo.stop(t + len + 0.05);
      this._noise({ t, dur: len, gain: 0.03, f: 1800, q: 2, attack: 0.05 });
    }
  }
  fanfare() {
    if (!this._can()) return;
    const t = this.now + 0.5;
    [60, 64, 67, 72, 76, 79, 84].forEach((m, i) => this._bell(mtof(m + 12), t + i * 0.075, 0.06, 0.9));
    [60, 64, 67, 72].forEach(m => this._osc({ t: t + 0.6, f: mtof(m), dur: 1.6, gain: 0.04, type: 'triangle', attack: 0.05, verb: 0.6 }));
  }
  rustle() {              // tapping a tree or bush
    if (!this._can()) return;
    const t = this.now;
    this._noise({ t, dur: 0.28, gain: 0.07, type: 'bandpass', f: 2600, f2: 1400, q: 0.6, attack: 0.02 });
    this._noise({ t: t + 0.12, dur: 0.22, gain: 0.05, type: 'bandpass', f: 3200, f2: 1800, q: 0.6, attack: 0.02 });
  }
  bell() {                // station bell
    if (!this._can()) return;
    const t = this.now;
    this._bell(mtof(88), t, 0.08, 1.2);
    this._bell(mtof(84), t + 0.18, 0.07, 1.4);
  }
  chirp() {               // a bird somewhere nearby
    if (!this._can()) return;
    const t = this.now, base = 2600 + Math.random() * 1400, n = 2 + Math.floor(Math.random() * 3);
    for (let k = 0; k < n; k++) {
      this._osc({ t: t + k * 0.09, f: base, glide: base * (1.25 + Math.random() * 0.3), dur: 0.06, gain: 0.018, verb: 0.4 });
    }
  }
  rattle() {              // shaking the coin wagon
    if (!this._can()) return;
    const t = this.now;
    for (let k = 0; k < 5; k++) this._osc({ t: t + k * 0.045, f: 1800 + Math.random() * 900, dur: 0.05, gain: 0.03, type: 'triangle' });
  }
  honk() {                // toy car horn: two detuned squares, beep-beep
    if (!this._can()) return;
    const t = this.now;
    for (const dt of [0, 0.2]) {
      this._osc({ t: t + dt, f: 415, dur: 0.15, gain: 0.035, type: 'square', attack: 0.01 });
      this._osc({ t: t + dt, f: 523, dur: 0.15, gain: 0.03, type: 'square', attack: 0.01 });
    }
  }
  ring() {                // bicycle bell: bright ding-ding
    if (!this._can()) return;
    const t = this.now;
    this._bell(2350, t, 0.05, 0.5);
    this._bell(2350, t + 0.16, 0.05, 0.7);
  }
  hup() {                 // a runner's happy hop
    if (!this._can()) return;
    this._osc({ f: 520, glide: 900, dur: 0.14, gain: 0.07, type: 'triangle' });
    this._noise({ t: this.now + 0.18, dur: 0.06, gain: 0.04, type: 'lowpass', f: 500 });
  }
  exact() {               // coin target hit exactly: rising sparkle chord
    if (!this._can()) return;
    const t = this.now;
    [72, 76, 79, 84, 88].forEach((m, i) => this._bell(mtof(m), t + i * 0.06, 0.06, 0.9));
  }
  over() {                // went past the coin target
    if (!this._can()) return;
    const t = this.now;
    this._osc({ t, f: 330, glide: 220, dur: 0.3, gain: 0.08, type: 'sawtooth', verb: 0.2 });
    this._osc({ t, f: 332, glide: 222, dur: 0.3, gain: 0.05, type: 'square' });
  }
  star(i) {               // win screen: each star lands with a higher note
    if (!this._can()) return;
    this._bell(mtof(76 + PENTA[i % 5] + 12 * Math.floor(i / 5)), this.now, 0.07, 0.7);
  }

  // ── music: gentle pentatonic loop, scheduled ahead of time ──
  startMusic() {
    if (!this.ctx || this._sched) return;
    this.music.gain.cancelScheduledValues(this.now);
    this.music.gain.setTargetAtTime(0.34, this.now, 0.8);
    this.bpm = 98;
    this.step = 0;
    this.nextT = this.now + 0.1;
    this._melody = this._compose();
    this._sched = setInterval(() => this._tick(), 25);
  }
  stopMusic() {
    if (!this._sched) return;
    clearInterval(this._sched); this._sched = null;
    this.music.gain.setTargetAtTime(0, this.now, 0.25);
  }
  _compose() {
    // 8 bars x 8 eighth-notes; a seeded walk over the pentatonic that leans on chord tones
    let s = 7;
    const r = () => ((s = (s * 16807) % 2147483647) / 2147483647);
    const scale = [];
    for (let o = 0; o < 2; o++) PENTA.forEach(p => scale.push(72 + p + 12 * o));
    const mel = [];
    let i = 4;
    for (let n = 0; n < 64; n++) {
      const rest = (n % 8 === 7) || r() < 0.22;
      i = Math.max(0, Math.min(scale.length - 1, i + Math.round((r() - 0.5) * 3)));
      mel.push(rest ? null : scale[i]);
    }
    for (let n = 32; n < 64; n++) if (n % 8 < 4) mel[n] = mel[n - 32]; // repeat motif for shape
    return mel;
  }
  _tick() {
    const ctx = this.ctx;
    const spStep = 60 / this.bpm / 2;
    if (this.nextT < ctx.currentTime - 0.2) this.nextT = ctx.currentTime + 0.05; // tab was asleep
    while (this.nextT < ctx.currentTime + 0.15) {
      this._play(this.step, this.nextT, spStep);
      this.nextT += spStep;
      this.step = (this.step + 1) % 64;
    }
  }
  _play(step, t, sp) {
    const L = this.layers;
    const chords = [[48, 52, 55], [43, 47, 50], [45, 48, 52], [41, 45, 48]]; // C G Am F
    const bar = Math.floor(step / 8) % 4, beat = step % 8, ch = chords[bar];
    // lead: soft marimba
    const m = this._melody[step];
    if (m) {
      this._osc({ f: mtof(m), t, dur: 0.45, gain: 0.07, dest: L.lead, verb: 0.35 });
      this._osc({ f: mtof(m) * 4, t, dur: 0.08, gain: 0.012, dest: L.lead });
      this._osc({ f: mtof(m) * 2, t, dur: 0.2, gain: 0.015, type: 'triangle', dest: L.lead });
    }
    // bass
    if (beat === 0 || beat === 4) this._osc({ f: mtof(ch[0] - 12 + (beat === 4 ? 7 : 0)), t, dur: sp * 3.2, gain: 0.12, type: 'sine', dest: L.bass });
    if (beat === 6) this._osc({ f: mtof(ch[0] - 12 + 12), t, dur: sp * 1.5, gain: 0.07, type: 'sine', dest: L.bass });
    // pad: one warm chord per bar
    if (beat === 0) ch.forEach((n, k) => {
      for (const det of [-7, 7]) this._osc({ f: mtof(n + 12), t, dur: sp * 8.4, gain: 0.018, type: 'triangle', attack: 0.4, detune: det, dest: L.pad, verb: k === 0 ? 0.4 : 0 });
    });
    // percussion: shaker on the off-beats, soft kick on the beat
    if (beat % 2 === 1) this._noise({ t, dur: 0.05, gain: 0.03, type: 'highpass', f: 7000, dest: L.perc });
    if (beat === 0 || beat === 4) this._osc({ f: 120, glide: 45, t, dur: 0.16, gain: 0.12, dest: L.perc });
  }
}
