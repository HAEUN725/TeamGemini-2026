// Synthesized retro 2000s PC sound effects via Web Audio API (zero external audio files required)

class RetroSoundEngine {
  private ctx: AudioContext | null = null;
  private enabled: boolean = true;

  public setEnabled(val: boolean): void {
    this.enabled = val;
  }

  public isEnabled(): boolean {
    return this.enabled;
  }

  private getContext(): AudioContext | null {
    if (!this.enabled || typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  private playTone(
    freq: number,
    durationSec: number,
    type: OscillatorType = 'square',
    gainPeak: number = 0.06,
    delaySec: number = 0
  ): void {
    const ctx = this.getContext();
    if (!ctx) return;

    const now = ctx.currentTime + delaySec;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(gainPeak, now + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + durationSec);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + durationSec + 0.02);
  }

  public playClick(): void {
    this.playTone(660, 0.045, 'square', 0.05);
  }

  public playTypeTick(): void {
    this.playTone(920 + Math.random() * 140, 0.022, 'triangle', 0.025);
  }

  public playMessengerPing(): void {
    this.playTone(784, 0.08, 'sine', 0.07, 0);
    this.playTone(1046.5, 0.14, 'sine', 0.07, 0.08);
  }

  public playDamage(): void {
    this.playTone(210, 0.1, 'sawtooth', 0.08, 0);
    this.playTone(145, 0.18, 'sawtooth', 0.08, 0.09);
  }

  public playPositive(): void {
    this.playTone(523.25, 0.07, 'triangle', 0.06, 0);
    this.playTone(659.25, 0.07, 'triangle', 0.06, 0.07);
    this.playTone(783.99, 0.12, 'triangle', 0.06, 0.14);
  }

  public playPopupAlert(): void {
    this.playTone(440, 0.09, 'square', 0.065, 0);
    this.playTone(349.23, 0.09, 'square', 0.065, 0.1);
    this.playTone(440, 0.14, 'square', 0.065, 0.2);
  }

  public playDayClear(): void {
    this.playTone(523.25, 0.08, 'square', 0.05, 0);
    this.playTone(659.25, 0.08, 'square', 0.05, 0.08);
    this.playTone(783.99, 0.08, 'square', 0.05, 0.16);
    this.playTone(1046.5, 0.18, 'square', 0.05, 0.24);
  }

  public playEnding(isQuitOrFail: boolean): void {
    if (isQuitOrFail) {
      this.playTone(440, 0.14, 'sawtooth', 0.06, 0);
      this.playTone(392, 0.14, 'sawtooth', 0.06, 0.15);
      this.playTone(349.23, 0.14, 'sawtooth', 0.06, 0.3);
      this.playTone(261.63, 0.32, 'sawtooth', 0.06, 0.45);
    } else {
      this.playTone(523.25, 0.1, 'square', 0.055, 0);
      this.playTone(659.25, 0.1, 'square', 0.055, 0.1);
      this.playTone(783.99, 0.1, 'square', 0.055, 0.2);
      this.playTone(1046.5, 0.28, 'square', 0.06, 0.3);
    }
  }
}

export const soundEngine = new RetroSoundEngine();
