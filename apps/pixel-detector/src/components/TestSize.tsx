import { useCallback, useEffect, useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { motion } from 'motion/react';
import { SizeChallenge, TestResult } from '../types/game';
import { scoreSizeRounds } from '../utils/challenges';
import { playCorrect, playSelect, playWrong } from '../utils/sound';

interface TestSizeProps {
  challenge: SizeChallenge;
  onComplete: (result: TestResult) => void;
}

export function TestSize({ challenge, onComplete }: TestSizeProps) {
  const [roundIndex, setRoundIndex] = useState(0); // 0, 1, 2
  const [selectedSide, setSelectedSide] = useState<'left' | 'right' | null>(null);
  const [roundSubmitted, setRoundSubmitted] = useState(false);
  const [correctHistory, setCorrectHistory] = useState<boolean[]>([]);

  const round = challenge.rounds[roundIndex];
  const leftDiameter =
    round.largerSide === 'left' ? round.baseDiameter + round.diffPx : round.baseDiameter;
  const rightDiameter =
    round.largerSide === 'right' ? round.baseDiameter + round.diffPx : round.baseDiameter;

  const isLastRound = roundIndex === challenge.rounds.length - 1;
  const isCurrentCorrect = selectedSide === round.largerSide;

  const handleSelect = useCallback(
    (side: 'left' | 'right') => {
      if (roundSubmitted) return;
      playSelect();
      setSelectedSide(side);
    },
    [roundSubmitted]
  );

  const handleConfirmRound = useCallback(() => {
    if (!selectedSide || roundSubmitted) return;
    const correct = selectedSide === round.largerSide;
    if (correct) playCorrect();
    else playWrong();

    setRoundSubmitted(true);
    setCorrectHistory((prev) => [...prev, correct]);
  }, [round.largerSide, roundSubmitted, selectedSide]);

  const handleAdvance = useCallback(() => {
    if (!roundSubmitted) return;
    if (!isLastRound) {
      setRoundIndex((prev) => prev + 1);
      setSelectedSide(null);
      setRoundSubmitted(false);
    } else {
      const correctCount = correctHistory.filter(Boolean).length;
      const totalScore = scoreSizeRounds(correctCount);
      onComplete({
        id: 'size',
        label: '크기 감별',
        shortLabel: '크기',
        score: totalScore,
        maxScore: 20,
        summaryMetric: `3라운드 중 ${correctCount}정답`,
        passed: correctCount >= 2,
      });
    }
  }, [correctHistory, isLastRound, onComplete, roundSubmitted]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (roundSubmitted) {
        if (e.key === 'Enter') {
          e.preventDefault();
          handleAdvance();
        }
        return;
      }

      if (e.key === 'ArrowLeft' || e.key === '1') {
        e.preventDefault();
        handleSelect('left');
      } else if (e.key === 'ArrowRight' || e.key === '2') {
        e.preventDefault();
        handleSelect('right');
      } else if (e.key === 'Enter' && selectedSide) {
        e.preventDefault();
        handleConfirmRound();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleAdvance, handleConfirmRound, handleSelect, roundSubmitted, selectedSide]);

  const finalCorrectCount = correctHistory.filter(Boolean).length;
  const finalScore = scoreSizeRounds(finalCorrectCount);

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
      className="w-full max-w-2xl mx-auto px-4 sm:px-6 py-6 sm:py-10 flex flex-col items-center"
    >
      {/* Question Header */}
      <div className="text-center mb-6 sm:mb-8">
        <div className="flex items-center justify-center gap-2 font-mono text-xs font-bold tracking-wider mb-2">
          <span className="text-[#6048FF]">TEST 02 · SIZE</span>
          <span className="text-[#C5C7D4]">/</span>
          <span className="text-[#17171B] tabular-nums">
            ROUND {round.roundNumber} OF 3
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-black text-[#17171B] tracking-tight text-balance">
          &ldquo;둘 중 뭐가 더 커 보여?&rdquo;
        </h2>
        <p className="mt-2 text-sm text-[#5F6170]">
          미세한 지름 차이를 찾아 더 큰 원을 선택해 봐. 라운드마다 더 어려워져.
        </p>
      </div>

      {/* Arena Card */}
      <div className="w-full bg-white border border-[#E5E5EB] rounded-2xl p-5 sm:p-8 shadow-sm flex flex-col items-center">
        {/* Round Progress Indicators */}
        <div className="flex items-center gap-3 mb-6 font-mono text-xs font-bold tabular-nums">
          {challenge.rounds.map((r, idx) => {
            const done = idx < correctHistory.length;
            const passed = correctHistory[idx];
            const isActive = idx === roundIndex;
            return (
              <div
                key={r.roundNumber}
                className={`flex items-center gap-1.5 ${
                  isActive
                    ? 'text-[#6048FF]'
                    : done
                      ? passed
                        ? 'text-[#17171B]'
                        : 'text-[#FF5263]'
                      : 'text-[#A0A3B1]'
                }`}
              >
                <span
                  className={`w-5 h-5 rounded flex items-center justify-center text-[11px] ${
                    done
                      ? passed
                        ? 'bg-[#C9FF64] text-[#17171B]'
                        : 'bg-[#FF5263] text-white'
                      : isActive
                        ? 'bg-[#6048FF] text-white'
                        : 'bg-[#F0F1F6] text-[#8B8E9E]'
                  }`}
                >
                  {done ? (passed ? 'O' : 'X') : r.roundNumber}
                </span>
                <span>R{r.roundNumber}</span>
              </div>
            );
          })}
        </div>

        {/* Two Circles Side by Side — unscaled exact CSS pixel diameters */}
        <div className="w-full flex items-center justify-center gap-4 sm:gap-10 py-4">
          {(['left', 'right'] as const).map((side) => {
            const diameter = side === 'left' ? leftDiameter : rightDiameter;
            const isSelected = selectedSide === side;
            const isAnswer = round.largerSide === side;

            let ringClass = 'border-transparent hover:border-[#D4D6E2] bg-[#F8F9FC]';
            if (!roundSubmitted && isSelected) {
              ringClass = 'border-[#6048FF] bg-[#6048FF]/[0.04]';
            } else if (roundSubmitted && isAnswer) {
              ringClass = 'border-[#6048FF] bg-[#C9FF64]/20';
            } else if (roundSubmitted && isSelected && !isAnswer) {
              ringClass = 'border-[#FF5263] bg-[#FF5263]/[0.05]';
            }

            return (
              <button
                key={`${round.roundNumber}-${side}`}
                type="button"
                disabled={roundSubmitted}
                onClick={() => handleSelect(side)}
                aria-pressed={isSelected}
                aria-label={side === 'left' ? '왼쪽 원 선택' : '오른쪽 원 선택'}
                className={`flex flex-col items-center justify-center rounded-2xl border-2 transition-colors p-3 sm:p-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6048FF] ${ringClass}`}
              >
                {/* Identical slot size so edges never leak diameter */}
                <div className="w-[126px] h-[126px] sm:w-[152px] sm:h-[152px] flex items-center justify-center">
                  <div
                    style={{ width: `${diameter}px`, height: `${diameter}px` }}
                    className={`rounded-full transition-colors ${
                      roundSubmitted && isAnswer
                        ? 'bg-[#6048FF]'
                        : roundSubmitted && isSelected && !isAnswer
                          ? 'bg-[#FF5263]'
                          : isSelected
                            ? 'bg-[#6048FF]'
                            : 'bg-[#17171B]'
                    }`}
                  />
                </div>

                {/* Diameter readout revealed ONLY after submitting */}
                <div className="h-6 mt-2 flex items-center justify-center">
                  {roundSubmitted ? (
                    <span
                      className={`font-mono text-xs font-bold tabular-nums ${
                        isAnswer ? 'text-[#6048FF]' : 'text-[#5F6170]'
                      }`}
                    >
                      {diameter}px {isAnswer ? `(+${round.diffPx}px)` : ''}
                    </span>
                  ) : (
                    <span
                      className={`text-xs font-bold ${
                        isSelected ? 'text-[#6048FF]' : 'text-[#5F6170]'
                      }`}
                    >
                      {side === 'left' ? '왼쪽' : '오른쪽'}
                    </span>
                  )}
                </div>
              </button>
            );
          })}
        </div>

        {/* Explicit Choice & Submit Controls */}
        {!roundSubmitted && (
          <div className="mt-5 w-full flex flex-col items-center gap-3">
            <div className="grid grid-cols-2 gap-3 w-full max-w-xs">
              <button
                type="button"
                onClick={() => handleSelect('left')}
                className={`py-3 px-4 rounded-xl border-2 font-bold text-sm transition-colors whitespace-nowrap ${
                  selectedSide === 'left'
                    ? 'border-[#6048FF] bg-[#6048FF] text-white'
                    : 'border-[#E5E5EB] bg-[#F8F9FC] text-[#17171B] hover:border-[#6048FF]'
                }`}
              >
                왼쪽
              </button>
              <button
                type="button"
                onClick={() => handleSelect('right')}
                className={`py-3 px-4 rounded-xl border-2 font-bold text-sm transition-colors whitespace-nowrap ${
                  selectedSide === 'right'
                    ? 'border-[#6048FF] bg-[#6048FF] text-white'
                    : 'border-[#E5E5EB] bg-[#F8F9FC] text-[#17171B] hover:border-[#6048FF]'
                }`}
              >
                오른쪽
              </button>
            </div>

            <button
              type="button"
              disabled={!selectedSide}
              onClick={handleConfirmRound}
              className="mt-1 w-full sm:w-auto min-w-[200px] inline-flex items-center justify-center gap-2 bg-[#6048FF] hover:bg-[#4F36F5] disabled:bg-[#D8DAE6] disabled:text-[#8B8E9E] disabled:cursor-not-allowed text-white font-bold text-base px-8 py-3.5 rounded-xl transition-all whitespace-nowrap"
            >
              <Check className="w-4 h-4" />
              <span>정답 확인</span>
            </button>
          </div>
        )}

        {/* Round Reveal & Progression */}
        {roundSubmitted && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2 }}
            className="mt-5 w-full pt-5 border-t border-[#E5E5EB] flex flex-col items-center text-center"
          >
            <p
              className={`font-mono text-sm font-bold mb-1 ${
                isCurrentCorrect ? 'text-[#6048FF]' : 'text-[#FF5263]'
              }`}
            >
              {isCurrentCorrect ? '정답!' : '오답!'} · {round.diffPx}px 차이
            </p>

            <p className="text-base font-bold text-[#17171B] mb-2">
              {isCurrentCorrect
                ? `${round.largerSide === 'left' ? '왼쪽' : '오른쪽'} 원이 정확히 ${round.diffPx}px 더 컸어.`
                : `아쉽다! ${round.largerSide === 'left' ? '왼쪽' : '오른쪽'} 원이 ${round.diffPx}px 더 컸어.`}
            </p>

            {isLastRound && (
              <p className="font-mono text-sm font-bold text-[#17171B] tabular-nums mb-4">
                크기 감별 최종 획득: <span className="text-[#6048FF]">+{finalScore}점</span>{' '}
                <span className="text-[#5F6170]">({finalCorrectCount}/3 정답)</span>
              </p>
            )}

            <button
              type="button"
              onClick={handleAdvance}
              className="mt-2 w-full sm:w-auto min-w-[200px] inline-flex items-center justify-center gap-2 bg-[#17171B] hover:bg-[#6048FF] text-white font-bold text-base px-8 py-3.5 rounded-xl transition-colors whitespace-nowrap"
            >
              <span>{isLastRound ? '다음 문제' : `다음 라운드 (${round.roundNumber + 1}/3)`}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </motion.div>
        )}
      </div>
    </motion.div>
  );
}
