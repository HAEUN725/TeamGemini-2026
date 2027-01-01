import { useCallback, useEffect, useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { motion } from 'motion/react';
import { StrokeChallenge, TestResult } from '../types/game';
import { playCorrect, playSelect, playWrong } from '../utils/sound';

interface TestStrokeProps {
  challenge: StrokeChallenge;
  onComplete: (result: TestResult) => void;
}

export function TestStroke({ challenge, onComplete }: TestStrokeProps) {
  const [selectedLine, setSelectedLine] = useState<number | null>(null);
  const [submitted, setSubmitted] = useState<{
    correct: boolean;
    score: number;
    result: TestResult;
  } | null>(null);

  const thicknesses = [0, 1, 2, 3, 4].map((idx) =>
    idx === challenge.oddLineIndex
      ? challenge.baseThickness + challenge.deltaPx
      : challenge.baseThickness
  );

  const handleSelect = useCallback(
    (idx: number) => {
      if (submitted) return;
      playSelect();
      setSelectedLine(idx);
    },
    [submitted]
  );

  const handleSubmit = useCallback(() => {
    if (selectedLine === null || submitted) return;
    const correct = selectedLine === challenge.oddLineIndex;
    const score = correct ? 20 : 0;
    if (correct) playCorrect();
    else playWrong();

    const oddThickness = challenge.baseThickness + challenge.deltaPx;
    const diffLabel =
      challenge.deltaPx > 0
        ? `+${challenge.deltaPx}px (${oddThickness}px)`
        : `${challenge.deltaPx}px (${oddThickness}px)`;

    setSubmitted({
      correct,
      score,
      result: {
        id: 'stroke',
        label: '선 두께 감별',
        shortLabel: '선 두께',
        score,
        maxScore: 20,
        summaryMetric: correct ? `정답 ${diffLabel}` : `오답 ${diffLabel}`,
        passed: correct,
      },
    });
  }, [challenge.baseThickness, challenge.deltaPx, challenge.oddLineIndex, selectedLine, submitted]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (submitted) {
        if (e.key === 'Enter') {
          e.preventDefault();
          onComplete(submitted.result);
        }
        return;
      }

      if (['1', '2', '3', '4', '5'].includes(e.key)) {
        handleSelect(Number(e.key) - 1);
      } else if (e.key === 'Enter' && selectedLine !== null) {
        e.preventDefault();
        handleSubmit();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleSelect, handleSubmit, onComplete, selectedLine, submitted]);

  const oddThickness = challenge.baseThickness + challenge.deltaPx;
  const diffText =
    challenge.deltaPx > 0
      ? `기본 6px보다 ${challenge.deltaPx}px 더 두꺼웠어 (${oddThickness}px).`
      : `기본 6px보다 ${Math.abs(challenge.deltaPx)}px 더 얇았어 (${oddThickness}px).`;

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
          TEST 04 · STROKE
        </p>
        <h2 className="text-2xl sm:text-3xl font-black text-[#17171B] tracking-tight text-balance">
          &ldquo;선 하나가 다른데 찾을 수 있어?&rdquo;
        </h2>
        <p className="mt-2 text-sm text-[#5F6170]">
          5개의 선 중 단 하나만 1~2px 더 두껍거나 얇아. 다른 선을 선택해 봐.
        </p>
      </div>

      {/* Arena Card */}
      <div className="w-full bg-white border border-[#E5E5EB] rounded-2xl p-5 sm:p-8 shadow-sm flex flex-col items-center">
        <div className="w-full flex flex-col gap-2.5">
          {thicknesses.map((thickness, idx) => {
            const isSelected = selectedLine === idx;
            const isOdd = idx === challenge.oddLineIndex;

            let rowStyle = 'border-[#E5E5EB] bg-[#F8F9FC] hover:border-[#6048FF]/50';
            let lineColor = '#17171B';

            if (!submitted && isSelected) {
              rowStyle = 'border-[#6048FF] bg-[#6048FF]/[0.05]';
              lineColor = '#6048FF';
            } else if (submitted && isOdd) {
              rowStyle = 'border-[#6048FF] bg-[#C9FF64]/25';
              lineColor = '#6048FF';
            } else if (submitted && isSelected && !isOdd) {
              rowStyle = 'border-[#FF5263] bg-[#FF5263]/[0.06]';
              lineColor = '#FF5263';
            }

            // Integer SVG height 20px so every integer stroke thickness aligns cleanly on pixel grid
            const svgHeight = 20;
            const rectY = Math.floor((svgHeight - thickness) / 2);

            return (
              <button
                key={idx}
                type="button"
                disabled={Boolean(submitted)}
                onClick={() => handleSelect(idx)}
                aria-pressed={isSelected}
                aria-label={`${idx + 1}번 선 선택`}
                className={`w-full min-h-[54px] px-4 py-3 rounded-xl border-2 flex items-center gap-4 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6048FF] ${rowStyle}`}
              >
                <span
                  className={`font-mono text-xs font-bold tabular-nums w-5 shrink-0 text-left ${
                    submitted && isOdd
                      ? 'text-[#6048FF]'
                      : isSelected
                        ? 'text-[#6048FF]'
                        : 'text-[#5F6170]'
                  }`}
                >
                  0{idx + 1}
                </span>

                {/* Crisp-edge integer SVG horizontal bar */}
                <div className="flex-1 flex items-center justify-center">
                  <svg
                    width="100%"
                    height={svgHeight}
                    className="block w-full max-w-[380px]"
                    shapeRendering="crispEdges"
                    aria-hidden="true"
                  >
                    <rect
                      x="0"
                      y={rectY}
                      width="100%"
                      height={thickness}
                      fill={lineColor}
                    />
                  </svg>
                </div>

                {/* Thickness readout ONLY after submit */}
                <span
                  className={`font-mono text-xs font-bold tabular-nums w-16 shrink-0 text-right whitespace-nowrap ${
                    submitted
                      ? isOdd
                        ? 'text-[#6048FF]'
                        : 'text-[#5F6170]'
                      : 'text-transparent select-none'
                  }`}
                >
                  {submitted
                    ? `${thickness}px${isOdd ? ` (${challenge.deltaPx > 0 ? '+' : ''}${challenge.deltaPx})` : ''}`
                    : '0px'}
                </span>
              </button>
            );
          })}
        </div>

        {/* Submit Button */}
        {!submitted && (
          <div className="mt-6 w-full flex flex-col items-center">
            <button
              type="button"
              disabled={selectedLine === null}
              onClick={handleSubmit}
              className="w-full sm:w-auto min-w-[200px] inline-flex items-center justify-center gap-2 bg-[#6048FF] hover:bg-[#4F36F5] disabled:bg-[#D8DAE6] disabled:text-[#8B8E9E] disabled:cursor-not-allowed text-white font-bold text-base px-8 py-3.5 rounded-xl transition-all whitespace-nowrap"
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

            <p className="text-base font-bold text-[#17171B] mb-5">
              {submitted.correct
                ? `예리한데? 0${challenge.oddLineIndex + 1}번 선이 ${diffText}`
                : `아쉽다! 정답은 0${challenge.oddLineIndex + 1}번 선. ${diffText}`}
            </p>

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
