// Procedural Web Audio API Jingle Bells music & SFX engine
// Separate Music & Sound (SFX) volume controls, both defaulting to 20%
const NOTE_FREQ = {
  REST: 0,
  C4: 261.63, D4: 293.66, E4: 329.63, F4: 349.23, G4: 392.00, A4: 440.00, B4: 493.88,
  C5: 523.25, D5: 587.33, E5: 659.25, F5: 698.46, G5: 783.99, A5: 880.00,
  C3: 130.81, F3: 174.61, G3: 196.00,
};

const JINGLE_BELLS_MELODY = [
  ['E5', 1], ['E5', 1], ['E5', 2],
  ['E5', 1], ['E5', 1], ['E5', 2],
  ['E5', 1], ['G5', 1], ['C5', 1.5], ['D5', 0.5], ['E5', 4],
  ['F5', 1], ['F5', 1], ['F5', 1.5], ['F5', 0.5],
  ['F5', 1], ['E5', 1], ['E5', 1], ['E5', 0.5], ['E5', 0.5],
  ['E5', 1], ['D5', 1], ['D5', 1], ['E5', 1], ['D5', 2], ['G5', 2],
  ['E5', 1], ['E5', 1], ['E5', 2],
  ['E5', 1], ['E5', 1], ['E5', 2],
  ['E5', 1], ['G5', 1], ['C5', 1.5], ['D5', 0.5], ['E5', 4],
  ['F5', 1], ['F5', 1], ['F5', 1.5], ['F5', 0.5],
  ['F5', 1], ['E5', 1], ['E5', 1], ['E5', 0.5], ['E5', 0.5],
  ['G5', 1], ['G5', 1], ['F5', 1], ['D5', 1], ['C5', 4],
  ['C5', 1], ['A4', 1], ['G4', 1], ['F4', 1], ['C5', 3], ['REST', 1],
  ['C5', 1], ['A4', 1], ['G4', 1], ['F4', 1], ['D5', 4],
  ['D5', 1], ['B4', 1], ['A4', 1], ['G4', 1], ['E5', 2], ['E5', 2],
  ['D5', 1], ['D5', 1], ['E5', 1], ['D5', 1], ['G5', 4],
  ['C5', 1], ['A4', 1], ['G4', 1], ['F4', 1], ['C5', 3], ['REST', 1],
  ['C5', 1], ['A4', 1], ['G4', 1], ['F4', 1], ['D5', 4],
  ['D5', 1], ['D5', 1], ['E5', 1], ['E5', 1], ['G5', 1], ['F5', 1], ['D5', 1], ['B4', 1], ['C5', 4],
];

const JINGLE_BELLS_BASS = [
  ['C3', 4], ['C3', 4], ['C3', 4], ['C3', 4],
  ['F3', 4], ['C3', 4], ['G3', 4], ['G3', 4],
  ['C3', 4], ['C3', 4], ['C3', 4], ['C3', 4],
  ['F3', 4], ['C3', 4], ['G3', 4], ['C3', 4],
  ['F3', 4], ['C3', 4], ['F3', 4], ['G3', 4],
  ['C3', 4], ['G3', 4], ['F3', 4], ['G3', 4], ['C3', 4],
];

const KEY_MUSIC_VOL = 'gamenoel_music_vol_v2';
const KEY_SFX_VOL = 'gamenoel_sfx_vol_v2';

export class NoelAudio {
  constructor() {
    this.ctx = null;
    this.musicGain = null;
    this.sfxGain = null;

    const rawMusic = localStorage.getItem(KEY_MUSIC_VOL);
    const savedMusic = rawMusic !== null ? Number(rawMusic) : NaN;
    this.musicVolume = Number.isFinite(savedMusic) && savedMusic >= 0 && savedMusic <= 1 ? savedMusic : 0.2;

    const rawSfx = localStorage.getItem(KEY_SFX_VOL);
    const savedSfx = rawSfx !== null ? Number(rawSfx) : NaN;
    this.sfxVolume = Number.isFinite(savedSfx) && savedSfx >= 0 && savedSfx <= 1 ? savedSfx : 0.2;

    this.musicMuted = this.musicVolume === 0;
    this.sfxMuted = this.sfxVolume === 0;
    this.playing = false;
    this.timerId = null;
    this.melodyIdx = 0;
    this.bassIdx = 0;
    this.bassCounter = 0;
    this.beatDur = 0.25;
    this.unlocked = false;
  }

  ensureCtx() {
    if (!this.ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) {
        this.ctx = new AC();
        this.musicGain = this.ctx.createGain();
        this.musicGain.gain.value = this.musicMuted ? 0 : this.musicVolume;
        this.musicGain.connect(this.ctx.destination);

        this.sfxGain = this.ctx.createGain();
        this.sfxGain.gain.value = this.sfxMuted ? 0 : this.sfxVolume;
        this.sfxGain.connect(this.ctx.destination);
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    if (this.ctx && !this.unlocked) {
      this.unlocked = true;
      try {
        const osc = this.ctx.createOscillator();
        const g = this.ctx.createGain();
        g.gain.value = 0.0001;
        osc.connect(g);
        g.connect(this.ctx.destination);
        osc.start();
        osc.stop(this.ctx.currentTime + 0.02);
      } catch {}
    }
  }

  setMusicVolume(val) {
    const clamped = Math.max(0, Math.min(1, Number(val)));
    this.musicVolume = clamped;
    try { localStorage.setItem(KEY_MUSIC_VOL, String(clamped)); } catch {}
    this.musicMuted = clamped === 0;
    if (this.musicGain && this.ctx) {
      this.musicGain.gain.setValueAtTime(this.musicMuted ? 0 : this.musicVolume, this.ctx.currentTime);
    }
    return this.musicVolume;
  }

  setSfxVolume(val) {
    const clamped = Math.max(0, Math.min(1, Number(val)));
    this.sfxVolume = clamped;
    try { localStorage.setItem(KEY_SFX_VOL, String(clamped)); } catch {}
    this.sfxMuted = clamped === 0;
    if (this.sfxGain && this.ctx) {
      this.sfxGain.gain.setValueAtTime(this.sfxMuted ? 0 : this.sfxVolume, this.ctx.currentTime);
    }
    return this.sfxVolume;
  }

  getMusicPercent() {
    return this.musicMuted ? 0 : Math.round(this.musicVolume * 100);
  }

  getSfxPercent() {
    return this.sfxMuted ? 0 : Math.round(this.sfxVolume * 100);
  }

  toggleMusicMute() {
    if (this.musicMuted && this.musicVolume === 0) return this.setMusicVolume(0.2);
    this.musicMuted = !this.musicMuted;
    if (this.musicGain && this.ctx) {
      this.musicGain.gain.setValueAtTime(this.musicMuted ? 0 : this.musicVolume, this.ctx.currentTime);
    }
    return this.musicMuted;
  }

  toggleSfxMute() {
    if (this.sfxMuted && this.sfxVolume === 0) return this.setSfxVolume(0.2);
    this.sfxMuted = !this.sfxMuted;
    if (this.sfxGain && this.ctx) {
      this.sfxGain.gain.setValueAtTime(this.sfxMuted ? 0 : this.sfxVolume, this.ctx.currentTime);
    }
    return this.sfxMuted;
  }

  setVolume(val) {
    this.setMusicVolume(val);
    this.setSfxVolume(val);
    return val;
  }

  getVolumePercent() {
    return Math.max(this.getMusicPercent(), this.getSfxPercent());
  }

  setMuted(mute) {
    this.musicMuted = Boolean(mute);
    this.sfxMuted = Boolean(mute);
    if (this.musicGain && this.ctx) {
      this.musicGain.gain.setValueAtTime(this.musicMuted ? 0 : this.musicVolume, this.ctx.currentTime);
    }
    if (this.sfxGain && this.ctx) {
      this.sfxGain.gain.setValueAtTime(this.sfxMuted ? 0 : this.sfxVolume, this.ctx.currentTime);
    }
    return this.musicMuted;
  }

  startMusic() {
    this.ensureCtx();
    if (this.playing) return;
    this.playing = true;
    this.melodyIdx = 0;
    this.bassIdx = 0;
    this.bassCounter = 0;
    this.scheduleLoop();
  }

  stopMusic() {
    this.playing = false;
    if (this.timerId) {
      clearTimeout(this.timerId);
      this.timerId = null;
    }
  }

  playTone(freq, duration, type = 'triangle', gainVal = 0.16, delay = 0, isMusic = false) {
    const dest = isMusic ? this.musicGain : this.sfxGain;
    const muted = isMusic ? this.musicMuted : this.sfxMuted;
    if (muted || !this.ctx || !dest || !freq) return;
    const now = this.ctx.currentTime + delay;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(gainVal, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    osc.connect(gain);
    gain.connect(dest);
    osc.start(now);
    osc.stop(now + duration + 0.03);
  }

  playSleighBellTick() {
    if (this.musicMuted || !this.ctx || !this.musicGain) return;
    const now = this.ctx.currentTime;
    const bufferSize = Math.floor(this.ctx.sampleRate * 0.045);
    const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.25));
    }
    const noise = this.ctx.createBufferSource();
    noise.buffer = buffer;
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'highpass';
    filter.frequency.value = 4800;
    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.065, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.045);
    noise.connect(filter);
    filter.connect(gain);
    gain.connect(this.musicGain);
    noise.start(now);
  }

  scheduleLoop() {
    if (!this.playing) return;
    if (this.ctx && !this.musicMuted && this.ctx.state === 'running') {
      const [note, beats] = JINGLE_BELLS_MELODY[this.melodyIdx % JINGLE_BELLS_MELODY.length];
      const dur = beats * this.beatDur;
      this.playTone(NOTE_FREQ[note], dur * 0.92, 'triangle', 0.16, 0, true);
      this.playTone(NOTE_FREQ[note] * 2, dur * 0.45, 'sine', 0.05, 0, true);
      this.playSleighBellTick();

      if (this.bassCounter <= 0.01) {
        const [bNote, bBeats] = JINGLE_BELLS_BASS[this.bassIdx % JINGLE_BELLS_BASS.length];
        this.playTone(NOTE_FREQ[bNote], bBeats * this.beatDur * 0.92, 'sine', 0.11, 0, true);
        this.bassCounter = bBeats;
        this.bassIdx++;
      }
      this.bassCounter -= beats;
      this.melodyIdx++;
      this.timerId = setTimeout(() => this.scheduleLoop(), dur * 1000);
    } else {
      this.timerId = setTimeout(() => this.scheduleLoop(), 180);
    }
  }

  playChime() {
    this.ensureCtx();
    this.playTone(587.33, 0.1, 'sine', 0.16, 0, false);
    this.playTone(880, 0.18, 'triangle', 0.14, 0.06, false);
  }

  playCatch(combo = 1) {
    this.ensureCtx();
    const step = Math.min(10, Math.max(0, combo - 1));
    const ratio = Math.pow(2, step / 12);
    this.playTone(659.25 * ratio, 0.09, 'sine', 0.18, 0, false);
    this.playTone(880 * ratio, 0.14, 'triangle', 0.16, 0.045, false);
  }

  playComboMilestone(combo = 5) {
    this.ensureCtx();
    const boost = combo >= 15 ? 1.18 : combo >= 10 ? 1.12 : 1.0;
    [587.33, 739.99, 880, 1174.66].forEach((f, i) => {
      this.playTone(f * boost, 0.16, 'triangle', 0.17, i * 0.05, false);
    });
  }

  playPenalty() {
    this.ensureCtx();
    this.playTone(220, 0.18, 'sawtooth', 0.16, 0, false);
    this.playTone(164.81, 0.28, 'sawtooth', 0.16, 0.09, false);
  }

  playPowerUp() {
    this.ensureCtx();
    [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => {
      this.playTone(f, 0.2, 'triangle', 0.18, i * 0.065, false);
    });
  }

  playGiftReveal() {
    this.ensureCtx();
    [523.25, 659.25, 783.99, 987.77, 1046.5].forEach((f, i) => {
      this.playTone(f, 0.26, 'sine', 0.2, i * 0.07, false);
    });
  }

  playLevelUp() {
    this.ensureCtx();
    [523.25, 659.25, 783.99, 1046.5, 1318.5].forEach((f, i) => {
      this.playTone(f, 0.34, 'triangle', 0.22, i * 0.09, false);
    });
  }

  playFail() {
    this.ensureCtx();
    [392.0, 349.23, 329.63, 261.63].forEach((f, i) => {
      this.playTone(f, 0.28, 'sawtooth', 0.12, i * 0.12, false);
    });
  }

  playFinaleFanfare(onDone, minDurationMs = 0) {
    this.ensureCtx();
    const phrase1 = [523.25, 659.25, 783.99, 1046.5, 987.77, 1046.5, 1318.5];
    const phrase2 = [659.25, 783.99, 1046.5, 987.77, 1046.5, 1318.5, 1046.5];
    const phrase3 = [783.99, 659.25, 587.33, 523.25, 659.25, 783.99, 1046.5];
    const waitMs = Math.max(phrase1.length * 120 + 600, minDurationMs);
    const waitSec = waitMs / 1000;

    phrase1.forEach((f, i) => {
      this.playTone(f, 0.42, 'triangle', 0.22, i * 0.12, true);
    });

    if (minDurationMs >= 4500) {
      const phrases = [phrase2, phrase3, phrase1];
      let t = 2.0;
      let idx = 0;
      while (t < waitSec - 1.2) {
        const p = phrases[idx % phrases.length];
        p.forEach((f, i) => {
          const delay = t + i * 0.22;
          if (delay < waitSec - 0.35) {
            this.playTone(f, 0.48, 'triangle', 0.19, delay, true);
            this.playTone(f * 0.5, 0.55, 'sine', 0.08, delay, true);
          }
        });
        t += 2.6;
        idx++;
      }
      const endT = Math.max(2.0, waitSec - 1.1);
      [523.25, 659.25, 783.99, 1046.5].forEach(f => {
        this.playTone(f, 0.9, 'triangle', 0.18, endT, true);
      });
    }

    if (typeof onDone === 'function') {
      setTimeout(onDone, waitMs);
    }
  }

  playFireworkPop() {
    if (this.sfxMuted || !this.ctx || !this.sfxGain) return;
    const now = this.ctx.currentTime;
    const bufferSize = Math.floor(this.ctx.sampleRate * 0.18);
    const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.18));
    }
    const src = this.ctx.createBufferSource();
    src.buffer = buffer;
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 1800;
    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.22, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.18);
    src.connect(filter);
    filter.connect(gain);
    gain.connect(this.sfxGain);
    src.start(now);
  }
}

export const audio = new NoelAudio();
