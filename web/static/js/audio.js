// Audio sprite player — equivalent of kodiak AudioPlayer + AudioSpriteSheet.
// SPDX-License-Identifier: AGPL-3.0-or-later
// Source data: client/src/sprites_audio.json + client/data/sprites_audio.ogg

class AudioSprite {
  constructor() {
    this.ctx = null;
    this.buffer = null;
    this.sheet = null;
    this.ready = false;
    this.enabled = true;
    this.playing = new Map(); // name -> {src, gain}
    this.music = new Set();
  }

  async load() {
    const [sheet, bytes] = await Promise.all([
      fetch('data/sprites_audio.json').then(r => r.json()),
      fetch('data/sprites_audio.ogg').then(r => r.arrayBuffer()),
    ]);
    this.sheet = sheet.sprites;
    for (const [name, s] of Object.entries(this.sheet)) if (s.music) this.music.add(name);
    // AudioContext must be created/resumed from a user gesture.
    const Ctx = window.AudioContext || window.webkitAudioContext;
    this.ctx = new Ctx();
    this.buffer = await this.ctx.decodeAudioData(bytes);
    this.ready = true;
    return this;
  }

  resume() {
    if (this.ctx && this.ctx.state === 'suspended') this.ctx.resume();
  }

  // audio.rs Mk48Game::volume_at
  static volumeAt(distance) { return 1.0 / (1.0 + 0.05 * distance); }

  is_playing(name) {
    const p = this.playing.get(name);
    return !!p;
  }

  play(name, volume = 1.0, delay = 0.0) {
    if (!this.ready || !this.enabled || !this.ctx) return null;
    const s = this.sheet[name];
    if (!s) return null;
    // Web Audio throws "The provided float value is non-finite" for NaN/Infinity.
    if (!Number.isFinite(volume)) return null;
    if (volume <= 0.001) return null;
    const src = this.ctx.createBufferSource();
    src.buffer = this.buffer;
    if (s.looping) {
      src.loop = true;
      src.loopStart = s.loop_start || 0;
      src.loopEnd = s.start + s.duration;
    }
    const gain = this.ctx.createGain();
    gain.gain.value = Math.min(1, Math.max(0, volume));
    src.connect(gain).connect(this.ctx.destination);
    const at = this.ctx.currentTime + Math.max(0, delay);
    try {
      if (s.looping) src.start(at, s.start);
      else src.start(at, s.start, s.duration);
    } catch (e) {
      return null;
    }
    const entry = { src, gain };
    this.playing.set(name, entry);
    if (!s.looping) {
      src.onended = () => {
        if (this.playing.get(name) === entry) this.playing.delete(name);
      };
    }
    return entry;
  }

  stop(name) {
    const p = this.playing.get(name);
    if (!p) return;
    try { p.src.stop(); } catch (e) { /* already stopped */ }
    this.playing.delete(name);
  }

  // audio.rs Mk48Game::play_music — higher priority preempts lower.
  play_music(name) {
    const priorities = ['achievement', 'dodge', 'intense'];
    const index = priorities.indexOf(name);
    if (index < 0) { this.play(name); return; }
    for (let i = 0; i < priorities.length; i++) {
      const m = priorities[i];
      if (this.is_playing(m)) {
        if (i <= index) return;          // already playing or higher priority
        this.stop(m);                     // preempt lower priority
      }
    }
    this.play(name);
  }
}
