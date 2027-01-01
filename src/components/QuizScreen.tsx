import React, { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Check, Maximize2, RefreshCw, X } from 'lucide-react';
import { SpecimenImageStore } from '../hooks/useSpecimenImages';
import { Question, QuestionOption, SpecimenId } from '../types/designTest';
import { SpecimenRenderer } from './specimens/SpecimenRenderer';

interface QuizScreenProps {
  questions: Question[];
  currentIndex: number;
  answers: Record<number, SpecimenId>;
  optionOrder: Record<number, number[]>;
  specimenStore: SpecimenImageStore;
  onSelectAnswer: (questionId: number, specimenId: SpecimenId, shouldAutoAdvance: boolean) => void;
  onPrev: () => void;
  onNext: () => void;
  onFinish: () => void;
  onGoHome: () => void;
}

const OPTION_LETTERS = ['A', 'B', 'C', 'D'] as const;

export const QuizScreen: React.FC<QuizScreenProps> = ({
  questions,
  currentIndex,
  answers,
  optionOrder,
  specimenStore,
  onSelectAnswer,
  onPrev,
  onNext,
  onFinish,
  onGoHome,
}) => {
  const {
    images,
    variantCountById,
    activePositionById,
    cycleSpecimenVariant,
  } = specimenStore;
  const [zoomedOption, setZoomedOption] = useState<{
    option: QuestionOption;
    letter: string;
  } | null>(null);
  const advanceTimerRef = useRef<number | null>(null);

  const question = questions[currentIndex];
  const totalQuestions = questions.length;
  const order = optionOrder[question.id] ?? [0, 1, 2, 3];
  const orderedOptions = order.map((idx) => question.options[idx]);
  const selectedId = answers[question.id];
  const isLast = currentIndex === totalQuestions - 1;
  const progressPercent = ((currentIndex + 1) / totalQuestions) * 100;

  useEffect(() => {
    setZoomedOption(null);
    return () => {
      if (advanceTimerRef.current) {
        window.clearTimeout(advanceTimerRef.current);
        advanceTimerRef.current = null;
      }
    };
  }, [currentIndex]);

  // Close zoom lightbox on Escape
  useEffect(() => {
    if (!zoomedOption) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setZoomedOption(null);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [zoomedOption]);

  const handleCardPick = (specimenId: SpecimenId) => {
    if (advanceTimerRef.current) {
      window.clearTimeout(advanceTimerRef.current);
      advanceTimerRef.current = null;
    }

    const wasAlreadyAnswered = Boolean(selectedId);
    // Record immediately
    onSelectAnswer(question.id, specimenId, false);

    // Smooth auto-advance after crisp visual feedback if this question wasn't already answered
    if (!wasAlreadyAnswered) {
      advanceTimerRef.current = window.setTimeout(() => {
        if (isLast) {
          onFinish();
        } else {
          onNext();
        }
      }, 280);
    }
  };

  return (
    <div className="min-h-screen bg-[#F6F6F3] text-[#111111] flex flex-col">
      {/* Compact Sticky Top Progress Header (well under 15% mobile height) */}
      <header className="sticky top-0 z-30 bg-[#F6F6F3]/95 backdrop-blur-sm border-b border-[#111111]/12">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 h-12 sm:h-14 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={onGoHome}
            className="font-display text-xs sm:text-sm tracking-tight text-[#111111] hover:opacity-70 transition-opacity whitespace-nowrap shrink-0 min-h-[44px] flex items-center cursor-pointer"
          >
            DESIGN TIME MACHINE
          </button>

          <div className="flex items-center gap-3 shrink-0">
            <span className="hidden sm:inline font-mono-code text-xs text-[#6E6E6A]">
              {question.category}
            </span>
            <span className="font-mono-code text-xs sm:text-sm font-semibold tabular-nums text-[#111111]">
              {String(currentIndex + 1).padStart(2, '0')} / {String(totalQuestions).padStart(2, '0')}
            </span>
          </div>
        </div>
        {/* Crisp 2px Progress Track */}
        <div className="w-full h-[2px] bg-[#111111]/10">
          <div
            className="h-full bg-[#111111] transition-transform duration-300 ease-out origin-left"
            style={{ transform: `scaleX(${progressPercent / 100})` }}
          />
        </div>
      </header>

      {/* Main Question Canvas */}
      <main className="flex-1 max-w-[1280px] w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 lg:py-10 flex flex-col">
        {/* Editorial Question Header */}
        <div className="mb-5 sm:mb-7 flex flex-col md:flex-row md:items-end justify-between gap-3">
          <div>
            <p className="font-mono-code text-[11px] sm:text-xs text-[#73736E] tracking-[0.12em] uppercase mb-1.5">
              Q{String(question.id).padStart(2, '0')} · {question.category.split('·')[1]?.trim()}
            </p>
            <h1 className="text-xl sm:text-2xl lg:text-3xl font-black tracking-tight text-[#111111]">
              {question.title}
            </h1>
            <p className="mt-1.5 text-sm sm:text-[15px] text-[#4A4A46] leading-relaxed max-w-2xl">
              {question.brief}
            </p>
          </div>
          <p className="text-xs text-[#73736E] font-mono-code shrink-0">
            우측 하단 확대 버튼으로 디테일 확인 가능
          </p>
        </div>

        {/* 4 Visual Design Specimens — 2×2 on Mobile/Tablet, 4-col on Wide Desktop */}
        <div
          key={question.id}
          className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5 flex-1 items-start"
        >
          {orderedOptions.map((opt, idx) => {
            const letter = OPTION_LETTERS[idx];
            const isSelected = selectedId === opt.id;

            return (
              <div
                key={opt.id}
                className={`group relative flex flex-col bg-white transition-all duration-150 ${
                  isSelected
                    ? 'ring-2 ring-[#111111] shadow-[0_6px_20px_rgba(0,0,0,0.08)]'
                    : 'border border-[#111111]/15 hover:border-[#111111]/55'
                }`}
              >
                {/* Selectable Artwork Button */}
                <button
                  type="button"
                  onClick={() => handleCardPick(opt.id)}
                  aria-pressed={isSelected}
                  aria-label={`${letter}안 선택: ${opt.ariaLabel}`}
                  className="w-full text-left block focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111] cursor-pointer"
                >
                  <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#EAEAE5]">
                    <div className="w-full h-full transition-transform duration-200 ease-out group-hover:scale-[1.015]">
                      <SpecimenRenderer
                        specimenId={opt.id}
                        imageUrl={images[opt.id]}
                        alt={opt.ariaLabel}
                      />
                    </div>

                    {/* Selection Confirmation Overlay */}
                    {isSelected && (
                      <div className="absolute inset-0 bg-[#111111]/10 pointer-events-none flex items-start justify-end p-2.5">
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-[#111111] text-white text-[11px] font-mono-code font-semibold">
                          <Check className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>선택됨</span>
                        </span>
                      </div>
                    )}
                  </div>
                </button>

                {/* Crisp Architectural Caption Bar + 44px Zoom Button */}
                <div
                  className={`flex items-center justify-between pl-3 pr-1 h-11 border-t transition-colors ${
                    isSelected
                      ? 'bg-[#111111] text-white border-[#111111]'
                      : 'bg-white text-[#111111] border-[#111111]/10'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => handleCardPick(opt.id)}
                    className="flex-1 h-full flex items-center gap-2 text-left cursor-pointer"
                  >
                    <span className="font-mono-code text-xs font-semibold tracking-wider">
                      OPTION {letter}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setZoomedOption({ option: opt, letter });
                    }}
                    aria-label={`OPTION ${letter} 크게 보기`}
                    title="크게 보기"
                    className={`w-11 h-11 flex items-center justify-center transition-colors cursor-pointer shrink-0 ${
                      isSelected
                        ? 'text-white/80 hover:text-white'
                        : 'text-[#6E6E6A] hover:text-[#111111]'
                    }`}
                  >
                    <Maximize2 className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Navigation Controls (≥44px touch targets) */}
        <div className="mt-7 sm:mt-9 pt-5 border-t border-[#111111]/12 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={onPrev}
            disabled={currentIndex === 0}
            className="inline-flex items-center gap-2 px-4 py-3 min-h-[44px] border border-[#111111]/20 bg-white text-sm font-semibold text-[#111111] hover:border-[#111111] disabled:opacity-35 disabled:cursor-not-allowed transition-colors cursor-pointer whitespace-nowrap"
          >
            <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>이전 문항</span>
          </button>

          <div className="hidden sm:flex items-center gap-1.5" aria-hidden="true">
            {questions.map((q, idx) => {
              const answered = Boolean(answers[q.id]);
              const isCurrent = idx === currentIndex;
              return (
                <span
                  key={q.id}
                  className={`h-1.5 transition-all ${
                    isCurrent
                      ? 'w-6 bg-[#111111]'
                      : answered
                        ? 'w-2 bg-[#111111]/55'
                        : 'w-2 bg-[#111111]/15'
                  }`}
                />
              );
            })}
          </div>

          <button
            type="button"
            onClick={isLast ? onFinish : onNext}
            disabled={!selectedId}
            className="inline-flex items-center gap-2 px-5 py-3 min-h-[44px] bg-[#111111] text-white text-sm font-semibold hover:bg-[#2A2A28] disabled:opacity-30 disabled:cursor-not-allowed transition-colors cursor-pointer whitespace-nowrap"
          >
            <span>{isLast ? '결과 분석하기' : '다음 문항'}</span>
            <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
          </button>
        </div>
      </main>

      {/* High-Resolution Zoom Inspection Lightbox Modal */}
      {zoomedOption && (
        <div
          className="fixed inset-0 z-50 bg-[#111111]/85 backdrop-blur-xs flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={`OPTION ${zoomedOption.letter} 확대 보기`}
          onClick={() => setZoomedOption(null)}
        >
          <div
            className="w-full max-w-[440px] bg-white border border-[#111111] flex flex-col max-h-[92vh]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-4 h-12 border-b border-[#111111]/12 shrink-0">
              <span className="font-mono-code text-xs font-semibold text-[#111111]">
                Q{String(question.id).padStart(2, '0')} · OPTION {zoomedOption.letter}
              </span>
              <button
                type="button"
                onClick={() => setZoomedOption(null)}
                aria-label="닫기"
                className="w-11 h-11 -mr-2 flex items-center justify-center text-[#111111] hover:opacity-60 cursor-pointer"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <div className="p-3 sm:p-4 bg-[#EFEFEC] overflow-y-auto">
              <div className="aspect-[3/4] w-full bg-white border border-[#111111]/10 overflow-hidden">
                <SpecimenRenderer
                  specimenId={zoomedOption.option.id}
                  imageUrl={images[zoomedOption.option.id]}
                  alt={zoomedOption.option.ariaLabel}
                />
              </div>
            </div>

            <div className="p-3 sm:p-4 border-t border-[#111111]/12 flex items-center gap-2 shrink-0 bg-white">
              {(() => {
                const zoomedId = zoomedOption.option.id;
                const count = variantCountById[zoomedId] ?? 1;
                const activePos = activePositionById[zoomedId] ?? 1;
                if (count < 2) return null;

                return (
                  <button
                    type="button"
                    onClick={() => cycleSpecimenVariant(zoomedId)}
                    title="미리 제작된 같은 유형의 다른 포스터 시안을 전환합니다"
                    className="inline-flex items-center justify-center gap-1.5 px-3 py-3 min-h-[44px] border border-[#111111]/20 text-xs font-semibold text-[#111111] hover:border-[#111111] cursor-pointer whitespace-nowrap"
                  >
                    <RefreshCw className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>
                      다른 시안 {activePos}/{count}
                    </span>
                  </button>
                );
              })()}
              <button
                type="button"
                onClick={() => {
                  const id = zoomedOption.option.id;
                  setZoomedOption(null);
                  handleCardPick(id);
                }}
                className="flex-1 py-3 min-h-[44px] bg-[#111111] text-white text-sm font-semibold hover:bg-[#2A2A28] cursor-pointer whitespace-nowrap"
              >
                이 디자인 선택하기
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
