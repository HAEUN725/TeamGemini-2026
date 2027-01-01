import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, Check, RotateCcw } from 'lucide-react';
import { TestResultRecord } from '../../types/game';
import { KERNING_SPECIMENS, scoreKerningTest } from '../../utils/scoring';
import { playCommitSound, playTickSound } from '../../utils/sound';

interface KerningTestProps {
  sessionSeed: number;
  existingResult?: TestResultRecord;
  onComplete: (record: TestResultRecord) => void;
  onNext: () => void;
}

export default function KerningTest({
  sessionSeed,
  onComplete,
  onNext,
}: KerningTestProps) {
  const specimen = useMemo(() => {
    const idx = Math.abs(Math.floor(sessionSeed)) % KERNING_SPECIMENS.length;
    return KERNING_SPECIMENS[idx];
  }, [sessionSeed]);

  const initialOffsets = useMemo(() => {
    const flip = sessionSeed % 2 === 0 ? 1 : -1;
    return specimen.initialOffsetsTemplate.map((v, i) =>
      Math.max(-24, Math.min(24, Math.round(v * (i % 2 === 0 ? 1 : flip))))
    );
  }, [specimen, sessionSeed]);

  const [pairOffsets, setPairOffsets] = useState<number[]>(initialOffsets);
  const [activePair, setActivePair] = useState<number>(0);
  const [fontsReady, setFontsReady] = useState<boolean>(false);
  const [glyphWidths, setGlyphWidths] = useState<number[]>([]);
  const [fontSizePx, setFontSizePx] = useState<number>(96);
  const [submitted, setSubmitted] = useState<boolean>(false);
  const [evaluation, setEvaluation] = useState<{
    score: number;
    meanErrorPx: number;
    pairErrorsPx: number[];
  } | null>(null);

  const stageRef = useRef<HTMLDivElement>(null);
  const measureRefs = useRef<Array<HTMLSpanElement | null>>([]);
  const dragStateRef = useRef<{
    pairIdx: number;
    startX: number;
    startOffset: number;
  } | null>(null);

  // Wait for font loading before measuring glyph metrics
  useEffect(() => {
    let cancelled = false;
    const waitFonts = async () => {
      if (document.fonts && document.fonts.ready) {
        try {
          await document.fonts.ready;
        } catch {
          // Fallback if fonts API rejects
        }
      }
      if (!cancelled) {
        setFontsReady(true);
      }
    };
    waitFonts();
    return () => {
      cancelled = true;
    };
  }, []);

  // Responsive font size + glyph advance measurement after fonts load
  useEffect(() => {
    if (!fontsReady) return;

    const updateMetrics = () => {
      const containerW = stageRef.current?.clientWidth ?? 720;
      // Scale font size cleanly from mobile (56px) to desktop (116px)
      const nextFontSize = Math.max(54, Math.min(116, Math.floor(containerW * 0.145)));
      setFontSizePx(nextFontSize);

      requestAnimationFrame(() => {
        const widths = specimen.letters.map((_, idx) => {
          const el = measureRefs.current[idx];
          return el ? el.getBoundingClientRect().width : nextFontSize * 0.68;
        });
        setGlyphWidths(widths);
      });
    };

    updateMetrics();
    const ro = new ResizeObserver(updateMetrics);
    if (stageRef.current) {
      ro.observe(stageRef.current);
    }
    return () => ro.disconnect();
  }, [fontsReady, specimen]);

  // Reset state if specimen changes
  useEffect(() => {
    setPairOffsets(initialOffsets);
    setActivePair(0);
    setSubmitted(false);
    setEvaluation(null);
  }, [initialOffsets]);

  const scaleFactor = fontSizePx / 100;

  // Compute x coordinates for user letters & reference target letters
  const computePositions = (offsetsIn100Units: number[]) => {
    if (glyphWidths.length !== specimen.letters.length) {
      return { xs: specimen.letters.map((_, i) => i * fontSizePx * 0.7), totalW: fontSizePx * 3.5 };
    }
    const xs: number[] = [0];
    for (let i = 1; i < specimen.letters.length; i++) {
      const prevW = glyphWidths[i - 1];
      const pairPx = (offsetsIn100Units[i - 1] ?? 0) * scaleFactor;
      xs.push(xs[i - 1] + prevW + pairPx);
    }
    const lastIdx = specimen.letters.length - 1;
    const totalW = xs[lastIdx] + glyphWidths[lastIdx];
    return { xs, totalW };
  };

  const userLayout = computePositions(pairOffsets);
  const targetLayout = computePositions(specimen.targetPairOffsets);

  const updatePairOffset = (pairIdx: number, nextVal: number) => {
    if (submitted) return;
    const clamped = Math.max(-28, Math.min(28, Math.round(nextVal * 2) / 2));
    setPairOffsets((prev) => {
      const copy = [...prev];
      copy[pairIdx] = clamped;
      return copy;
    });
  };

  const handleLetterPointerDown = (
    e: React.PointerEvent<HTMLButtonElement>,
    letterIdx: number
  ) => {
    if (submitted) return;
    const pairIdx = letterIdx === 0 ? 0 : letterIdx - 1;
    setActivePair(pairIdx);
    e.currentTarget.setPointerCapture(e.pointerId);
    dragStateRef.current = {
      pairIdx,
      startX: e.clientX,
      startOffset: pairOffsets[pairIdx] ?? 0,
    };
  };

  const handleLetterPointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (!dragStateRef.current || submitted) return;
    const { pairIdx, startX, startOffset } = dragStateRef.current;
    // If dragging letter 0, invert direction so pulling left widens pair 0
    const deltaPx = e.clientX - startX;
    const normalizedDelta = deltaPx / Math.max(0.5, scaleFactor);
    updatePairOffset(pairIdx, startOffset + normalizedDelta);
  };

  const handleLetterPointerUp = () => {
    if (dragStateRef.current) {
      playTickSound();
      dragStateRef.current = null;
    }
  };

  const handleStageKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (submitted) return;
    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
      e.preventDefault();
      const step = e.shiftKey ? 2.5 : 0.5;
      const dir = e.key === 'ArrowRight' ? 1 : -1;
      updatePairOffset(activePair, (pairOffsets[activePair] ?? 0) + dir * step);
      playTickSound();
    } else if (e.key >= '1' && e.key <= String(specimen.targetPairOffsets.length)) {
      const idx = Number(e.key) - 1;
      setActivePair(idx);
    }
  };

  const handleReset = () => {
    if (submitted) return;
    setPairOffsets(initialOffsets);
    playTickSound();
  };

  const handleSubmit = () => {
    if (submitted) return;
    const res = scoreKerningTest(pairOffsets, specimen.targetPairOffsets);
    setEvaluation(res);
    setSubmitted(true);
    playCommitSound(res.score);

    onComplete({
      testId: 'kerning',
      score: res.score,
      maxScore: 20,
      accuracyLabel: `평균 오차 ${res.meanErrorPx.toFixed(1)}px`,
      feedbackSummary: specimen.typographicNote,
      completedAt: Date.now(),
    });
  };

  return (
    <div className="space-y-8">
      {/* 1. Test Header & 3-Second Manipulation Guide */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-[#DFDDD4]">
        <div>
          <div className="flex items-center gap-2.5 font-mono text-xs text-[#345BFF] font-semibold mb-2">
            <span>TEST 01</span>
            <span aria-hidden="true">·</span>
            <span>KERNING</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-[#171717] tracking-tight">
            “이 글자 사이, 뭔가 이상하지 않아?”
          </h1>
        </div>
        <p className="text-xs sm:text-sm text-[#5C5A54] md:text-right max-w-[40ch]">
          글자를 좌우로 드래그하거나 아래 글자 쌍 슬라이더를 움직여 단어 전체의 시각적 밀도를 균일하게 맞추세요.
        </p>
      </div>

      {/* Hidden off-screen measurement spans so glyph widths are measured accurately post font-load */}
      <div
        aria-hidden="true"
        className="fixed -top-[9999px] left-0 pointer-events-none opacity-0 select-none font-display font-bold uppercase leading-none"
        style={{ fontSize: `${fontSizePx}px` }}
      >
        {specimen.letters.map((ch, idx) => (
          <span
            key={idx}
            ref={(el) => {
              measureRefs.current[idx] = el;
            }}
            className="inline-block"
          >
            {ch}
          </span>
        ))}
      </div>

      {/* 2. Interactive Stage + Control Deck */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        {/* Left Interactive Kerning Stage */}
        <div className="lg:col-span-8 flex flex-col">
          <div
            ref={stageRef}
            tabIndex={0}
            onKeyDown={handleStageKeyDown}
            aria-label={`자간 조절 캔버스: 단어 ${specimen.word}. 화살표 키로 선택된 글자 쌍 간격을 조절할 수 있습니다.`}
            className="relative flex-1 min-h-[300px] sm:min-h-[380px] bg-[#FFFFFF] border border-[#171717] swiss-grid-subtle flex flex-col justify-between p-6 select-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#345BFF] overflow-hidden"
          >
            {/* Top Stage Meta */}
            <div className="flex items-center justify-between text-xs font-mono text-[#5C5A54] tabular-nums">
              <span>SPECIMEN: {specimen.word}</span>
              <span>
                ACTIVE PAIR: {specimen.letters[activePair]}↔{specimen.letters[activePair + 1]} (
                {pairOffsets[activePair] > 0 ? '+' : ''}
                {pairOffsets[activePair].toFixed(1)}px)
              </span>
            </div>

            {/* Word Rendering Zone */}
            <div className="relative flex items-center justify-center my-8 h-36">
              {/* Subtle Baseline & Cap-height Hairlines */}
              <div
                aria-hidden="true"
                className="absolute inset-x-4 top-1/2 -translate-y-[38%] h-px bg-[#171717]/10 pointer-events-none"
              />
              <div
                aria-hidden="true"
                className="absolute inset-x-4 top-1/2 translate-y-[38%] h-px bg-[#171717]/15 pointer-events-none"
              />

              {!fontsReady || glyphWidths.length === 0 ? (
                <span className="font-mono text-xs text-[#5C5A54]">글꼴 메트릭 측정 중...</span>
              ) : (
                <div className="relative flex items-center justify-center w-full h-full">
                  {/* Post-Submit Reference Overlay in Cobalt Blue */}
                  {submitted && (
                    <div
                      aria-hidden="true"
                      className="absolute top-1/2 left-1/2 pointer-events-none"
                      style={{
                        width: `${targetLayout.totalW}px`,
                        height: `${fontSizePx}px`,
                        transform: 'translate(-50%, -50%)',
                      }}
                    >
                      {specimen.letters.map((ch, idx) => (
                        <span
                          key={`ref-${idx}`}
                          className="absolute top-0 left-0 font-display font-bold uppercase leading-none text-[#345BFF]/35"
                          style={{
                            fontSize: `${fontSizePx}px`,
                            transform: `translate3d(${targetLayout.xs[idx]}px, 0, 0)`,
                          }}
                        >
                          {ch}
                        </span>
                      ))}
                    </div>
                  )}

                  {/* User Interactive Letters */}
                  <div
                    className="relative"
                    style={{
                      width: `${userLayout.totalW}px`,
                      height: `${fontSizePx}px`,
                    }}
                  >
                    {specimen.letters.map((ch, idx) => {
                      const isMovableRightSide = idx === activePair + 1;
                      const isActiveLeftSide = idx === activePair;
                      return (
                        <button
                          key={`char-${idx}`}
                          type="button"
                          disabled={submitted}
                          onPointerDown={(e) => handleLetterPointerDown(e, idx)}
                          onPointerMove={handleLetterPointerMove}
                          onPointerUp={handleLetterPointerUp}
                          onPointerCancel={handleLetterPointerUp}
                          aria-label={`${ch} 글자 드래그 (${
                            idx === 0
                              ? `${specimen.letters[0]}와 ${specimen.letters[1]} 사이 선택`
                              : `${specimen.letters[idx - 1]}와 ${ch} 사이 간격 조절`
                          })`}
                          className={`absolute top-0 left-0 font-display font-bold uppercase leading-none touch-none transition-colors ${
                            submitted
                              ? 'cursor-default text-[#171717]'
                              : idx === 0
                                ? 'cursor-pointer text-[#171717]'
                                : 'cursor-ew-resize hover:text-[#345BFF]'
                          } ${
                            !submitted && isMovableRightSide
                              ? 'text-[#345BFF]'
                              : !submitted && isActiveLeftSide
                                ? 'text-[#171717]'
                                : 'text-[#171717]'
                          }`}
                          style={{
                            fontSize: `${fontSizePx}px`,
                            transform: `translate3d(${userLayout.xs[idx]}px, 0, 0)`,
                          }}
                        >
                          {ch}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            {/* Bottom Hint / Legend */}
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#5C5A54] border-t border-[#DFDDD4] pt-3">
              {submitted ? (
                <div className="flex items-center gap-4 font-mono text-xs">
                  <span className="text-[#171717] font-semibold">■ 내 배치</span>
                  <span className="text-[#345BFF] font-semibold">■ 기준 시각 자간 (오버레이)</span>
                </div>
              ) : (
                <span>두 번째 글자부터 좌우로 드래그 · 키보드 ← → 미세 조절</span>
              )}
              {!submitted && (
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex items-center gap-1.5 font-mono text-xs text-[#5C5A54] hover:text-[#171717] cursor-pointer whitespace-nowrap shrink-0"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>초기 상태로</span>
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Right Control & Pair Sliders Deck */}
        <div className="lg:col-span-4 flex flex-col justify-between bg-[#EFECE6] border border-[#DFDDD4] p-6 gap-6">
          <div>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-sm font-bold text-[#171717]">글자 쌍 개별 간격 제어</h2>
              <span className="font-mono text-xs text-[#5C5A54] tabular-nums">
                {specimen.targetPairOffsets.length} PAIRS
              </span>
            </div>

            <div className="space-y-4">
              {specimen.targetPairOffsets.map((targetVal, pairIdx) => {
                const leftCh = specimen.letters[pairIdx];
                const rightCh = specimen.letters[pairIdx + 1];
                const currentVal = pairOffsets[pairIdx] ?? 0;
                const isSelected = activePair === pairIdx;

                return (
                  <div
                    key={`pair-${pairIdx}`}
                    onClick={() => !submitted && setActivePair(pairIdx)}
                    className={`p-3.5 border transition-colors ${
                      isSelected && !submitted
                        ? 'bg-[#FFFFFF] border-[#345BFF]'
                        : 'bg-[#F7F6F2] border-[#DFDDD4]'
                    }`}
                  >
                    <div className="flex items-center justify-between text-xs mb-1.5">
                      <label
                        htmlFor={`kerning-slider-${pairIdx}`}
                        className="font-display font-bold text-sm text-[#171717]"
                      >
                        {leftCh} ↔ {rightCh}
                      </label>
                      <div className="font-mono text-xs tabular-nums flex items-center gap-2">
                        <span className="text-[#171717] font-semibold">
                          {currentVal > 0 ? '+' : ''}
                          {currentVal.toFixed(1)}px
                        </span>
                        {submitted && (
                          <span className="text-[#345BFF]">
                            (기준 {targetVal > 0 ? '+' : ''}
                            {targetVal.toFixed(1)}px)
                          </span>
                        )}
                      </div>
                    </div>

                    <input
                      id={`kerning-slider-${pairIdx}`}
                      type="range"
                      min={-28}
                      max={28}
                      step={0.5}
                      disabled={submitted}
                      value={currentVal}
                      onFocus={() => setActivePair(pairIdx)}
                      onChange={(e) => updatePairOffset(pairIdx, parseFloat(e.target.value))}
                      className="w-full swiss-slider disabled:opacity-50"
                    />
                  </div>
                );
              })}
            </div>
          </div>

          {/* Action / Feedback Zone */}
          {!submitted ? (
            <button
              type="button"
              onClick={handleSubmit}
              className="w-full py-4 px-5 bg-[#171717] hover:bg-[#345BFF] text-white text-sm font-semibold transition-colors flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap shrink-0"
            >
              <Check className="w-4 h-4" />
              <span>완료 — 자간 채점하기</span>
            </button>
          ) : (
            evaluation && (
              <div className="space-y-4 border-t border-[#171717] pt-4">
                <div className="flex items-baseline justify-between">
                  <span className="font-mono text-xs text-[#5C5A54]">TEST 01 SCORE</span>
                  <span className="font-display text-3xl font-extrabold text-[#345BFF] tabular-nums">
                    {evaluation.score} <span className="text-base font-mono text-[#5C5A54]">/ 20점</span>
                  </span>
                </div>
                <p className="font-mono text-xs text-[#171717] tabular-nums">
                  평균 간격 오차: {evaluation.meanErrorPx.toFixed(1)}px
                </p>
                <p className="text-xs text-[#5C5A54] leading-relaxed">{specimen.typographicNote}</p>
                <button
                  type="button"
                  onClick={onNext}
                  className="w-full py-4 px-5 bg-[#345BFF] hover:bg-[#171717] text-white text-sm font-semibold transition-colors flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap shrink-0"
                >
                  <span>다음 테스트로 이동 (02/05)</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            )
          )}
        </div>
      </div>
    </div>
  );
}
