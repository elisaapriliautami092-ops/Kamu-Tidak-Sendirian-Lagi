export type AmbientTrackId =
  | 'ocean'
  | 'rain'
  | 'wind'
  | 'river'
  | 'fire'
  | 'chime';

interface ActiveTrack {
  master: GainNode;
  stopNodes: () => void;
}

class OceanAudioEngine {
  private ctx: AudioContext | null = null;
  private tracks = new Map<AmbientTrackId, ActiveTrack>();

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
    return this.ctx;
  }

  private createPinkNoiseBuffer(ctx: AudioContext, seconds = 5): AudioBuffer {
    const bufferSize = ctx.sampleRate * seconds;
    const buffer = ctx.createBuffer(2, bufferSize, ctx.sampleRate);
    for (let ch = 0; ch < 2; ch++) {
      const data = buffer.getChannelData(ch);
      let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
      for (let i = 0; i < bufferSize; i++) {
        const white = Math.random() * 2 - 1;
        b0 = 0.99886 * b0 + white * 0.0555179;
        b1 = 0.99332 * b1 + white * 0.0750759;
        b2 = 0.96900 * b2 + white * 0.1538520;
        b3 = 0.86650 * b3 + white * 0.3104856;
        b4 = 0.55000 * b4 + white * 0.5329522;
        b5 = -0.7616 * b5 - white * 0.0168980;
        data[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.045;
        b6 = white * 0.115926;
      }
    }
    return buffer;
  }

  public startTrack(id: AmbientTrackId, volume = 0.4): boolean {
    const ctx = this.ensureContext();
    if (!ctx) return false;
    if (this.tracks.has(id)) return true;

    const master = ctx.createGain();
    master.gain.setValueAtTime(0.001, ctx.currentTime);
    master.gain.exponentialRampToValueAtTime(Math.max(0.04, volume), ctx.currentTime + 1.0);
    master.connect(ctx.destination);

    if (id === 'ocean') {
      const noise = ctx.createBufferSource();
      noise.buffer = this.createPinkNoiseBuffer(ctx, 6);
      noise.loop = true;

      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.value = 420;

      const lfo = ctx.createOscillator();
      lfo.type = 'sine';
      lfo.frequency.value = 0.11;
      const lfoGain = ctx.createGain();
      lfoGain.gain.value = 260;
      lfo.connect(lfoGain);
      lfoGain.connect(filter.frequency);

      const swell = ctx.createGain();
      swell.gain.value = 0.55;
      const lfo2 = ctx.createOscillator();
      lfo2.type = 'sine';
      lfo2.frequency.value = 0.11;
      const lfo2Gain = ctx.createGain();
      lfo2Gain.gain.value = 0.35;
      lfo2.connect(lfo2Gain);
      lfo2Gain.connect(swell.gain);

      noise.connect(filter);
      filter.connect(swell);
      swell.connect(master);
      noise.start();
      lfo.start();
      lfo2.start();

      this.tracks.set(id, {
        master,
        stopNodes: () => {
          try { noise.stop(); lfo.stop(); lfo2.stop(); } catch { /* ignore */ }
        },
      });
      return true;
    }

    if (id === 'rain') {
      const bufferSize = ctx.sampleRate * 4;
      const buffer = ctx.createBuffer(2, bufferSize, ctx.sampleRate);
      for (let ch = 0; ch < 2; ch++) {
        const data = buffer.getChannelData(ch);
        let lastOut = 0;
        for (let i = 0; i < bufferSize; i++) {
          const white = Math.random() * 2 - 1;
          const drop = Math.random() > 0.9985 ? (Math.random() * 2 - 1) * 0.45 : 0;
          lastOut = (lastOut + 0.045 * white) / 1.045;
          data[i] = lastOut * 1.15 + white * 0.08 + drop;
        }
      }
      const noise = ctx.createBufferSource();
      noise.buffer = buffer;
      noise.loop = true;

      const hp = ctx.createBiquadFilter();
      hp.type = 'highpass';
      hp.frequency.value = 340;
      const lp = ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.value = 2800;

      noise.connect(hp);
      hp.connect(lp);
      lp.connect(master);
      noise.start();

      this.tracks.set(id, {
        master,
        stopNodes: () => { try { noise.stop(); } catch { /* ignore */ } },
      });
      return true;
    }

    if (id === 'wind') {
      const noise = ctx.createBufferSource();
      noise.buffer = this.createPinkNoiseBuffer(ctx, 5);
      noise.loop = true;

      const bp = ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.value = 320;
      bp.Q.value = 2.4;

      const lfo = ctx.createOscillator();
      lfo.type = 'sine';
      lfo.frequency.value = 0.08;
      const lfoGain = ctx.createGain();
      lfoGain.gain.value = 180;
      lfo.connect(lfoGain);
      lfoGain.connect(bp.frequency);

      noise.connect(bp);
      bp.connect(master);
      noise.start();
      lfo.start();

      this.tracks.set(id, {
        master,
        stopNodes: () => { try { noise.stop(); lfo.stop(); } catch { /* ignore */ } },
      });
      return true;
    }

    if (id === 'river') {
      const noise = ctx.createBufferSource();
      noise.buffer = this.createPinkNoiseBuffer(ctx, 4);
      noise.loop = true;

      const bp = ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.value = 1050;
      bp.Q.value = 0.9;

      const lfo = ctx.createOscillator();
      lfo.type = 'sine';
      lfo.frequency.value = 0.35;
      const lfoGain = ctx.createGain();
      lfoGain.gain.value = 320;
      lfo.connect(lfoGain);
      lfoGain.connect(bp.frequency);

      noise.connect(bp);
      bp.connect(master);
      noise.start();
      lfo.start();

      this.tracks.set(id, {
        master,
        stopNodes: () => { try { noise.stop(); lfo.stop(); } catch { /* ignore */ } },
      });
      return true;
    }

    if (id === 'fire') {
      const bufferSize = ctx.sampleRate * 4;
      const buffer = ctx.createBuffer(2, bufferSize, ctx.sampleRate);
      for (let ch = 0; ch < 2; ch++) {
        const data = buffer.getChannelData(ch);
        let rumble = 0;
        for (let i = 0; i < bufferSize; i++) {
          const white = Math.random() * 2 - 1;
          rumble = (rumble + 0.03 * white) / 1.03;
          const crackle = Math.random() > 0.997 ? (Math.random() * 2 - 1) * 0.7 : 0;
          data[i] = rumble * 1.3 + crackle;
        }
      }
      const noise = ctx.createBufferSource();
      noise.buffer = buffer;
      noise.loop = true;

      const lp = ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.value = 1900;

      noise.connect(lp);
      lp.connect(master);
      noise.start();

      this.tracks.set(id, {
        master,
        stopNodes: () => { try { noise.stop(); } catch { /* ignore */ } },
      });
      return true;
    }

    // 'chime': warm 432Hz harmonic pad + soft overtone
    const osc1 = ctx.createOscillator();
    osc1.type = 'sine';
    osc1.frequency.value = 216;
    const osc2 = ctx.createOscillator();
    osc2.type = 'sine';
    osc2.frequency.value = 324;
    const subGain = ctx.createGain();
    subGain.gain.value = 0.14;

    osc1.connect(subGain);
    osc2.connect(subGain);
    subGain.connect(master);
    osc1.start();
    osc2.start();

    this.tracks.set(id, {
      master,
      stopNodes: () => { try { osc1.stop(); osc2.stop(); } catch { /* ignore */ } },
    });
    return true;
  }

  public setTrackVolume(id: AmbientTrackId, volume: number) {
    const track = this.tracks.get(id);
    if (this.ctx && track) {
      track.master.gain.setTargetAtTime(Math.max(0.001, volume), this.ctx.currentTime, 0.15);
    }
  }

  public stopTrack(id: AmbientTrackId) {
    const track = this.tracks.get(id);
    if (!track || !this.ctx) return;
    track.master.gain.setTargetAtTime(0.0001, this.ctx.currentTime, 0.22);
    setTimeout(() => {
      track.stopNodes();
    }, 450);
    this.tracks.delete(id);
  }

  public stopAllTracks() {
    (['ocean', 'rain', 'wind', 'river', 'fire', 'chime'] as AmbientTrackId[]).forEach((id) => {
      this.stopTrack(id);
    });
  }

  // Backward-compatible helpers
  public startOceanWaves(volume = 0.42): boolean {
    return this.startTrack('ocean', volume);
  }
  public stopOceanWaves() {
    this.stopTrack('ocean');
  }
  public setVolume(volume: number) {
    this.setTrackVolume('ocean', volume);
  }
  public startRain(volume = 0.34): boolean {
    return this.startTrack('rain', volume);
  }
  public stopRain() {
    this.stopTrack('rain');
  }
  public setRainVolume(volume: number) {
    this.setTrackVolume('rain', volume);
  }

  public playGlassChime() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const freqs = [523.25, 659.25, 783.99];
    freqs.forEach((f, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(f, now + idx * 0.06);
      gain.gain.setValueAtTime(0.001, now + idx * 0.06);
      gain.gain.exponentialRampToValueAtTime(0.055, now + idx * 0.06 + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.06 + 0.8);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + idx * 0.06);
      osc.stop(now + idx * 0.06 + 0.85);
    });
  }

  public playWaveRelease() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(329.63, now);
    osc.frequency.exponentialRampToValueAtTime(659.25, now + 0.42);
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(0.07, now + 0.07);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.85);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.9);
  }

  public playWaterPop() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(380, now);
    osc.frequency.exponentialRampToValueAtTime(920, now + 0.09);
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(0.08, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.14);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.16);
  }

  public playPaperCrumple() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const bufferSize = Math.floor(ctx.sampleRate * 0.28);
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      const env = Math.sin((i / bufferSize) * Math.PI);
      const burst = Math.random() > 0.7 ? Math.random() * 2 - 1 : 0;
      data[i] = ((Math.random() * 2 - 1) * 0.35 + burst * 0.65) * env;
    }
    const src = ctx.createBufferSource();
    src.buffer = buffer;

    const bp = ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.value = 2600;
    bp.Q.value = 1.2;

    const gain = ctx.createGain();
    gain.gain.value = 0.24;

    src.connect(bp);
    bp.connect(gain);
    gain.connect(ctx.destination);
    src.start();
  }

  public playSparkleChime() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const notes = [587.33, 659.25, 783.99, 987.77, 1174.66];
    notes.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + i * 0.055);
      gain.gain.setValueAtTime(0.001, now + i * 0.055);
      gain.gain.exponentialRampToValueAtTime(0.045, now + i * 0.055 + 0.025);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.055 + 0.72);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + i * 0.055);
      osc.stop(now + i * 0.055 + 0.78);
    });
  }

  public playWaterDrop() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(520, now);
    osc.frequency.exponentialRampToValueAtTime(1060, now + 0.11);
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(0.075, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.19);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.22);
  }

  public playSoftStoneTap(stepIndex = 0) {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const pentatonic = [261.63, 293.66, 329.63, 392.0, 440.0, 523.25, 587.33];
    const freq = pentatonic[stepIndex % pentatonic.length];
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(0.09, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.45);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.48);
  }

  public playReceiptTick(step = 0) {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'square';
    osc.frequency.setValueAtTime(920 + (step % 4) * 90, now);
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(0.028, now + 0.006);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.045);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.05);
  }

  public playPaperTear() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const bufferSize = Math.floor(ctx.sampleRate * 0.16);
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      const env = 1 - i / bufferSize;
      data[i] = (Math.random() * 2 - 1) * env * 0.45;
    }
    const src = ctx.createBufferSource();
    src.buffer = buffer;

    const hp = ctx.createBiquadFilter();
    hp.type = 'highpass';
    hp.frequency.value = 1800;

    const gain = ctx.createGain();
    gain.gain.value = 0.22;

    src.connect(hp);
    hp.connect(gain);
    gain.connect(ctx.destination);
    src.start();
  }

  public playKalimbaNote(freq: number) {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const overtone = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);
    overtone.type = 'sine';
    overtone.frequency.setValueAtTime(freq * 2, now);
    const overGain = ctx.createGain();
    overGain.gain.setValueAtTime(0.18, now);
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(0.11, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.1);
    osc.connect(gain);
    overtone.connect(overGain);
    overGain.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    overtone.start(now);
    osc.stop(now + 1.15);
    overtone.stop(now + 1.15);
  }
}

export const oceanAudio = new OceanAudioEngine();
