import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronLeft } from 'lucide-react';
import { QuizOption, QuizQuestion } from '../types/quiz';
import { BoundingBox } from './BoundingBox';

interface QuizScreenProps {
  questions: QuizQuestion[];
  currentIndex: number;
  selectedOptionId?: 'A' | 'B' | 'C' | 'D';
  onSelectOption: (questionId: number, optionId: 'A' | 'B' | 'C' | 'D') => void;
  onBack: () => void;
}

export const QuizScreen: React.FC<QuizScreenProps> = ({
  questions,
  currentIndex,
  selectedOptionId,
  onSelectOption,
  onBack,
}) => {
  const [pendingOption, setPendingOption] = useState<'A' | 'B' | 'C' | 'D' | null>(null);

  const currentQuestion = questions[currentIndex];
  const progressPercent = ((currentIndex + 1) / questions.length) * 100;
  const formattedPercent = Number.isInteger(progressPercent)
    ? `${progressPercent}%`
    : `${progressPercent.toFixed(1)}%`;

  const handleChoose = (option: QuizOption) => {
    if (pendingOption) return;
    setPendingOption(option.id);
    window.setTimeout(() => {
      onSelectOption(currentQuestion.id, option.id);
      setPendingOption(null);
    }, 240);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
      className="w-full"
    >
      <div className="bg-[#FFFFFF] border border-[#E5E7EB] rounded-2xl shadow-[0_8px_30px_rgba(17,24,39,0.06)] overflow-hidden">
        {/* Timeline / Zoom Progress Bar Header */}
        <div className="px-4 py-3 border-b border-[#E5E7EB] bg-[#F9FAFB]">
          <div className="flex items-center justify-between gap-2 mb-2.5">
            <button
              type="button"
              onClick={onBack}
              className="inline-flex items-center gap-1 min-h-[32px] px-2 -ml-1 rounded-md text-[12px] font-medium text-[#4B5563] hover:text-[#111827] hover:bg-[#E5E7EB]/60 transition-colors cursor-pointer whitespace-nowrap shrink-0"
              aria-label="이전 질문으로 돌아가기"
            >
              <ChevronLeft className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{currentIndex === 0 ? '처음으로' : '이전'}</span>
            </button>

            <div className="flex items-center gap-2 font-mono text-[11.5px] tabular-nums">
              <span className="text-[#6B7280]">
                {String(currentIndex + 1).padStart(2, '0')} / {String(questions.length).padStart(2, '0')}
              </span>
              <span className="text-[#D1D5DB]" aria-hidden="true">|</span>
              <span className="font-semibold text-[#0D99FF] min-w-[44px] text-right">
                {formattedPercent}
              </span>
            </div>
          </div>

          {/* Zoom / Timeline Scrubber Track */}
          <div className="relative h-2 bg-[#E5E7EB] rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-[#0D99FF] rounded-full"
              initial={false}
              animate={{ width: `${progressPercent}%` }}
              transition={{ type: 'spring', stiffness: 280, damping: 28 }}
            />
          </div>

          {/* 8 Micro Ruler Ticks */}
          <div className="mt-1.5 flex items-center justify-between px-0.5" aria-hidden="true">
            {questions.map((q, idx) => (
              <span
                key={q.id}
                className={`w-1 h-1 rounded-full transition-colors duration-200 ${
                  idx <= currentIndex ? 'bg-[#0D99FF]' : 'bg-[#D1D5DB]'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Question & Options Area */}
        <div className="p-5 sm:p-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentQuestion.id}
              initial={{ opacity: 0, x: 18 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -18 }}
              transition={{ type: 'spring', stiffness: 380, damping: 30 }}
            >
              {/* Unboxed Scene Metadata */}
              <div className="flex items-center gap-2 text-[11.5px] text-[#6B7280] mb-2.5">
                <span className="font-mono font-semibold text-[#0D99FF] tracking-tight">
                  {currentQuestion.code}
                </span>
                <span aria-hidden="true">·</span>
                <span className="font-medium text-[#4B5563]">{currentQuestion.situation}</span>
              </div>

              {/* Question Text */}
              <h2 className="text-[19px] sm:text-[20px] font-bold text-[#111827] leading-[1.45] tracking-tight mb-6 [text-wrap:balance]">
                {currentQuestion.question}
              </h2>

              {/* 4 Answer Choices */}
              <div className="space-y-3">
                {currentQuestion.options.map((option) => {
                  const isActive =
                    pendingOption === option.id ||
                    (!pendingOption && selectedOptionId === option.id);

                  return (
                    <BoundingBox
                      key={option.id}
                      active={isActive}
                      showOnHover
                      className="rounded-xl"
                    >
                      <button
                        type="button"
                        onClick={() => handleChoose(option)}
                        className={`w-full min-h-[60px] text-left px-4 py-3.5 rounded-xl border transition-colors duration-150 flex items-start gap-3.5 cursor-pointer focus-visible:outline-none ${
                          isActive
                            ? 'bg-[#EBF6FF]/75 border-[#0D99FF] text-[#111827]'
                            : 'bg-[#FFFFFF] border-[#E5E7EB] hover:bg-[#F9FAFB] text-[#1F2937]'
                        }`}
                      >
                        <span
                          className={`mt-0.5 w-6 h-6 shrink-0 rounded-[6px] border font-mono text-[11px] font-bold flex items-center justify-center transition-colors ${
                            isActive
                              ? 'bg-[#0D99FF] border-[#0D99FF] text-[#FFFFFF]'
                              : 'bg-[#F3F4F6] border-[#D1D5DB] text-[#4B5563]'
                          }`}
                        >
                          {option.id}
                        </span>
                        <span className="text-[14px] sm:text-[14.5px] leading-[1.55] font-medium">
                          {option.text}
                        </span>
                      </button>
                    </BoundingBox>
                  );
                })}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </motion.div>
  );
};
