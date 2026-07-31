// Web Audio API Synth Engine for Gentle Cinematic Ambient Music

class AmbientAudioEngine {
  private ctx: AudioContext | null = null;
  private isPlaying = false;
  private gainNode: GainNode | null = null;
  private intervalId: any = null;

  public init() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
  }

  public start() {
    this.init();
    if (!this.ctx) return;

    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }

    this.isPlaying = true;
    this.gainNode = this.ctx.createGain();
    this.gainNode.gain.setValueAtTime(0.01, this.ctx.currentTime);
    this.gainNode.gain.exponentialRampToValueAtTime(0.18, this.ctx.currentTime + 3);
    this.gainNode.connect(this.ctx.destination);

    // Warm cinematic chord frequencies (Cmaj9 / Am9 peaceful pads)
    const baseFreqs = [130.81, 164.81, 196.00, 246.94, 293.66, 329.63]; // C, E, G, B, D, E
    
    // Play subtle soft warm sine oscillators
    baseFreqs.forEach((freq, idx) => {
      if (!this.ctx || !this.gainNode) return;
      const osc = this.ctx.createOscillator();
      const oscGain = this.ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq * 0.5, this.ctx.currentTime);

      // Subtle LFO detune for lush analog warmth
      const lfo = this.ctx.createOscillator();
      const lfoGain = this.ctx.createGain();
      lfo.frequency.setValueAtTime(0.1 + idx * 0.05, this.ctx.currentTime);
      lfoGain.gain.setValueAtTime(1.5, this.ctx.currentTime);
      lfo.connect(osc.frequency);
      lfo.start();

      oscGain.gain.setValueAtTime(0.04, this.ctx.currentTime);
      osc.connect(oscGain);
      oscGain.connect(this.gainNode);
      osc.start();
    });

    // Gentle harp-like ambient arpeggio notes dropping every 2.5 seconds
    let harpStep = 0;
    const harpNotes = [261.63, 329.63, 392.00, 493.88, 587.33, 659.25, 783.99, 987.77];
    
    this.intervalId = setInterval(() => {
      if (!this.isPlaying || !this.ctx || !this.gainNode) return;
      const noteFreq = harpNotes[harpStep % harpNotes.length];
      harpStep++;

      const noteOsc = this.ctx.createOscillator();
      const noteGain = this.ctx.createGain();

      noteOsc.type = 'triangle';
      noteOsc.frequency.setValueAtTime(noteFreq, this.ctx.currentTime);

      noteGain.gain.setValueAtTime(0.08, this.ctx.currentTime);
      noteGain.gain.exponentialRampToValueAtTime(0.0001, this.ctx.currentTime + 2.8);

      noteOsc.connect(noteGain);
      noteGain.connect(this.gainNode);

      noteOsc.start();
      noteOsc.stop(this.ctx.currentTime + 2.9);
    }, 2200);
  }

  public stop() {
    this.isPlaying = false;
    if (this.intervalId) {
      clearInterval(this.intervalId);
      this.intervalId = null;
    }
    if (this.gainNode && this.ctx) {
      this.gainNode.gain.setValueAtTime(this.gainNode.gain.value, this.ctx.currentTime);
      this.gainNode.gain.exponentialRampToValueAtTime(0.0001, this.ctx.currentTime + 1);
      setTimeout(() => {
        if (this.ctx && this.ctx.state !== 'closed') {
          this.ctx.suspend();
        }
      }, 1000);
    }
  }

  public toggle(): boolean {
    if (this.isPlaying) {
      this.stop();
      return false;
    } else {
      this.start();
      return true;
    }
  }

  public getStatus() {
    return this.isPlaying;
  }
}

export const ambientAudio = new AmbientAudioEngine();
