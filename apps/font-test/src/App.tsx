import { useCallback, useState } from 'react';
import { AnimatePresence } from 'motion/react';
import { AnalyzingScreen } from './components/AnalyzingScreen';
import { LandingScreen } from './components/LandingScreen';
import { QuizScreen } from './components/QuizScreen';
import { ResultScreen } from './components/ResultScreen';
import { FontArchetypeId } from './data/fontArchetypes';
import { QUIZ_QUESTIONS } from './data/questions';
import { calculateFontArchetype } from './utils/scoring';

type AppPhase = 'landing' | 'quiz' | 'analyzing' | 'result';

export default function App() {
  const [phase, setPhase] = useState<AppPhase>('landing');
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<string[]>([]);
  const [resultId, setResultId] = useState<FontArchetypeId>('helvetica');

  const handleStart = () => {
    setAnswers([]);
    setCurrentQuestionIndex(0);
    setPhase('quiz');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectOption = (optionId: string) => {
    const updatedAnswers = [...answers];
    updatedAnswers[currentQuestionIndex] = optionId;
    setAnswers(updatedAnswers);

    if (currentQuestionIndex < QUIZ_QUESTIONS.length - 1) {
      setCurrentQuestionIndex((prev) => prev + 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      const scored = calculateFontArchetype(updatedAnswers);
      setResultId(scored.winner);
      setPhase('analyzing');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleBack = () => {
    if (currentQuestionIndex === 0) {
      setPhase('landing');
    } else {
      setCurrentQuestionIndex((prev) => prev - 1);
    }
  };

  const handleAnalysisComplete = useCallback(() => {
    setPhase('result');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleRetake = () => {
    setAnswers([]);
    setCurrentQuestionIndex(0);
    setPhase('landing');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen w-full swiss-grid-backdrop flex flex-col items-center justify-start sm:justify-center sm:py-8 px-0 sm:px-4">
      {/* Centered Archival Specimen Booklet Container (max-width: 460px) */}
      <main className="relative w-full max-w-[460px] min-h-screen sm:min-h-0 bg-[#FAF9F6] sm:border sm:border-[#111111] px-5 py-6 sm:px-7 sm:py-7">
        {/* Subtle Corner Registration Crop Marks on Desktop */}
        <span
          aria-hidden="true"
          className="hidden sm:block pointer-events-none absolute -top-2.5 -left-2.5 w-2.5 h-2.5 border-r border-b border-[#111111]/40"
        />
        <span
          aria-hidden="true"
          className="hidden sm:block pointer-events-none absolute -top-2.5 -right-2.5 w-2.5 h-2.5 border-l border-b border-[#111111]/40"
        />
        <span
          aria-hidden="true"
          className="hidden sm:block pointer-events-none absolute -bottom-2.5 -left-2.5 w-2.5 h-2.5 border-r border-t border-[#111111]/40"
        />
        <span
          aria-hidden="true"
          className="hidden sm:block pointer-events-none absolute -bottom-2.5 -right-2.5 w-2.5 h-2.5 border-l border-t border-[#111111]/40"
        />

        <AnimatePresence mode="wait">
          {phase === 'landing' && (
            <LandingScreen key="landing" onStart={handleStart} />
          )}

          {phase === 'quiz' && (
            <QuizScreen
              key="quiz"
              question={QUIZ_QUESTIONS[currentQuestionIndex]}
              currentIndex={currentQuestionIndex}
              totalQuestions={QUIZ_QUESTIONS.length}
              selectedOptionId={answers[currentQuestionIndex]}
              onSelectOption={handleSelectOption}
              onBack={handleBack}
            />
          )}

          {phase === 'analyzing' && (
            <AnalyzingScreen
              key="analyzing"
              onComplete={handleAnalysisComplete}
            />
          )}

          {phase === 'result' && (
            <ResultScreen
              key="result"
              resultId={resultId}
              onRetake={handleRetake}
            />
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}
