import type { SynthProfile } from '../data/midnightData';

export type AudioEngineSource = 'lyria' | 'synth';

export interface PlaybackSnapshot {
  isPlaying: boolean;
  currentTime: number;
  duration: number;
  source: AudioEngineSource;
  hasLyriaTrack: boolean;
}

const SYNTH_LOOP_DURATION = 30; // seconds

/**
 * Dual-mode late-night audio engine:
 * 1) Plays real Google Lyria MP3 audio decoded into AudioBuffer (gapless loop + seeking).
 * 2) Provides an instant, genuinely musical Web Audio API Lo-fi / Ambient / Felt-Piano / R&B
 *    generative fallback synth engine routed through the same AnalyserNode.
 */
export class MidnightAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private analyser: AnalyserNode | null = null;
  private freqData: Uint8Array<ArrayBuffer> | null = null;

  // Lyria decoded buffer state
  private lyriaBuffer: AudioBuffer | null = null;
  private lyriaDataUrl: string | null = null;
  private lyriaMimeType = 'audio/mpeg';
  private lyriaSource: AudioBufferSourceNode | null = null;
  private lyriaGain: GainNode | null = null;

  // Synth fallback state
  private synthProfile: SynthProfile | null = null;
  private synthGain: GainNode | null = null;
  private synthSchedulerId: number | null = null;
  private rainSource: AudioBufferSourceNode | null = null;
  private rainGain: GainNode | null = null;
  private synthStepIndex = 0;
  private synthNextNoteTime = 0;
  private synthDelayInput: DelayNode | null = null;

  // Shared transport state
  private sourceMode: AudioEngineSource = 'synth';
  private isPlaying = false;
  private startWallTime = 0;
  private pausedOffset = 0;

  private ensureContext(): AudioContext {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.ctx = new AudioCtx();

      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 0.85;

      this.analyser = this.ctx.createAnalyser();
      this.analyser.fftSize = 128;
      this.analyser.smoothingTimeConstant = 0.82;
      this.freqData = new Uint8Array(new ArrayBuffer(this.analyser.frequencyBinCount));

      this.masterGain.connect(this.analyser);
      this.analyser.connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
    return this.ctx;
  }

  public setSynthProfile(profile: SynthProfile): void {
    this.synthProfile = profile;
  }

  /**
   * Loads a Lyria data URL (e.g. data:audio/mpeg;base64,...) and decodes it.
   * If currently playing in fallback synth mode, smoothly crossfades into Lyria!
   */
  public async loadLyriaDataUrl(dataUrl: string, autoSwitchIfPlaying = true): Promise<boolean> {
    try {
      const ctx = this.ensureContext();
      const response = await fetch(dataUrl);
      const arrayBuffer = await response.arrayBuffer();
      const decoded = await ctx.decodeAudioData(arrayBuffer);
      this.lyriaBuffer = decoded;
      this.lyriaDataUrl = dataUrl;
      const mimeMatch = dataUrl.match(/^data:([^;]+);base64,/);
      this.lyriaMimeType = mimeMatch?.[1] || 'audio/mpeg';

      if (this.isPlaying && autoSwitchIfPlaying && this.sourceMode === 'synth') {
        this.switchSource('lyria');
      } else if (!this.isPlaying) {
        this.sourceMode = 'lyria';
        this.pausedOffset = 0;
      }
      return true;
    } catch (err) {
      console.error('[MidnightAudioEngine] Failed to decode Lyria audio:', err);
      return false;
    }
  }

  public clearLyriaTrack(): void {
    this.stopLyriaNodes();
    this.lyriaBuffer = null;
    this.lyriaDataUrl = null;
    this.lyriaMimeType = 'audio/mpeg';
    this.sourceMode = 'synth';
    this.pausedOffset = 0;
  }

  public hasLyriaTrack(): boolean {
    return this.lyriaBuffer !== null;
  }

  public getSourceMode(): AudioEngineSource {
    return this.sourceMode;
  }

  public switchSource(nextSource: AudioEngineSource): void {
    if (nextSource === 'lyria' && !this.lyriaBuffer) return;
    if (this.sourceMode === nextSource) return;

    const wasPlaying = this.isPlaying;
    this.stopAllNodes();
    this.sourceMode = nextSource;
    this.pausedOffset = 0;

    if (wasPlaying) {
      this.isPlaying = false;
      this.play();
    }
  }

  public play(): void {
    const ctx = this.ensureContext();
    if (this.isPlaying) return;

    if (this.sourceMode === 'lyria' && this.lyriaBuffer) {
      this.startLyriaPlayback(ctx, this.pausedOffset);
    } else {
      this.sourceMode = 'synth';
      this.startSynthPlayback(ctx, this.pausedOffset);
    }
    this.isPlaying = true;
  }

  public pause(): void {
    if (!this.isPlaying) return;
    this.pausedOffset = this.getCurrentTime();
    this.stopAllNodes();
    this.isPlaying = false;
  }

  public toggle(): boolean {
    if (this.isPlaying) {
      this.pause();
    } else {
      this.play();
    }
    return this.isPlaying;
  }

  public seek(seconds: number): void {
    const duration = this.getDuration();
    const clamped = Math.max(0, Math.min(seconds, Math.max(0.1, duration - 0.1)));
    this.pausedOffset = clamped;
    if (this.isPlaying) {
      this.stopAllNodes();
      this.isPlaying = false;
      this.play();
    }
  }

  public getDuration(): number {
    if (this.sourceMode === 'lyria' && this.lyriaBuffer) {
      return this.lyriaBuffer.duration;
    }
    return SYNTH_LOOP_DURATION;
  }

  public getCurrentTime(): number {
    const duration = this.getDuration();
    if (!this.isPlaying || !this.ctx) {
      return this.pausedOffset % duration;
    }
    const elapsed = this.ctx.currentTime - this.startWallTime;
    return ((this.pausedOffset + elapsed) % duration + duration) % duration;
  }

  public getSnapshot(): PlaybackSnapshot {
    return {
      isPlaying: this.isPlaying,
      currentTime: this.getCurrentTime(),
      duration: this.getDuration(),
      source: this.sourceMode,
      hasLyriaTrack: this.hasLyriaTrack(),
    };
  }

  /**
   * Returns normalized bar heights (0.08..1.0) from real-time FFT data.
   */
  public getWaveformBars(barCount: number): number[] {
    if (!this.isPlaying || !this.analyser || !this.freqData) {
      return Array.from({ length: barCount }, (_, i) => {
        const wave = Math.sin((i / barCount) * Math.PI);
        return 0.14 + wave * 0.12;
      });
    }

    this.analyser.getByteFrequencyData(this.freqData);
    const bars: number[] = [];
    const usableBins = Math.min(this.freqData.length, 44);

    for (let i = 0; i < barCount; i++) {
      const binIdx = Math.floor((i / barCount) * usableBins);
      const val = this.freqData[binIdx] / 255;
      // Add slight musical shaping so highs still shimmer gracefully
      const shaped = Math.min(1, Math.max(0.1, val * 1.18 + 0.08));
      bars.push(shaped);
    }
    return bars;
  }

  /**
   * Exports the currently selected track audio as a downloadable Blob:
   * - Lyria AI mode: returns the original MP3/audio file generated by Google Lyria.
   * - Synth Ambient mode: renders the 30-second musical synth loop offline to a 16-bit PCM WAV file.
   */
  public async exportAudioBlob(): Promise<{
    blob: Blob;
    extension: string;
    mode: AudioEngineSource;
  }> {
    if (this.sourceMode === 'lyria' && this.lyriaDataUrl) {
      const response = await fetch(this.lyriaDataUrl);
      const blob = await response.blob();
      const extension = this.lyriaMimeType.includes('wav')
        ? 'wav'
        : this.lyriaMimeType.includes('ogg')
          ? 'ogg'
          : 'mp3';
      return { blob, extension, mode: 'lyria' };
    }

    const profile = this.getEffectiveSynthProfile();
    const sampleRate = 44100;
    const totalFrames = sampleRate * SYNTH_LOOP_DURATION;
    const offlineCtx = new OfflineAudioContext(2, totalFrames, sampleRate);

    const masterGain = offlineCtx.createGain();
    masterGain.gain.setValueAtTime(0.001, 0);
    masterGain.gain.exponentialRampToValueAtTime(0.85, 0.45);
    masterGain.gain.setValueAtTime(0.85, SYNTH_LOOP_DURATION - 1.2);
    masterGain.gain.linearRampToValueAtTime(0.0001, SYNTH_LOOP_DURATION);
    masterGain.connect(offlineCtx.destination);

    const masterFilter = offlineCtx.createBiquadFilter();
    masterFilter.type = 'lowpass';
    masterFilter.frequency.value = profile.filterCutoff;
    masterFilter.Q.value = 0.7;

    const beatSec = 60 / profile.bpm;
    const delay = offlineCtx.createDelay(1.2);
    delay.delayTime.value = Math.min(1.1, beatSec * 0.75);

    const delayFeedback = offlineCtx.createGain();
    delayFeedback.gain.value = 0.32;

    const delayTone = offlineCtx.createBiquadFilter();
    delayTone.type = 'lowpass';
    delayTone.frequency.value = 900;

    const delayWet = offlineCtx.createGain();
    delayWet.gain.value = 0.28;

    delay.connect(delayTone);
    delayTone.connect(delayFeedback);
    delayFeedback.connect(delay);
    delayTone.connect(delayWet);
    delayWet.connect(masterGain);

    masterFilter.connect(masterGain);
    masterFilter.connect(delay);

    if (profile.hasRain) {
      const rain = this.createRainNodes(offlineCtx, masterGain);
      rain.source.start(0);
    }

    const eighthSec = beatSec / 2;
    let time = 0.05;
    let step = 0;
    while (time < SYNTH_LOOP_DURATION - 0.5) {
      this.scheduleSynthStep(offlineCtx, masterFilter, profile, step, time, beatSec);
      time += eighthSec;
      step = (step + 1) % 32;
    }

    const renderedBuffer = await offlineCtx.startRendering();
    const wavBlob = encodeAudioBufferToWav(renderedBuffer);
    return { blob: wavBlob, extension: 'wav', mode: 'synth' };
  }

  public dispose(): void {
    this.stopAllNodes();
    this.isPlaying = false;
    if (this.ctx) {
      void this.ctx.close();
      this.ctx = null;
    }
  }

  private startLyriaPlayback(ctx: AudioContext, offset: number): void {
    if (!this.lyriaBuffer || !this.masterGain) return;
    this.stopLyriaNodes();

    const source = ctx.createBufferSource();
    source.buffer = this.lyriaBuffer;
    source.loop = true;

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.001, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(1.0, ctx.currentTime + 0.45);

    source.connect(gain);
    gain.connect(this.masterGain);

    const safeOffset = offset % this.lyriaBuffer.duration;
    source.start(0, safeOffset);

    this.lyriaSource = source;
    this.lyriaGain = gain;
    this.startWallTime = ctx.currentTime;
    this.pausedOffset = safeOffset;
  }

  private stopLyriaNodes(): void {
    if (this.lyriaSource) {
      try {
        this.lyriaSource.stop();
        this.lyriaSource.disconnect();
      } catch {
        // already stopped
      }
      this.lyriaSource = null;
    }
    if (this.lyriaGain) {
      this.lyriaGain.disconnect();
      this.lyriaGain = null;
    }
  }

  private getEffectiveSynthProfile(): SynthProfile {
    return (
      this.synthProfile ?? {
        bpm: 78,
        character: 'rhodes',
        chords: [
          [174.61, 220.0, 261.63, 329.63, 392.0],
          [164.81, 196.0, 246.94, 293.66, 392.0],
          [146.83, 174.61, 220.0, 261.63, 329.63],
          [130.81, 164.81, 196.0, 246.94, 293.66],
        ],
        bassRoots: [87.31, 82.41, 73.42, 65.41],
        hasRain: true,
        hasBeat: true,
        filterCutoff: 1100,
      }
    );
  }

  private startSynthPlayback(ctx: AudioContext, offset: number): void {
    if (!this.masterGain) return;
    this.stopSynthNodes();

    const profile = this.getEffectiveSynthProfile();

    const synthGain = ctx.createGain();
    synthGain.gain.setValueAtTime(0.001, ctx.currentTime);
    synthGain.gain.exponentialRampToValueAtTime(0.9, ctx.currentTime + 0.5);

    // Warm master lowpass + dreamy tape delay
    const masterFilter = ctx.createBiquadFilter();
    masterFilter.type = 'lowpass';
    masterFilter.frequency.value = profile.filterCutoff;
    masterFilter.Q.value = 0.7;

    const delay = ctx.createDelay(1.2);
    const beatSec = 60 / profile.bpm;
    delay.delayTime.value = Math.min(1.1, beatSec * 0.75);

    const delayFeedback = ctx.createGain();
    delayFeedback.gain.value = 0.32;

    const delayTone = ctx.createBiquadFilter();
    delayTone.type = 'lowpass';
    delayTone.frequency.value = 900;

    const delayWet = ctx.createGain();
    delayWet.gain.value = 0.28;

    delay.connect(delayTone);
    delayTone.connect(delayFeedback);
    delayFeedback.connect(delay);
    delayTone.connect(delayWet);
    delayWet.connect(synthGain);

    masterFilter.connect(synthGain);
    masterFilter.connect(delay);
    synthGain.connect(this.masterGain);

    this.synthGain = synthGain;
    this.synthDelayInput = delay;

    // Gentle filtered rain/vinyl ambience bed
    if (profile.hasRain) {
      this.startRainBed(ctx, synthGain);
    }

    const eighthSec = beatSec / 2;
    this.synthStepIndex = Math.floor(offset / eighthSec) % 32;
    this.synthNextNoteTime = ctx.currentTime + 0.05;
    this.startWallTime = ctx.currentTime;
    this.pausedOffset = offset % SYNTH_LOOP_DURATION;

    const scheduleAhead = 0.18;
    const scheduler = () => {
      if (!this.ctx || !this.synthGain) return;
      while (this.synthNextNoteTime < this.ctx.currentTime + scheduleAhead) {
        this.scheduleSynthStep(this.ctx, masterFilter, profile, this.synthStepIndex, this.synthNextNoteTime, beatSec);
        this.synthNextNoteTime += eighthSec;
        this.synthStepIndex = (this.synthStepIndex + 1) % 32;
      }
    };

    scheduler();
    this.synthSchedulerId = window.setInterval(scheduler, 60);
  }

  private createRainNodes(
    ctx: BaseAudioContext,
    destination: AudioNode
  ): { source: AudioBufferSourceNode; gain: GainNode } {
    const bufferSize = ctx.sampleRate * 3;
    const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = noiseBuffer.getChannelData(0);
    // Pink-ish noise for warm rain / midnight vinyl texture
    let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;
      b0 = 0.99886 * b0 + white * 0.0555179;
      b1 = 0.99332 * b1 + white * 0.0750759;
      b2 = 0.96900 * b2 + white * 0.1538520;
      b3 = 0.86650 * b3 + white * 0.3104856;
      b4 = 0.55000 * b4 + white * 0.5329522;
      b5 = -0.7616 * b5 - white * 0.0168980;
      data[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.02;
      b6 = white * 0.115926;
    }

    const noise = ctx.createBufferSource();
    noise.buffer = noiseBuffer;
    noise.loop = true;

    const bandpass = ctx.createBiquadFilter();
    bandpass.type = 'bandpass';
    bandpass.frequency.value = 1600;
    bandpass.Q.value = 0.6;

    const rainGain = ctx.createGain();
    rainGain.gain.value = 0.16;

    noise.connect(bandpass);
    bandpass.connect(rainGain);
    rainGain.connect(destination);

    return { source: noise, gain: rainGain };
  }

  private startRainBed(ctx: AudioContext, destination: AudioNode): void {
    const { source, gain } = this.createRainNodes(ctx, destination);
    source.start();
    this.rainSource = source;
    this.rainGain = gain;
  }

  private scheduleSynthStep(
    ctx: BaseAudioContext,
    dest: AudioNode,
    profile: SynthProfile,
    step: number,
    time: number,
    beatSec: number
  ): void {
    const barIdx = Math.floor(step / 8) % profile.chords.length;
    const stepInBar = step % 8;
    const chord = profile.chords[barIdx];
    const bassFreq = profile.bassRoots[barIdx];

    // 1. Lush chord pad / Rhodes / Felt piano voicing on downbeat of each bar
    if (stepInBar === 0) {
      const chordDuration = beatSec * 3.85;
      chord.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const env = ctx.createGain();

        if (profile.character === 'pad') {
          osc.type = idx % 2 === 0 ? 'sine' : 'triangle';
        } else if (profile.character === 'piano') {
          osc.type = 'triangle';
        } else if (profile.character === 'rnb') {
          osc.type = 'sine';
        } else {
          osc.type = idx === 0 ? 'sine' : 'triangle';
        }

        // Gentle chorus detune
        osc.frequency.setValueAtTime(freq, time);
        osc.detune.setValueAtTime((idx - 2) * 4.5, time);

        const attack = profile.character === 'pad' ? 0.55 : profile.character === 'piano' ? 0.035 : 0.08;
        const peakGain = (profile.character === 'pad' ? 0.07 : 0.085) / (1 + idx * 0.12);

        env.gain.setValueAtTime(0.0001, time);
        env.gain.linearRampToValueAtTime(peakGain, time + attack);
        env.gain.exponentialRampToValueAtTime(0.0008, time + chordDuration);

        osc.connect(env);
        env.connect(dest);
        osc.start(time + idx * 0.018); // delicate human strum
        osc.stop(time + chordDuration + 0.08);
      });

      // Warm sub-bass note
      const subOsc = ctx.createOscillator();
      const subEnv = ctx.createGain();
      subOsc.type = 'sine';
      subOsc.frequency.setValueAtTime(bassFreq, time);
      const subPeak = profile.character === 'rnb' ? 0.24 : 0.16;
      subEnv.gain.setValueAtTime(0.0001, time);
      subEnv.gain.linearRampToValueAtTime(subPeak, time + 0.06);
      subEnv.gain.exponentialRampToValueAtTime(0.001, time + beatSec * 3.6);
      subOsc.connect(subEnv);
      subEnv.connect(dest);
      subOsc.start(time);
      subOsc.stop(time + beatSec * 3.7);
    }

    // 2. Delicate melodic shimmer / Rhodes arpeggio sparkle
    if (stepInBar === 3 || stepInBar === 5 || (stepInBar === 7 && barIdx % 2 === 1)) {
      const noteFreq = chord[(stepInBar + barIdx) % chord.length] * 2;
      const melOsc = ctx.createOscillator();
      const melEnv = ctx.createGain();
      melOsc.type = 'sine';
      melOsc.frequency.setValueAtTime(noteFreq, time);

      melEnv.gain.setValueAtTime(0.0001, time);
      melEnv.gain.linearRampToValueAtTime(0.045, time + 0.025);
      melEnv.gain.exponentialRampToValueAtTime(0.0005, time + beatSec * 1.4);

      melOsc.connect(melEnv);
      melEnv.connect(dest);
      melOsc.start(time);
      melOsc.stop(time + beatSec * 1.5);
    }

    // 3. Soft brushed lo-fi beat (kick on 0 and 5, muted rimshot on 4)
    if (profile.hasBeat) {
      if (stepInBar === 0 || stepInBar === 5) {
        const kickOsc = ctx.createOscillator();
        const kickEnv = ctx.createGain();
        kickOsc.type = 'sine';
        kickOsc.frequency.setValueAtTime(112, time);
        kickOsc.frequency.exponentialRampToValueAtTime(42, time + 0.11);

        kickEnv.gain.setValueAtTime(0.0001, time);
        kickEnv.gain.linearRampToValueAtTime(stepInBar === 0 ? 0.22 : 0.14, time + 0.008);
        kickEnv.gain.exponentialRampToValueAtTime(0.001, time + 0.22);

        kickOsc.connect(kickEnv);
        kickEnv.connect(dest);
        kickOsc.start(time);
        kickOsc.stop(time + 0.24);
      }

      if (stepInBar === 4) {
        const rimOsc = ctx.createOscillator();
        const rimEnv = ctx.createGain();
        rimOsc.type = 'triangle';
        rimOsc.frequency.setValueAtTime(340, time);
        rimOsc.frequency.exponentialRampToValueAtTime(160, time + 0.04);

        rimEnv.gain.setValueAtTime(0.0001, time);
        rimEnv.gain.linearRampToValueAtTime(0.055, time + 0.004);
        rimEnv.gain.exponentialRampToValueAtTime(0.0008, time + 0.07);

        rimOsc.connect(rimEnv);
        rimEnv.connect(dest);
        rimOsc.start(time);
        rimOsc.stop(time + 0.08);
      }
    }
  }

  private stopSynthNodes(): void {
    if (this.synthSchedulerId !== null) {
      window.clearInterval(this.synthSchedulerId);
      this.synthSchedulerId = null;
    }
    if (this.rainSource) {
      try {
        this.rainSource.stop();
        this.rainSource.disconnect();
      } catch {
        // already stopped
      }
      this.rainSource = null;
    }
    if (this.rainGain) {
      this.rainGain.disconnect();
      this.rainGain = null;
    }
    if (this.synthDelayInput) {
      this.synthDelayInput.disconnect();
      this.synthDelayInput = null;
    }
    if (this.synthGain) {
      this.synthGain.disconnect();
      this.synthGain = null;
    }
  }

  private stopAllNodes(): void {
    this.stopLyriaNodes();
    this.stopSynthNodes();
  }
}

function encodeAudioBufferToWav(buffer: AudioBuffer): Blob {
  const numChannels = buffer.numberOfChannels;
  const sampleRate = buffer.sampleRate;
  const numFrames = buffer.length;
  const bytesPerSample = 2; // 16-bit PCM
  const blockAlign = numChannels * bytesPerSample;
  const dataSize = numFrames * blockAlign;
  const arrayBuffer = new ArrayBuffer(44 + dataSize);
  const view = new DataView(arrayBuffer);

  const writeString = (offset: number, str: string) => {
    for (let i = 0; i < str.length; i++) {
      view.setUint8(offset + i, str.charCodeAt(i));
    }
  };

  writeString(0, 'RIFF');
  view.setUint32(4, 36 + dataSize, true);
  writeString(8, 'WAVE');
  writeString(12, 'fmt ');
  view.setUint32(16, 16, true); // PCM chunk size
  view.setUint16(20, 1, true); // PCM format
  view.setUint16(22, numChannels, true);
  view.setUint32(24, sampleRate, true);
  view.setUint32(28, sampleRate * blockAlign, true);
  view.setUint16(32, blockAlign, true);
  view.setUint16(34, 16, true); // bits per sample
  writeString(36, 'data');
  view.setUint32(40, dataSize, true);

  const channels: Float32Array[] = [];
  for (let ch = 0; ch < numChannels; ch++) {
    channels.push(buffer.getChannelData(ch));
  }

  let offset = 44;
  for (let i = 0; i < numFrames; i++) {
    for (let ch = 0; ch < numChannels; ch++) {
      const sample = Math.max(-1, Math.min(1, channels[ch][i]));
      view.setInt16(offset, sample < 0 ? sample * 0x8000 : sample * 0x7fff, true);
      offset += 2;
    }
  }

  return new Blob([arrayBuffer], { type: 'audio/wav' });
}
