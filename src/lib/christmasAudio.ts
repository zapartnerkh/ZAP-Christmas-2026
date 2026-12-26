// Cozy Web Audio API Christmas music-box melody player (no external audio files required).
// Plays a gentle looping medley of "We Wish You a Merry Christmas" and "Jingle Bells".

type NoteStep = {
  freq: number; // Hz (0 = rest)
  beats: number;
  bass?: number; // Optional warm bass accompaniment Hz
};

const NOTE: Record<string, number> = {
  C3: 130.81,
  D3: 146.83,
  E3: 164.81,
  F3: 174.61,
  G3: 196.0,
  A3: 220.0,
  B3: 246.94,
  C4: 261.63,
  D4: 293.66,
  E4: 329.63,
  F4: 349.23,
  G4: 392.0,
  A4: 440.0,
  B4: 493.88,
  C5: 523.25,
  D5: 587.33,
  E5: 659.25,
  F5: 698.46,
  G5: 783.99,
  A5: 880.0
};

const CHRISTMAS_MEDLEY: NoteStep[] = [
  // "We Wish You a Merry Christmas" (in C major)
  { freq: NOTE.G4, beats: 1 },
  { freq: NOTE.C5, beats: 1, bass: NOTE.C3 },
  { freq: NOTE.C5, beats: 0.5 },
  { freq: NOTE.D5, beats: 0.5 },
  { freq: NOTE.C5, beats: 0.5 },
  { freq: NOTE.B4, beats: 0.5 },
  { freq: NOTE.A4, beats: 1, bass: NOTE.F3 },
  { freq: NOTE.A4, beats: 1 },
  { freq: NOTE.A4, beats: 1 },
  { freq: NOTE.D5, beats: 1, bass: NOTE.G3 },
  { freq: NOTE.D5, beats: 0.5 },
  { freq: NOTE.E5, beats: 0.5 },
  { freq: NOTE.D5, beats: 0.5 },
  { freq: NOTE.C5, beats: 0.5 },
  { freq: NOTE.B4, beats: 1, bass: NOTE.G3 },
  { freq: NOTE.G4, beats: 1 },
  { freq: NOTE.G4, beats: 1 },
  { freq: NOTE.E5, beats: 1, bass: NOTE.C3 },
  { freq: NOTE.E5, beats: 0.5 },
  { freq: NOTE.F5, beats: 0.5 },
  { freq: NOTE.E5, beats: 0.5 },
  { freq: NOTE.D5, beats: 0.5 },
  { freq: NOTE.C5, beats: 1, bass: NOTE.A3 },
  { freq: NOTE.A4, beats: 1 },
  { freq: NOTE.G4, beats: 0.5 },
  { freq: NOTE.G4, beats: 0.5 },
  { freq: NOTE.A4, beats: 1, bass: NOTE.F3 },
  { freq: NOTE.D5, beats: 1, bass: NOTE.G3 },
  { freq: NOTE.B4, beats: 1 },
  { freq: NOTE.C5, beats: 2, bass: NOTE.C3 },
  { freq: 0, beats: 1 },

  // "Jingle Bells" chorus (in C major)
  { freq: NOTE.E5, beats: 1, bass: NOTE.C3 },
  { freq: NOTE.E5, beats: 1 },
  { freq: NOTE.E5, beats: 2 },
  { freq: NOTE.E5, beats: 1, bass: NOTE.C3 },
  { freq: NOTE.E5, beats: 1 },
  { freq: NOTE.E5, beats: 2 },
  { freq: NOTE.E5, beats: 1, bass: NOTE.C3 },
  { freq: NOTE.G5, beats: 1 },
  { freq: NOTE.C5, beats: 1.5 },
  { freq: NOTE.D5, beats: 0.5 },
  { freq: NOTE.E5, beats: 3, bass: NOTE.C3 },
  { freq: 0, beats: 1 },

  { freq: NOTE.F5, beats: 1, bass: NOTE.F3 },
  { freq: NOTE.F5, beats: 1 },
  { freq: NOTE.F5, beats: 1.5 },
  { freq: NOTE.F5, beats: 0.5 },
  { freq: NOTE.F5, beats: 1, bass: NOTE.C3 },
  { freq: NOTE.E5, beats: 1 },
  { freq: NOTE.E5, beats: 1 },
  { freq: NOTE.E5, beats: 0.5 },
  { freq: NOTE.E5, beats: 0.5 },
  { freq: NOTE.E5, beats: 1, bass: NOTE.G3 },
  { freq: NOTE.D5, beats: 1 },
  { freq: NOTE.D5, beats: 1 },
  { freq: NOTE.E5, beats: 1 },
  { freq: NOTE.D5, beats: 2, bass: NOTE.G3 },
  { freq: NOTE.G5, beats: 2 },

  { freq: NOTE.E5, beats: 1, bass: NOTE.C3 },
  { freq: NOTE.E5, beats: 1 },
  { freq: NOTE.E5, beats: 2 },
  { freq: NOTE.E5, beats: 1, bass: NOTE.C3 },
  { freq: NOTE.E5, beats: 1 },
  { freq: NOTE.E5, beats: 2 },
  { freq: NOTE.E5, beats: 1, bass: NOTE.C3 },
  { freq: NOTE.G5, beats: 1 },
  { freq: NOTE.C5, beats: 1.5 },
  { freq: NOTE.D5, beats: 0.5 },
  { freq: NOTE.E5, beats: 3, bass: NOTE.C3 },
  { freq: 0, beats: 1 },

  { freq: NOTE.F5, beats: 1, bass: NOTE.F3 },
  { freq: NOTE.F5, beats: 1 },
  { freq: NOTE.F5, beats: 1.5 },
  { freq: NOTE.F5, beats: 0.5 },
  { freq: NOTE.F5, beats: 1, bass: NOTE.C3 },
  { freq: NOTE.E5, beats: 1 },
  { freq: NOTE.E5, beats: 1 },
  { freq: NOTE.E5, beats: 0.5 },
  { freq: NOTE.E5, beats: 0.5 },
  { freq: NOTE.G5, beats: 1, bass: NOTE.G3 },
  { freq: NOTE.G5, beats: 1 },
  { freq: NOTE.F5, beats: 1 },
  { freq: NOTE.D5, beats: 1 },
  { freq: NOTE.C5, beats: 3, bass: NOTE.C3 },
  { freq: 0, beats: 1.5 }
];

const BEAT_SECONDS = 0.34;

export class ChristmasMusicPlayer {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private delayNode: DelayNode | null = null;
  private timerId: number | null = null;
  private stepIndex = 0;
  private nextNoteTime = 0;
  private playing = false;

  private ensureContext(): AudioContext | null {
    if (typeof window === "undefined") return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();

      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 0.24;

      // Subtle warm music-box echo
      this.delayNode = this.ctx.createDelay(0.5);
      this.delayNode.delayTime.value = 0.22;
      const feedback = this.ctx.createGain();
      feedback.gain.value = 0.22;
      const filter = this.ctx.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.value = 2600;

      this.delayNode.connect(filter);
      filter.connect(feedback);
      feedback.connect(this.delayNode);
      filter.connect(this.masterGain);
      this.masterGain.connect(this.ctx.destination);
    }
    return this.ctx;
  }

  private playBellNote(freq: number, startTime: number, duration: number, volume: number) {
    if (!this.ctx || !this.masterGain || !this.delayNode || freq <= 0) return;

    // Warm fundamental (triangle)
    const osc1 = this.ctx.createOscillator();
    const gain1 = this.ctx.createGain();
    osc1.type = "triangle";
    osc1.frequency.setValueAtTime(freq, startTime);

    gain1.gain.setValueAtTime(0.0001, startTime);
    gain1.gain.linearRampToValueAtTime(volume, startTime + 0.018);
    gain1.gain.exponentialRampToValueAtTime(0.0001, startTime + Math.max(duration * 1.45, 0.38));

    osc1.connect(gain1);
    gain1.connect(this.masterGain);
    gain1.connect(this.delayNode);
    osc1.start(startTime);
    osc1.stop(startTime + Math.max(duration * 1.5, 0.42));

    // Gentle music-box sparkle harmonic (octave above, soft sine)
    const osc2 = this.ctx.createOscillator();
    const gain2 = this.ctx.createGain();
    osc2.type = "sine";
    osc2.frequency.setValueAtTime(freq * 2, startTime);

    gain2.gain.setValueAtTime(0.0001, startTime);
    gain2.gain.linearRampToValueAtTime(volume * 0.24, startTime + 0.01);
    gain2.gain.exponentialRampToValueAtTime(0.0001, startTime + Math.min(duration * 0.9, 0.45));

    osc2.connect(gain2);
    gain2.connect(this.masterGain);
    osc2.start(startTime);
    osc2.stop(startTime + Math.min(duration, 0.5));
  }

  private playBassNote(freq: number, startTime: number, duration: number) {
    if (!this.ctx || !this.masterGain || freq <= 0) return;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, startTime);

    gain.gain.setValueAtTime(0.0001, startTime);
    gain.gain.linearRampToValueAtTime(0.22, startTime + 0.04);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + Math.max(duration * 2.2, 0.8));

    osc.connect(gain);
    gain.connect(this.masterGain);
    osc.start(startTime);
    osc.stop(startTime + Math.max(duration * 2.3, 0.85));
  }

  private schedule = () => {
    if (!this.playing || !this.ctx) return;
    while (this.nextNoteTime < this.ctx.currentTime + 0.25) {
      const step = CHRISTMAS_MEDLEY[this.stepIndex];
      const dur = step.beats * BEAT_SECONDS;
      if (step.freq > 0) {
        this.playBellNote(step.freq, this.nextNoteTime, dur, 0.32);
      }
      if (step.bass) {
        this.playBassNote(step.bass, this.nextNoteTime, dur);
      }
      this.nextNoteTime += dur;
      this.stepIndex = (this.stepIndex + 1) % CHRISTMAS_MEDLEY.length;
    }
  };

  async start(): Promise<boolean> {
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return false;

    if (ctx.state === "suspended") {
      try {
        await ctx.resume();
      } catch {
        return false;
      }
    }

    if (this.playing) return true;
    this.playing = true;
    this.masterGain.gain.cancelScheduledValues(ctx.currentTime);
    this.masterGain.gain.setValueAtTime(0.001, ctx.currentTime);
    this.masterGain.gain.linearRampToValueAtTime(0.24, ctx.currentTime + 0.25);

    this.nextNoteTime = ctx.currentTime + 0.05;
    this.schedule();
    this.timerId = window.setInterval(this.schedule, 80);
    return true;
  }

  stop() {
    this.playing = false;
    if (this.timerId !== null) {
      window.clearInterval(this.timerId);
      this.timerId = null;
    }
    if (this.ctx && this.masterGain) {
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setValueAtTime(this.masterGain.gain.value, now);
      this.masterGain.gain.linearRampToValueAtTime(0.0001, now + 0.18);
    }
  }

  dispose() {
    this.stop();
    if (this.ctx) {
      void this.ctx.close().catch(() => {});
      this.ctx = null;
      this.masterGain = null;
      this.delayNode = null;
    }
  }
}
