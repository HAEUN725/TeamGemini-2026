import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { ARCHETYPE_ORDER, FONT_ARCHETYPES } from '../data/fontArchetypes';

interface AnalyzingScreenProps {
  onComplete: () => void;
}

const CALIBRATION_STEPS = [
  '자간 거리 및 행간 밀도 측정 중...',
  '감정 웨이트 및 꺾임 각도 감정 중...',
  '내 영혼의 서체 견본집 조판 완료 중...',
];

export function AnalyzingScreen({ onComplete }: AnalyzingScreenProps) {
  const [glyphIndex, setGlyphIndex] = useState(0);
  const [stepIndex, setStepIndex] = useState(0);

  useEffect(() => {
    const glyphTimer = window.setInterval(() => {
      setGlyphIndex((prev) => (prev + 1) % ARCHETYPE_ORDER.length);
    }, 220);

    const stepTimer1 = window.setTimeout(() => setStepIndex(1), 720);
    const stepTimer2 = window.setTimeout(() => setStepIndex(2), 1450);
    const doneTimer = window.setTimeout(() => {
      onComplete();
    }, 2250);

    return () => {
      window.clearInterval(glyphTimer);
      window.clearTimeout(stepTimer1);
      window.clearTimeout(stepTimer2);
      window.clearTimeout(doneTimer);
    };
  }, [onComplete]);

  const activeArchetype = FONT_ARCHETYPES[ARCHETYPE_ORDER[glyphIndex]];

  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      className="py-10 flex flex-col items-center text-center"
      aria-live="polite"
    >
      <span className="font-mono text-[11px] tracking-[0.12em] text-[#FF3B30] font-semibold mb-3">
        ANALYZING KERNING &amp; CHARACTER WEIGHT
      </span>

      <h2 className="text-[20px] font-bold tracking-[-0.02em] text-[#111111] mb-7">
        {CALIBRATION_STEPS[stepIndex]}
      </h2>

      {/* Morphing Glyph Calibration Stage */}
      <div className="relative w-full border border-[#111111] specimen-paper-grid py-12 px-4 mb-6 overflow-hidden">
        {/* Animated Red Baseline */}
        <motion.div
          aria-hidden="true"
          animate={{ opacity: [0.4, 0.95, 0.4] }}
          transition={{ duration: 0.9, repeat: Infinity }}
          className="pointer-events-none absolute inset-x-0 bottom-[28%] border-t border-[#FF3B30]"
        />

        {/* Animated Blue Cap-Height Line */}
        <motion.div
          aria-hidden="true"
          animate={{ opacity: [0.3, 0.85, 0.3] }}
          transition={{ duration: 0.9, repeat: Infinity, delay: 0.2 }}
          className="pointer-events-none absolute inset-x-0 top-[28%] border-t border-dashed border-[#0055FF]"
        />

        {/* Scanning Vertical Caliper Line */}
        <motion.div
          aria-hidden="true"
          animate={{ x: ['-45%', '45%', '-45%'] }}
          transition={{ duration: 1.8, ease: 'easeInOut', repeat: Infinity }}
          className="pointer-events-none absolute inset-y-0 left-1/2 w-[1px] bg-[#0055FF]/60"
        />

        <div className="relative z-10 min-h-[74px] flex items-center justify-center">
          <span
            className={`${activeArchetype.fontClass} text-[46px] sm:text-[52px] leading-none text-[#111111] select-none`}
          >
            Aa 가나다
          </span>
        </div>

        {/* Shifting Metric Readout */}
        <div className="mt-6 flex items-center justify-center gap-3 font-mono text-[10px] text-[#5A5852] tabular-nums">
          <span>NO.{activeArchetype.specimenNo}</span>
          <span aria-hidden="true">·</span>
          <span>{activeArchetype.specimenSpecs.weight}</span>
          <span aria-hidden="true">·</span>
          <span>TRK {activeArchetype.specimenSpecs.tracking}</span>
        </div>
      </div>

      {/* Smooth Calibration Progress Bar */}
      <div className="w-full h-[3px] bg-[#E2E0D8] overflow-hidden">
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 2.15, ease: [0.22, 1, 0.36, 1] }}
          className="h-full bg-[#111111] origin-left"
        />
      </div>
    </motion.section>
  );
}
