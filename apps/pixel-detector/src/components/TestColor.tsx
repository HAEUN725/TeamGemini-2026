import { useCallback, useEffect, useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { motion } from 'motion/react';
import { ColorChallenge, TestResult } from '../types/game';
import { playCorrect, playSelect, playWrong } from '../utils/sound';

interface TestColorProps {
  challenge: ColorChallenge;
  onComplete: (result: TestResult) => void;
}

export function TestColor({ challenge, onComplete }: TestColorProps) {
  const [selectedTile, setSelectedTile] = useState<number | null>(null);
  const [submitted, setSubmitted] = useState<{
    correct: boolean;
    score: number;
    result: TestResult;
  } | null>(null);

  const handleSelect = useCallback(
    (idx: number) => {
      if (submitted) return;
      playSelect();
      setSelectedTile(idx);
    },
    [submitted]
  );

  const handleSubmit = useCallback(() => {
    if (selectedTile === null || submitted) return;
    const correct = selectedTile === challenge.oddTileIndex;
    const score = correct ? 20 : 0;
    if (correct) playCorrect();
    else playWrong();

    setSubmitted({
      correct,
      score,
      result: {
        id: 'color',
        label: '색상 감별',
        shortLabel: '색상',
        score,
        maxScore: 20,
        summaryMetric: correct
          ? `정답 (${challenge.oddHex})`
          : `오답 (${challenge.oddHex})`,
        passed: correct,
      },
    });
  }, [challenge.oddHex, challenge.oddTileIndex, selectedTile, submitted]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (submitted) {
        if (e.key === 'Enter') {
          e.preventDefault();
          onComplete(submitted.result);
        }
        return;
      }

      if (/^[1-9]$/.test(e.key)) {
        handleSelect(Number(e.key) - 1);
      } else if (e.key === 'Enter' && selectedTile !== null) {
        e.preventDefault();
        handleSubmit();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleSelect, handleSubmit, onComplete, selectedTile, submitted]);

  const rowNum = Math.floor(challenge.oddTileIndex / 3) + 1;
  const colNum = (challenge.oddTileIndex % 3) + 1;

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
          TEST 05 · COLOR
        </p>
        <h2 className="text-2xl sm:text-3xl font-black text-[#17171B] tracking-tight text-balance">
          &ldquo;이 색 차이까지 보이면 인정.&rdquo;
        </h2>
        <p className="mt-2 text-sm text-[#5F6170]">
          9개의 타일 중 8개는 같은 색이야. 미세하게 다른 타일 하나를 찾아 봐.
        </p>
      </div>

      {/* Arena Card */}
      <div className="w-full bg-white border border-[#E5E5EB] rounded-2xl p-5 sm:p-8 shadow-sm flex flex-col items-center">
        {/* 3x3 Color Matrix */}
        <div className="grid grid-cols-3 gap-3 sm:gap-3.5 w-full max-w-[336px]">
          {Array.from({ length: 9 }, (_, idx) => {
            const isOdd = idx === challenge.oddTileIndex;
            const isSelected = selectedTile === idx;
            const bgColor = isOdd ? challenge.oddHex : challenge.baseHex;

            let ringClass = '';
            if (!submitted && isSelected) {
              ringClass = 'ring-4 ring-[#17171B] ring-offset-2 ring-offset-white';
            } else if (submitted && isOdd) {
              ringClass = 'ring-4 ring-[#6048FF] ring-offset-2 ring-offset-white';
            } else if (submitted && isSelected && !isOdd) {
              ringClass = 'ring-4 ring-[#FF5263] ring-offset-2 ring-offset-white';
            }

            return (
              <button
                key={idx}
                type="button"
                disabled={Boolean(submitted)}
                onClick={() => handleSelect(idx)}
                aria-pressed={isSelected}
                aria-label={`${Math.floor(idx / 3) + 1}행 ${(idx % 3) + 1}열 색상 타일`}
                style={{ backgroundColor: bgColor }}
                className={`aspect-square w-full rounded-xl relative transition-transform active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6048FF] ${ringClass}`}
              >
                {!submitted && isSelected && (
                  <span className="absolute inset-0 flex items-center justify-center">
                    <span className="w-6 h-6 rounded-full bg-white/90 text-[#17171B] flex items-center justify-center shadow-sm">
                      <Check className="w-3.5 h-3.5 stroke-[3]" />
                    </span>
                  </span>
                )}

                {submitted && isOdd && (
                  <span className="absolute inset-0 flex items-center justify-center">
                    <span className="px-2 py-0.5 rounded bg-[#17171B] text-[#C9FF64] font-mono text-[11px] font-bold shadow">
                      정답
                    </span>
                  </span>
                )}

                {submitted && isSelected && !isOdd && (
                  <span className="absolute inset-0 flex items-center justify-center">
                    <span className="px-2 py-0.5 rounded bg-[#FF5263] text-white font-mono text-[11px] font-bold shadow">
                      선택
                    </span>
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Submit Button */}
        {!submitted && (
          <div className="mt-6 w-full flex flex-col items-center">
            <button
              type="button"
              disabled={selectedTile === null}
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

            <p className="text-base font-bold text-[#17171B] mb-3">
              {submitted.correct
                ? `진짜 이걸 찾아냈네! ${rowNum}행 ${colNum}열 타일이 다른 색이었어.`
                : `아깝다! 정답은 ${rowNum}행 ${colNum}열 타일이었어.`}
            </p>

            {/* Side-by-side HEX comparison */}
            <div className="flex flex-wrap items-center justify-center gap-4 mb-5 text-xs font-mono tabular-nums text-[#5F6170]">
              <div className="flex items-center gap-1.5">
                <span
                  className="w-4 h-4 rounded border border-[#E5E5EB] inline-block"
                  style={{ backgroundColor: challenge.baseHex }}
                />
                <span>기본 {challenge.baseHex}</span>
              </div>
              <span aria-hidden="true">vs</span>
              <div className="flex items-center gap-1.5">
                <span
                  className="w-4 h-4 rounded border border-[#6048FF] inline-block"
                  style={{ backgroundColor: challenge.oddHex }}
                />
                <span className="text-[#17171B] font-bold">정답 {challenge.oddHex}</span>
              </div>
              <span className="w-full sm:w-auto text-[#5F6170]">({challenge.deltaLabel})</span>
            </div>

            <button
              type="button"
              onClick={() => onComplete(submitted.result)}
              className="w-full sm:w-auto min-w-[200px] inline-flex items-center justify-center gap-2 bg-[#6048FF] hover:bg-[#4F36F5] text-white font-bold text-base px-8 py-3.5 rounded-xl transition-colors whitespace-nowrap"
            >
              <span>최종 결과 보기</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </motion.div>
        )}
      </div>
    </motion.div>
  );
}
