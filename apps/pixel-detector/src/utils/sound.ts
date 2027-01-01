// Lightweight synthesized audio effects using Web Audio API (no external audio assets)

let audioCtx: AudioContext | null = null;
let soundEnabled = true;

function getContext(): AudioContext | null {
  if (!soundEnabled || typeof window === 'undefined') return null;
  if (!audioCtx) {
    const AudioContextClass =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioContextClass) return null;
    audioCtx = new AudioContextClass();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

export function setSoundEnabled(enabled: boolean): void {
  soundEnabled = enabled;
}

export function isSoundEnabled(): boolean {
  return soundEnabled;
}

function playTone(
  freq: number,
  duration: number,
  type: OscillatorType = 'sine',
  gainPeak = 0.05,
  delay = 0
): void {
  const ctx = getContext();
  if (!ctx) return;

  try {
    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(gainPeak, now + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + duration + 0.02);
  } catch {
    // Ignore audio errors on restricted environments
  }
}

export function playTick(): void {
  playTone(680, 0.035, 'triangle', 0.03);
}

export function playSelect(): void {
  playTone(520, 0.055, 'sine', 0.045);
}

export function playCorrect(): void {
  playTone(587.33, 0.1, 'triangle', 0.055, 0); // D5
  playTone(880, 0.16, 'triangle', 0.06, 0.07); // A5
}

export function playPartial(): void {
  playTone(523.25, 0.09, 'triangle', 0.05, 0); // C5
  playTone(659.25, 0.13, 'triangle', 0.05, 0.08); // E5
}

export function playWrong(): void {
  playTone(260, 0.11, 'sawtooth', 0.035, 0);
  playTone(195, 0.16, 'sawtooth', 0.035, 0.08);
}

export function playComplete(): void {
  playTone(523.25, 0.1, 'triangle', 0.05, 0);
  playTone(659.25, 0.1, 'triangle', 0.05, 0.08);
  playTone(783.99, 0.12, 'triangle', 0.055, 0.16);
  playTone(1046.5, 0.24, 'triangle', 0.065, 0.25);
}
