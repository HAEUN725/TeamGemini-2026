import React, { useCallback, useEffect, useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { motion } from 'motion/react';
import { SpacingChallenge, TestResult } from '../types/game';
import { playCorrect, playSelect, playWrong } from '../utils/sound';

interface TestSpacingProps {
  challenge: SpacingChallenge;
  onComplete: (result: TestResult) => void;
}

function getResponsiveLayout() {
  if (typeof window === 'undefined') return { squareSize: 72, baseGap: 34 };
  if (window.innerWidth < 380) {
    // 4*42 + 2*20 + 26 = 234px (fits 320px viewports cleanly with exact 3~6px diff)
    return { squareSize: 42, baseGap: 20 };
  }
  if (window.innerWidth < 480) {
    return { squareSize: 48, baseGap: 24 };
  }
  if (window.innerWidth < 640) {
    return { squareSize: 56, baseGap: 28 };
  }
  return { squareSize: 72, baseGap: 34 };
}

export function TestSpacing({ challenge, onComplete }: TestSpacingProps) {
  const [layout, setLayout] = useState(getResponsiveLayout);
  const [selectedGap, setSelectedGap] = useState<number | null>(null);
  const [submitted, setSubmitted] = useState<{
    correct: boolean;
    score: number;
    result: TestResult;
  } | null>(null);

  useEffect(() => {
    const onResize = () => setLayout(getResponsiveLayout());
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const gaps = [0, 1, 2].map((idx) =>
    idx === challenge.oddGapIndex ? layout.baseGap + challenge.deltaPx : layout.baseGap
  );

  const handleSelect = useCallback(
    (gapIdx: number) => {
      if (submitted) return;
      playSelect();
      setSelectedGap(gapIdx);
    },
    [submitted]
  );

  const handleSubmit = useCallback(() => {
    if (selectedGap === null || submitted) return;
    const correct = selectedGap === challenge.oddGapIndex;
    const score = correct ? 20 : 0;
    if (correct) playCorrect();
    else playWrong();

    const diffText =
      challenge.deltaPx > 0
        ? `+${challenge.deltaPx}px 넓음`
        : `${challenge.deltaPx}px 좁음`;

    setSubmitted({
      correct,
      score,
      result: {
        id: 'spacing',
        label: '간격 감별',
        shortLabel: '간격',
        score,
        maxScore: 20,
        summaryMetric: correct ? `정답 (${diffText})` : `오답 (${diffText})`,
        passed: correct,
      },
    });
  }, [challenge.deltaPx, challenge.oddGapIndex, selectedGap, submitted]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (submitted) {
        if (e.key === 'Enter') {
          e.preventDefault();
          onComplete(submitted.result);
        }
        return;
      }

      if (e.key === '1') handleSelect(0);
      else if (e.key === '2') handleSelect(1);
      else if (e.key === '3') handleSelect(2);
      else if (e.key === 'Enter' && selectedGap !== null) {
        e.preventDefault();
        handleSubmit();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleSelect, handleSubmit, onComplete, selectedGap, submitted]);

  const diffDescription =
    challenge.deltaPx > 0
      ? `다른 간격보다 ${challenge.deltaPx}px 더 넓었어.`
      : `다른 간격보다 ${Math.abs(challenge.deltaPx)}px 더 좁았어.`;

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
      className="w-full max-w-2xl mx-auto px-4 sm:px-6 py-6 sm:py-10 flex flex-col items-center"
    >
      {/* Header */}
      <div className="text-center mb-6 sm:mb-8">
        <p className="font-mono text-xs font-bold text-[#6048FF] tracking-wider mb-2">
          TEST 03 · SPACING
        </p>
        <h2 className="text-2xl sm:text-3xl font-black text-[#17171B] tracking-tight text-balance">
          &ldquo;이 간격, 뭔가 이상하지 않아?&rdquo;
        </h2>
        <p className="mt-2 text-sm text-[#5F6170]">
          사각형 사이 세 곳의 간격 중 하나만 3~6px 넓거나 좁아. 이상한 간격을 눌러 봐.
        </p>
      </div>

      {/* Arena Card */}
      <div className="w-full bg-white border border-[#E5E5EB] rounded-2xl p-5 sm:p-8 shadow-sm flex flex-col items-center">
        {/* Horizontal 4-square strip with interactive gap zones */}
        <div className="w-full py-10 flex items-center justify-center bg-[#F8F9FC] border border-[#E5E5EB] rounded-xl overflow-hidden">
          <div className="inline-flex items-center">
            {[0, 1, 2, 3].map((squareIdx) => {
              const gapIdx = squareIdx; // Gap immediately to the right of squareIdx
              const gapWidth = gaps[gapIdx];
              const isSelected = selectedGap === gapIdx;
              const isOdd = challenge.oddGapIndex === gapIdx;

              return (
                <React.Fragment key={squareIdx}>
                  {/* Identical Square */}
                  <div
                    style={{
                      width: `${layout.squareSize}px`,
                      height: `${layout.squareSize}px`,
                    }}
                    className="bg-[#17171B] rounded-md shrink-0"
                  />

                  {/* Interactive Gap Zone between squares */}
                  {squareIdx < 3 && (
                    <button
                      type="button"
                      disabled={Boolean(submitted)}
                      onClick={() => handleSelect(gapIdx)}
                      aria-label={`간격 ${gapIdx + 1} 선택`}
                      aria-pressed={isSelected}
                      style={{
                        width: `${gapWidth}px`,
                        height: `${layout.squareSize + 44}px`,
                      }}
                      className={`relative shrink-0 flex flex-col items-center justify-center group transition-colors focus-visible:outline-2 focus-visible:outline-[#6048FF] ${
                        submitted
                          ? isOdd
                            ? 'bg-[#C9FF64]/45'
                            : isSelected
                              ? 'bg-[#FF5263]/20'
                              : 'bg-transparent'
                          : isSelected
                            ? 'bg-[#6048FF]/15'
                            : 'hover:bg-[#6048FF]/8'
                      }`}
                    >
                      {/* Top selection / reveal indicator */}
                      <span
                        className={`absolute top-0.5 font-mono text-[11px] font-bold tabular-nums whitespace-nowrap ${
                          submitted
                            ? isOdd
                              ? 'text-[#6048FF]'
                              : isSelected
                                ? 'text-[#FF5263]'
                                : 'text-[#5F6170]'
                            : isSelected
                              ? 'text-[#6048FF]'
                              : 'text-[#9A9DAC] group-hover:text-[#6048FF]'
                        }`}
                      >
                        {submitted ? `${gapWidth}px` : `${gapIdx + 1}`}
                      </span>

                      {/* Center dimension line when selected or revealed */}
                      {(isSelected || submitted) && (
                        <div
                          className={`w-full h-[2px] relative ${
                            submitted
                              ? isOdd
                                ? 'bg-[#6048FF]'
                                : isSelected
                                  ? 'bg-[#FF5263]'
                                  : 'bg-[#B8BAC8]'
                              : 'bg-[#6048FF]'
                          }`}
                        >
                          <span
                            className={`absolute left-0 -top-1 w-[2px] h-2.5 ${
                              submitted
                                ? isOdd
                                  ? 'bg-[#6048FF]'
                                  : isSelected
                                    ? 'bg-[#FF5263]'
                                    : 'bg-[#B8BAC8]'
                                : 'bg-[#6048FF]'
                            }`}
                          />
                          <span
                            className={`absolute right-0 -top-1 w-[2px] h-2.5 ${
                              submitted
                                ? isOdd
                                  ? 'bg-[#6048FF]'
                                  : isSelected
                                    ? 'bg-[#FF5263]'
                                    : 'bg-[#B8BAC8]'
                                : 'bg-[#6048FF]'
                            }`}
                          />
                        </div>
                      )}

                      {/* Bottom delta tag on reveal */}
                      {submitted && isOdd && (
                        <span className="absolute bottom-0.5 font-mono text-[10px] font-bold text-[#6048FF] tabular-nums whitespace-nowrap">
                          {challenge.deltaPx > 0 ? `+${challenge.deltaPx}` : challenge.deltaPx}px
                        </span>
                      )}
                    </button>
                  )}
                </React.Fragment>
              );
            })}
          </div>
        </div>

        {/* Mobile-friendly explicit gap selector buttons */}
        {!submitted && (
          <div className="mt-6 w-full flex flex-col items-center gap-3">
            <div className="grid grid-cols-3 gap-2.5 w-full max-w-sm">
              {[0, 1, 2].map((gapIdx) => (
                <button
                  key={gapIdx}
                  type="button"
                  onClick={() => handleSelect(gapIdx)}
                  className={`py-3 px-3 rounded-xl border-2 font-bold text-sm transition-colors whitespace-nowrap ${
                    selectedGap === gapIdx
                      ? 'border-[#6048FF] bg-[#6048FF] text-white'
                      : 'border-[#E5E5EB] bg-[#F8F9FC] text-[#17171B] hover:border-[#6048FF]'
                  }`}
                >
                  간격 {gapIdx + 1}
                </button>
              ))}
            </div>

            <button
              type="button"
              disabled={selectedGap === null}
              onClick={handleSubmit}
              className="mt-1 w-full sm:w-auto min-w-[200px] inline-flex items-center justify-center gap-2 bg-[#6048FF] hover:bg-[#4F36F5] disabled:bg-[#D8DAE6] disabled:text-[#8B8E9E] disabled:cursor-not-allowed text-white font-bold text-base px-8 py-3.5 rounded-xl transition-all whitespace-nowrap"
            >
              <Check className="w-4 h-4" />
              <span>정답 확인</span>
            </button>
          </div>
        )}

        {/* Reveal Panel */}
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
                  submitted.correct ? 'text-[#6048FF]' : 'text-[#FF5263]'
                }`}
              >
                +{submitted.score}점
              </span>
              <span className="font-mono text-sm text-[#5F6170] tabular-nums">/ 20점</span>
            </div>

            <p className="text-base font-bold text-[#17171B] mb-2">
              {submitted.correct
                ? `정확해! ${challenge.oddGapIndex + 1}번 간격이 ${diffDescription}`
                : `아깝다! 정답은 ${challenge.oddGapIndex + 1}번 간격. ${diffDescription}`}
            </p>

            <div className="flex items-center justify-center gap-3 font-mono text-xs text-[#5F6170] tabular-nums mb-5">
              <span>간격1: {gaps[0]}px</span>
              <span aria-hidden="true">·</span>
              <span>간격2: {gaps[1]}px</span>
              <span aria-hidden="true">·</span>
              <span>간격3: {gaps[2]}px</span>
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
