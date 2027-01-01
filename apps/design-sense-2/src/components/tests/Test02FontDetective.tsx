import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AlertTriangle, ArrowRight, Check, RefreshCw, X } from 'lucide-react';
import { motion } from 'motion/react';
import { FontOptionSpec, FontProblem, TestScoreRecord } from '../../types/game';
import { FontScoreResult, scoreFontDetective } from '../../utils/scoring';
import { labSound } from '../../utils/sound';
import { PreTestCountdown } from '../PreTestCountdown';

interface Test02FontDetectiveProps {
  problem: FontProblem;
  onTimerUpdate: (seconds: number | null, maxSeconds?: number | null, label?: string) => void;
  onComplete: (record: TestScoreRecord) => void;
}

type Phase = 'loading' | 'error' | 'countdown' | 'observe' | 'input' | 'reveal';

const OBSERVE_SEC = 5.0;
const CHOICE_KEYS = ['A', 'B', 'C', 'D'];

export function Test02FontDetective({
  problem,
  onTimerUpdate,
  onComplete,
}: Test02FontDetectiveProps) {
  const [phase, setPhase] = useState<Phase>('loading');
  const [observeLeft, setObserveLeft] = useState(OBSERVE_SEC);
  const [loadErrorMsg, setLoadErrorMsg] = useState<string>('');
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [scoreResult, setScoreResult] = useState<FontScoreResult | null>(null);
  const [reloadSeed, setReloadSeed] = useState(0);

  const submittedRef = useRef(false);

  // Shuffle options once per problem instance so answer position is always randomized
  const { shuffledOptions, correctShuffledIndex } = useMemo(() => {
    const indexed = problem.options.map((opt, idx) => ({
      opt,
      isTarget: idx === problem.targetIndex,
    }));
    for (let i = indexed.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [indexed[i], indexed[j]] = [indexed[j], indexed[i]];
    }
    return {
      shuffledOptions: indexed.map((x) => x.opt) as FontOptionSpec[],
      correctShuffledIndex: indexed.findIndex((x) => x.isTarget),
    };
  }, [problem]);

  const targetFont = shuffledOptions[correctShuffledIndex];

  // Verify all 4 fonts are actually loaded before starting the test
  useEffect(() => {
    let cancelled = false;
    submittedRef.current = false;
    setSelectedIndex(null);
    setScoreResult(null);
    setPhase('loading');
    setLoadErrorMsg('');
    onTimerUpdate(null);

    async function verifyFonts() {
      if (typeof document === 'undefined' || !document.fonts) {
        if (!cancelled) {
          setLoadErrorMsg(
            '브라우저가 Font Loading API를 지원하지 않아 서체 검증을 진행할 수 없습니다.'
          );
          setPhase('error');
        }
        return;
      }

      try {
        const timeoutPromise = new Promise<never>((_, reject) =>
          window.setTimeout(() => reject(new Error('FONT_LOAD_TIMEOUT')), 7000)
        );

        const loadAll = Promise.all(
          problem.options.map(async (opt) => {
            const spec = `${problem.weight} ${problem.sizePx}px "${opt.family}"`;
            const faces = await document.fonts.load(spec, problem.specimenText);
            const loaded =
              faces.length > 0 || document.fonts.check(spec, problem.specimenText);
            if (!loaded) {
              throw new Error(`서체 로딩 실패: ${opt.displayName}`);
            }
          })
        );

        await Promise.race([loadAll, timeoutPromise]);
        if (!cancelled) {
          setPhase('countdown');
        }
      } catch (err) {
        if (!cancelled) {
          setLoadErrorMsg(
            err instanceof Error && err.message === 'FONT_LOAD_TIMEOUT'
              ? '웹 서체 응답 시간이 초과되었습니다. 네트워크 연결을 확인한 뒤 다시 불러와 주세요.'
              : '일부 서체 파일 로딩에 실패했습니다. 공정한 판별을 위해 서체가 모두 로드된 후에만 시작됩니다.'
          );
          setPhase('error');
        }
      }
    }

    void verifyFonts();
    return () => {
      cancelled = true;
    };
  }, [problem, reloadSeed, onTimerUpdate]);

  const submitAnswer = useCallback(
    (choiceIdx: number) => {
      if (submittedRef.current) return;
      submittedRef.current = true;
      setSelectedIndex(choiceIdx);
      const isCorrect = choiceIdx === correctShuffledIndex;
      const res = scoreFontDetective(isCorrect);
      setScoreResult(res);
      setPhase('reveal');
      onTimerUpdate(null);
      labSound.submit();
    },
    [correctShuffledIndex, onTimerUpdate]
  );

  // 5-second timed observation of the reference specimen; choice phase is untimed
  useEffect(() => {
    if (phase === 'observe') {
      const start = performance.now();
      setObserveLeft(OBSERVE_SEC);
      onTimerUpdate(OBSERVE_SEC, OBSERVE_SEC, '서체 관찰');

      const id = window.setInterval(() => {
        const elapsed = (performance.now() - start) / 1000;
        const left = Math.max(0, OBSERVE_SEC - elapsed);
        setObserveLeft(left);
        onTimerUpdate(left, OBSERVE_SEC, '서체 관찰');
        if (left <= 0) {
          window.clearInterval(id);
          labSound.tick(true);
          setPhase('input');
        }
      }, 50);

      return () => window.clearInterval(id);
    }

    onTimerUpdate(null);
    return undefined;
  }, [phase, onTimerUpdate]);

  // Keyboard 1-4 selection during input phase
  useEffect(() => {
    if (phase !== 'input') return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (['1', '2', '3', '4'].includes(e.key)) {
        e.preventDefault();
        submitAnswer(Number(e.key) - 1);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [phase, submitAnswer]);

  if (phase === 'loading') {
    return (
      <div className="w-full max-w-2xl mx-auto px-4 py-16">
        <div className="bg-white border border-[#0A0A0B] p-8 text-center">
          <div className="font-mono-tabular text-xs font-semibold text-[#1D4ED8] mb-2">
            FONT INTEGRITY CHECK
          </div>
          <h2 className="text-lg font-bold text-[#0A0A0B] mb-2">
            4종의 원본 서체 파일을 검증하고 있습니다
          </h2>
          <p className="text-xs text-[#525660]">
            모든 서체 로딩이 완료된 후 정확히 테스트가 시작됩니다.
          </p>
        </div>
      </div>
    );
  }

  if (phase === 'error') {
    return (
      <div className="w-full max-w-2xl mx-auto px-4 py-12">
        <div className="bg-white border border-[#DC2626] p-8">
          <div className="flex items-center gap-2 text-[#DC2626] font-mono-tabular text-xs font-bold mb-3">
            <AlertTriangle className="w-4 h-4" />
            <span>FONT LOADING FAILED</span>
          </div>
          <h2 className="text-xl font-extrabold text-[#0A0A0B] mb-2">
            서체 로딩에 실패하여 테스트를 시작할 수 없습니다
          </h2>
          <p className="text-sm text-[#525660] mb-6 leading-relaxed">
            {loadErrorMsg}
          </p>
          <button
            type="button"
            onClick={() => setReloadSeed((s) => s + 1)}
            className="inline-flex items-center gap-2 bg-[#0A0A0B] hover:bg-[#23252B] text-white font-bold text-sm px-6 py-3 cursor-pointer"
          >
            <RefreshCw className="w-4 h-4" />
            <span>서체 다시 불러오기</span>
          </button>
        </div>
      </div>
    );
  }

  if (phase === 'countdown') {
    return (
      <PreTestCountdown
        testNumber="02"
        testTitle="FONT DETECTIVE"
        subtitle="“이 폰트, 진짜 구별할 수 있어?”"
        instruction="기준 서체 텍스트를 5초간 집중해서 기억하세요. 기준 텍스트가 사라진 뒤, 시간 제한 없이 4개 보기 중 동일한 서체를 선택합니다. 크기·굵기·색상은 모두 동일합니다."
        onComplete={() => setPhase('observe')}
      />
    );
  }

  const specimenStyle: React.CSSProperties = {
    fontWeight: problem.weight,
    fontSize: `clamp(21px, 4.8vw, ${problem.sizePx}px)`,
    letterSpacing: problem.letterSpacing,
    lineHeight: 1.25,
    color: '#0A0A0B',
  };

  // OBSERVE PHASE (5.0s timed specimen view)
  if (phase === 'observe') {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="w-full max-w-3xl mx-auto px-3 sm:px-4 py-8 sm:py-14"
      >
        <div className="bg-white border border-[#0A0A0B] p-5 sm:p-10">
          <div className="flex items-center justify-between text-xs font-mono-tabular text-[#525660] mb-6">
            <span>OBSERVE REFERENCE FONT · {problem.categoryLabel}</span>
            <span className="font-bold text-[#1D4ED8]">
              {observeLeft.toFixed(1)}s
            </span>
          </div>

          <div className="bg-[#F4F5F7] border border-[#0A0A0B] px-4 sm:px-8 py-10 sm:py-14 text-center">
            <div
              className="select-none break-words"
              style={{
                ...specimenStyle,
                fontSize: `clamp(24px, 6vw, ${problem.sizePx + 6}px)`,
                fontFamily: `"${targetFont.family}", sans-serif`,
              }}
            >
              {problem.specimenText}
            </div>
          </div>

          <div className="mt-6">
            <div className="w-full h-1.5 bg-[#E2E4E8]">
              <div
                className="h-full bg-[#1D4ED8] origin-left"
                style={{ transform: `scaleX(${observeLeft / OBSERVE_SEC})` }}
              />
            </div>
            <p className="text-center text-xs text-[#525660] mt-3">
              글자의 자폭, 곡선, 획 끝(터미널), 숫자 형태를 정확히 기억하세요.
            </p>
          </div>
        </div>
      </motion.div>
    );
  }

  // INPUT (UNTIMED) & REVEAL PHASE
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      className="w-full max-w-4xl mx-auto px-2.5 sm:px-4 py-3 sm:py-8"
    >
      <div className="bg-white border border-[#0A0A0B] p-3.5 sm:p-8">
        {/* Header */}
        <div className="flex flex-wrap items-baseline justify-between gap-2 pb-3 sm:pb-4 mb-3.5 sm:mb-5 border-b border-[#E2E4E8]">
          <div>
            <span className="font-mono-tabular text-[11px] sm:text-xs font-semibold text-[#1D4ED8]">
              TEST 02 · FONT DETECTIVE · {problem.categoryLabel}
            </span>
            <h2 className="text-base sm:text-xl font-extrabold text-[#0A0A0B] mt-0.5">
              {phase === 'input'
                ? '방금 본 기준 텍스트와 동일한 서체를 고르세요'
                : scoreResult?.isCorrect
                ? '정답입니다 — 미세 서체 판별 성공'
                : '오답입니다 — 서체 형태 차이를 확인하세요'}
            </h2>
          </div>

          {phase === 'reveal' && scoreResult && (
            <div className="font-mono-tabular">
              <span className="text-3xl font-extrabold text-[#0A0A0B]">
                {scoreResult.score}
              </span>
              <span className="text-base font-semibold text-[#525660]"> / 20</span>
            </div>
          )}
        </div>

        {/* During input: reference is hidden so player relies on memory; during reveal: shown for comparison */}
        {phase === 'input' ? (
          <div className="bg-[#FAFAFB] border border-dashed border-[#9CA3AF] px-4 py-3 mb-4 sm:mb-5 flex flex-wrap items-center justify-between gap-2 text-xs text-[#525660]">
            <span className="font-mono-tabular font-semibold text-[#0A0A0B]">
              REFERENCE HIDDEN
            </span>
            <span>기억한 형태와 가장 일치하는 보기를 선택하세요 · 시간 제한 없음</span>
          </div>
        ) : (
          <div className="bg-[#F4F5F7] border border-[#0A0A0B] p-4 sm:p-6 mb-5">
            <div className="flex items-center justify-between text-[11px] font-mono-tabular text-[#525660] mb-2">
              <span>REFERENCE SPECIMEN</span>
              <span className="font-bold text-[#1D4ED8]">
                TARGET: {targetFont.displayName}
              </span>
            </div>
            <div
              className="text-center py-1 select-none break-words"
              style={{
                ...specimenStyle,
                fontFamily: `"${targetFont.family}", sans-serif`,
              }}
            >
              {problem.specimenText}
            </div>
          </div>
        )}

        {/* 4 Choices — Identical text, size, weight, color */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3.5">
          {shuffledOptions.map((opt, idx) => {
            const isCorrectOpt = idx === correctShuffledIndex;
            const isSelected = idx === selectedIndex;

            let borderClass = 'border-[#D8DCE2] hover:border-[#0A0A0B] bg-white';
            if (phase === 'reveal') {
              if (isCorrectOpt) {
                borderClass = 'border-2 border-[#1D4ED8] bg-[#EFF6FF]';
              } else if (isSelected && !isCorrectOpt) {
                borderClass = 'border-2 border-[#DC2626] bg-[#FEF2F2]';
              } else {
                borderClass = 'border-[#E2E4E8] bg-[#FAFAFB] opacity-80';
              }
            }

            return (
              <button
                key={opt.family}
                type="button"
                disabled={phase === 'reveal'}
                onClick={() => submitAnswer(idx)}
                className={`text-left p-4 sm:p-5 min-h-[76px] border transition-colors ${borderClass} ${
                  phase === 'input'
                    ? 'cursor-pointer active:scale-[0.99] active:bg-[#F4F5F7]'
                    : 'cursor-default'
                }`}
              >
                <div className="flex items-center justify-between text-[11px] sm:text-xs font-mono-tabular mb-2">
                  <span className="font-bold text-[#525660]">
                    OPTION {CHOICE_KEYS[idx]}
                    {phase === 'input' && (
                      <span className="text-[#9CA3AF] ml-1.5 font-normal hidden sm:inline">
                        [{idx + 1}]
                      </span>
                    )}
                  </span>

                  {phase === 'reveal' && isCorrectOpt && (
                    <span className="inline-flex items-center gap-1 font-bold text-[#1D4ED8]">
                      <Check className="w-3.5 h-3.5" /> 정답
                    </span>
                  )}
                  {phase === 'reveal' && isSelected && !isCorrectOpt && (
                    <span className="inline-flex items-center gap-1 font-bold text-[#DC2626]">
                      <X className="w-3.5 h-3.5" /> 내 선택
                    </span>
                  )}
                </div>

                <div
                  className="py-1 select-none break-words"
                  style={{
                    ...specimenStyle,
                    fontFamily: `"${opt.family}", sans-serif`,
                  }}
                >
                  {problem.specimenText}
                </div>

                {phase === 'reveal' && (
                  <div className="mt-3 pt-3 border-t border-[#D8DCE2]">
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="font-bold text-sm text-[#0A0A0B]">
                        {opt.displayName}
                      </span>
                      <span className="font-mono-tabular text-[11px] text-[#525660]">
                        {opt.category}
                      </span>
                    </div>
                    <p className="text-xs text-[#525660] mt-1 leading-relaxed">
                      {opt.clue}
                    </p>
                  </div>
                )}
              </button>
            );
          })}
        </div>

        {/* Reveal footer */}
        {phase === 'reveal' && scoreResult && (
          <div className="mt-6 pt-5 border-t border-[#E2E4E8] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="font-mono-tabular text-xs text-[#525660]">
              <span>서체 판별 점수: {scoreResult.score} / 20</span>
            </div>

            <button
              type="button"
              onClick={() =>
                onComplete({
                  key: 'fontDetective',
                  code: '02',
                  label: 'FONT DETECTIVE',
                  score: scoreResult.score,
                  maxScore: 20,
                  summary: scoreResult.isCorrect
                    ? `정답 (${targetFont.displayName})`
                    : `오답 · 정답 ${targetFont.displayName}`,
                })
              }
              className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center gap-2 bg-[#1D4ED8] hover:bg-[#1E40AF] text-white font-bold text-sm px-7 py-3.5 transition-colors cursor-pointer"
            >
              <span>다음 테스트로 (TEST 03)</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </motion.div>
  );
}
