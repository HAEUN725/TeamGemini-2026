import { useCallback, useEffect, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import { labSound } from '../utils/sound';

interface PreTestCountdownProps {
  testNumber: string;
  testTitle: string;
  subtitle: string;
  instruction: string;
  durationSec?: number;
  onComplete: () => void;
}

export function PreTestCountdown({
  testNumber,
  testTitle,
  subtitle,
  instruction,
  durationSec = 3,
  onComplete,
}: PreTestCountdownProps) {
  const [started, setStarted] = useState(false);
  const [count, setCount] = useState(durationSec);

  const handleStartCountdown = useCallback(() => {
    setStarted(true);
  }, []);

  // Keyboard Enter/Space to start when reading instructions
  useEffect(() => {
    if (started) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        handleStartCountdown();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [started, handleStartCountdown]);

  // Run 3-2-1 ready countdown only after the user explicitly clicks start
  useEffect(() => {
    if (!started) return;
    setCount(durationSec);
    labSound.tick(false);
    let current = durationSec;

    const interval = window.setInterval(() => {
      current -= 1;
      if (current <= 0) {
        window.clearInterval(interval);
        labSound.tick(true);
        onComplete();
      } else {
        labSound.tick(false);
        setCount(current);
      }
    }, 1000);

    return () => window.clearInterval(interval);
  }, [started, durationSec, onComplete]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
      className="w-full max-w-2xl mx-auto px-4 py-10 sm:py-16"
    >
      <div className="bg-white border border-[#0A0A0B] p-6 sm:p-10">
        <div className="flex items-center justify-between border-b border-[#E2E4E8] pb-4 mb-6">
          <span className="font-mono-tabular text-xs font-semibold tracking-wider text-[#1D4ED8]">
            TEST {testNumber}
          </span>
          <span className="font-mono-tabular text-xs text-[#525660]">
            20 PTS MAX
          </span>
        </div>

        <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0A0A0B] mb-2">
          {testTitle}
        </h2>
        <p className="text-base sm:text-lg font-semibold text-[#1D4ED8] mb-5">
          {subtitle}
        </p>

        <p className="text-sm sm:text-base text-[#3F434D] leading-relaxed mb-8">
          {instruction}
        </p>

        {!started ? (
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-6 border-t border-[#E2E4E8]">
            <span className="text-xs font-medium text-[#525660]">
              설명을 충분히 읽은 뒤 준비가 되면 시작하세요.
            </span>
            <button
              type="button"
              onClick={handleStartCountdown}
              className="inline-flex items-center justify-center gap-2 bg-[#1D4ED8] hover:bg-[#1E40AF] text-white font-bold text-sm px-7 py-3.5 transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <span>문제 시작하기</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        ) : (
          <div className="flex items-center justify-between pt-6 border-t border-[#E2E4E8]">
            <span className="text-xs font-semibold text-[#1D4ED8]">
              화면에 집중하세요 — 곧 문제가 표시됩니다
            </span>
            <div className="flex items-baseline gap-2">
              <span className="font-mono-tabular text-4xl sm:text-5xl font-extrabold text-[#0A0A0B]">
                {count}
              </span>
              <span className="font-mono-tabular text-xs text-[#525660]">SEC</span>
            </div>
          </div>
        )}
      </div>
    </motion.div>
  );
}
