import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  Check,
  Move,
} from 'lucide-react';
import { motion } from 'motion/react';
import { AlignmentChallenge, TestResult } from '../types/game';
import { getAlignmentFeedback, scoreAlignment } from '../utils/challenges';
import { playCorrect, playPartial, playTick, playWrong } from '../utils/sound';

interface TestAlignmentProps {
  challenge: AlignmentChallenge;
  onComplete: (result: TestResult) => void;
}

const CIRCLE_SIZE = 44; // Even integer px so center is crisp

function getBoxSizeForViewport(): number {
  if (typeof window === 'undefined') return 300;
  return window.innerWidth < 380 ? 260 : 300;
}

export function TestAlignment({ challenge, onComplete }: TestAlignmentProps) {
  const [boxSize, setBoxSize] = useState<number>(getBoxSizeForViewport);
  const [offset, setOffset] = useState<{ x: number; y: number }>({
    x: challenge.initialOffsetX,
    y: challenge.initialOffsetY,
  });
  const [isDragging, setIsDragging] = useState(false);
  const [submitted, setSubmitted] = useState<{
    dx: number;
    dy: number;
    distance: number;
    score: number;
    feedback: string;
    result: TestResult;
  } | null>(null);

  const containerRef = useRef<HTMLDivElement | null>(null);
  const circleRef = useRef<HTMLDivElement | null>(null);
  const dragStartRef = useRef<{
    pointerX: number;
    pointerY: number;
    startOffsetX: number;
    startOffsetY: number;
  } | null>(null);

  useEffect(() => {
    const handleResize = () => setBoxSize(getBoxSizeForViewport());
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const maxOffset = Math.floor(boxSize / 2 - CIRCLE_SIZE / 2 - 4);

  const clampOffset = useCallback(
    (x: number, y: number) => ({
      x: Math.round(Math.max(-maxOffset, Math.min(maxOffset, x))),
      y: Math.round(Math.max(-maxOffset, Math.min(maxOffset, y))),
    }),
    [maxOffset]
  );

  const nudge = useCallback(
    (dx: number, dy: number) => {
      if (submitted) return;
      playTick();
      setOffset((prev) => clampOffset(prev.x + dx, prev.y + dy));
    },
    [clampOffset, submitted]
  );

  const handleSubmit = useCallback(() => {
    if (submitted) return;

    // Measure actual rendered screen coordinates (no CSS transform scaling distortion)
    let dx = offset.x;
    let dy = offset.y;

    if (containerRef.current && circleRef.current) {
      const boxRect = containerRef.current.getBoundingClientRect();
      const circleRect = circleRef.current.getBoundingClientRect();
      const boxCenterX = boxRect.left + boxRect.width / 2;
      const boxCenterY = boxRect.top + boxRect.height / 2;
      const circleCenterX = circleRect.left + circleRect.width / 2;
      const circleCenterY = circleRect.top + circleRect.height / 2;
      dx = circleCenterX - boxCenterX;
      dy = circleCenterY - boxCenterY;
    }

    const distance = Math.hypot(dx, dy);
    const score = scoreAlignment(distance);
    const feedback = getAlignmentFeedback(distance);

    if (score >= 16) playCorrect();
    else if (score >= 6) playPartial();
    else playWrong();

    const result: TestResult = {
      id: 'alignment',
      label: '중앙 정렬',
      shortLabel: '정렬',
      score,
      maxScore: 20,
      summaryMetric: `오차 ${distance.toFixed(1)}px`,
      passed: score >= 12,
    };

    setSubmitted({
      dx,
      dy,
      distance,
      score,
      feedback,
      result,
    });
  }, [offset.x, offset.y, submitted]);

  // Keyboard precision support
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (submitted) {
        if (e.key === 'Enter') {
          e.preventDefault();
          onComplete(submitted.result);
        }
        return;
      }

      const step = e.shiftKey ? 5 : 1;
      if (e.key === 'ArrowUp') {
        e.preventDefault();
        nudge(0, -step);
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        nudge(0, step);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        nudge(-step, 0);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        nudge(step, 0);
      } else if (e.key === 'Enter') {
        e.preventDefault();
        handleSubmit();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleSubmit, nudge, onComplete, submitted]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (submitted) return;
    e.preventDefault();
    e.currentTarget.setPointerCapture(e.pointerId);
    setIsDragging(true);
    dragStartRef.current = {
      pointerX: e.clientX,
      pointerY: e.clientY,
      startOffsetX: offset.x,
      startOffsetY: offset.y,
    };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging || !dragStartRef.current || submitted) return;
    const deltaX = e.clientX - dragStartRef.current.pointerX;
    const deltaY = e.clientY - dragStartRef.current.pointerY;
    setOffset(
      clampOffset(
        dragStartRef.current.startOffsetX + deltaX,
        dragStartRef.current.startOffsetY + deltaY
      )
    );
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    setIsDragging(false);
    dragStartRef.current = null;
  };

  const centerCoord = boxSize / 2;
  const circleLeft = Math.round(centerCoord + offset.x - CIRCLE_SIZE / 2);
  const circleTop = Math.round(centerCoord + offset.y - CIRCLE_SIZE / 2);

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
      className="w-full max-w-2xl mx-auto px-4 sm:px-6 py-6 sm:py-10 flex flex-col items-center"
    >
      {/* Question Header */}
      <div className="text-center mb-6 sm:mb-8">
        <p className="font-mono text-xs font-bold text-[#6048FF] tracking-wider mb-2">
          TEST 01 · ALIGNMENT
        </p>
        <h2 className="text-2xl sm:text-3xl font-black text-[#17171B] tracking-tight text-balance">
          &ldquo;이거 진짜 중앙 맞아?&rdquo;
        </h2>
        <p className="mt-2 text-sm text-[#5F6170]">
          작은 원을 드래그하거나 방향 버튼으로 정사각형의 정확한 중앙에 맞춰 봐.
        </p>
      </div>

      {/* Interactive Square Arena Card */}
      <div className="w-full bg-white border border-[#E5E5EB] rounded-2xl p-5 sm:p-8 shadow-sm flex flex-col items-center">
        {/* Square Box — strict integer CSS pixels, no transform scale */}
        <div
          ref={containerRef}
          style={{ width: `${boxSize}px`, height: `${boxSize}px` }}
          className="relative bg-[#F8F9FC] border-2 border-[#17171B] rounded-lg select-none touch-none overflow-hidden"
        >
          {/* Revealed Ground Truth Overlay (ONLY after submit) */}
          {submitted && (
            <svg
              width={boxSize}
              height={boxSize}
              viewBox={`0 0 ${boxSize} ${boxSize}`}
              className="absolute inset-0 pointer-events-none"
            >
              {/* True center axes */}
              <line
                x1={centerCoord}
                y1={0}
                x2={centerCoord}
                y2={boxSize}
                stroke="#6048FF"
                strokeWidth="1"
                strokeDasharray="4 4"
                opacity="0.7"
              />
              <line
                x1={0}
                y1={centerCoord}
                x2={boxSize}
                y2={centerCoord}
                stroke="#6048FF"
                strokeWidth="1"
                strokeDasharray="4 4"
                opacity="0.7"
              />
              {/* True center target ghost circle */}
              <circle
                cx={centerCoord}
                cy={centerCoord}
                r={CIRCLE_SIZE / 2}
                fill="rgba(201, 255, 100, 0.35)"
                stroke="#6048FF"
                strokeWidth="2"
                strokeDasharray="3 3"
              />
              {/* Error vector line */}
              <line
                x1={centerCoord}
                y1={centerCoord}
                x2={centerCoord + offset.x}
                y2={centerCoord + offset.y}
                stroke={submitted.score >= 16 ? '#6048FF' : '#FF5263'}
                strokeWidth="2"
              />
              {/* True center dot */}
              <circle cx={centerCoord} cy={centerCoord} r="3" fill="#6048FF" />
            </svg>
          )}

          {/* Movable Circular Object */}
          <div
            ref={circleRef}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            style={{
              width: `${CIRCLE_SIZE}px`,
              height: `${CIRCLE_SIZE}px`,
              left: `${circleLeft}px`,
              top: `${circleTop}px`,
            }}
            role="slider"
            aria-label="중앙 정렬 원형 오브젝트"
            aria-valuetext={submitted ? `중앙 오차 ${submitted.distance.toFixed(1)}픽셀` : '이동 가능'}
            tabIndex={submitted ? -1 : 0}
            className={`absolute rounded-full flex items-center justify-center transition-colors ${
              submitted
                ? 'bg-[#17171B]/85 cursor-default'
                : isDragging
                  ? 'bg-[#6048FF] cursor-grabbing shadow-[0_6px_18px_rgba(96,72,255,0.35)]'
                  : 'bg-[#17171B] hover:bg-[#6048FF] cursor-grab'
            }`}
          >
            {submitted ? (
              <span className="w-1.5 h-1.5 rounded-full bg-[#C9FF64]" />
            ) : (
              <Move className="w-4 h-4 text-white/75 pointer-events-none" />
            )}
          </div>
        </div>

        {/* Precision 1px D-pad Controls (Hidden after submission) */}
        {!submitted && (
          <div className="mt-6 flex flex-col items-center gap-3 w-full">
            <div className="flex items-center gap-2 text-xs text-[#5F6170]">
              <span>1px 미세 조정</span>
              <span aria-hidden="true">·</span>
              <span className="hidden sm:inline">키보드 방향키 지원</span>
              <span className="sm:hidden">드래그 또는 버튼</span>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => nudge(-1, 0)}
                aria-label="왼쪽으로 1픽셀 이동"
                className="w-12 h-11 rounded-xl border border-[#E5E5EB] bg-[#F8F9FC] hover:bg-white hover:border-[#6048FF] active:bg-[#6048FF] active:text-white flex items-center justify-center text-[#17171B] transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => nudge(0, -1)}
                aria-label="위로 1픽셀 이동"
                className="w-12 h-11 rounded-xl border border-[#E5E5EB] bg-[#F8F9FC] hover:bg-white hover:border-[#6048FF] active:bg-[#6048FF] active:text-white flex items-center justify-center text-[#17171B] transition-colors"
              >
                <ArrowUp className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => nudge(0, 1)}
                aria-label="아래로 1픽셀 이동"
                className="w-12 h-11 rounded-xl border border-[#E5E5EB] bg-[#F8F9FC] hover:bg-white hover:border-[#6048FF] active:bg-[#6048FF] active:text-white flex items-center justify-center text-[#17171B] transition-colors"
              >
                <ArrowDown className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => nudge(1, 0)}
                aria-label="오른쪽으로 1픽셀 이동"
                className="w-12 h-11 rounded-xl border border-[#E5E5EB] bg-[#F8F9FC] hover:bg-white hover:border-[#6048FF] active:bg-[#6048FF] active:text-white flex items-center justify-center text-[#17171B] transition-colors"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <button
              type="button"
              onClick={handleSubmit}
              className="mt-3 w-full sm:w-auto min-w-[200px] inline-flex items-center justify-center gap-2 bg-[#6048FF] hover:bg-[#4F36F5] active:scale-[0.98] text-white font-bold text-base px-8 py-3.5 rounded-xl transition-all whitespace-nowrap"
            >
              <Check className="w-4 h-4" />
              <span>정렬 완료</span>
            </button>
          </div>
        )}

        {/* Result Reveal Panel */}
        {submitted && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2 }}
            className="mt-6 w-full pt-5 border-t border-[#E5E5EB] flex flex-col items-center text-center"
          >
            <div className="flex items-baseline gap-2 mb-1">
              <span
                className={`font-mono text-2xl sm:text-3xl font-bold tabular-nums ${
                  submitted.score >= 16
                    ? 'text-[#6048FF]'
                    : submitted.score > 0
                      ? 'text-[#17171B]'
                      : 'text-[#FF5263]'
                }`}
              >
                +{submitted.score}점
              </span>
              <span className="font-mono text-sm text-[#5F6170] tabular-nums">/ 20점</span>
            </div>

            <p className="text-base font-bold text-[#17171B] mb-2">
              {submitted.feedback}
            </p>

            <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 font-mono text-xs text-[#5F6170] tabular-nums mb-5">
              <span>직선 오차 {submitted.distance.toFixed(1)}px</span>
              <span aria-hidden="true">·</span>
              <span>X {submitted.dx >= 0 ? `+${submitted.dx.toFixed(1)}` : submitted.dx.toFixed(1)}px</span>
              <span aria-hidden="true">·</span>
              <span>Y {submitted.dy >= 0 ? `+${submitted.dy.toFixed(1)}` : submitted.dy.toFixed(1)}px</span>
            </div>

            <button
              type="button"
              onClick={() => onComplete(submitted.result)}
              className="w-full sm:w-auto min-w-[200px] inline-flex items-center justify-center gap-2 bg-[#17171B] hover:bg-[#6048FF] text-white font-bold text-base px-8 py-3.5 rounded-xl transition-colors whitespace-nowrap"
            >
              <span>다음 문제</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </motion.div>
        )}
      </div>
    </motion.div>
  );
}
