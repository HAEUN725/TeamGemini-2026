import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, Check, Lock, RotateCcw } from 'lucide-react';
import { TestResultRecord } from '../../types/game';
import {
  BALANCE_OPTICAL_FULCRUM,
  BalanceShape,
  createInitialBalanceShapes,
  evaluateVisualBalance,
} from '../../utils/scoring';
import { playCommitSound, playTickSound } from '../../utils/sound';

interface VisualBalanceTestProps {
  sessionSeed: number;
  existingResult?: TestResultRecord;
  onComplete: (record: TestResultRecord) => void;
  onNext: () => void;
}

export default function VisualBalanceTest({
  sessionSeed,
  onComplete,
  onNext,
}: VisualBalanceTestProps) {
  const initialShapes = useMemo(
    () => createInitialBalanceShapes(sessionSeed),
    [sessionSeed]
  );

  const [shapes, setShapes] = useState<BalanceShape[]>(initialShapes);
  const [selectedId, setSelectedId] = useState<string>('drag-cobalt-square');
  const [submitted, setSubmitted] = useState<boolean>(false);
  const [evaluation, setEvaluation] = useState<ReturnType<typeof evaluateVisualBalance> | null>(
    null
  );

  const posterRef = useRef<HTMLDivElement>(null);
  const dragRef = useRef<{
    id: string;
    startClientX: number;
    startClientY: number;
    startX: number;
    startY: number;
  } | null>(null);

  useEffect(() => {
    setShapes(initialShapes);
    setSelectedId('drag-cobalt-square');
    setSubmitted(false);
    setEvaluation(null);
  }, [initialShapes]);

  const movableShapes = shapes.filter((s) => s.draggable);
  const activeShape = shapes.find((s) => s.id === selectedId) ?? movableShapes[0];

  const clampNorm = (v: number) => Math.max(-0.82, Math.min(0.82, Math.round(v * 200) / 200));

  const updateShapeCoords = (id: string, nextX: number, nextY: number) => {
    if (submitted) return;
    setShapes((prev) =>
      prev.map((s) =>
        s.id === id && s.draggable
          ? { ...s, x: clampNorm(nextX), y: clampNorm(nextY) }
          : s
      )
    );
  };

  const handleShapePointerDown = (
    e: React.PointerEvent<HTMLDivElement>,
    shape: BalanceShape
  ) => {
    if (submitted || !shape.draggable) return;
    e.stopPropagation();
    setSelectedId(shape.id);
    e.currentTarget.setPointerCapture(e.pointerId);
    dragRef.current = {
      id: shape.id,
      startClientX: e.clientX,
      startClientY: e.clientY,
      startX: shape.x,
      startY: shape.y,
    };
  };

  const handleShapePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current || submitted || !posterRef.current) return;
    const rect = posterRef.current.getBoundingClientRect();
    const dxNorm = ((e.clientX - dragRef.current.startClientX) / rect.width) * 2;
    const dyNorm = ((e.clientY - dragRef.current.startClientY) / rect.height) * 2;
    updateShapeCoords(
      dragRef.current.id,
      dragRef.current.startX + dxNorm,
      dragRef.current.startY + dyNorm
    );
  };

  const handleShapePointerUp = () => {
    if (dragRef.current) {
      playTickSound();
      dragRef.current = null;
    }
  };

  const handlePosterKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (submitted || !activeShape) return;
    const step = e.shiftKey ? 0.08 : 0.02;
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      updateShapeCoords(activeShape.id, activeShape.x - step, activeShape.y);
      playTickSound();
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      updateShapeCoords(activeShape.id, activeShape.x + step, activeShape.y);
      playTickSound();
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      updateShapeCoords(activeShape.id, activeShape.x, activeShape.y - step);
      playTickSound();
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      updateShapeCoords(activeShape.id, activeShape.x, activeShape.y + step);
      playTickSound();
    }
  };

  const handleSubmit = () => {
    if (submitted) return;
    const res = evaluateVisualBalance(shapes);
    setEvaluation(res);
    setSubmitted(true);
    playCommitSound(res.score);

    const feedbackSummary =
      res.overlapPenalty > 0.02
        ? '무게중심 이동과 함께 도형 간 최소 여백(충돌 방지)을 확보하면 포스터의 조형적 긴장감이 훨씬 정돈됩니다.'
        : '좌측에 고정된 무거운 원형 매스에 대응하여 우측 및 하단 공간에 코발트 사각형과 블랙 원을 배치해 지렛대 균형을 맞추는 원리입니다.';

    onComplete({
      testId: 'balance',
      score: res.score,
      maxScore: 20,
      accuracyLabel: `무게중심 편차 ${(res.imbalanceDistance * 100).toFixed(1)}%`,
      feedbackSummary,
      completedAt: Date.now(),
    });
  };

  // Convert [-1, 1] normalized coord to [0%, 100%] CSS position
  const normToPct = (n: number) => ((n + 1) / 2) * 100;

  return (
    <div className="space-y-8">
      {/* Header & Instructions */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-[#DFDDD4]">
        <div>
          <div className="flex items-center gap-2.5 font-mono text-xs text-[#345BFF] font-semibold mb-2">
            <span>TEST 03</span>
            <span aria-hidden="true">·</span>
            <span>VISUAL BALANCE</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-[#171717] tracking-tight">
            “이 포스터, 어딘가 불안정하지 않아?”
          </h1>
        </div>
        <p className="text-xs sm:text-sm text-[#5C5A54] md:text-right max-w-[42ch]">
          3개의 고정 요소가 좌측에 치우쳐 있습니다. 이동 가능한 2개 도형을 드래그해 포스터 전체의 시각적 무게 균형을 잡아주세요.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        {/* Left Poster Stage */}
        <div className="lg:col-span-8 flex flex-col">
          <div className="flex-1 bg-[#EFECE6] border border-[#DFDDD4] flex flex-col items-center justify-center p-6 sm:p-10">
            <div
              ref={posterRef}
              tabIndex={0}
              onKeyDown={handlePosterKeyDown}
              aria-label="시각적 균형 포스터 캔버스. 이동 가능한 도형 2개를 드래그하거나 방향키로 배치하세요."
              className="relative w-full max-w-[380px] aspect-[4/5] bg-[#FFFFFF] border border-[#171717] swiss-grid-subtle select-none overflow-hidden focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#345BFF]"
            >
              {/* Subtle Poster Editorial Margin Frame */}
              <div
                aria-hidden="true"
                className="absolute inset-4 border border-[#171717]/10 pointer-events-none"
              />

              {/* Post-Submit Lever Vectors & Center of Visual Gravity Overlay */}
              {submitted && evaluation && (
                <svg
                  viewBox="0 0 100 100"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                  className="absolute inset-0 w-full h-full pointer-events-none z-20"
                >
                  {/* Lines from Optical Fulcrum to each shape */}
                  {shapes.map((s) => (
                    <line
                      key={`vec-${s.id}`}
                      x1={normToPct(BALANCE_OPTICAL_FULCRUM.x)}
                      y1={normToPct(BALANCE_OPTICAL_FULCRUM.y)}
                      x2={normToPct(s.x)}
                      y2={normToPct(s.y)}
                      stroke="#171717"
                      strokeOpacity="0.18"
                      strokeWidth="0.35"
                      strokeDasharray="1.5 1.5"
                    />
                  ))}

                  {/* Error Vector from Fulcrum to User Center of Gravity */}
                  <line
                    x1={normToPct(BALANCE_OPTICAL_FULCRUM.x)}
                    y1={normToPct(BALANCE_OPTICAL_FULCRUM.y)}
                    x2={normToPct(evaluation.centerOfGravity.x)}
                    y2={normToPct(evaluation.centerOfGravity.y)}
                    stroke="#345BFF"
                    strokeWidth="0.8"
                  />

                  {/* Optical Fulcrum Target Crosshair (+) */}
                  <g
                    transform={`translate(${normToPct(BALANCE_OPTICAL_FULCRUM.x)}, ${normToPct(
                      BALANCE_OPTICAL_FULCRUM.y
                    )})`}
                  >
                    <line x1="-2.8" y1="0" x2="2.8" y2="0" stroke="#345BFF" strokeWidth="0.7" />
                    <line x1="0" y1="-2.8" x2="0" y2="2.8" stroke="#345BFF" strokeWidth="0.7" />
                  </g>

                  {/* Actual Center of Gravity Dot */}
                  <circle
                    cx={normToPct(evaluation.centerOfGravity.x)}
                    cy={normToPct(evaluation.centerOfGravity.y)}
                    r="1.9"
                    fill="#345BFF"
                  />
                </svg>
              )}

              {/* Render All 5 Poster Shapes */}
              {shapes.map((s) => {
                const isSelected = s.draggable && s.id === selectedId && !submitted;
                const leftPct = normToPct(s.x);
                const topPct = normToPct(s.y);
                const widthPct = (s.widthNorm / 2) * 100;
                const heightPct = (s.heightNorm / 2) * 100;

                return (
                  <div
                    key={s.id}
                    onPointerDown={(e) => handleShapePointerDown(e, s)}
                    onPointerMove={handleShapePointerMove}
                    onPointerUp={handleShapePointerUp}
                    onPointerCancel={handleShapePointerUp}
                    style={{
                      left: `${leftPct}%`,
                      top: `${topPct}%`,
                      width: `${widthPct * 2}%`,
                      height: `${heightPct * 2}%`,
                      transform: 'translate(-50%, -50%)',
                    }}
                    className={`absolute touch-none flex items-center justify-center ${
                      s.draggable && !submitted
                        ? 'cursor-grab active:cursor-grabbing z-10'
                        : 'cursor-default z-0'
                    }`}
                  >
                    {s.kind === 'circle' && (
                      <div
                        className={`w-full h-full rounded-full transition-shadow ${
                          isSelected ? 'ring-2 ring-offset-2 ring-[#345BFF]' : ''
                        }`}
                        style={{ backgroundColor: s.color }}
                      />
                    )}

                    {s.kind === 'square' && (
                      <div
                        className={`w-full h-full transition-shadow ${
                          isSelected ? 'ring-2 ring-offset-2 ring-[#171717]' : ''
                        }`}
                        style={{ backgroundColor: s.color }}
                      />
                    )}

                    {s.kind === 'bar' && (
                      <div
                        className="w-full h-full flex items-center justify-end px-2"
                        style={{ backgroundColor: s.color }}
                      >
                        <Lock className="w-3 h-3 text-white/70" aria-hidden="true" />
                      </div>
                    )}

                    {s.kind === 'typeblock' && (
                      <div className="w-full h-full flex flex-col justify-between py-0.5 pointer-events-none">
                        <div className="h-1.5 w-full bg-[#171717]" />
                        <div className="h-1 w-4/5 bg-[#171717]/75" />
                        <div className="h-1 w-3/5 bg-[#171717]/55" />
                        <span className="font-mono text-[9px] text-[#5C5A54] tracking-wider">
                          ZÜRICH 1968
                        </span>
                      </div>
                    )}

                    {/* Subtle lock indicator on fixed anchor circle */}
                    {!s.draggable && s.kind === 'circle' && !submitted && (
                      <Lock
                        aria-hidden="true"
                        className="absolute w-3.5 h-3.5 text-white/45 pointer-events-none"
                      />
                    )}
                  </div>
                );
              })}
            </div>

            <div className="w-full max-w-[380px] flex items-center justify-between text-xs text-[#5C5A54] mt-4">
              {submitted ? (
                <div className="flex items-center gap-3 font-mono text-[11px]">
                  <span className="text-[#345BFF]">┼ 기준 중심축</span>
                  <span className="text-[#345BFF]">● 내 구성의 시각 무게중심</span>
                </div>
              ) : (
                <span>잠금 아이콘이 없는 도형 2개를 드래그해 배치하세요</span>
              )}
              {!submitted && (
                <button
                  type="button"
                  onClick={() => {
                    setShapes(initialShapes);
                    playTickSound();
                  }}
                  className="inline-flex items-center gap-1 font-mono text-xs hover:text-[#171717] cursor-pointer whitespace-nowrap shrink-0"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>초기화</span>
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Right Control & Educational Model Disclaimer Deck */}
        <div className="lg:col-span-4 flex flex-col justify-between bg-[#EFECE6] border border-[#DFDDD4] p-6 gap-6">
          <div className="space-y-5">
            <div>
              <h2 className="text-sm font-bold text-[#171717] mb-3">이동 도형 선택 및 미세 제어</h2>
              <div className="grid grid-cols-2 gap-2">
                {movableShapes.map((ms, idx) => {
                  const active = ms.id === activeShape?.id;
                  return (
                    <button
                      key={ms.id}
                      type="button"
                      disabled={submitted}
                      onClick={() => setSelectedId(ms.id)}
                      className={`px-3 py-2.5 text-xs font-semibold border text-left transition-colors cursor-pointer whitespace-nowrap truncate ${
                        active
                          ? 'bg-[#171717] text-white border-[#171717]'
                          : 'bg-[#F7F6F2] text-[#171717] border-[#DFDDD4] hover:border-[#171717]'
                      }`}
                    >
                      0{idx + 1}. {ms.id.includes('cobalt') ? '코발트 사각' : '블랙 원'}
                    </button>
                  );
                })}
              </div>
            </div>

            {activeShape && (
              <div className="p-4 bg-[#F7F6F2] border border-[#DFDDD4] space-y-4">
                <div>
                  <div className="flex items-center justify-between text-xs mb-1">
                    <label htmlFor="bal-x" className="font-semibold text-[#171717]">
                      수평 위치 (X)
                    </label>
                    <span className="font-mono text-xs text-[#5C5A54] tabular-nums">
                      {(activeShape.x * 100).toFixed(0)}%
                    </span>
                  </div>
                  <input
                    id="bal-x"
                    type="range"
                    min={-0.82}
                    max={0.82}
                    step={0.01}
                    disabled={submitted}
                    value={activeShape.x}
                    onChange={(e) =>
                      updateShapeCoords(activeShape.id, parseFloat(e.target.value), activeShape.y)
                    }
                    className="w-full swiss-slider disabled:opacity-50"
                  />
                </div>

                <div>
                  <div className="flex items-center justify-between text-xs mb-1">
                    <label htmlFor="bal-y" className="font-semibold text-[#171717]">
                      수직 위치 (Y)
                    </label>
                    <span className="font-mono text-xs text-[#5C5A54] tabular-nums">
                      {(activeShape.y * 100).toFixed(0)}%
                    </span>
                  </div>
                  <input
                    id="bal-y"
                    type="range"
                    min={-0.82}
                    max={0.82}
                    step={0.01}
                    disabled={submitted}
                    value={activeShape.y}
                    onChange={(e) =>
                      updateShapeCoords(activeShape.id, activeShape.x, parseFloat(e.target.value))
                    }
                    className="w-full swiss-slider disabled:opacity-50"
                  />
                </div>
              </div>
            )}

            <div className="p-3.5 bg-[#F7F6F2]/80 border border-[#DFDDD4] text-xs text-[#5C5A54] leading-relaxed">
              <p className="font-semibold text-[#171717] mb-1">평가 기준 안내</p>
              <p>
                본 모델은 도형의 <strong>면적·명도 대비·채도·중심축 거리</strong>를 결합한 교육용 근사 시각적 무게 모델입니다. 그래픽 디자인에는 의도적 비대칭 등 다양한 해법이 존재하며 단일 좌표만 정답으로 강제하지 않습니다.
              </p>
            </div>
          </div>

          {!submitted ? (
            <button
              type="button"
              onClick={handleSubmit}
              className="w-full py-4 px-5 bg-[#171717] hover:bg-[#345BFF] text-white text-sm font-semibold transition-colors flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap shrink-0"
            >
              <Check className="w-4 h-4" />
              <span>완료 — 균형도 채점하기</span>
            </button>
          ) : (
            evaluation && (
              <div className="space-y-4 border-t border-[#171717] pt-4">
                <div className="flex items-baseline justify-between">
                  <span className="font-mono text-xs text-[#5C5A54]">TEST 03 SCORE</span>
                  <span className="font-display text-3xl font-extrabold text-[#345BFF] tabular-nums">
                    {evaluation.score} <span className="text-base font-mono text-[#5C5A54]">/ 20점</span>
                  </span>
                </div>
                <p className="font-mono text-xs text-[#171717] tabular-nums">
                  중심축 편차: {(evaluation.imbalanceDistance * 100).toFixed(1)}%
                  {evaluation.overlapPenalty > 0.01 && ' · 도형 간 중첩 감점 반영'}
                </p>
                <p className="text-xs text-[#5C5A54] leading-relaxed">
                  좌측 상단의 크고 어두운 고정 원을 상쇄하려면, 이동 도형들을 우측과 하단 사분면에 여유 있게 분산하여 시각적 지렛대 평형을 맞추는 것이 효과적입니다.
                </p>
                <button
                  type="button"
                  onClick={onNext}
                  className="w-full py-4 px-5 bg-[#345BFF] hover:bg-[#171717] text-white text-sm font-semibold transition-colors flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap shrink-0"
                >
                  <span>다음 테스트로 이동 (04/05)</span>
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
