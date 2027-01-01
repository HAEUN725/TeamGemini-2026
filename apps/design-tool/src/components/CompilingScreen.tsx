import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';

interface CompilingScreenProps {
  onComplete: () => void;
}

const COMPILE_STEPS = [
  { threshold: 0, text: '레이어 히스토리 및 작업 습관 파싱 중...' },
  { threshold: 28, text: '베지어 곡선 집착도 & 눈치 지수 연산 중...' },
  { threshold: 62, text: '환상의 단축키 궁합 & 충돌 오류 매핑 중...' },
  { threshold: 88, text: '최종 Tool Spec Sheet 벡터 렌더링 완료' },
];

const CURSOR_WAYPOINTS = [
  { x: 34, y: 26, boxW: 112, boxH: 52 },
  { x: 178, y: 40, boxW: 164, boxH: 64 },
  { x: 110, y: 84, boxW: 196, boxH: 76 },
  { x: 214, y: 74, boxW: 212, boxH: 82 },
];

export const CompilingScreen: React.FC<CompilingScreenProps> = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [waypointIndex, setWaypointIndex] = useState(0);

  useEffect(() => {
    const startTime = Date.now();
    const duration = 2150;

    const timer = window.setInterval(() => {
      const elapsed = Date.now() - startTime;
      const ratio = Math.min(elapsed / duration, 1);
      // Ease out cubic for natural compiling feel
      const eased = 1 - Math.pow(1 - ratio, 2.4);
      const nextValue = Math.round(eased * 100);
      setProgress(nextValue);

      if (ratio >= 1) {
        window.clearInterval(timer);
        window.setTimeout(onComplete, 260);
      }
    }, 30);

    const cursorTimer = window.setInterval(() => {
      setWaypointIndex((prev) => (prev + 1) % CURSOR_WAYPOINTS.length);
    }, 520);

    return () => {
      window.clearInterval(timer);
      window.clearInterval(cursorTimer);
    };
  }, [onComplete]);

  const currentMessage =
    [...COMPILE_STEPS].reverse().find((step) => progress >= step.threshold)?.text ??
    COMPILE_STEPS[0].text;

  const wp = CURSOR_WAYPOINTS[waypointIndex];

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.98 }}
      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
      className="w-full"
    >
      <div className="bg-[#FFFFFF] border border-[#E5E7EB] rounded-2xl shadow-[0_8px_30px_rgba(17,24,39,0.06)] overflow-hidden">
        {/* Top Window Bar */}
        <div className="flex items-center justify-between px-4 py-3 border-b border-[#E5E7EB] bg-[#F9FAFB]">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="w-2.5 h-2.5 rounded-full bg-[#FF5F56]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#FFBD2E]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#27C93F]" />
          </div>
          <span className="font-mono text-[11px] font-semibold text-[#4B5563]">
            SPEC_COMPILER.EXE
          </span>
          <span className="font-mono text-[11px] font-semibold text-[#0D99FF] tabular-nums">
            {progress}%
          </span>
        </div>

        <div className="p-6">
          {/* Animated Figma Mini Canvas Viewport */}
          <div className="blueprint-grid-bg relative h-[156px] rounded-xl border border-[#E5E7EB] overflow-hidden mb-5">
            {/* Alignment Red/Blue Guide Lines */}
            <div
              aria-hidden="true"
              className="absolute inset-x-0 top-1/2 border-t border-dashed border-[#FF5C00]/45"
            />
            <div
              aria-hidden="true"
              className="absolute inset-y-0 left-1/2 border-l border-dashed border-[#0D99FF]/45"
            />

            {/* Dynamic Resizing Selection Bounding Box */}
            <motion.div
              animate={{ width: wp.boxW, height: wp.boxH }}
              transition={{ type: 'spring', stiffness: 220, damping: 24 }}
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-[#0D99FF]/10 border-[1.5px] border-[#0D99FF]"
            >
              <span className="absolute -top-1 -left-1 w-2 h-2 bg-[#FFFFFF] border-[1.5px] border-[#0D99FF]" />
              <span className="absolute -top-1 -right-1 w-2 h-2 bg-[#FFFFFF] border-[1.5px] border-[#0D99FF]" />
              <span className="absolute -bottom-1 -left-1 w-2 h-2 bg-[#FFFFFF] border-[1.5px] border-[#0D99FF]" />
              <span className="absolute -bottom-1 -right-1 w-2 h-2 bg-[#FFFFFF] border-[1.5px] border-[#0D99FF]" />

              <div className="w-full h-full flex items-center justify-center">
                <span className="font-mono text-[10px] font-semibold text-[#0D99FF] tabular-nums">
                  {wp.boxW} × {wp.boxH}
                </span>
              </div>
            </motion.div>

            {/* Realistic Animated UI Cursor */}
            <motion.div
              animate={{ x: wp.x, y: wp.y }}
              transition={{ type: 'spring', stiffness: 190, damping: 22 }}
              className="absolute top-0 left-0 z-10 flex items-start gap-1 pointer-events-none"
            >
              <svg width="16" height="18" viewBox="0 0 14 16" fill="none">
                <path
                  d="M1 1L12.5 6.5L7.2 8.2L5 14L1 1Z"
                  fill="#111827"
                  stroke="#FFFFFF"
                  strokeWidth="1.2"
                  strokeLinejoin="round"
                />
              </svg>
              <span className="mt-3 px-1.5 py-0.5 rounded-[3px] bg-[#A259FF] text-[#FFFFFF] font-mono text-[9.5px] font-semibold leading-none shadow-xs">
                Spec_Bot
              </span>
            </motion.div>
          </div>

          {/* Title & Progress Bar */}
          <div className="flex items-center justify-between mb-2">
            <h2 className="font-mono text-[13.5px] font-bold text-[#111827] tracking-tight">
              Compiling Tool Spec Sheet...
            </h2>
            <span className="font-mono text-[12px] font-semibold text-[#0D99FF] tabular-nums">
              {progress}%
            </span>
          </div>

          <div className="h-2.5 w-full bg-[#F3F4F6] border border-[#E5E7EB] rounded-full overflow-hidden p-0.5">
            <div
              style={{ width: `${progress}%` }}
              className="h-full bg-[#0D99FF] rounded-full transition-[width] duration-75"
            />
          </div>

          <p className="mt-3 text-[13px] text-[#4B5563] font-medium min-h-[20px]">
            {currentMessage}
          </p>
        </div>
      </div>
    </motion.div>
  );
};
