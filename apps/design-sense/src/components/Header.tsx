import { motion, useReducedMotion } from 'motion/react';
import { AppView } from '../types/game';
import { TEST_CATALOG } from '../utils/scoring';

interface HeaderProps {
  view: AppView;
  currentTestIndex: number;
  completedCount: number;
  onGoHome: () => void;
  onStartTest: () => void;
}

export default function Header({
  view,
  currentTestIndex,
  onGoHome,
  onStartTest,
}: HeaderProps) {
  const prefersReducedMotion = useReducedMotion();
  const activeStage = currentTestIndex + 1;
  const progressRatio = Math.min(1, Math.max(0, activeStage / TEST_CATALOG.length));

  return (
    <div className="sticky top-0 z-40 bg-[#F7F6F2]/95 border-b border-[#DFDDD4]">
      <header className="max-w-[1360px] mx-auto flex items-center justify-between gap-8 px-5 sm:px-8 h-14">
        {/* Zone 1: Single text element wordmark */}
        <button
          type="button"
          onClick={onGoHome}
          className="font-display text-sm sm:text-base font-extrabold tracking-tight text-[#171717] hover:text-[#345BFF] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#345BFF]"
        >
          DESIGN SENSE TEST
        </button>

        {/* Zone 2: 5 concise single-line text links / stage indicators */}
        {view === 'LANDING' ? (
          <nav
            aria-label="테스트 구성 안내"
            className="hidden lg:flex items-center gap-6 text-xs font-medium text-[#5C5A54]"
          >
            <a
              href="#exp-01"
              className="hover:text-[#171717] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              01 Kerning
            </a>
            <a
              href="#exp-02"
              className="hover:text-[#171717] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              02 Alignment
            </a>
            <a
              href="#exp-03"
              className="hover:text-[#171717] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              03 Balance
            </a>
            <a
              href="#exp-04"
              className="hover:text-[#171717] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              04 Color
            </a>
            <a
              href="#exp-05"
              className="hover:text-[#171717] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              05 Hierarchy
            </a>
          </nav>
        ) : view === 'PLAYING' ? (
          <div
            aria-live="polite"
            className="flex items-center gap-3 font-mono text-xs font-medium text-[#171717] tabular-nums whitespace-nowrap shrink-0"
          >
            <span className="text-[#345BFF] font-semibold">
              TEST {String(activeStage).padStart(2, '0')} / 05
            </span>
            <span aria-hidden="true" className="hidden sm:inline text-[#9E9B90]">
              ·
            </span>
            <span className="hidden sm:inline text-[#5C5A54]">
              {TEST_CATALOG[currentTestIndex]?.titleEn}
            </span>
          </div>
        ) : (
          <div className="hidden sm:flex items-center gap-2 font-mono text-xs text-[#5C5A54] tabular-nums whitespace-nowrap shrink-0">
            <span>COMPLETED 05 / 05</span>
          </div>
        )}

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center shrink-0">
          {view === 'LANDING' ? (
            <button
              type="button"
              onClick={onStartTest}
              className="px-4 py-2 text-xs font-semibold text-white bg-[#171717] hover:bg-[#345BFF] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#345BFF]"
            >
              테스트 시작하기
            </button>
          ) : (
            <button
              type="button"
              onClick={onGoHome}
              className="px-3.5 py-1.5 text-xs font-medium text-[#171717] border border-[#171717]/25 hover:border-[#171717] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#345BFF]"
            >
              처음으로
            </button>
          )}
        </div>
      </header>

      {/* Smooth Compositor-Only Progress Hairline during Active Test */}
      {view === 'PLAYING' && (
        <div className="w-full h-[3px] bg-[#E6E3DA] overflow-hidden">
          <motion.div
            className="h-full w-full bg-[#345BFF] origin-left"
            initial={false}
            animate={{ scaleX: progressRatio }}
            transition={
              prefersReducedMotion
                ? { duration: 0 }
                : { duration: 0.45, ease: [0.16, 1, 0.3, 1] }
            }
          />
        </div>
      )}
    </div>
  );
}
