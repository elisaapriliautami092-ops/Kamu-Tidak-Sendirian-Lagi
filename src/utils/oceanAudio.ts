export type AmbientTrackId =
  | 'ocean'
  | 'deep_waves'
  | 'rain'
  | 'rain_window'
  | 'rain_tent'
  | 'thunder_far'
  | 'wind'
  | 'leaves'
  | 'river'
  | 'waterfall'
  | 'fire'
  | 'birds'
  | 'night_crickets'
  | 'frogs'
  | 'cicada'
  | 'underwater'
  | 'heartbeat'
  | 'singing_bowl'
  | 'kalimba_breeze'
  | 'chime';

export const ALL_AMBIENT_TRACK_IDS: AmbientTrackId[] = [
  'ocean',
  'deep_waves',
  'rain',
  'rain_window',
  'rain_tent',
  'thunder_far',
  'wind',
  'leaves',
  'river',
  'waterfall',
  'fire',
  'birds',
  'night_crickets',
  'frogs',
  'cicada',
  'underwater',
  'heartbeat',
  'singing_bowl',
  'kalimba_breeze',
  'chime',
];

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

  private createPinkNoiseBuffer(ctx: AudioContext, seconds = 6): AudioBuffer {
    const bufferSize = Math.floor(ctx.sampleRate * seconds);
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
      // Gentle crossfade loop seam for seamless looping
      const fadeLen = Math.min(2048, Math.floor(bufferSize * 0.05));
      for (let i = 0; i < fadeLen; i++) {
        const t = i / fadeLen;
        const tailIdx = bufferSize - fadeLen + i;
        data[i] = data[i] * t + data[tailIdx] * (1 - t);
      }
    }
    return buffer;
  }

  private createBrownNoiseBuffer(ctx: AudioContext, seconds = 6): AudioBuffer {
    const bufferSize = Math.floor(ctx.sampleRate * seconds);
    const buffer = ctx.createBuffer(2, bufferSize, ctx.sampleRate);
    for (let ch = 0; ch < 2; ch++) {
      const data = buffer.getChannelData(ch);
      let lastOut = 0;
      for (let i = 0; i < bufferSize; i++) {
        const white = Math.random() * 2 - 1;
        lastOut = (lastOut + 0.025 * white) / 1.025;
        data[i] = lastOut * 2.6;
      }
      const fadeLen = Math.min(2048, Math.floor(bufferSize * 0.05));
      for (let i = 0; i < fadeLen; i++) {
        const t = i / fadeLen;
        const tailIdx = bufferSize - fadeLen + i;
        data[i] = data[i] * t + data[tailIdx] * (1 - t);
      }
    }
    return buffer;
  }

  private scheduleRainMicroDrops(
    ctx: AudioContext,
    dest: AudioNode,
    minMs: number,
    maxMs: number,
    baseFreq: number,
    freqSpread: number,
    dropGain: number
  ): () => void {
    let active = true;
    let timer = 0;

    const triggerDrop = () => {
      if (!active || ctx.state !== 'running') return;
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const panner = ctx.createStereoPanner();
      const f = baseFreq + Math.random() * freqSpread;

      osc.type = 'sine';
      osc.frequency.setValueAtTime(f, now);
      osc.frequency.exponentialRampToValueAtTime(f * 1.38, now + 0.032);

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(dropGain * (0.4 + Math.random() * 0.6), now + 0.004);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.055);

      panner.pan.setValueAtTime((Math.random() - 0.5) * 1.4, now);

      osc.connect(gain);
      gain.connect(panner);
      panner.connect(dest);
      osc.start(now);
      osc.stop(now + 0.065);

      timer = window.setTimeout(triggerDrop, minMs + Math.random() * (maxMs - minMs));
    };

    timer = window.setTimeout(triggerDrop, 120);
    return () => {
      active = false;
      window.clearTimeout(timer);
    };
  }

  public startTrack(id: AmbientTrackId, volume = 0.4): boolean {
    const ctx = this.ensureContext();
    if (!ctx) return false;
    if (this.tracks.has(id)) return true;

    const master = ctx.createGain();
    master.gain.setValueAtTime(0.001, ctx.currentTime);
    master.gain.exponentialRampToValueAtTime(Math.max(0.04, volume), ctx.currentTime + 1.0);
    master.connect(ctx.destination);

    // 1. Ombak Laut Pantai: layered swell + sandy foam crest
    if (id === 'ocean') {
      const surfBed = ctx.createBufferSource();
      surfBed.buffer = this.createBrownNoiseBuffer(ctx, 8);
      surfBed.loop = true;

      const foamBed = ctx.createBufferSource();
      foamBed.buffer = this.createPinkNoiseBuffer(ctx, 7);
      foamBed.loop = true;

      const surfFilter = ctx.createBiquadFilter();
      surfFilter.type = 'lowpass';
      surfFilter.frequency.value = 340;
      surfFilter.Q.value = 0.7;

      const foamFilter = ctx.createBiquadFilter();
      foamFilter.type = 'bandpass';
      foamFilter.frequency.value = 950;
      foamFilter.Q.value = 0.65;

      const surfGain = ctx.createGain();
      surfGain.gain.value = 0.52;
      const foamGain = ctx.createGain();
      foamGain.gain.value = 0.14;

      const lfoMain = ctx.createOscillator();
      lfoMain.type = 'sine';
      lfoMain.frequency.value = 0.105; // ~9.5s natural surf wave period

      const lfoFilterDepth = ctx.createGain();
      lfoFilterDepth.gain.value = 260;
      const lfoSurfAmp = ctx.createGain();
      lfoSurfAmp.gain.value = 0.34;
      const lfoFoamAmp = ctx.createGain();
      lfoFoamAmp.gain.value = 0.14;

      lfoMain.connect(lfoFilterDepth);
      lfoFilterDepth.connect(surfFilter.frequency);
      lfoMain.connect(lfoSurfAmp);
      lfoSurfAmp.connect(surfGain.gain);
      lfoMain.connect(lfoFoamAmp);
      lfoFoamAmp.connect(foamGain.gain);

      const panner = ctx.createStereoPanner();
      const panLfo = ctx.createOscillator();
      panLfo.type = 'sine';
      panLfo.frequency.value = 0.045;
      const panDepth = ctx.createGain();
      panDepth.gain.value = 0.25;
      panLfo.connect(panDepth);
      panDepth.connect(panner.pan);

      surfBed.connect(surfFilter);
      surfFilter.connect(surfGain);
      surfGain.connect(panner);

      foamBed.connect(foamFilter);
      foamFilter.connect(foamGain);
      foamGain.connect(panner);

      panner.connect(master);

      surfBed.start();
      foamBed.start();
      lfoMain.start();
      panLfo.start();

      this.tracks.set(id, {
        master,
        stopNodes: () => {
          try {
            surfBed.stop();
            foamBed.stop();
            lfoMain.stop();
            panLfo.stop();
          } catch { /* ignore */ }
        },
      });
      return true;
    }

    // 2. Ombak Laut Dalam: deeper soothing ocean roll
    if (id === 'deep_waves') {
      const brown = ctx.createBufferSource();
      brown.buffer = this.createBrownNoiseBuffer(ctx, 8);
      brown.loop = true;

      const lp = ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.value = 210;

      const swellGain = ctx.createGain();
      swellGain.gain.value = 0.65;

      const lfo = ctx.createOscillator();
      lfo.type = 'sine';
      lfo.frequency.value = 0.075;
      const lfoFreq = ctx.createGain();
      lfoFreq.gain.value = 115;
      const lfoGain = ctx.createGain();
      lfoGain.gain.value = 0.35;

      lfo.connect(lfoFreq);
      lfoFreq.connect(lp.frequency);
      lfo.connect(lfoGain);
      lfoGain.connect(swellGain.gain);

      brown.connect(lp);
      lp.connect(swellGain);
      swellGain.connect(master);
      brown.start();
      lfo.start();

      this.tracks.set(id, {
        master,
        stopNodes: () => {
          try { brown.stop(); lfo.stop(); } catch { /* ignore */ }
        },
      });
      return true;
    }

    // 3. Hujan Gerimis Tipis: smooth natural rainfall + soft organic droplets
    if (id === 'rain') {
      const pink = ctx.createBufferSource();
      pink.buffer = this.createPinkNoiseBuffer(ctx, 6);
      pink.loop = true;

      const hp = ctx.createBiquadFilter();
      hp.type = 'highpass';
      hp.frequency.value = 420;
      const lp = ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.value = 3400;

      const bedGain = ctx.createGain();
      bedGain.gain.value = 0.72;

      pink.connect(hp);
      hp.connect(lp);
      lp.connect(bedGain);
      bedGain.connect(master);
      pink.start();

      const stopDrops = this.scheduleRainMicroDrops(ctx, master, 55, 165, 760, 1100, 0.032);

      this.tracks.set(id, {
        master,
        stopNodes: () => {
          stopDrops();
          try { pink.stop(); } catch { /* ignore */ }
        },
      });
      return true;
    }

    // 4. Hujan di Kaca Jendela: warm indoor muffled drizzle + glass taps
    if (id === 'rain_window') {
      const pink = ctx.createBufferSource();
      pink.buffer = this.createPinkNoiseBuffer(ctx, 6);
      pink.loop = true;

      const lp = ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.value = 920;
      const hp = ctx.createBiquadFilter();
      hp.type = 'highpass';
      hp.frequency.value = 180;

      const gain = ctx.createGain();
      gain.gain.value = 0.8;

      pink.connect(hp);
      hp.connect(lp);
      lp.connect(gain);
      gain.connect(master);
      pink.start();

      const stopGlassTaps = this.scheduleRainMicroDrops(ctx, master, 85, 240, 1300, 900, 0.028);

      this.tracks.set(id, {
        master,
        stopNodes: () => {
          stopGlassTaps();
          try { pink.stop(); } catch { /* ignore */ }
        },
      });
      return true;
    }

    // 5. Hujan di Atap Tenda: cozy hollow nylon canopy patter
    if (id === 'rain_tent') {
      const pink = ctx.createBufferSource();
      pink.buffer = this.createPinkNoiseBuffer(ctx, 5);
      pink.loop = true;

      const bp = ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.value = 680;
      bp.Q.value = 0.85;

      const warmLp = ctx.createBiquadFilter();
      warmLp.type = 'lowpass';
      warmLp.frequency.value = 1800;

      pink.connect(bp);
      bp.connect(warmLp);
      warmLp.connect(master);
      pink.start();

      const stopPatter = this.scheduleRainMicroDrops(ctx, master, 45, 135, 480, 520, 0.045);

      this.tracks.set(id, {
        master,
        stopNodes: () => {
          stopPatter();
          try { pink.stop(); } catch { /* ignore */ }
        },
      });
      return true;
    }

    // 6. Guntur Jauh & Gerimis: gentle drizzle + soft distant rolling thunder
    if (id === 'thunder_far') {
      const drizzle = ctx.createBufferSource();
      drizzle.buffer = this.createPinkNoiseBuffer(ctx, 6);
      drizzle.loop = true;

      const lp = ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.value = 1600;
      const dGain = ctx.createGain();
      dGain.gain.value = 0.55;

      drizzle.connect(lp);
      lp.connect(dGain);
      dGain.connect(master);
      drizzle.start();

      let active = true;
      let timer = 0;
      const rumbleBuffer = this.createBrownNoiseBuffer(ctx, 5);

      const triggerThunder = () => {
        if (!active || ctx.state !== 'running') return;
        const now = ctx.currentTime;
        const src = ctx.createBufferSource();
        src.buffer = rumbleBuffer;
        const rLp = ctx.createBiquadFilter();
        rLp.type = 'lowpass';
        rLp.frequency.setValueAtTime(145, now);
        rLp.frequency.exponentialRampToValueAtTime(55, now + 4.4);

        const rGain = ctx.createGain();
        rGain.gain.setValueAtTime(0.001, now);
        rGain.gain.linearRampToValueAtTime(0.62, now + 0.65);
        rGain.gain.exponentialRampToValueAtTime(0.28, now + 2.2);
        rGain.gain.exponentialRampToValueAtTime(0.001, now + 4.6);

        const pan = ctx.createStereoPanner();
        pan.pan.setValueAtTime((Math.random() - 0.5) * 1.1, now);

        src.connect(rLp);
        rLp.connect(rGain);
        rGain.connect(pan);
        pan.connect(master);
        src.start(now);
        src.stop(now + 4.7);

        timer = window.setTimeout(triggerThunder, 6500 + Math.random() * 5500);
      };

      timer = window.setTimeout(triggerThunder, 900);

      this.tracks.set(id, {
        master,
        stopNodes: () => {
          active = false;
          window.clearTimeout(timer);
          try { drizzle.stop(); } catch { /* ignore */ }
        },
      });
      return true;
    }

    // 7. Angin Lembah Malam: gentle stereo sweeping breeze
    if (id === 'wind') {
      const pink = ctx.createBufferSource();
      pink.buffer = this.createPinkNoiseBuffer(ctx, 7);
      pink.loop = true;

      const bp = ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.value = 310;
      bp.Q.value = 1.6;

      const lfo = ctx.createOscillator();
      lfo.type = 'sine';
      lfo.frequency.value = 0.08;
      const lfoGain = ctx.createGain();
      lfoGain.gain.value = 165;
      lfo.connect(lfoGain);
      lfoGain.connect(bp.frequency);

      const pan = ctx.createStereoPanner();
      const panLfo = ctx.createOscillator();
      panLfo.type = 'sine';
      panLfo.frequency.value = 0.06;
      const panDepth = ctx.createGain();
      panDepth.gain.value = 0.4;
      panLfo.connect(panDepth);
      panDepth.connect(pan.pan);

      pink.connect(bp);
      bp.connect(pan);
      pan.connect(master);
      pink.start();
      lfo.start();
      panLfo.start();

      this.tracks.set(id, {
        master,
        stopNodes: () => {
          try { pink.stop(); lfo.stop(); panLfo.stop(); } catch { /* ignore */ }
        },
      });
      return true;
    }

    // 8. Desir Daun Pohon: swaying canopy leaves
    if (id === 'leaves') {
      const pink = ctx.createBufferSource();
      pink.buffer = this.createPinkNoiseBuffer(ctx, 6);
      pink.loop = true;

      const hp = ctx.createBiquadFilter();
      hp.type = 'highpass';
      hp.frequency.value = 1250;
      const lp = ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.value = 3800;

      const gain = ctx.createGain();
      gain.gain.value = 0.42;

      const sway = ctx.createOscillator();
      sway.type = 'sine';
      sway.frequency.value = 0.19;
      const swayGain = ctx.createGain();
      swayGain.gain.value = 0.25;
      sway.connect(swayGain);
      swayGain.connect(gain.gain);

      pink.connect(hp);
      hp.connect(lp);
      lp.connect(gain);
      gain.connect(master);
      pink.start();
      sway.start();

      this.tracks.set(id, {
        master,
        stopNodes: () => {
          try { pink.stop(); sway.stop(); } catch { /* ignore */ }
        },
      });
      return true;
    }

    // 9. Sungai Kecil Jernih: babbling stream + gentle water bubbles
    if (id === 'river') {
      const pink = ctx.createBufferSource();
      pink.buffer = this.createPinkNoiseBuffer(ctx, 5);
      pink.loop = true;

      const bp = ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.value = 980;
      bp.Q.value = 0.85;

      const lfo = ctx.createOscillator();
      lfo.type = 'sine';
      lfo.frequency.value = 0.36;
      const lfoGain = ctx.createGain();
      lfoGain.gain.value = 280;
      lfo.connect(lfoGain);
      lfoGain.connect(bp.frequency);

      pink.connect(bp);
      bp.connect(master);
      pink.start();
      lfo.start();

      const stopBubbles = this.scheduleRainMicroDrops(ctx, master, 110, 290, 320, 420, 0.045);

      this.tracks.set(id, {
        master,
        stopNodes: () => {
          stopBubbles();
          try { pink.stop(); lfo.stop(); } catch { /* ignore */ }
        },
      });
      return true;
    }

    // 10. Air Terjun Lembut: misty low + mid natural cascade
    if (id === 'waterfall') {
      const brown = ctx.createBufferSource();
      brown.buffer = this.createBrownNoiseBuffer(ctx, 6);
      brown.loop = true;
      const pink = ctx.createBufferSource();
      pink.buffer = this.createPinkNoiseBuffer(ctx, 6);
      pink.loop = true;

      const lpLow = ctx.createBiquadFilter();
      lpLow.type = 'lowpass';
      lpLow.frequency.value = 260;

      const lpMid = ctx.createBiquadFilter();
      lpMid.type = 'lowpass';
      lpMid.frequency.value = 2200;
      const hpMid = ctx.createBiquadFilter();
      hpMid.type = 'highpass';
      hpMid.frequency.value = 340;

      const midGain = ctx.createGain();
      midGain.gain.value = 0.45;

      brown.connect(lpLow);
      lpLow.connect(master);
      pink.connect(hpMid);
      hpMid.connect(lpMid);
      lpMid.connect(midGain);
      midGain.connect(master);

      brown.start();
      pink.start();

      this.tracks.set(id, {
        master,
        stopNodes: () => {
          try { brown.stop(); pink.stop(); } catch { /* ignore */ }
        },
      });
      return true;
    }

    // 11. Api Unggun Hangat: warm ember bed + natural wood crackle bursts
    if (id === 'fire') {
      const brown = ctx.createBufferSource();
      brown.buffer = this.createBrownNoiseBuffer(ctx, 6);
      brown.loop = true;

      const lp = ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.value = 380;

      brown.connect(lp);
      lp.connect(master);
      brown.start();

      let active = true;
      let timer = 0;

      const triggerCrackle = () => {
        if (!active || ctx.state !== 'running') return;
        const now = ctx.currentTime;
        const len = Math.floor(ctx.sampleRate * (0.014 + Math.random() * 0.025));
        const buf = ctx.createBuffer(1, len, ctx.sampleRate);
        const d = buf.getChannelData(0);
        for (let i = 0; i < len; i++) {
          const env = Math.pow(1 - i / len, 2.2);
          d[i] = (Math.random() * 2 - 1) * env;
        }
        const src = ctx.createBufferSource();
        src.buffer = buf;

        const bp = ctx.createBiquadFilter();
        bp.type = 'bandpass';
        bp.frequency.value = 1400 + Math.random() * 2400;
        bp.Q.value = 1.4;

        const g = ctx.createGain();
        g.gain.value = 0.08 + Math.random() * 0.22;

        const pan = ctx.createStereoPanner();
        pan.pan.value = (Math.random() - 0.5) * 1.1;

        src.connect(bp);
        bp.connect(g);
        g.connect(pan);
        pan.connect(master);
        src.start(now);

        timer = window.setTimeout(triggerCrackle, 80 + Math.random() * 340);
      };

      timer = window.setTimeout(triggerCrackle, 180);

      this.tracks.set(id, {
        master,
        stopNodes: () => {
          active = false;
          window.clearTimeout(timer);
          try { brown.stop(); } catch { /* ignore */ }
        },
      });
      return true;
    }

    // 12. Kicau Burung Pagi: morning air + melodic natural songbird chirps
    if (id === 'birds') {
      const breeze = ctx.createBufferSource();
      breeze.buffer = this.createPinkNoiseBuffer(ctx, 6);
      breeze.loop = true;

      const lp = ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.value = 720;
      const bGain = ctx.createGain();
      bGain.gain.value = 0.22;

      breeze.connect(lp);
      lp.connect(bGain);
      bGain.connect(master);
      breeze.start();

      let active = true;
      let timer = 0;

      const playChirpPhrase = () => {
        if (!active || ctx.state !== 'running') return;
        const notes = 2 + Math.floor(Math.random() * 2);
        const panVal = (Math.random() - 0.5) * 1.3;
        const basePitch = 1950 + Math.random() * 1100;

        for (let n = 0; n < notes; n++) {
          const t0 = ctx.currentTime + n * 0.17;
          const osc = ctx.createOscillator();
          const g = ctx.createGain();
          const pan = ctx.createStereoPanner();

          osc.type = 'sine';
          const p1 = basePitch + (Math.random() - 0.5) * 260;
          const p2 = p1 * (1.14 + Math.random() * 0.18);
          osc.frequency.setValueAtTime(p1, t0);
          osc.frequency.exponentialRampToValueAtTime(p2, t0 + 0.06);
          osc.frequency.exponentialRampToValueAtTime(p1 * 0.96, t0 + 0.13);

          g.gain.setValueAtTime(0.0001, t0);
          g.gain.exponentialRampToValueAtTime(0.065, t0 + 0.025);
          g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.14);

          pan.pan.setValueAtTime(panVal, t0);
          osc.connect(g);
          g.connect(pan);
          pan.connect(master);
          osc.start(t0);
          osc.stop(t0 + 0.15);
        }

        timer = window.setTimeout(playChirpPhrase, 1500 + Math.random() * 2400);
      };

      timer = window.setTimeout(playChirpPhrase, 300);

      this.tracks.set(id, {
        master,
        stopNodes: () => {
          active = false;
          window.clearTimeout(timer);
          try { breeze.stop(); } catch { /* ignore */ }
        },
      });
      return true;
    }

    // 13. Jangkrik Malam Tenang: gentle rhythmic night veranda crickets
    if (id === 'night_crickets') {
      const air = ctx.createBufferSource();
      air.buffer = this.createBrownNoiseBuffer(ctx, 6);
      air.loop = true;

      const lp = ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.value = 320;
      const aGain = ctx.createGain();
      aGain.gain.value = 0.28;

      air.connect(lp);
      lp.connect(aGain);
      aGain.connect(master);
      air.start();

      let active = true;
      let timer = 0;

      const playTrill = () => {
        if (!active || ctx.state !== 'running') return;
        const panVal = (Math.random() - 0.5) * 1.2;
        const freq = 3900 + Math.random() * 320;
        for (let k = 0; k < 4; k++) {
          const t0 = ctx.currentTime + k * 0.055;
          const osc = ctx.createOscillator();
          const g = ctx.createGain();
          const pan = ctx.createStereoPanner();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(freq, t0);
          g.gain.setValueAtTime(0.0001, t0);
          g.gain.exponentialRampToValueAtTime(0.028, t0 + 0.014);
          g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.042);
          pan.pan.setValueAtTime(panVal, t0);
          osc.connect(g);
          g.connect(pan);
          pan.connect(master);
          osc.start(t0);
          osc.stop(t0 + 0.045);
        }
        timer = window.setTimeout(playTrill, 900 + Math.random() * 1400);
      };

      timer = window.setTimeout(playTrill, 250);

      this.tracks.set(id, {
        master,
        stopNodes: () => {
          active = false;
          window.clearTimeout(timer);
          try { air.stop(); } catch { /* ignore */ }
        },
      });
      return true;
    }

    // 14. Katak Sawah Malam: calm rural twilight pond frogs
    if (id === 'frogs') {
      const pond = ctx.createBufferSource();
      pond.buffer = this.createPinkNoiseBuffer(ctx, 6);
      pond.loop = true;

      const lp = ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.value = 460;
      const pGain = ctx.createGain();
      pGain.gain.value = 0.25;

      pond.connect(lp);
      lp.connect(pGain);
      pGain.connect(master);
      pond.start();

      let active = true;
      let timer = 0;

      const playCroak = () => {
        if (!active || ctx.state !== 'running') return;
        const panVal = (Math.random() - 0.5) * 1.2;
        const base = 185 + Math.random() * 65;
        for (let k = 0; k < 2; k++) {
          const t0 = ctx.currentTime + k * 0.21;
          const osc = ctx.createOscillator();
          const bp = ctx.createBiquadFilter();
          const g = ctx.createGain();
          const pan = ctx.createStereoPanner();

          osc.type = 'sawtooth';
          osc.frequency.setValueAtTime(base, t0);
          osc.frequency.exponentialRampToValueAtTime(base * 1.32, t0 + 0.11);

          bp.type = 'bandpass';
          bp.frequency.value = 420;
          bp.Q.value = 3.2;

          g.gain.setValueAtTime(0.0001, t0);
          g.gain.exponentialRampToValueAtTime(0.055, t0 + 0.03);
          g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.14);

          pan.pan.setValueAtTime(panVal, t0);
          osc.connect(bp);
          bp.connect(g);
          g.connect(pan);
          pan.connect(master);
          osc.start(t0);
          osc.stop(t0 + 0.15);
        }
        timer = window.setTimeout(playCroak, 1700 + Math.random() * 2600);
      };

      timer = window.setTimeout(playCroak, 400);

      this.tracks.set(id, {
        master,
        stopNodes: () => {
          active = false;
          window.clearTimeout(timer);
          try { pond.stop(); } catch { /* ignore */ }
        },
      });
      return true;
    }

    // 15. Sore di Kebun (Tonggeret Lembut): soft garden cicada & warm breeze
    if (id === 'cicada') {
      const pink = ctx.createBufferSource();
      pink.buffer = this.createPinkNoiseBuffer(ctx, 6);
      pink.loop = true;

      const bp = ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.value = 3200;
      bp.Q.value = 3.5;

      const gain = ctx.createGain();
      gain.gain.value = 0.22;

      const lfo = ctx.createOscillator();
      lfo.type = 'sine';
      lfo.frequency.value = 0.22;
      const lfoGain = ctx.createGain();
      lfoGain.gain.value = 0.12;
      lfo.connect(lfoGain);
      lfoGain.connect(gain.gain);

      const breeze = ctx.createBufferSource();
      breeze.buffer = this.createBrownNoiseBuffer(ctx, 6);
      breeze.loop = true;
      const bLp = ctx.createBiquadFilter();
      bLp.type = 'lowpass';
      bLp.frequency.value = 380;
      const bGain = ctx.createGain();
      bGain.gain.value = 0.3;

      pink.connect(bp);
      bp.connect(gain);
      gain.connect(master);
      breeze.connect(bLp);
      bLp.connect(bGain);
      bGain.connect(master);

      pink.start();
      breeze.start();
      lfo.start();

      this.tracks.set(id, {
        master,
        stopNodes: () => {
          try { pink.stop(); breeze.stop(); lfo.stop(); } catch { /* ignore */ }
        },
      });
      return true;
    }

    // 16. Bawah Laut Tenang: muffled deep ocean calm + soft bubbles
    if (id === 'underwater') {
      const brown = ctx.createBufferSource();
      brown.buffer = this.createBrownNoiseBuffer(ctx, 7);
      brown.loop = true;

      const lp = ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.value = 180;

      const lfo = ctx.createOscillator();
      lfo.type = 'sine';
      lfo.frequency.value = 0.14;
      const lfoGain = ctx.createGain();
      lfoGain.gain.value = 70;
      lfo.connect(lfoGain);
      lfoGain.connect(lp.frequency);

      brown.connect(lp);
      lp.connect(master);
      brown.start();
      lfo.start();

      const stopDeepBubbles = this.scheduleRainMicroDrops(ctx, master, 450, 1200, 190, 220, 0.03);

      this.tracks.set(id, {
        master,
        stopNodes: () => {
          stopDeepBubbles();
          try { brown.stop(); lfo.stop(); } catch { /* ignore */ }
        },
      });
      return true;
    }

    // 17. Detak Jantung Hangat: calm resting 60 BPM grounding pulse
    if (id === 'heartbeat') {
      const warmAir = ctx.createBufferSource();
      warmAir.buffer = this.createBrownNoiseBuffer(ctx, 6);
      warmAir.loop = true;
      const wLp = ctx.createBiquadFilter();
      wLp.type = 'lowpass';
      wLp.frequency.value = 160;
      const wGain = ctx.createGain();
      wGain.gain.value = 0.35;
      warmAir.connect(wLp);
      wLp.connect(wGain);
      wGain.connect(master);
      warmAir.start();

      let active = true;
      const beatOnce = () => {
        if (!active || ctx.state !== 'running') return;
        const now = ctx.currentTime;
        const pulses = [
          { offset: 0, startFreq: 68, endFreq: 40, peak: 0.48 },
          { offset: 0.24, startFreq: 60, endFreq: 38, peak: 0.32 },
        ];
        pulses.forEach((p) => {
          const osc = ctx.createOscillator();
          const g = ctx.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(p.startFreq, now + p.offset);
          osc.frequency.exponentialRampToValueAtTime(p.endFreq, now + p.offset + 0.14);
          g.gain.setValueAtTime(0.001, now + p.offset);
          g.gain.exponentialRampToValueAtTime(p.peak, now + p.offset + 0.022);
          g.gain.exponentialRampToValueAtTime(0.001, now + p.offset + 0.2);
          osc.connect(g);
          g.connect(master);
          osc.start(now + p.offset);
          osc.stop(now + p.offset + 0.22);
        });
      };

      beatOnce();
      const interval = window.setInterval(beatOnce, 1020);

      this.tracks.set(id, {
        master,
        stopNodes: () => {
          active = false;
          window.clearInterval(interval);
          try { warmAir.stop(); } catch { /* ignore */ }
        },
      });
      return true;
    }

    // 18. Mangkuk Tibet Adem: resonant singing bowl overtones
    if (id === 'singing_bowl') {
      let active = true;
      const strikeBowl = () => {
        if (!active || ctx.state !== 'running') return;
        const now = ctx.currentTime;
        const partials = [
          { f: 216, gain: 0.18, dur: 8.5 },
          { f: 432.6, gain: 0.075, dur: 7.2 },
          { f: 649.5, gain: 0.04, dur: 5.5 },
        ];
        partials.forEach((p) => {
          const osc = ctx.createOscillator();
          const g = ctx.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(p.f, now);
          g.gain.setValueAtTime(0.0001, now);
          g.gain.linearRampToValueAtTime(p.gain, now + 0.45);
          g.gain.exponentialRampToValueAtTime(0.0001, now + p.dur);
          osc.connect(g);
          g.connect(master);
          osc.start(now);
          osc.stop(now + p.dur + 0.1);
        });
      };

      strikeBowl();
      const interval = window.setInterval(strikeBowl, 7800);

      this.tracks.set(id, {
        master,
        stopNodes: () => {
          active = false;
          window.clearInterval(interval);
        },
      });
      return true;
    }

    // 19. Kalimba Angin Pelan: airy breeze + gentle spaced wooden kalimba notes
    if (id === 'kalimba_breeze') {
      const air = ctx.createBufferSource();
      air.buffer = this.createPinkNoiseBuffer(ctx, 6);
      air.loop = true;
      const lp = ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.value = 540;
      const aGain = ctx.createGain();
      aGain.gain.value = 0.2;
      air.connect(lp);
      lp.connect(aGain);
      aGain.connect(master);
      air.start();

      let active = true;
      let timer = 0;
      const scale = [261.63, 293.66, 329.63, 392.0, 440.0, 523.25];

      const pluckNote = () => {
        if (!active || ctx.state !== 'running') return;
        const now = ctx.currentTime;
        const freq = scale[Math.floor(Math.random() * scale.length)];
        const osc = ctx.createOscillator();
        const over = ctx.createOscillator();
        const g = ctx.createGain();
        const pan = ctx.createStereoPanner();

        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now);
        over.type = 'sine';
        over.frequency.setValueAtTime(freq * 2, now);

        const overG = ctx.createGain();
        overG.gain.value = 0.15;

        g.gain.setValueAtTime(0.0001, now);
        g.gain.exponentialRampToValueAtTime(0.16, now + 0.02);
        g.gain.exponentialRampToValueAtTime(0.0001, now + 1.8);

        pan.pan.setValueAtTime((Math.random() - 0.5) * 0.9, now);

        osc.connect(g);
        over.connect(overG);
        overG.connect(g);
        g.connect(pan);
        pan.connect(master);
        osc.start(now);
        over.start(now);
        osc.stop(now + 1.9);
        over.stop(now + 1.9);

        timer = window.setTimeout(pluckNote, 1800 + Math.random() * 1900);
      };

      timer = window.setTimeout(pluckNote, 200);

      this.tracks.set(id, {
        master,
        stopNodes: () => {
          active = false;
          window.clearTimeout(timer);
          try { air.stop(); } catch { /* ignore */ }
        },
      });
      return true;
    }

    // 20. 'chime': warm 432Hz harmonic mist + soft soothing bed
    const mist = ctx.createBufferSource();
    mist.buffer = this.createPinkNoiseBuffer(ctx, 6);
    mist.loop = true;
    const mLp = ctx.createBiquadFilter();
    mLp.type = 'lowpass';
    mLp.frequency.value = 420;
    const mGain = ctx.createGain();
    mGain.gain.value = 0.24;
    mist.connect(mLp);
    mLp.connect(mGain);
    mGain.connect(master);
    mist.start();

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
      stopNodes: () => {
        try { mist.stop(); osc1.stop(); osc2.stop(); } catch { /* ignore */ }
      },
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
    ALL_AMBIENT_TRACK_IDS.forEach((id) => {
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
