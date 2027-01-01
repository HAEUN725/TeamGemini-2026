import { useEffect, useState } from 'react';
import {
  Check,
  Download,
  Loader2,
  Music,
  Pause,
  Play,
  RotateCcw,
  Share2,
  Volume2,
} from 'lucide-react';
import type { MidnightAudioEngine } from '../audio/midnightAudioEngine';
import { QUIZ_QUESTIONS, type PrescriptionResult } from '../data/midnightData';
import { exportPrescriptionCardPng } from '../utils/exportPrescriptionCard';
import { LiveWaveform } from './LiveWaveform';
import { TransparentCdPlayer } from './TransparentCdPlayer';


interface ResultCardProps {
  result: PrescriptionResult;
  engine: MidnightAudioEngine;
  liveTimeLabel: string;
  onRestart: () => void;
}

function formatClockSeconds(sec: number): string {
  const safe = Math.max(0, Math.floor(sec));
  const mins = Math.floor(safe / 60);
  const rem = safe % 60;
  return `${String(mins).padStart(2, '0')}:${String(rem).padStart(2, '0')}`;
}

export function ResultCard({
  result,
  engine,
  liveTimeLabel,
  onRestart,
}: ResultCardProps) {
  const { track, listenerName, answers, axisScores } = result;

  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(30);

  const [isSavingPng, setIsSavingPng] = useState(false);
  const [saveDone, setSaveDone] = useState(false);
  const [isSavingAudio, setIsSavingAudio] = useState(false);
  const [audioSaveDone, setAudioSaveDone] = useState(false);
  const [shareDone, setShareDone] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Sync transport state smoothly
  useEffect(() => {
    const interval = window.setInterval(() => {
      const snap = engine.getSnapshot();
      setIsPlaying(snap.isPlaying);
      setCurrentTime(snap.currentTime);
      setDuration(snap.duration);
    }, 120);

    return () => window.clearInterval(interval);
  }, [engine]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    window.setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 2600);
  };

  const handleTogglePlay = () => {
    const nextPlaying = engine.toggle();
    setIsPlaying(nextPlaying);
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = Number(e.target.value);
    engine.seek(val);
    setCurrentTime(val);
  };

  const handleSaveCard = async () => {
    if (isSavingPng) return;
    setIsSavingPng(true);
    try {
      await exportPrescriptionCardPng({
        track,
        listenerName,
        liveTimeLabel,
        audioModeLabel: 'AMBIENT SYNTH',
      });
      setSaveDone(true);
      showToast('고화질 처방전 카드(PNG)가 저장되었습니다.');
      window.setTimeout(() => setSaveDone(false), 2400);
    } catch {
      showToast('이미지 저장 중 오류가 발생했습니다. 다시 시도해 주세요.');
    } finally {
      setIsSavingPng(false);
    }
  };

  const handleDownloadAudio = async () => {
    if (isSavingAudio) return;
    setIsSavingAudio(true);
    try {
      const { blob, extension } = await engine.exportAudioBlob();
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      const safeName = listenerName.replace(/[^a-zA-Z0-9가-힣_-]/g, '').slice(0, 16) || 'listener';
      const suffix = 'ambient';
      link.href = url;
      link.download = `02am-track-${track.number}-${safeName}-${suffix}.${extension}`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.setTimeout(() => URL.revokeObjectURL(url), 1500);

      setAudioSaveDone(true);
      showToast('앰비언트 신스 BGM(WAV)이 저장되었습니다.');
      window.setTimeout(() => setAudioSaveDone(false), 2400);
    } catch {
      showToast('음원 저장 중 오류가 발생했습니다. 다시 시도해 주세요.');
    } finally {
      setIsSavingAudio(false);
    }
  };

  const handleShareLink = async () => {
    const url = new URL(window.location.href);
    url.searchParams.set('track', track.id);
    if (listenerName && listenerName !== '심야 리스너') {
      url.searchParams.set('name', listenerName);
    }
    const shareText = `[02:00 AM : 오늘 밤의 심야 주파수]\nTrack ${track.number}. ${track.title}\n${track.weatherTags.join(' ')}\n${url.toString()}`;

    try {
      await navigator.clipboard.writeText(shareText);
      setShareDone(true);
      showToast('트랙 제목과 링크가 클립보드에 복사되었습니다.');
      window.setTimeout(() => setShareDone(false), 2400);
    } catch {
      showToast('클립보드 복사가 차단되어 링크를 복사하지 못했습니다.');
    }
  };

  const progressRatio = duration > 0 ? Math.min(1, currentTime / duration) : 0;

  const totalScore =
    Math.max(1, axisScores.warmth + axisScores.depth + axisScores.dream + axisScores.groove);
  const axisStats = [
    { label: '새벽 온기', value: Math.round((axisScores.warmth / totalScore) * 100) },
    { label: '감정 깊이', value: Math.round((axisScores.depth / totalScore) * 100) },
    { label: '몽환 농도', value: Math.round((axisScores.dream / totalScore) * 100) },
    { label: '리듬 밀도', value: Math.round((axisScores.groove / totalScore) * 100) },
  ];

  return (
    <div className="w-full max-w-[430px] lg:max-w-[940px] mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
        {/* PRIMARY 9:16 PRESCRIPTION TRANSPARENT CD CARD */}
        <section
          aria-label="심야 BGM 처방전 결과 카드"
          className="lg:col-span-7 relative overflow-hidden rounded-[28px] border border-white/[0.11] bg-[#101420]/70 backdrop-blur-2xl p-5 sm:p-6"
          style={{
            boxShadow:
              'inset 0 1px 0 rgba(255,255,255,0.12), 0 28px 70px -24px rgba(0, 0, 0, 0.85)',
          }}
        >
          {/* Ambient soft top tint */}
          <div
            className="pointer-events-none absolute -top-24 left-1/2 h-48 w-72 -translate-x-1/2 rounded-full blur-3xl opacity-30"
            style={{
              background: 'linear-gradient(135deg, #A78BFA 0%, #38BDF8 100%)',
            }}
          />

          {/* Top Editorial Metadata Header (Unboxed, Zero-Pill) */}
          <div className="relative flex items-start justify-between gap-3 pb-4 border-b border-white/[0.08]">
            <div className="min-w-0">
              <p className="font-mono text-[11px] font-medium tracking-[0.14em] text-[#A78BFA] tabular-nums">
                TONIGHT&apos;S PRESCRIPTION #{track.number}
              </p>
              <p className="mt-1 text-[13px] text-[#F2F4F8]/65 truncate">
                <span>{track.weatherTags[0]}</span>
                <span className="mx-1.5 text-[#F2F4F8]/25" aria-hidden="true">
                  ·
                </span>
                <span>{track.weatherTags[1]}</span>
              </p>
            </div>
            <div className="text-right shrink-0">
              <p className="font-mono text-[10px] tracking-[0.12em] text-[#F2F4F8]/40">
                LISTENER
              </p>
              <p className="mt-0.5 text-[13px] font-medium text-[#38BDF8] max-w-[120px] truncate">
                {listenerName}
              </p>
            </div>
          </div>

          {/* Center Transparent Rotating CD Player */}
          <div className="relative py-5 flex flex-col items-center">
            <TransparentCdPlayer
              coverImage={track.coverImage}
              trackNumber={track.number}
              frequency={track.frequency}
              isPlaying={isPlaying}
              onTogglePlay={handleTogglePlay}
              size="md"
            />
          </div>

          {/* Track title and mood */}
          <div className="relative text-left">
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-[11px] tracking-[0.12em] text-[#38BDF8]/90 tabular-nums">
                TRACK {track.number}
              </span>
              <span className="font-mono text-[11px] text-[#F2F4F8]/50 tabular-nums">
                Ambient Synth Loop
              </span>
            </div>

            <h1 className="mt-1.5 text-[19px] sm:text-[21px] font-semibold leading-snug tracking-[-0.02em] text-[#F2F4F8] [text-wrap:balance]">
              Track {track.number}. {track.title}
            </h1>

            <p className="mt-1 font-mono text-[12px] text-[#F2F4F8]/55 tracking-tight">
              {track.moodSpec}
            </p>
          </div>

          {/* Real Audio Player Control Bar */}
          <div className="relative mt-4 pt-4 border-t border-white/[0.08]">
            <div className="flex items-center gap-3.5">
              <button
                type="button"
                onClick={handleTogglePlay}
                aria-label={isPlaying ? '일시정지' : '재생'}
                className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#F2F4F8] text-[#090B10] transition-transform duration-150 hover:scale-[1.04] active:scale-[0.95] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A78BFA]"
                style={{
                  boxShadow: isPlaying
                    ? '0 0 24px rgba(167, 139, 250, 0.45)'
                    : '0 6px 18px rgba(0, 0, 0, 0.35)',
                }}
              >
                {isPlaying ? (
                  <Pause className="h-5 w-5 fill-current" />
                ) : (
                  <Play className="h-5 w-5 fill-current translate-x-[1.5px]" />
                )}
              </button>

              <div className="flex-1 min-w-0">
                <LiveWaveform
                  engine={engine}
                  isPlaying={isPlaying}
                  barCount={28}
                  progressRatio={progressRatio}
                />
                <div className="mt-1.5 flex items-center gap-2.5">
                  <span className="font-mono text-[11px] text-[#F2F4F8]/60 tabular-nums shrink-0">
                    {formatClockSeconds(currentTime)}
                  </span>
                  <div className="relative flex-1 flex items-center h-4">
                    <div className="h-[3px] w-full rounded-full bg-white/[0.12] overflow-hidden">
                      <div
                        className="h-full rounded-full"
                        style={{
                          width: `${progressRatio * 100}%`,
                          background: 'linear-gradient(90deg, #A78BFA 0%, #38BDF8 100%)',
                        }}
                      />
                    </div>
                    <input
                      type="range"
                      min={0}
                      max={Math.max(1, duration)}
                      step={0.1}
                      value={currentTime}
                      onChange={handleSeek}
                      aria-label="재생 위치 조절"
                      className="midnight-scrubber absolute inset-0 w-full opacity-0 hover:opacity-100 focus:opacity-100"
                    />
                  </div>
                  <span className="font-mono text-[11px] text-[#F2F4F8]/45 tabular-nums shrink-0">
                    {formatClockSeconds(duration)}
                  </span>
                </div>
              </div>
            </div>

            <p className="mt-3.5 text-[12px] text-[#F2F4F8]/55">
              브라우저에서 연주되는 30초 트랙이 반복 재생됩니다.
            </p>
          </div>

          {/* Mind Weather Empathy Commentary */}
          <div className="relative mt-4 pt-4 border-t border-white/[0.08]">
            <p className="text-[14px] leading-[1.68] text-[#F2F4F8]/88 tracking-[-0.01em]">
              {track.comment}
            </p>
          </div>

          {/* Tonight's Recommended 1-Line Ritual */}
          <div className="relative mt-4 pt-3.5 border-t border-white/[0.08] flex flex-col gap-1">
            <span className="font-mono text-[10px] tracking-[0.14em] text-[#A78BFA]/85">
              TONIGHT&apos;S RITUAL
            </span>
            <p className="text-[13.5px] font-medium text-[#F2F4F8] leading-relaxed">
              {track.ritual}
            </p>
          </div>
        </section>

        {/* ACTION BUTTONS & DESKTOP EDITORIAL LINER NOTES COLUMN */}
        <aside className="lg:col-span-5 flex flex-col gap-5">
          {/* Desktop Editorial Liner Notes (hidden on tiny mobile to preserve crisp 9:16 single-screen feel, visible on lg:) */}
          <div className="hidden lg:block rounded-[24px] border border-white/[0.09] bg-white/[0.025] backdrop-blur-xl p-6">
            <div className="flex items-center justify-between pb-3.5 border-b border-white/[0.08]">
              <span className="font-mono text-[11px] tracking-[0.14em] text-[#F2F4F8]/55">
                LINER NOTES · FREQUENCY PROFILE
              </span>
              <Volume2 className="h-4 w-4 text-[#38BDF8]/80" />
            </div>

            <div className="mt-4 space-y-3">
              {axisStats.map((stat) => (
                <div key={stat.label} className="space-y-1.5">
                  <div className="flex items-center justify-between text-[12px]">
                    <span className="text-[#F2F4F8]/70">{stat.label}</span>
                    <span className="font-mono text-[#F2F4F8]/90 tabular-nums">
                      {stat.value}%
                    </span>
                  </div>
                  <div className="h-1 w-full rounded-full bg-white/[0.08] overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-700"
                      style={{
                        width: `${Math.max(8, stat.value)}%`,
                        background: 'linear-gradient(90deg, #A78BFA 0%, #38BDF8 100%)',
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>

            {answers.length === QUIZ_QUESTIONS.length && (
              <div className="mt-5 pt-4 border-t border-white/[0.08]">
                <p className="font-mono text-[10px] tracking-[0.14em] text-[#F2F4F8]/45 mb-2.5">
                  CAPTURED SIGNALS
                </p>
                <div className="space-y-1.5 text-[12.5px] text-[#F2F4F8]/70">
                  {answers.map((optIdx, qIdx) => {
                    const label = QUIZ_QUESTIONS[qIdx]?.options[optIdx]?.label;
                    if (!label) return null;
                    return (
                      <div key={qIdx} className="flex items-baseline gap-2.5">
                        <span className="font-mono text-[10px] text-[#A78BFA]/75 tabular-nums">
                          0{qIdx + 1}
                        </span>
                        <span className="truncate">{label}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* Primary & Secondary Action Buttons */}
          <div className="flex flex-col gap-2.5">
            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={handleDownloadAudio}
                disabled={isSavingAudio}
                className="flex h-12 w-full items-center justify-center gap-2 rounded-2xl bg-[#F2F4F8] px-4 text-[13.5px] font-semibold text-[#090B10] transition-all duration-150 hover:bg-white active:scale-[0.985] disabled:opacity-60 whitespace-nowrap cursor-pointer"
              >
                {isSavingAudio ? (
                  <Loader2 className="h-4 w-4 animate-spin shrink-0" />
                ) : audioSaveDone ? (
                  <Check className="h-4 w-4 shrink-0" />
                ) : (
                  <Music className="h-4 w-4 shrink-0" />
                )}
                <span>
                  {isSavingAudio
                    ? '음원 저장 중...'
                    : audioSaveDone
                      ? '음원 저장 완료'
                      : 'BGM 음원 저장'}
                </span>
              </button>

              <button
                type="button"
                onClick={handleSaveCard}
                disabled={isSavingPng}
                className="flex h-12 w-full items-center justify-center gap-2 rounded-2xl border border-[#A78BFA]/40 bg-[#A78BFA]/15 px-4 text-[13.5px] font-semibold text-[#F2F4F8] transition-all duration-150 hover:bg-[#A78BFA]/25 active:scale-[0.985] disabled:opacity-60 whitespace-nowrap cursor-pointer"
              >
                {isSavingPng ? (
                  <Loader2 className="h-4 w-4 animate-spin shrink-0" />
                ) : saveDone ? (
                  <Check className="h-4 w-4 shrink-0 text-[#38BDF8]" />
                ) : (
                  <Download className="h-4 w-4 shrink-0 text-[#A78BFA]" />
                )}
                <span>{saveDone ? '카드 저장 완료' : '처방전 카드 저장'}</span>
              </button>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={handleShareLink}
                className="flex h-12 items-center justify-center gap-2 rounded-2xl border border-white/[0.12] bg-white/[0.04] px-4 text-[13.5px] font-medium text-[#F2F4F8] transition-colors duration-150 hover:bg-white/[0.08] active:scale-[0.985] whitespace-nowrap"
              >
                {shareDone ? (
                  <Check className="h-4 w-4 text-[#38BDF8]" />
                ) : (
                  <Share2 className="h-4 w-4 text-[#A78BFA]" />
                )}
                <span>{shareDone ? '링크 복사됨' : '트랙 링크 공유'}</span>
              </button>

              <button
                type="button"
                onClick={onRestart}
                className="flex h-12 items-center justify-center gap-2 rounded-2xl border border-white/[0.10] bg-transparent px-4 text-[13.5px] font-medium text-[#F2F4F8]/80 transition-colors duration-150 hover:bg-white/[0.05] hover:text-[#F2F4F8] active:scale-[0.985] whitespace-nowrap"
              >
                <RotateCcw className="h-4 w-4" />
                <span>다른 주파수 찾기</span>
              </button>
            </div>
          </div>

          {/* Quiet Inline Feedback Toast */}
          {toastMessage && (
            <p
              role="status"
              aria-live="polite"
              className="text-center font-mono text-[12px] text-[#38BDF8] py-1"
            >
              {toastMessage}
            </p>
          )}
        </aside>
      </div>
    </div>
  );
}
