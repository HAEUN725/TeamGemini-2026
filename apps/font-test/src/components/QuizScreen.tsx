import { ArrowLeft } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { POINT_SIZE_SCALE, QuizQuestion } from '../data/questions';

interface QuizScreenProps {
  question: QuizQuestion;
  currentIndex: number;
  totalQuestions: number;
  selectedOptionId?: string;
  onSelectOption: (optionId: string) => void;
  onBack: () => void;
}

const CHOICE_LETTERS = ['A', 'B', 'C', 'D'] as const;

export function QuizScreen({
  question,
  currentIndex,
  totalQuestions,
  selectedOptionId,
  onSelectOption,
  onBack,
}: QuizScreenProps) {
  const progressPercent = ((currentIndex + 1) / totalQuestions) * 100;

  return (
    <section className="flex flex-col">
      {/* Top Bar: Back Control & Index */}
      <div className="flex items-center justify-between border-b border-[#111111] pb-2.5 mb-4">
        <button
          type="button"
          onClick={onBack}
          className="min-h-[40px] -ml-2 px-2 flex items-center gap-1.5 text-[13px] font-medium text-[#5A5852] hover:text-[#111111] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#0055FF]"
        >
          <ArrowLeft className="w-4 h-4" />
          <span className="whitespace-nowrap">
            {currentIndex === 0 ? '표지로' : '이전 문항'}
          </span>
        </button>

        <div className="flex items-center gap-2 font-mono text-[12px] tabular-nums">
          <span className="text-[#5A5852]">{question.category}</span>
          <span aria-hidden="true" className="text-[#C7C4BA]">
            /
          </span>
          <span className="font-bold text-[#111111]">
            {String(currentIndex + 1).padStart(2, '0')}
            <span className="text-[#9E9B92] font-normal">
              /{String(totalQuestions).padStart(2, '0')}
            </span>
          </span>
        </div>
      </div>

      {/* Point-Size Scale Progress Indicator (12pt -> 96pt) */}
      <div className="mb-7" aria-label={`진행률 ${currentIndex + 1} / ${totalQuestions}`}>
        <div className="grid grid-cols-8 items-end gap-0.5 mb-2">
          {POINT_SIZE_SCALE.map((pt, idx) => {
            const isCurrent = idx === currentIndex;
            const isCompleted = idx < currentIndex;

            return (
              <div key={pt} className="flex flex-col items-center">
                <span
                  className={`font-mono text-[10px] leading-none tabular-nums transition-colors duration-150 ${
                    isCurrent
                      ? 'text-[#FF3B30] font-bold'
                      : isCompleted
                        ? 'text-[#111111] font-medium'
                        : 'text-[#B8B4A9]'
                  }`}
                >
                  {pt}
                </span>
                <div
                  className={`mt-1.5 w-[1px] transition-all duration-150 ${
                    isCurrent
                      ? 'h-3 bg-[#FF3B30] w-[2px]'
                      : isCompleted
                        ? 'h-2 bg-[#111111]'
                        : 'h-1.5 bg-[#D4D1C7]'
                  }`}
                />
              </div>
            );
          })}
        </div>

        {/* Precision Hairline Track */}
        <div className="relative h-[3px] w-full bg-[#E2E0D8] overflow-hidden">
          <div
            className="h-full bg-[#111111] transition-transform duration-250 ease-out origin-left"
            style={{ transform: `scaleX(${progressPercent / 100})` }}
          />
        </div>
      </div>

      {/* Animated Question & Options Block */}
      <AnimatePresence mode="wait">
        <motion.div
          key={question.id}
          initial={{ opacity: 0, x: 14 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -14 }}
          transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col"
        >
          {/* Question Header with Baseline Guide */}
          <div className="relative pb-5 mb-6 border-b border-[#FF3B30]/45">
            <div className="flex items-center justify-between mb-2.5">
              <span className="font-mono text-[11px] font-bold tracking-[0.06em] text-[#0055FF] tabular-nums">
                Q.{String(question.id).padStart(2, '0')} · {question.pointSize}
              </span>
              <span className="font-mono text-[10px] text-[#9A968C]">
                SELECT ONE SPECIMEN
              </span>
            </div>

            <h2 className="text-[20px] sm:text-[22px] font-bold leading-[1.42] tracking-[-0.02em] text-[#111111] [text-wrap:balance]">
              {question.question}
            </h2>
          </div>

          {/* 4 Tactile Swiss Grid Choices (No Font Names Revealed) */}
          <div className="flex flex-col gap-3">
            {question.options.map((option, idx) => {
              const isSelected = selectedOptionId === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => onSelectOption(option.id)}
                  className={`group w-full min-h-[64px] text-left border transition-all duration-150 cursor-pointer flex items-stretch focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0055FF] active:scale-[0.99] ${
                    isSelected
                      ? 'border-[#111111] bg-[#111111] text-[#FAF9F6]'
                      : 'border-[#111111]/25 bg-[#FAF9F6] text-[#111111] hover:border-[#111111] hover:bg-[#F3F0E8]'
                  }`}
                >
                  {/* Monospace Option Letter Rail */}
                  <span
                    className={`w-11 shrink-0 flex items-center justify-center font-mono text-[13px] font-bold border-r transition-colors ${
                      isSelected
                        ? 'border-[#FAF9F6]/25 bg-[#D4FF00] text-[#111111]'
                        : 'border-[#E2E0D8] text-[#6B6860] group-hover:border-[#111111] group-hover:bg-[#111111] group-hover:text-[#FAF9F6]'
                    }`}
                  >
                    {CHOICE_LETTERS[idx]}
                  </span>

                  {/* Choice Prose */}
                  <span className="flex-1 px-4 py-3.5 text-[14.5px] leading-[1.52] font-medium flex items-center">
                    {option.label}
                  </span>
                </button>
              );
            })}
          </div>
        </motion.div>
      </AnimatePresence>
    </section>
  );
}
