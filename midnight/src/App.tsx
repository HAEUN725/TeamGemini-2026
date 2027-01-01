import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowLeft, ArrowRight, Radio } from 'lucide-react';
import { MidnightAudioEngine } from './audio/midnightAudioEngine';
import {
  COVER_ART,
  QUIZ_QUESTIONS,
  computePrescription,
  findTrackById,
  type PrescriptionResult,
} from './data/midnightData';
import { ResultCard } from './components/ResultCard';
import { TransparentCdPlayer } from './components/TransparentCdPlayer';

type ScreenStage = 'intro' | 'quiz' | 'developing' | 'result';

function formatLiveTime(date: Date): string {
  let hours = date.getHours();
  const minutes = date.getMinutes();
  const period = hours >= 12 ? 'PM' : 'AM';
  hours = hours % 12;
  if (hours === 0) hours = 12;
  return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')} ${period}`;
}

export default function App() {
  const [stage, setStage] = useState<ScreenStage>('intro');
  const [nickname, setNickname] = useState('');
  const [questionIdx, setQuestionIdx] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [result, setResult] = useState<PrescriptionResult | null>(null);

  const [liveTimeLabel, setLiveTimeLabel] = useState(() => formatLiveTime(new Date()));

  const audioEngineRef = useRef<MidnightAudioEngine | null>(null);
  if (!audioEngineRef.current) {
    audioEngineRef.current = new MidnightAudioEngine();
  }
  const loadingTimerRef = useRef<number | null>(null);

  // Live current clock updated smoothly
  useEffect(() => {
    const id = window.setInterval(() => {
      setLiveTimeLabel(formatLiveTime(new Date()));
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  // Cleanup audio on unmount
  useEffect(() => {
    const engine = audioEngineRef.current;
    return () => {
      if (loadingTimerRef.current) window.clearTimeout(loadingTimerRef.current);
      engine?.dispose();
    };
  }, []);

  const prepareAudio = useCallback((prescription: PrescriptionResult) => {
    const engine = audioEngineRef.current;
    if (!engine) return;
    engine.pause();
    engine.setSynthProfile(prescription.track.synth);
    engine.seek(0);
  }, []);

  // Support shared result deep links (?track=track-04&name=...)
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const sharedTrackId = params.get('track');
    const sharedName = params.get('name') ?? '';
    const matched = findTrackById(sharedTrackId);

    if (matched) {
      const sharedPrescription: PrescriptionResult = {
        track: matched,
        lyriaPrompt: matched.baseLyriaPrompt,
        listenerName: sharedName.trim() || '심야 리스너',
        answers: [],
        axisScores: matched.targetAxes,
      };
      setNickname(sharedName);
      setResult(sharedPrescription);
      setStage('result');
      prepareAudio(sharedPrescription);
    }
  }, [prepareAudio]);

  const currentFrequency = useMemo(() => {
    if (stage === 'result' && result) return result.track.frequency;
    if (stage === 'quiz') {
      const freqs = ['94.2 MHz', '96.8 MHz', '98.4 MHz', '100.6 MHz', '103.1 MHz', '105.9 MHz'];
      return freqs[questionIdx] ?? '98.4 MHz';
    }
    return '98.4 MHz';
  }, [stage, result, questionIdx]);

  const handleStartTest = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    audioEngineRef.current?.pause();
    setAnswers([]);
    setQuestionIdx(0);
    setStage('quiz');
  };

  const handleSelectOption = (optionIndex: number) => {
    const updated = [...answers];
    updated[questionIdx] = optionIndex;
    setAnswers(updated);

    if (questionIdx < QUIZ_QUESTIONS.length - 1) {
      window.setTimeout(() => {
        setQuestionIdx(questionIdx + 1);
      }, 150);
      return;
    }

    // Prepare the selected synth profile for playback.
    const computed = computePrescription(updated, nickname);
    setResult(computed);
    setStage('developing');
    prepareAudio(computed);

    if (loadingTimerRef.current) window.clearTimeout(loadingTimerRef.current);
    loadingTimerRef.current = window.setTimeout(() => {
      setStage('result');
    }, 2200);
  };

  const handlePrevQuestion = () => {
    if (questionIdx > 0) {
      setQuestionIdx((prev) => prev - 1);
    } else {
      setStage('intro');
    }
  };

  const handleRestart = () => {
    audioEngineRef.current?.pause();
    setAnswers([]);
    setQuestionIdx(0);
    setResult(null);
    setStage('intro');
    // Clean URL params if opened via shared link
    if (window.location.search) {
      window.history.replaceState({}, '', window.location.pathname);
    }
  };

  const currentQuestion = QUIZ_QUESTIONS[questionIdx];

  return (
    <div className="relative min-h-[100dvh] w-full bg-[#090B10] text-[#F2F4F8] flex flex-col overflow-x-hidden">
      {/* Subtle atmospheric midnight aurora mesh */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div
          className="aurora-drift absolute -top-28 -left-24 h-[420px] w-[420px] rounded-full blur-[120px]"
          style={{ background: 'rgba(167, 139, 250, 0.14)' }}
        />
        <div
          className="aurora-drift absolute -bottom-32 -right-24 h-[460px] w-[460px] rounded-full blur-[130px]"
          style={{
            background: 'rgba(56, 189, 248, 0.11)',
            animationDelay: '-5s',
          }}
        />
        <div className="film-grain absolute inset-0 opacity-60" />
      </div>

      {/* Top Live Status Bar (Requested exact format: ● LIVE 02:14 AM | FREQ 98.4 MHz) */}
      <header className="relative z-20 w-full max-w-[980px] mx-auto px-5 pt-4 pb-3 flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={handleRestart}
          className="flex items-center gap-2 font-mono text-[11px] sm:text-[12px] tracking-[0.06em] text-[#F2F4F8]/80 hover:text-[#F2F4F8] transition-colors whitespace-nowrap shrink-0"
        >
          <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#A78BFA]" aria-hidden="true" />
          <span className="tabular-nums">LIVE {liveTimeLabel}</span>
          <span className="text-[#F2F4F8]/25" aria-hidden="true">
            |
          </span>
          <span className="text-[#38BDF8] tabular-nums">FREQ {currentFrequency}</span>
        </button>

        <span className="font-mono text-[11px] tracking-[0.12em] text-[#F2F4F8]/42 whitespace-nowrap shrink-0">
          02:00 AM ARCHIVE
        </span>
      </header>

      {/* Main Content Stage */}
      <main className="relative z-10 flex-1 flex items-center justify-center px-4 sm:px-6 pb-8 pt-2">
        <AnimatePresence mode="wait">
          {/* STAGE 1: INTRO */}
          {stage === 'intro' && (
            <motion.section
              key="intro"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className="w-full max-w-[430px] lg:max-w-[920px] mx-auto"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
                {/* Visual CD Preview Anchor */}
                <div className="lg:col-span-5 flex flex-col items-center">
                  <TransparentCdPlayer
                    coverImage={COVER_ART.zeroGravity}
                    trackNumber="00"
                    frequency="98.4 MHz"
                    isPlaying={true}
                    size="lg"
                  />
                  <p className="mt-4 font-mono text-[11px] tracking-[0.14em] text-[#F2F4F8]/42">
                    MIDNIGHT SOUND PRESCRIPTION
                  </p>
                </div>

                {/* Editorial Intro Copy & Form */}
                <div className="lg:col-span-7 rounded-[28px] border border-white/[0.10] bg-[#101420]/65 backdrop-blur-2xl p-6 sm:p-8">
                  <p className="font-mono text-[11px] tracking-[0.14em] text-[#A78BFA]">
                    02:00 AM · 오늘 밤의 심야 주파수
                  </p>

                  <h1 className="mt-3 text-[26px] sm:text-[32px] font-semibold leading-[1.28] tracking-[-0.025em] text-[#F2F4F8] [text-wrap:balance]">
                    오늘 밤, 너를 위한
                    <br />
                    심야 BGM 처방전
                  </h1>

                  <p className="mt-3.5 text-[14.5px] sm:text-[15.5px] leading-[1.65] text-[#F2F4F8]/68 [text-wrap:balance]">
                    말로 설명하기 힘든 지금 이 새벽의 기분을 사운드로 현상해 드립니다.
                  </p>

                  <form onSubmit={handleStartTest} className="mt-7 space-y-4">
                    <div>
                      <label
                        htmlFor="listener-nickname"
                        className="block font-mono text-[11px] tracking-[0.1em] text-[#F2F4F8]/55 mb-2"
                      >
                        LISTENER NAME
                      </label>
                      <input
                        id="listener-nickname"
                        type="text"
                        maxLength={16}
                        value={nickname}
                        onChange={(e) => setNickname(e.target.value)}
                        placeholder="리스너 닉네임을 입력하세요 (선택)"
                        className="h-12 w-full rounded-2xl border border-white/[0.12] bg-white/[0.04] px-4 text-[14.5px] text-[#F2F4F8] placeholder:text-[#F2F4F8]/32 transition-colors focus:border-[#A78BFA]/70 focus:bg-white/[0.06] focus:outline-none"
                      />
                    </div>

                    <button
                      type="submit"
                      className="flex h-13 w-full items-center justify-center gap-2 rounded-2xl bg-[#F2F4F8] px-6 text-[15px] font-semibold text-[#090B10] transition-all duration-150 hover:bg-white active:scale-[0.985] cursor-pointer"
                      style={{
                        boxShadow: '0 12px 32px -12px rgba(167, 139, 250, 0.45)',
                      }}
                    >
                      <Radio className="h-4 w-4" />
                      <span>주파수 맞추기</span>
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </form>

                  <div className="mt-5 pt-4 border-t border-white/[0.07] flex items-center justify-between text-[12px] text-[#F2F4F8]/45">
                    <span>6개의 새벽 질문 · 약 40초 소요</span>
                    <span className="font-mono text-[11px] text-[#38BDF8]/80">
                      Web Audio Synth
                    </span>
                  </div>
                </div>
              </div>
            </motion.section>
          )}

          {/* STAGE 2: 6-QUESTION SENSORY QUIZ */}
          {stage === 'quiz' && currentQuestion && (
            <motion.section
              key={`quiz-${currentQuestion.id}`}
              initial={{ opacity: 0, x: 18 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -18 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="w-full max-w-[430px] lg:max-w-[540px] mx-auto"
            >
              <div className="rounded-[28px] border border-white/[0.10] bg-[#101420]/70 backdrop-blur-2xl p-5 sm:p-7">
                {/* Progress & Back */}
                <div className="flex items-center justify-between gap-4">
                  <button
                    type="button"
                    onClick={handlePrevQuestion}
                    className="inline-flex h-10 items-center gap-1.5 text-[13px] text-[#F2F4F8]/60 hover:text-[#F2F4F8] transition-colors whitespace-nowrap"
                  >
                    <ArrowLeft className="h-4 w-4" />
                    <span>이전</span>
                  </button>

                  <span className="font-mono text-[12px] font-medium tracking-[0.12em] text-[#A78BFA] tabular-nums">
                    {currentQuestion.indexLabel}
                  </span>
                </div>

                {/* Hairline Progress Bar */}
                <div className="mt-3 h-[2px] w-full rounded-full bg-white/[0.09] overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-300 ease-out"
                    style={{
                      width: `${((questionIdx + 1) / QUIZ_QUESTIONS.length) * 100}%`,
                      background: 'linear-gradient(90deg, #A78BFA 0%, #38BDF8 100%)',
                    }}
                  />
                </div>

                {/* Question Copy */}
                <div className="mt-6">
                  <h2 className="text-[21px] sm:text-[23px] font-semibold leading-[1.38] tracking-[-0.02em] text-[#F2F4F8] [text-wrap:balance]">
                    {currentQuestion.prompt}
                  </h2>
                  <p className="mt-2 text-[13.5px] text-[#F2F4F8]/55">
                    {currentQuestion.caption}
                  </p>
                </div>

                {/* 4 Sensory Choices */}
                <div className="mt-6 space-y-2.5">
                  {currentQuestion.options.map((opt, idx) => {
                    const isSelected = answers[questionIdx] === idx;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => handleSelectOption(idx)}
                        className={`group w-full min-h-[64px] text-left rounded-2xl border px-4 py-3.5 transition-all duration-150 active:scale-[0.99] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A78BFA]/70 ${
                          isSelected
                            ? 'border-[#A78BFA]/75 bg-[#A78BFA]/15'
                            : 'border-white/[0.09] bg-white/[0.03] hover:border-white/[0.22] hover:bg-white/[0.06]'
                        }`}
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div className="min-w-0">
                            <p className="text-[15px] font-medium text-[#F2F4F8] leading-snug">
                              {opt.label}
                            </p>
                            <p className="mt-1 text-[12.5px] text-[#F2F4F8]/52 leading-snug">
                              {opt.sublabel}
                            </p>
                          </div>
                          <span
                            className={`mt-0.5 font-mono text-[11px] tabular-nums shrink-0 transition-colors ${
                              isSelected
                                ? 'text-[#38BDF8]'
                                : 'text-[#F2F4F8]/28 group-hover:text-[#F2F4F8]/55'
                            }`}
                          >
                            0{idx + 1}
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </motion.section>
          )}

          {/* STAGE 3: SOUND DEVELOPING (LOADING) */}
          {stage === 'developing' && (
            <motion.section
              key="developing"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.01 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="w-full max-w-[420px] mx-auto text-center"
            >
              <div className="rounded-[28px] border border-white/[0.10] bg-[#101420]/70 backdrop-blur-2xl px-6 py-12">
                <p className="font-mono text-[11px] tracking-[0.16em] text-[#38BDF8] tabular-nums">
                  MIXING FREQUENCY · {result?.track.frequency ?? '98.4 MHz'}
                </p>

                {/* Fluid Animated Waveform */}
                <div className="my-10 flex h-16 items-center justify-center gap-1.5" aria-hidden="true">
                  {Array.from({ length: 17 }).map((_, i) => (
                    <motion.span
                      key={i}
                      className="w-1 rounded-full"
                      style={{
                        height: '100%',
                        background:
                          i % 2 === 0
                            ? 'linear-gradient(180deg, #A78BFA 0%, #38BDF8 100%)'
                            : 'rgba(242, 244, 248, 0.42)',
                      }}
                      animate={{
                        scaleY: [0.18, 0.45 + ((i * 19) % 55) / 100, 0.22, 0.85, 0.18],
                      }}
                      transition={{
                        duration: 1.35 + (i % 4) * 0.18,
                        repeat: Infinity,
                        ease: 'easeInOut',
                        delay: i * 0.06,
                      }}
                    />
                  ))}
                </div>

                <h2 className="text-[19px] font-semibold tracking-[-0.02em] text-[#F2F4F8] [text-wrap:balance]">
                  당신의 새벽 온도를 사운드로 믹싱하는 중...
                </h2>

                <p className="mt-2.5 text-[13.5px] text-[#F2F4F8]/55">
                  {result?.listenerName ?? '심야 리스너'}님을 위한 맞춤형 심야 트랙을 현상하고 있어요.
                </p>
              </div>
            </motion.section>
          )}

          {/* STAGE 4: RESULT PRESCRIPTION CD CARD */}
          {stage === 'result' && result && audioEngineRef.current && (
            <motion.div
              key="result"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.34, ease: [0.16, 1, 0.3, 1] }}
              className="w-full"
            >
              <ResultCard
                result={result}
                engine={audioEngineRef.current}
                liveTimeLabel={liveTimeLabel}
                onRestart={handleRestart}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}
