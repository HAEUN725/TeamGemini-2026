import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, Check, RotateCcw } from 'lucide-react';
import { TestResultRecord } from '../../types/game';
import { OPTICAL_ALIGNMENT_TARGET, scoreOpticalAlignment } from '../../utils/scoring';
import { playCommitSound, playTickSound } from '../../utils/sound';

interface OpticalAlignmentTestProps {
  sessionSeed: number;
  existingResult?: TestResultRecord;
  onComplete: (record: TestResultRecord) => void;
  onNext: () => void;
}

export default function OpticalAlignmentTest({
  sessionSeed,
  onComplete,
  onNext,
}: OpticalAlignmentTestProps) {
  const initialPos = useMemo(() => {
    const signX = sessionSeed % 2 === 0 ? -1 : 1;
    const signY = sessionSeed % 3 === 0 ? -1 : 1;
    return {
      x: signX * (48 + (Math.abs(Math.floor(sessionSeed * 7)) % 22)),
      y: signY * (38 + (Math.abs(Math.floor(sessionSeed * 11)) % 20)),
    };
  }, [sessionSeed]);

  const [pos, setPos] = useState<{ x: number; y: number }>(initialPos);
  const [submitted, setSubmitted] = useState<boolean>(false);
  const [evaluation, setEvaluation] = useState<ReturnType<typeof scoreOpticalAlignment> | null>(
    null
  );

  const frameRef = useRef<HTMLDivElement>(null);
  const dragRef = useRef<{
    startClientX: number;
    startClientY: number;
    startPosX: number;
    startPosY: number;
  } | null>(null);

  useEffect(() => {
    setPos(initialPos);
    setSubmitted(false);
    setEvaluation(null);
  }, [initialPos]);

  const clampCoord = (v: number) => Math.max(-96, Math.min(96, Math.round(v * 2) / 2));

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (submitted) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    dragRef.current = {
      startClientX: e.clientX,
      startClientY: e.clientY,
      startPosX: pos.x,
      startPosY: pos.y,
    };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current || submitted || !frameRef.current) return;
    const rect = frameRef.current.getBoundingClientRect();
    const scale = OPTICAL_ALIGNMENT_TARGET.frameSize / Math.max(200, rect.width);

    const dx = (e.clientX - dragRef.current.startClientX) * scale;
    const dy = (e.clientY - dragRef.current.startClientY) * scale;

    setPos({
      x: clampCoord(dragRef.current.startPosX + dx),
      y: clampCoord(dragRef.current.startPosY + dy),
    });
  };

  const handlePointerUp = () => {
    if (dragRef.current) {
      playTickSound();
      dragRef.current = null;
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (submitted) return;
    const step = e.shiftKey ? 5 : 1;
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setPos((p) => ({ ...p, x: clampCoord(p.x - step) }));
      playTickSound();
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      setPos((p) => ({ ...p, x: clampCoord(p.x + step) }));
      playTickSound();
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setPos((p) => ({ ...p, y: clampCoord(p.y - step) }));
      playTickSound();
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      setPos((p) => ({ ...p, y: clampCoord(p.y + step) }));
      playTickSound();
    }
  };

  const handleSubmit = () => {
    if (submitted) return;
    const res = scoreOpticalAlignment(pos);
    setEvaluation(res);
    setSubmitted(true);
    playCommitSound(res.score);

    const feedbackSummary =
      '우측을 향한 정삼각형은 바운딩 박스 정중앙(0, 0)에 두면 면적이 집중된 왼쪽으로 쏠려 보입니다. 시각적 무게중심을 반영해 우측으로 약 +9.5px 보정해야 정중앙으로 지각됩니다.';

    onComplete({
      testId: 'alignment',
      score: res.score,
      maxScore: 20,
      accuracyLabel: `광학 중심 오차 ${res.distanceFromOptical.toFixed(1)}px`,
      feedbackSummary,
      completedAt: Date.now(),
    });
  };

  // Convert 320px normalized coordinate to percentage for responsive rendering
  const toPercent = (coord: number) => (coord / OPTICAL_ALIGNMENT_TARGET.frameSize) * 100;

  return (
    <div className="space-y-8">
      {/* Header & Instructions */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-[#DFDDD4]">
        <div>
          <div className="flex items-center gap-2.5 font-mono text-xs text-[#345BFF] font-semibold mb-2">
            <span>TEST 02</span>
            <span aria-hidden="true">·</span>
            <span>OPTICAL ALIGNMENT</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-[#171717] tracking-tight">
            “정중앙인데 왜 중앙처럼 안 보이지?”
          </h1>
        </div>
        <p className="text-xs sm:text-sm text-[#5C5A54] md:text-right max-w-[40ch]">
          사각형 프레임 안의 삼각형 아이콘을 드래그하여 눈으로 보기에 가장 안정적인 ‘시각적 정중앙’에 놓아주세요.
        </p>
      </div>

      {/* Main Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        {/* Left Interactive Frame Stage */}
        <div className="lg:col-span-8 flex flex-col">
          <div className="flex-1 min-h-[380px] sm:min-h-[440px] bg-[#EFECE6] border border-[#DFDDD4] flex flex-col items-center justify-center p-6 sm:p-10">
            {/* The Crisp Square Frame (Zero guide lines before submission!) */}
            <div
              ref={frameRef}
              tabIndex={0}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
              onKeyDown={handleKeyDown}
              role="application"
              aria-label="시각적 중앙 정렬 사각형 프레임. 드래그 또는 방향키로 도형을 이동하세요."
              className={`relative w-full max-w-[320px] aspect-square bg-[#FFFFFF] border-2 border-[#171717] select-none touch-none overflow-hidden focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#345BFF] ${
                submitted ? 'cursor-default' : 'cursor-grab active:cursor-grabbing'
              }`}
            >
              {/* Post-Submit Reveal Guides: Math Center vs Optical Center */}
              {submitted && (
                <>
                  {/* Mathematical Center (0, 0) Crosshairs in Dashed Neutral */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-x-0 top-1/2 border-t border-dashed border-[#9E9B90] pointer-events-none"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-y-0 left-1/2 border-l border-dashed border-[#9E9B90] pointer-events-none"
                  />

                  {/* Optical Reference Center Crosshair & Ghost Polygon in Cobalt Blue */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 pointer-events-none flex items-center justify-center"
                    style={{
                      transform: `translate(${toPercent(OPTICAL_ALIGNMENT_TARGET.opticalCenter.x)}%, ${toPercent(OPTICAL_ALIGNMENT_TARGET.opticalCenter.y)}%)`,
                    }}
                  >
                    <svg
                      viewBox="-48 -55 96 110"
                      className="w-[30%] h-[34.375%] overflow-visible"
                    >
                      <polygon
                        points="-48,-55 48,0 -48,55"
                        fill="rgba(52, 91, 255, 0.16)"
                        stroke="#345BFF"
                        strokeWidth="2"
                        strokeDasharray="4 3"
                      />
                      <line x1="-10" y1="0" x2="10" y2="0" stroke="#345BFF" strokeWidth="2" />
                      <line x1="0" y1="-10" x2="0" y2="10" stroke="#345BFF" strokeWidth="2" />
                    </svg>
                  </div>
                </>
              )}

              {/* User's Asymmetric Equilateral Play Polygon */}
              <div
                className="absolute inset-0 pointer-events-none flex items-center justify-center"
                style={{
                  transform: `translate(${toPercent(pos.x)}%, ${toPercent(pos.y)}%)`,
                }}
              >
                <svg
                  viewBox="-48 -55 96 110"
                  className="w-[30%] h-[34.375%] overflow-visible"
                >
                  {/* Show bounding box subtly after submit so user understands why math (0,0) looks off */}
                  {submitted && (
                    <rect
                      x="-48"
                      y="-55"
                      width="96"
                      height="110"
                      fill="none"
                      stroke="#171717"
                      strokeOpacity="0.25"
                      strokeWidth="1"
                      strokeDasharray="3 3"
                    />
                  )}
                  <polygon points="-48,-55 48,0 -48,55" fill="#171717" />
                </svg>
              </div>
            </div>

            {/* Bottom Legend */}
            <div className="w-full max-w-[320px] flex items-center justify-between text-xs text-[#5C5A54] mt-4">
              {submitted ? (
                <div className="flex flex-wrap items-center gap-3 font-mono text-[11px]">
                  <span className="text-[#171717]">■ 내 위치</span>
                  <span className="text-[#345BFF]">┼ 시각적 중심</span>
                  <span className="text-[#78756D]">┄ 수학적 중심</span>
                </div>
              ) : (
                <span>프레임 내부 드래그 · 방향키 1px 이동</span>
              )}
              {!submitted && (
                <button
                  type="button"
                  onClick={() => {
                    setPos(initialPos);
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

        {/* Right Control & Scoring Deck */}
        <div className="lg:col-span-4 flex flex-col justify-between bg-[#EFECE6] border border-[#DFDDD4] p-6 gap-6">
          <div className="space-y-5">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-bold text-[#171717]">미세 좌표 조정</h2>
              <span className="font-mono text-xs text-[#5C5A54] tabular-nums">320 × 320 FRAME</span>
            </div>

            <div className="p-4 bg-[#F7F6F2] border border-[#DFDDD4] space-y-4">
              <div>
                <div className="flex items-center justify-between text-xs mb-1">
                  <label htmlFor="align-x" className="font-semibold text-[#171717]">
                    수평 이동 (X축)
                  </label>
                  <span className="font-mono text-xs text-[#5C5A54] tabular-nums">
                    {pos.x > 0 ? '+' : ''}
                    {pos.x.toFixed(1)}px
                  </span>
                </div>
                <input
                  id="align-x"
                  type="range"
                  min={-96}
                  max={96}
                  step={0.5}
                  disabled={submitted}
                  value={pos.x}
                  onChange={(e) => setPos((p) => ({ ...p, x: parseFloat(e.target.value) }))}
                  className="w-full swiss-slider disabled:opacity-50"
                />
              </div>

              <div>
                <div className="flex items-center justify-between text-xs mb-1">
                  <label htmlFor="align-y" className="font-semibold text-[#171717]">
                    수직 이동 (Y축)
                  </label>
                  <span className="font-mono text-xs text-[#5C5A54] tabular-nums">
                    {pos.y > 0 ? '+' : ''}
                    {pos.y.toFixed(1)}px
                  </span>
                </div>
                <input
                  id="align-y"
                  type="range"
                  min={-96}
                  max={96}
                  step={0.5}
                  disabled={submitted}
                  value={pos.y}
                  onChange={(e) => setPos((p) => ({ ...p, y: parseFloat(e.target.value) }))}
                  className="w-full swiss-slider disabled:opacity-50"
                />
              </div>
            </div>

            <div className="text-xs text-[#5C5A54] leading-relaxed space-y-1.5">
              <p className="font-semibold text-[#171717]">디자인 노트</p>
              <p>
                재생(Play) 버튼 아이콘을 원이나 정사각형 컨테이너의 수학적 정중앙에 그대로 배치하면 왼쪽이 무겁게 치우쳐 보입니다.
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
              <span>완료 — 중심 정렬 채점하기</span>
            </button>
          ) : (
            evaluation && (
              <div className="space-y-4 border-t border-[#171717] pt-4">
                <div className="flex items-baseline justify-between">
                  <span className="font-mono text-xs text-[#5C5A54]">TEST 02 SCORE</span>
                  <span className="font-display text-3xl font-extrabold text-[#345BFF] tabular-nums">
                    {evaluation.score} <span className="text-base font-mono text-[#5C5A54]">/ 20점</span>
                  </span>
                </div>
                <div className="font-mono text-xs text-[#171717] space-y-1 tabular-nums">
                  <p>광학 중심과의 거리: {evaluation.distanceFromOptical.toFixed(1)}px</p>
                  <p className="text-[#5C5A54]">
                    내 좌표 ({pos.x > 0 ? '+' : ''}
                    {pos.x.toFixed(1)}, {pos.y > 0 ? '+' : ''}
                    {pos.y.toFixed(1)}) vs 기준 (+9.5, -1.5)
                  </p>
                </div>
                <p className="text-xs text-[#5C5A54] leading-relaxed">
                  삼각형의 면적 무게중심은 왼쪽 밑변에서 1/3 지점에 위치하므로, 바운딩 박스 중심보다 오른쪽으로 약 +9.5px 이동해야 시각적 평형을 이룹니다.
                </p>
                <button
                  type="button"
                  onClick={onNext}
                  className="w-full py-4 px-5 bg-[#345BFF] hover:bg-[#171717] text-white text-sm font-semibold transition-colors flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap shrink-0"
                >
                  <span>다음 테스트로 이동 (03/05)</span>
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
