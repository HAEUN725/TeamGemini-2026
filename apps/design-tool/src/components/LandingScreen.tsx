import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { BoundingBox } from './BoundingBox';
import { Keycap } from './Keycap';

interface LandingScreenProps {
  onStart: () => void;
}

const DEMO_KEYS = [
  { key: 'Ctrl', color: '#0D99FF', coords: 'X: 042  Y: 120', action: 'MODIFIER_HOLD' },
  { key: 'Z', color: '#0D99FF', coords: 'X: 118  Y: 120', action: 'UNDO_HISTORY' },
  { key: 'P', color: '#A259FF', coords: 'X: 194  Y: 120', action: 'PEN_BEZIER' },
  { key: 'I', color: '#0ACF83', coords: 'X: 270  Y: 120', action: 'EYEDROPPER_HEX' },
];

export const LandingScreen: React.FC<LandingScreenProps> = ({ onStart }) => {
  const [activeKeyIndex, setActiveKeyIndex] = useState<number>(1);
  const [manualLock, setManualLock] = useState<boolean>(false);

  useEffect(() => {
    if (manualLock) return;
    const interval = window.setInterval(() => {
      setActiveKeyIndex((prev) => (prev + 1) % DEMO_KEYS.length);
    }, 1150);
    return () => window.clearInterval(interval);
  }, [manualLock]);

  const activeMeta = DEMO_KEYS[activeKeyIndex];

  const handleKeyTap = (idx: number) => {
    setManualLock(true);
    setActiveKeyIndex(idx);
    window.setTimeout(() => setManualLock(false), 2600);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
      className="w-full"
    >
      {/* Main Classic Inspector Dialog Window */}
      <div className="bg-[#FFFFFF] border border-[#E5E7EB] rounded-2xl shadow-[0_8px_30px_rgba(17,24,39,0.06)] overflow-hidden">
        {/* Window Titlebar */}
        <div className="flex items-center justify-between px-4 py-3 border-b border-[#E5E7EB] bg-[#F9FAFB]">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="w-2.5 h-2.5 rounded-full bg-[#FF5F56] border border-[#E0443E]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#FFBD2E] border border-[#DEA123]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#27C93F] border border-[#1AAB29]" />
          </div>
          <span className="font-mono text-[11px] font-semibold tracking-tight text-[#4B5563]">
            TOOL_IDENTITY_TEST v2.6
          </span>
          <span className="font-mono text-[10px] text-[#9CA3AF] tabular-nums">100%</span>
        </div>

        {/* Body Content */}
        <div className="p-6 sm:p-7">
          {/* Version Badge & Headline */}
          <div className="text-center">
            <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-md bg-[#EBF6FF] border border-[#BFDBFE] mb-4">
              <span className="font-mono text-[11px] font-semibold text-[#0D99FF] tracking-tight">
                TOOL_IDENTITY_TEST v2.6
              </span>
            </div>

            <h1 className="text-[26px] sm:text-[29px] font-extrabold tracking-tight text-[#111827] leading-[1.28] [text-wrap:balance]">
              내가 만약 디자인 툴·단축키로 태어난다면?
            </h1>

            <p className="mt-3 text-[14.5px] sm:text-[15px] text-[#4B5563] leading-[1.6] [text-wrap:balance]">
              MBTI보다 정확하게 내 본성을 해부하는
              <br className="hidden sm:inline" /> 작업 도구 스펙 시트 발급기
            </p>
          </div>

          {/* Interactive Floating Keycap Artboard Card */}
          <div className="mt-7 mb-7 pt-3 pb-4">
            <BoundingBox
              active
              frameName="Shortcut_Keycaps · Auto Layout"
              dimensionLabel="348 × 136"
              className="rounded-xl"
            >
              <div className="blueprint-grid-bg rounded-xl border border-[#E5E7EB] px-4 py-6 relative overflow-hidden">
                {/* Floating Cursor Pointer */}
                <motion.div
                  aria-hidden="true"
                  animate={{
                    x: activeKeyIndex * 66 + 18,
                    y: activeKeyIndex % 2 === 0 ? 4 : -2,
                  }}
                  transition={{ type: 'spring', stiffness: 260, damping: 24 }}
                  className="pointer-events-none absolute top-2 left-4 z-10 flex items-start gap-1"
                >
                  <svg width="14" height="16" viewBox="0 0 14 16" fill="none">
                    <path
                      d="M1 1L12.5 6.5L7.2 8.2L5 14L1 1Z"
                      fill="#0D99FF"
                      stroke="#FFFFFF"
                      strokeWidth="1.2"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <span
                    style={{ backgroundColor: activeMeta.color }}
                    className="mt-2.5 px-1.5 py-0.5 rounded-[3px] font-mono text-[9px] font-semibold text-[#FFFFFF] leading-none shadow-xs"
                  >
                    You
                  </span>
                </motion.div>

                {/* Animated 3D Shortcut Keycaps */}
                <div className="flex items-center justify-center gap-2.5 pt-4 pb-2">
                  {DEMO_KEYS.map((item, idx) => {
                    const isPressed = activeKeyIndex === idx;
                    return (
                      <motion.div
                        key={item.key}
                        animate={{ y: isPressed ? 2 : 0 }}
                        transition={{ type: 'spring', stiffness: 500, damping: 26 }}
                      >
                        <Keycap
                          label={item.key}
                          size="lg"
                          pressed={isPressed}
                          accent={isPressed}
                          accentColor={item.color}
                          interactive
                          onClick={() => handleKeyTap(idx)}
                        />
                      </motion.div>
                    );
                  })}
                </div>

                {/* Live Inspector Telemetry Readout */}
                <div className="mt-4 pt-2.5 border-t border-[#E5E7EB]/90 flex items-center justify-between font-mono text-[10.5px] text-[#6B7280] tabular-nums">
                  <span>{activeMeta.coords}</span>
                  <span
                    style={{ color: activeMeta.color }}
                    className="font-semibold tracking-tight"
                  >
                    {activeMeta.action}
                  </span>
                </div>
              </div>
            </BoundingBox>
          </div>

          {/* Primary CTA with Figma Selection Hover Frame */}
          <BoundingBox showOnHover dimensionLabel="START_SCAN" className="rounded-xl">
            <button
              type="button"
              onClick={onStart}
              className="w-full min-h-[52px] px-6 py-3.5 rounded-xl bg-[#111827] hover:bg-[#0D99FF] active:scale-[0.99] text-[#FFFFFF] font-semibold text-[15.5px] flex items-center justify-center gap-2 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0D99FF]"
            >
              <span>내 스펙 시트 발급받기</span>
              <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </button>
          </BoundingBox>

          {/* Clean Unboxed Metadata */}
          <div className="mt-5 flex items-center justify-center gap-2 text-[12px] text-[#6B7280] font-medium">
            <span className="font-mono tabular-nums">8 Questions</span>
            <span aria-hidden="true">·</span>
            <span>약 1분 소요</span>
            <span aria-hidden="true">·</span>
            <span>8종 스펙 시트 발급</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
};
